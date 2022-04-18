import { branchItemType } from "../../script/game/gameType";
import componentExd from "../prefab/win/componentExd";

const {ccclass, property} = cc._decorator;


@ccclass
export default class branchItem extends componentExd {

    @property(cc.Label)
    branchName: cc.Label = null;

    @property(cc.Label)
    workerCount: cc.Label = null;

    @property(cc.Label)
    pressure: cc.Label = null;
   
    @property(cc.Node)
    workerMgr: cc.Node = null;

    @property(cc.Node)
    branchMgr: cc.Node = null;

    start () {

    }
    setItem(data: branchItemType, idx: number) {
        this.setStr(this.branchName, data.name);
        this.setStr(this.workerCount, "员工：" + data.worker + '/' + data.maxWorker);
        this.setStr(this.pressure, "繁忙：" + data.pressure + "%");
        this.touchEndEventScale(this.workerMgr, () => {
            cc.log('');
        })
        this.touchEndEventScale(this.branchMgr, () => {
            cc.log('');
        })
    }
    setStr(node: cc.Label, str: string) {
        node.string = str;
    }

}
