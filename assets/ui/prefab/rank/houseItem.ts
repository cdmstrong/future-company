/*
 * @Descripttion: 
 * @version: 请写项目版本
 * @Author: @cdm
 * @Date: 2022-03-08 19:23:39
 * @LastEditors: @cdm
 * @LastEditTime: 2022-03-23 20:24:54
 * No pains no gains
 */

import { game } from "../../../script/game/game";
import { houseType } from "../../../script/game/gameType";
import { ccs } from "../../../script/util/services";
import { TouchExtend } from "../../../script/util/TouchExd";
import componentExd from "../win/componentExd";

const {ccclass, property} = cc._decorator;

@ccclass
export default class houseItem extends componentExd{

    @property(cc.Label)
    shopName: cc.Label = null;

    @property(cc.RichText)
    desc: cc.RichText = null;

    @property(cc.Label)
    price: cc.Label = null;
    
    @property(cc.Label)
    firstPay: cc.Label = null;

    @property(cc.Label)
    monthPay: cc.Label = null;

    @property(cc.Label)
    month: cc.Label = null;

    @property(cc.Node)
    buy: cc.Node = null;

    @property(cc.Node)
    monthBuy: cc.Node = null;

    @property(cc.Node)
    buyAll: cc.Node = null;
    setData(data: houseType, rank: number) {
        this.shopName.string = data.name;
        this.desc.string = data.desc;
        this.price.string = "总价：" + ccs.gf.getOmitNum(data.price);
        this.firstPay.string ="首付：" +  ccs.gf.getOmitNum(data.payFirst);
        this.monthPay.string = "月付：" + ccs.gf.getOmitNum(data.monthPay);
       
        TouchExtend.touchEndScale(this.monthBuy, () => {
                ccs.winMgr.showWin('popAlert', {content: "恭喜，成功买到第一套房，房子将于1年后交房，你想要贷款的年限是？", cb: () => {
                    game.gamePlayer.info.house = data;
                    ccs.winMgr.showWin('monthPayWin');
                }});
        })
    }
    canBuy(money, cb?) {
        if(game.gamePlayer.info.money < money) {
            return ccs.winMgr.showWin('toast', {msg: "金钱不足"});
        }
        game.gamePlayer.payMoney(-money);
        if(cb) {
            cb();
        }
        ccs.mainEmitter.emit('upHouse');
    }
  
}
