export class WidgetEx {

    // 添加铺满的对齐
    static addOverspread(node:cc.Node, top?:number, bottom?:number, left?:number, right?:number):cc.Widget {
        let widget = node.getComponent(cc.Widget);
        if(!widget) {
            widget = node.addComponent(cc.Widget);
        }
        widget.isAlignTop = true;
        widget.isAlignBottom = true;
        widget.isAlignLeft = true;
        widget.isAlignRight = true;

        widget.top = top || 0;
        widget.bottom = bottom || 0;
        widget.left = left || 0;
        widget.right = right || 0;
        return widget;
    }
}