

import { game } from "../../../script/game/game";
import { branchItemType } from "../../../script/game/gameType";
import timer from "../../../script/game/timer";
import ListView from "../../../script/util/ListView/listView";

import { WinBase } from "../../../script/wins/WinBase";
import branchItem from "../../company/branchItem";


const {ccclass, property} = cc._decorator;
@ccclass
export default class gameWin extends WinBase {

    @property(ListView)
    list: ListView = null;

    start() {
        this.list.updateItems(game.gameCompany.companyInfo.openBranch);
    }
    onBranchCell(node: cc.Node, idx: number, data: branchItemType) {
        node.getComponent(branchItem).setItem(data, idx);
    }

    update(dt) {
        
    }
}
