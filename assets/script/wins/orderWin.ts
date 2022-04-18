
import orderItem from "../../ui/prefab/company/orderItem";
import rankItem, { rankType } from "../../ui/prefab/rank/rankItem";
import shopItem from "../../ui/prefab/rank/shopItem";
import { game } from "../game/game";
import { rankItemType } from "../game/gameType";
import ListView from "../util/ListView/listView";
import { ListViewAdapter } from "../util/ListView/ListViewAdapter";
import { ccs } from "../util/services";
import { WinBase } from "./WinBase";

const {ccclass, property} = cc._decorator;

@ccclass
export default class orderWin extends WinBase {

    @property(ListView)
    list: ListView = null;

    comId: number = 0;
    start () {
        this.comId = this._args.id;
        this.registerEvent('reOrder', this.getOrder);
        this.getOrder();
    }
    getOrder() {
        this.list.updateItems(game.gameCompany.getOrder(this.comId));
    }
    
    onCell(node: cc.Node, idx: number, data: any) {
        node.getComponent(orderItem).setData(this.comId, data, idx);
        
    }
}
