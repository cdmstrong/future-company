import { game } from "../../../script/game/game";
import { companyType } from "../../../script/game/gameType";
import { ccs } from "../../../script/util/services";
import componentExd from "../win/componentExd";

const {ccclass, property} = cc._decorator;

@ccclass
export default class inverstItem extends componentExd {

    @property(cc.Sprite)
    icon: cc.Sprite = null;

    @property(cc.Label)
    comName: cc.Label = null;

    @property(cc.Label)
    money: cc.Label = null;

    @property(cc.Label)
    rent: cc.Label = null;
    start() {

    }
    
    setData(data: companyType) {
        ccs.spriteExd.setSprite(this.icon.node, ccs.resMgr.getCompanyIcon(data.id));
        this.comName.string = data.name;
        this.rent.string = ccs.gf.getOmitNum(data.inverst * 0.05);
        this.money.string = ccs.gf.getOmitNum(data.inverst);
    }
    
}
