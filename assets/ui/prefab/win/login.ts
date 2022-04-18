/*
 * @Descripttion: 
 * @version: 请写项目版本
 * @Author: @cdm
 * @Date: 2022-03-01 16:05:20
 * @LastEditors: @cdm
 * @LastEditTime: 2022-03-03 15:16:20
 * No pains no gains
 */

import { game } from "../../../script/game/game";
import { ccs } from "../../../script/util/services";
import { WinBase } from "../../../script/wins/WinBase";

const {ccclass, property} = cc._decorator;

@ccclass
export default class NewClass extends WinBase{
    
    start () {
        ccs.dataMgr.initJson();
        ccs.winMgr.showWin("gameStartWin")
    }
    

    // update (dt) {}
}
