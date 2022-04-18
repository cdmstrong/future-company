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
import { adClass } from "../../../script/util/ad";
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
export default class shopItem extends componentExd{

    @property(cc.Label)
    shopName: cc.Label = null;

    @property(cc.RichText)
    desc: cc.RichText = null;

    @property(cc.Label)
    price: cc.Label = null;
    
    @property(cc.Node)
    buy: cc.Node = null;

    setData(data: any, rank: number) {
        this.shopName.string = data.name;
        this.desc.string = data.desc;
        TouchExtend.touchEndScale(this.buy, () => {
            if(data.buy) return;
            ccs.AD.showAd(() => {
                if(data.id === 'live') {
                    for(let key in data.effect) {
                        game.gamePlayer.info[key] += data.effect[key];
                    }
                } else if(data.id === 'time') {
                    game.gamePlayer.info.timeSpeed *= data.effect['time'];
                }else {
                    game.gamePlayer.randomSkill();
                }
                ccs.winMgr.closeWin('shopWin');
            })
        })
    }
  
}
