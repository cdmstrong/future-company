
import { WinBase } from "../wins/WinBase";

const {ccclass, property} = cc._decorator;

@ccclass
export default class NewClass extends WinBase {

    @property(cc.RichText)
    tips: cc.RichText = null;
    _lineWidth = 537;
    start () {
        cc.tween(this.node)
        .by(0.5, {position: cc.v3(0, 360, 0)},{easing: 'quadIn'})
        .start();
        this.tips.string = this._args.msg;
        this.scheduleOnce(() => {
            this._close();
        }, 1);
        this.tips.node.once(cc.Node.EventType.SIZE_CHANGED, this.reSize, this);
    }

    reSize() {
        if(this.tips.node.width > this._lineWidth) {
            this.tips.maxWidth = this._lineWidth;
            let layout = this.node.getComponent(cc.Layout);
            layout.type = cc.Layout.Type.VERTICAL;
            this.node.width = this._lineWidth + layout.paddingLeft + layout.paddingRight;
            let weight = this.node.parent.getComponent(cc.Widget);
            weight.top = 12;
            weight.bottom = 12;
            this.node.parent.getComponent(cc.Widget).updateAlignment();

        }
    }

    //创建垃圾弹窗
}
