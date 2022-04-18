/*
 * @Descripttion: 
 * @version: 请写项目版本
 * @Author: @cdm
 * @Date: 2022-03-08 19:53:26
 * @LastEditors: @cdm
 * @LastEditTime: 2022-03-09 14:24:48
 * No pains no gains
 */

// Learn TypeScript:
//  - https://docs.cocos.com/creator/manual/en/scripting/typescript.html
// Learn Attribute:
//  - https://docs.cocos.com/creator/manual/en/scripting/reference/attributes.html
// Learn life-cycle callbacks:
//  - https://docs.cocos.com/creator/manual/en/scripting/life-cycle-callbacks.html

import houseItem from "../../ui/prefab/rank/houseItem";
import { game } from "../game/game";

import { houseType } from "../game/gameType";
import ListView from "../util/ListView/listView";
import { ccs } from "../util/services";
import { WinBase } from "./WinBase";

const {ccclass, property} = cc._decorator;

@ccclass
export default class monthPayWin extends WinBase {

    // @ts-ignore
    start () {
       this.touchEndEventScale(this.nodes.one, () => {
           ccs.winMgr.showWin('popAlert', {content: "是否选择10年按揭，每月还贷" + ccs.gf.getOmitNum(game.gamePlayer.info.house.ten), cb: () => {
               game.gamePlayer.fixMonthPay(10, game.gamePlayer.info.house.ten);
               ccs.winMgr.showWin('gameWin');
               ccs.winMgr.closeWin('houseWin');
               this._close();
           }})
       })
       this.touchEndEventScale(this.nodes.two, () => {
            ccs.winMgr.showWin('popAlert', {content: "是否选择20年按揭，每月还贷" + ccs.gf.getOmitNum(game.gamePlayer.info.house.twenty), cb: () => {
                game.gamePlayer.fixMonthPay(10, game.gamePlayer.info.house.twenty);
                ccs.winMgr.showWin('gameWin');
                ccs.winMgr.closeWin('houseWin');
                this._close();
            }})
        })
        this.touchEndEventScale(this.nodes.three, () => {
            ccs.winMgr.showWin('popAlert', {content: "是否选择30年按揭，每月还贷" + ccs.gf.getOmitNum(game.gamePlayer.info.house.monthPay), cb: () => {
                game.gamePlayer.fixMonthPay(10, game.gamePlayer.info.house.monthPay);
                ccs.winMgr.showWin('gameWin');
                ccs.winMgr.closeWin('houseWin');
                this._close();
            }})
        })
        this.touchEndEventScale(this.nodes.reChoose, () => {
            this._close();
            game.gamePlayer.info.house = null;
        })
    }
    
    
}
