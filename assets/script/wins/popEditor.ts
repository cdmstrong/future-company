// Learn TypeScript:
//  - https://docs.cocos.com/creator/manual/en/scripting/typescript.html
// Learn Attribute:
//  - https://docs.cocos.com/creator/manual/en/scripting/reference/attributes.html
// Learn life-cycle callbacks:
//  - https://docs.cocos.com/creator/manual/en/scripting/life-cycle-callbacks.html

import { ccs } from "../util/services";
import { WinBase } from "./WinBase";

const {ccclass, property} = cc._decorator;
//通用弹窗
@ccclass
export default class NewClass extends WinBase {

    @property(cc.Label)
    title: cc.Label = null;

    @property(cc.Label)
    ensureText: cc.Label = null;

    @property(cc.EditBox)
    Editor: cc.EditBox = null;

    start () {
        this.title.string = this._args.title || "确定你的选择";
        if(this._args.ensureText){
            this.ensureText.string = this._args.ensureText;
        }
        if(this._args.cancelText) {
            this.nodes.close_text.getComponent(cc.Label).string = this._args.cancelText;
        }
        
        this.touchEndEventScale(this.nodes.ensure, (res) => {
            //点击确定按钮
            if(ccs.gf.isFunction(this._args.cb)) {
                if(this.Editor.string.length <= 0 || this.Editor.string.length > (this._args.maxLength || 4)) {
                    return ccs.winMgr.showWin("toast", {msg: "名字不符合规则"});
                }
                this._args.cb(this.Editor.string);
            }
            this._close();
        });
        
    }
}
