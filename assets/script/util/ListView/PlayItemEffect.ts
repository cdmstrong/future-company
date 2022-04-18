// Learn TypeScript:
//  - https://docs.cocos.com/creator/manual/en/scripting/typescript.html
// Learn Attribute:
//  - https://docs.cocos.com/creator/manual/en/scripting/reference/attributes.html
// Learn life-cycle callbacks:
//  - https://docs.cocos.com/creator/manual/en/scripting/life-cycle-callbacks.html

import { TweenEx } from "../TweenExtend";


const {ccclass, property} = cc._decorator;

export const enum ItemEffectType {
    horizontal_move,                    // 逐个进入
    fade,                               // 逐个淡入
}

export const enum ItemComponentType {
    listView,
    layout,
}

@ccclass
export class PlayItemEffect extends cc.Component {

    protected _effectType: number = 0;
    protected _isPlayItemEffect:boolean = false;
    protected _isMoveLeft:boolean = false;            // 是否左侧进入
    protected _isOnlyPlayLoadNum:boolean = false;
    protected _itemEffectTime:number = 0.3;

    protected _comType:number = ItemComponentType.listView;

    @property({tooltip: '是否分帧刷新数据, 默认是true'})
    isFrameLoading:boolean = true;

    @property({tooltip: '每帧加载几个（默认 5个）', visible(){
        return this.isFrameLoading;
    }})
    loadNum:number = 5;

    private _playIdx:number = 0;

    start () {

    }

    // 设置播放动画
    playItemEffect(type:number, isLeft:boolean = false, time:number = 0.3, isOnlyPlayLoadNum:boolean = false) {
        this._isPlayItemEffect = true;
        this._effectType = type;
        this._isMoveLeft = isLeft;
        this._isOnlyPlayLoadNum = isOnlyPlayLoadNum;
        this._itemEffectTime = time;
        this._playIdx = 0;
    }
    noPlayItemEffect() {
        this._isPlayItemEffect = false;
    }
    protected _playCellEffect(item: cc.Node) {
        if(!item.active) {
            return ;
        }

        if(this._isPlayItemEffect) {
            switch(this._effectType) {
                case ItemEffectType.horizontal_move:
                    item.x = (this._isMoveLeft ? -1 : 1) * (this.node.width * 0.5 + item.width * 0.5);
                    TweenEx.delaySineInMove(item, 0.1 * this._playIdx, this._itemEffectTime, 0);
                    break;
                case ItemEffectType.fade:
                    TweenEx.delaySineFadeIn(item, 0.2 * this._playIdx, this._itemEffectTime);
                    break;
            }
            if(this.loadNum > 0 && this._isOnlyPlayLoadNum && this._playIdx == this.loadNum) {
                this._isPlayItemEffect = false;
            }
        }
        this._playIdx ++;
    }

    protected _playEnd() {
        this._isPlayItemEffect = false;
    }

    // update (dt) {}
}
