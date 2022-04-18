import { ccs } from "../../../script/util/services";
import { TouchExtend } from "../../../script/util/TouchExd";
import { KeyObject } from "../../../script/wins/WinBase";


export default class componentExd extends cc.Component{

    private eventList: KeyObject<Function> = {};
    registerEvent(name: string, cb: Function) {
        if(!name) return ;
        if(!this.eventList[name]) {
            this.eventList[name] = null;
        }
        ccs.mainEmitter.on(name, (t1, t2, t3, t4, t5, t6) => {
            if(cb) {
                return cb.call(this, t1, t2, t3, t4, t5, t6);
            }
        })
        this.eventList[name] = cb;
    }
        // 点击函数
    protected touchEndEventScale(node:cc.Node, func:Function,target?:object,endFunc?: Function) {
        TouchExtend.touchEndScale(node, func, "", target);
    }
    onDestroy() {
        for(let key in this.eventList) {
            ccs.mainEmitter.off(key, this.eventList[key]);
        }
    }
}