
import companyItem from "../../ui/prefab/company/companyItem";
import inverstItem from "../../ui/prefab/company/inverstItem";
import orderItem from "../../ui/prefab/company/orderItem";
import rankItem, { rankType } from "../../ui/prefab/rank/rankItem";
import shopItem from "../../ui/prefab/rank/shopItem";
import { game } from "../game/game";
import { cardType, companyType, rankItemType } from "../game/gameType";
import ListView from "../util/ListView/listView";
import { ListViewAdapter } from "../util/ListView/ListViewAdapter";
import { ccs } from "../util/services";
import { WinBase } from "./WinBase";

const {ccclass, property} = cc._decorator;

@ccclass
export default class companyWin extends WinBase {

    @property(ListView)
    list: ListView = null;

    card: cardType = null;
    start () {
        this.card = this._args.data;
        this.list.updateItems(ccs.dataMgr.getCompanyList());
    }
    
    onCell(node: cc.Node, idx: number, data: companyType) {
        node.getComponent(inverstItem).setData(data);
        this.touchEndEventScale(node, () => {
            game.gameCompany.invest(data);
            this._close();
        })
    }
}
