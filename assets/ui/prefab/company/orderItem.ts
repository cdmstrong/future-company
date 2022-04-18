/*
 * @Descripttion: 
 * @version: 请写项目版本
 * @Author: @cdm
 * @Date: 2022-03-08 19:23:39
 * @LastEditors: @cdm
 * @LastEditTime: 2022-03-08 19:56:08
 * No pains no gains
 */

import { game } from "../../../script/game/game";
import { orderType } from "../../../script/game/gameType";
import { ccs } from "../../../script/util/services";
import { TouchExtend } from "../../../script/util/TouchExd";
import componentExd from "../win/componentExd";

const {ccclass, property} = cc._decorator;

export interface rankType {
    rank: number,
    score: number,
    level: number
}
@ccclass
export default class orderItem extends componentExd {

    @property(cc.Label)
    shopName: cc.Label = null;

    @property(cc.Label)
    count: cc.Label = null;

    @property(cc.Label)
    price: cc.Label = null;
    
    @property(cc.Label)
    time: cc.Label = null;

    @property(cc.Label)
    money: cc.Label = null;

    @property(cc.Node)
    buy: cc.Node = null;

    setData(comId: number, data: orderType, rank: number) {
        
        this.shopName.string = data.name;
        this.count.string = ccs.gf.getOmitNum(data.count);
        this.price.string = ccs.gf.getOmitNum(data.price);
        this.money.string = data.finish? ccs.gf.getOmitNum(data.delayTime): "未知";
        this.time.string = data.time + '天';
        TouchExtend.touchEndScale(this.buy, () => {
            if(data.finish) {
                return ccs.winMgr.showWin('toast', {msg: "商品已交货，等待尾款即可"});
            }
            game.gameCompany.takeOrder(comId, data, rank);
            ccs.winMgr.closeWin('orderWin');
            ccs.mainEmitter.emit('reOrder');
        })
    }
  
}
