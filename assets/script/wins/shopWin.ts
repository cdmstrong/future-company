/*
 * @Descripttion: 
 * @version: 请写项目版本
 * @Author: @cdm
 * @Date: 2022-03-08 19:53:26
 * @LastEditors: @cdm
 * @LastEditTime: 2022-03-08 19:55:36
 * No pains no gains
 */

// Learn TypeScript:
//  - https://docs.cocos.com/creator/manual/en/scripting/typescript.html
// Learn Attribute:
//  - https://docs.cocos.com/creator/manual/en/scripting/reference/attributes.html
// Learn life-cycle callbacks:
//  - https://docs.cocos.com/creator/manual/en/scripting/life-cycle-callbacks.html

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
export default class shopWin extends WinBase {

    @property(ListView)
    list: ListView = null;

    start () {
        
        this.list.updateItems(game.gamePlayer.ads);
    }
    
    onCell(node: cc.Node, idx: number, data: any) {
        node.getComponent(shopItem).setData(data, idx);
        
    }
}
