// 滚动列表

import { ccs } from "../services";
import { WidgetEx } from "../WidgetExtend";
import { PlayItemEffect } from "./PlayItemEffect";

const {ccclass, property, executeInEditMode, requireComponent, menu} = cc._decorator;

@ccclass
@executeInEditMode
@requireComponent(cc.ScrollView)
@menu('扩展组件/ListView')
export default class ListView extends PlayItemEffect {
    @property({type: ccs.LayoutType})
    private _layoutType = ccs.LayoutType.Vertical;
    @property({type:ccs.LayoutType, tooltip: '布局方式：水平或者上下'})
    get layoutType() {
        return this._layoutType;
    }
    set layoutType(value: number) {
        this._layoutType = value;
        this.initAnchorPoint();
        this.updateLayout();

        if(!this._scrollView) {
            this._scrollView = this.getComponent(cc.ScrollView);
        }
        this._scrollView.vertical = (value == ccs.LayoutType.Vertical);
        this._scrollView.horizontal = !this._scrollView.vertical;
        this._widgetSize.width = 0;
    }

    @property
    private _left:number = 0;
    @property({type: cc.Float, tooltip:'可视窗口左侧距离', visible(){return this.layoutType == ccs.LayoutType.Horizontal}})
    get left() {
        return this._left;
    }
    set left(value: number) {
        this._left = value;
        this.updateViewWidget();
    }

    @property
    private _right:number = 0;
    @property({type: cc.Float, tooltip:'可视窗口右侧距离', visible(){return this.layoutType == ccs.LayoutType.Horizontal}})
    get right() {
        return this._right;
    }
    set right(value: number) {
        this._right = value;
        this.updateViewWidget();
    }

    @property
    private _top:number = 0;
    @property({type: cc.Float, tooltip:'可视窗口顶部距离', visible(){return this.layoutType == ccs.LayoutType.Vertical}})
    get top() {
        return this._top;
    }
    set top(value: number) {
        this._top = value;
        this.updateViewWidget();
    }

    @property
    private _bottom:number = 0;
    @property({type: cc.Float, tooltip:'可视窗口底部距离', visible(){return this.layoutType == ccs.LayoutType.Vertical}})
    get bottom() {
        return this._bottom;
    }
    set bottom(value: number) {
        this._bottom = value;
        this.updateViewWidget();
    }

    @property
    private _gridNum:number = 1;
    @property({type: cc.Float, tooltip: '每行或者每列的子节点数量'})
    get gridNum() {
        return this._gridNum;
    }
    set gridNum(value:number) {
        this._gridNum = value;
        this.updateLayout();
    }

    @property
    private _spacingX:number = 0;
    @property({type: cc.Float, tooltip: '横向间隔', visible(){
        return this._gridNum > 1 || this.layoutType == ccs.LayoutType.Horizontal;
    }})
    get spacingX() {
        return this._spacingX;
    }
    set spacingX(value:number) {
        this._spacingX = value;
        this.updateLayout();
    }

    @property
    private _spacingY:number = 0;
    @property({type: cc.Float, tooltip: '纵向间隔', visible(){
        return this._gridNum > 1 || this.layoutType == ccs.LayoutType.Vertical;
    }})
    get spacingY() {
        return this._spacingY;
    }
    set spacingY(value:number) {
        this._spacingY = value;
        this.updateLayout();
    }

    // @property({tooltip: '是否分帧刷新数据, 默认是true'})
    // isFrameLoading:boolean = true;

    // @property({tooltip: '每帧加载几个（默认 5个）', visible(){
    //     return this.isFrameLoading;
    // }})
    // loadNum:number = 5;
    
    @property(cc.Prefab)
    private _cellPre: cc.Prefab = null;
    @property({type: cc.Prefab, tooltip: '元素节点的预制'})
    get cellPre() {
        return this._cellPre;
    }
    set cellPre(value:cc.Prefab) {
        this._cellPre = value;
        this.updateLayout();
    }

    @property
    private _cellSize:number = 0
    @property({type: cc.Float, tooltip: '元素节点的预制', visible(){
        return !this._cellPre;
    }})
    get cellSize() {
        return this._cellSize
    }
    set cellSize(value:number) {
        this._cellSize = value;
        this.updateLayout();
    }

    @property({type: cc.Component.EventHandler, tooltip: '元素节点刷新的回调函数'})
    cellEvent: cc.Component.EventHandler = null;

    @property({type: cc.Component.EventHandler, tooltip: '节点添加结束的回调函数'})
    endEvent: cc.Component.EventHandler = null;

    @property({tooltip: '是否将不显示的节点不激活'})
    notActiveHide:boolean = false;

    @property
    private isAutoLayout:boolean = true;

    @property
    private _layoutCpt:cc.Layout = null;

    set height(value: number) {
        if(this.node.height == value) {
            return ;
        }
        this.node.height = value;
        if(this._widget) {
            this._widget.updateAlignment();
        }
    }

    get content():cc.Node {
        return this._layoutCpt.node;
    }
    
    private _idleNodes:cc.Node[] = [];        // 闲置的节点 用来重复利用
    private _widget:cc.Widget = null;

    private _list:any[] = null;
    
    // 分帧加载参数
    private _isStartLoading:boolean = false;
    private _curLoadIdx:number = 0;

    //private _isWidgetChange:boolean = false;

    private _showNeedNum:number = 0;                    // 需要显示的子节点数
    private _widgetSize: cc.Size = cc.size(0, 0);

    private _showNum:number = 0;
    private _moveX:number = 0;
    private _moveY:number = 0;
    private _showSize: cc.Size = cc.size(0, 0);

    private _initList:boolean = false;
    private _scrollView: cc.ScrollView = null;

    start () {
        let view = this.node.getChildByName('view');
        if(!view) {
            this.node.name = 'ListView';
            this.node.width = 200;
            this.node.height = 200;

            view = new cc.Node();
            this.node.addChild(view, 0, 'view');
            view.addComponent(cc.Mask);
            
            // this._widget = WidgetEx.addOverspread(view);

            let content = new cc.Node();
            view.addChild(content, 0, 'content');
            // content.setAnchorPoint(0.5, 1);
            // this._layoutCpt = content.addComponent(cc.Layout);
            // this._layoutCpt.verticalDirection = cc.Layout.VerticalDirection.TOP_TO_BOTTOM;
            // this._layoutCpt.horizontalDirection = cc.Layout.HorizontalDirection.LEFT_TO_RIGHT;
            // this._layoutCpt.resizeMode = cc.Layout.ResizeMode.CONTAINER;
            // this._layoutCpt.affectedByScale = true;

            // let scrollView = this.getComponent(cc.ScrollView);
            // scrollView.content = content;
            // scrollView.horizontal = false;
            // scrollView.vertical = true;
            // scrollView.inertia = false;
            // scrollView.elastic = false;

            this.initView(view, content);
            if(this._layoutType == ccs.LayoutType.Vertical) {
                this.node.setAnchorPoint(0, 1);
            } else {
                this.node.setAnchorPoint(0, 0);
            }
        } else {
            //let scrollView = this.getComponent(cc.ScrollView);
            this._widget = view.getComponent(cc.Widget);
            let scrollView = this.getComponent(cc.ScrollView);
            let content = scrollView.content;
            this._scrollView = scrollView;
            this._layoutCpt = content.getComponent(cc.Layout);
            if(!this._layoutCpt) {
                this.initView(view, content);
            } else {
                this.updateViewWidget();
            }

            if(this._showNeedNum > 0 && !this._list) {     // 初始化
                this.updateItems([]);
            }
        }

        this._initShowView();
        this.node.on(cc.Node.EventType.SIZE_CHANGED, this._initShowView, this);

        if(!CC_EDITOR && this._list && this._list.length > 0 && !this._initList) {
            this.updateItems(this._list);
        }
    }

    private _initShowView() {
        if(!this.notActiveHide) {
            return ;
        }
        this._showSize.width = this.getCellWidth() + this._spacingX;
        this._showSize.height = this.getCellHeight() + this._spacingY;
        if(this.layoutType == ccs.LayoutType.Vertical) {
            this._showNum = Math.ceil(this._layoutCpt.node.parent.height / this._showSize.height) * this._gridNum;
        } else {
            this._showNum = Math.ceil(this._layoutCpt.node.parent.width / this._showSize.width) * this._gridNum;
        }
        this._moveY = 0;
        this._moveX = 0;
    }

    private initView(view:cc.Node, content:cc.Node) {
        this._widget = WidgetEx.addOverspread(view);

        //content.setAnchorPoint(0.5, 1);

        this._layoutCpt = content.addComponent(cc.Layout);
        this._layoutCpt.verticalDirection = cc.Layout.VerticalDirection.TOP_TO_BOTTOM;
        this._layoutCpt.horizontalDirection = cc.Layout.HorizontalDirection.LEFT_TO_RIGHT;
        this._layoutCpt.resizeMode = cc.Layout.ResizeMode.CONTAINER;
        //this._layoutCpt.affectedByScale = true;

        let scrollView = this.getComponent(cc.ScrollView);
        scrollView.content = content;
        scrollView.horizontal = false;
        scrollView.vertical = true;
        scrollView.inertia = false;
        scrollView.elastic = false;
        this._scrollView = scrollView;

        this.initAnchorPoint();
        this.updateViewWidget();
    }

    private initAnchorPoint() {
        if(!this.isAutoLayout) {
            return ;
        }

        if(this._layoutType == ccs.LayoutType.Vertical) {
            this._layoutCpt.node.setAnchorPoint(0.5, 1);
        } else {
            this._layoutCpt.node.setAnchorPoint(0, 0.5);
        }
    }

    onDestroy() {
        // 清除闲置的节点
        for(let i = 0, len = this._idleNodes.length; i < len; i++) {
            this._idleNodes[i].destroy();
        }
        this._idleNodes = [];
    }

    private updateViewWidget() {
        if(this._widget) {
            this._widget.top = this._top;
            this._widget.bottom = this._bottom;
            this._widget.left = this._left;
            this._widget.right = this._right;
            this.updateLayout();
        }
    }

    // 获取预制节点的宽
    private getCellWidth() {
        return this._cellPre ? this._cellPre.data.width * (this._layoutCpt.affectedByScale ? this._cellPre.data.scaleX: 1): this._cellSize;
    }

    private getCellHeight() {
        return this._cellPre ? this._cellPre.data.height * (this._layoutCpt.affectedByScale ? this._cellPre.data.scaleY: 1) : this._cellSize;
    }

    // 刷新布局
    private updateLayout() {
        if(this._layoutCpt) {
            this._layoutCpt.spacingX = this._spacingX;
            this._layoutCpt.spacingY = this._spacingY;

            if(this.isAutoLayout) {
                if(this._gridNum > 1) {
                    this._layoutCpt.type = cc.Layout.Type.GRID;
                    this._layoutCpt.startAxis = this._layoutType == ccs.LayoutType.Vertical ? cc.Layout.AxisDirection.HORIZONTAL : cc.Layout.AxisDirection.VERTICAL;
                } else {
                    this._layoutCpt.type = this._layoutType == ccs.LayoutType.Vertical ? cc.Layout.Type.VERTICAL : cc.Layout.Type.HORIZONTAL;
                }
    
                if(this._layoutType == ccs.LayoutType.Vertical) {
                    let width = this._gridNum * this.getCellWidth() + (this._gridNum - 1) * this._spacingX + this._layoutCpt.paddingLeft + this._layoutCpt.paddingRight;
                    this._layoutCpt.node.width = width;
                } else {
                    let height = this._gridNum * this.getCellHeight() + (this._gridNum - 1) * this._spacingY + this._layoutCpt.paddingTop + this._layoutCpt.paddingBottom;
                    this._layoutCpt.node.height = height;
                }
            }
        }
    }

    getContentNode() {
        return this._layoutCpt.node;
    }

    setNeedShowNum(value:number) {
        if(this._showNeedNum != value) {
            this._showNeedNum = value;
            return true;
        }
        return false;
    }

    setNeedShowNumFull(value:number) {
        return this.setNeedShowNum(Math.ceil(value / this.gridNum) * this.gridNum);
    }

    private getAddItemCount() {
        return this._showNeedNum > 0 ? this._showNeedNum : this._list.length;
    }

    updateItems(list:any[], isTest:boolean = false) {
        list = list || this._list;
        if(!list) {
            return ;
        }

        if(this._layoutCpt) {
            if(this.notActiveHide) {
                for(let i = 0, len = this._layoutCpt.node.children.length; i < len; i++) {
                    this._layoutCpt.node.children[i].active = true;
                }
            }
            this._layoutCpt.enabled = true;
        }
        
        this._moveX = 0;
        this._moveY = 0;
        this._list = list;
        if(isTest) {
            for(let i = 0, len = this.getAddItemCount(); i < len; i++) {
                this.addItem(i, true);
            }
            return ;
        }
        if(this.isFrameLoading) {
            this._isStartLoading = true;
            this._curLoadIdx = 0;
        } else {
            if(!this._layoutCpt) {
                this._initList = false;
                return ;
            }
            this._initList = true;
            for(let i = 0, len = this.getAddItemCount(); i < len; i++) {
                this.addItem(i);
            }
            this.loadEnd();
        }
    }

    update (dt:number) {
        if(this._isStartLoading) {
            let len = this.getAddItemCount();
            for(let i = 0; i < this.loadNum; i++) {
                let idx = this._curLoadIdx + i;
                if(idx < len) {
                    this.addItem(idx);
                } else {
                    // 加载结束
                    this.loadEnd();
                    break;
                }
            }
            this._curLoadIdx += this.loadNum;
        } else if(!CC_EDITOR && this.notActiveHide) {
            if(this._moveX != this._layoutCpt.node.x || this._moveY != this._layoutCpt.node.y) {
                this._layoutCpt.enabled = false;
                this._moveX = this._layoutCpt.node.x;
                this._moveY = this._layoutCpt.node.y;
                let sIdx:number = -1, eIdx: number = -1;
                if(this._layoutType == ccs.LayoutType.Vertical) {
                    sIdx = Math.floor((this._layoutCpt.node.y - this._widget.node.height * 0.5) / this._showSize.height) * this._gridNum;
                } else {
                    sIdx = Math.floor((-this._layoutCpt.node.x - this._widget.node.width * 0.5) / this._showSize.width) * this._gridNum;
                }
                eIdx = sIdx + this._showNum + this._gridNum;
                sIdx -= this._gridNum;
                let node: cc.Node = null;
                for(let i = 0, len = this._layoutCpt.node.children.length; i < len; i++) {
                    node = this._layoutCpt.node.children[i];
                    if(node) {
                        if(i < sIdx || i > eIdx) {
                            node.active = false;
                        } else {
                            node.active = true;
                        }
                    }
                }
            }
        }
    }

    lateUpdate() {
        if(CC_EDITOR && this.isAutoLayout && this._widget) {
            if(this._widget.node.height != this._widgetSize.height || this._widget.node.width != this._widgetSize.width) {
                if(this._layoutType == ccs.LayoutType.Vertical) {
                    this._layoutCpt.node.y = this._widget.node.height * 0.5;
                    this._layoutCpt.node.x = 0;
                } else {
                    this._layoutCpt.node.x = -this._widget.node.width * 0.5;
                    this._layoutCpt.node.y = 0;
                } 

                this._widgetSize.height = this._widget.node.height;
                this._widgetSize.width = this._widget.node.width;
            }
        }
    }

    addItem(idx:number = -1, isTest:boolean = false, data?:any) {
        if(!this.cellPre) {
            return ;            
        }
        if(!this._layoutCpt) {
            if(!this._scrollView) {
                this._scrollView = this.getComponent(cc.ScrollView);
            }
            this._layoutCpt = this._scrollView.content.getComponent(cc.Layout);
        }
        if(idx < 0) {
            idx = this._layoutCpt.node.children.length;
        }
        let item = this._layoutCpt.node.children[idx];
        if(!item) {
            if(this._idleNodes.length > 0) {
                item = this._idleNodes.pop();
            } else {
                item = cc.instantiate(this.cellPre);
                // if(this._layoutCpt.type == cc.Layout.Type.GRID) {       // 网格布局要求子节点描点都要0.5 0.5
                //     item.setAnchorPoint(0.5, 0.5);
                // }
                item.setPosition(0, 0);                                 // 坐标强制设置为0 0 布局问题
            }
            this._layoutCpt.node.addChild(item);
        }
        item.active = true;
        if(!isTest) {
            ccs.gf.doEventCallback(this.cellEvent, item, idx, data || this._list[idx]);
        }
        this._playCellEffect(item);
        return item;
    }

    getItem(idx:number) {
        return this._layoutCpt.node.children[idx];
    }

    walkItem(func: Function, target?:object) {
        for(let i = 0, len = this._layoutCpt.node.children.length; i < len; i++) {
            ccs.gf.doCallback(func, target, this._layoutCpt.node.children[i], i, this._list[i]);
        }
    }

    removeItem(child:number|cc.Node) {
        if(cc.js.isNumber(child)) {
            child = this.getItem(child as number);
        }
        child = child as cc.Node;
        child.removeFromParent(false);
        this._idleNodes.push(child);
    }

    // 加载结束回调
    private loadEnd() {
        this._isStartLoading = false;
        let idx = this.getAddItemCount();
        let childCount = this._layoutCpt.node.childrenCount;
        while(idx < childCount) {
            this.removeItem(idx);
            childCount --;
        }
        ccs.gf.doEventCallback(this.endEvent);
    }

    // 滚动到某个子元素
    private _offset: cc.Vec2 = cc.v2(0, 0);
    scrollTo(idx:number, time:number = 0) {
        let num = Math.floor(idx / this._gridNum);
        if(this._layoutType == ccs.LayoutType.Vertical) {
            this._offset.x = 0;
            this._offset.y = num * (this.getCellHeight() + this._layoutCpt.spacingY) + this._layoutCpt.paddingTop;
        } else {
            this._offset.x = num * (this.getCellWidth() + this._layoutCpt.spacingX) + this._layoutCpt.paddingLeft;
            this._offset.y = 0;
            this._scrollView.scrollToOffset(this._offset, time);
        } 
        this._scrollView.scrollToOffset(this._offset, time);
    }
}
