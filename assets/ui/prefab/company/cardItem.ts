/*
 * @Descripttion: 
 * @version: 请写项目版本
 * @Author: @cdm
 * @Date: 2022-03-03 16:21:02
 * @LastEditors: @cdm
 * @LastEditTime: 2022-03-14 15:24:08
 * No pains no gains
 */
import { cardType } from "../../../script/game/gameType";
import { ccs } from "../../../script/util/services";


const {ccclass, property} = cc._decorator;

@ccclass
export default class cardItem extends cc.Component {

    @property(cc.Sprite)
    icon: cc.Sprite = null;

    @property(cc.Label)
    cardName: cc.Label = null;

    @property(cc.RichText)
    desc: cc.RichText = null;

    @property(cc.Label)
    cost: cc.Label = null;

    @property(cc.Label)
    power: cc.Label = null;

    @property(cc.Label)
    per: cc.Label = null;

    setData(data: cardType) {
        if(!data) return
        this.cardName.string = data.name;
        this.desc.string = data.desc;
        this.cost.string = data.cost + "元";
        this.power.string = "" + data.count;
        let color = "#FFFFFF";
        
        if(data.percent < 80 && data.percent >= 50) {
            color = "#55B755";
            this.per.string = "R";
        } else if(data.percent < 50 && data.percent >= 30){
            color = "#00B2FFC7";
            this.per.string = "SR";
        } else if(data.percent < 30 && data.percent >= 10 ) {
            color = "#8800FC";
            this.per.string = "SSR";
        } else if(data.percent <= 10 ){
            color = "#D5561F";
            this.per.string = "UR";
        } else {
            this.per.string = "N";
        }
        if(data.type === 'boss' || data.type === 'company') {
            this.icon.node.active = true;
        } else {
            this.icon.node.active = false;
        }
        this.per.node.color = ccs.gf.getColor(color);
    }

}
