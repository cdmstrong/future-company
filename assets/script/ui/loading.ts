
import { WinBase } from "../wins/WinBase";

const {ccclass} = cc._decorator;

@ccclass
export default class loading extends WinBase {

    

    start () {
        if(this._args.msg) {
            this.nodes.tips.getComponent(cc.Label).string = this._args.msg;
        }
        //创建垃圾动画
        cc.tween(this.nodes.icon)
            .by(1, { angle: -360})
            .repeatForever()
            .start()
        if(this._args.cb) {
            this._args.cb();
        }
        this.scheduleOnce(() => {
            this._close();
        },2)

    }
}
