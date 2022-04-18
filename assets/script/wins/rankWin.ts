/*
 * @Descripttion: 
 * @version: 请写项目版本
 * @Author: @cdm
 * @Date: 2022-03-01 16:05:19
 * @LastEditors: @cdm
 * @LastEditTime: 2022-03-23 20:42:48
 * No pains no gains
 */


// Learn TypeScript:
//  - https://docs.cocos.com/creator/manual/en/scripting/typescript.html
// Learn Attribute:
//  - https://docs.cocos.com/creator/manual/en/scripting/reference/attributes.html
// Learn life-cycle callbacks:
//  - https://docs.cocos.com/creator/manual/en/scripting/life-cycle-callbacks.html

import rankItem, { rankType } from "../../ui/prefab/rank/rankItem";
import { game } from "../game/game";
import { rankItemType } from "../game/gameType";
import ListView from "../util/ListView/listView";
import { ListViewAdapter } from "../util/ListView/ListViewAdapter";
import { ccs } from "../util/services";
import { WinBase } from "./WinBase";

const {ccclass, property} = cc._decorator;

@ccclass
export default class NewClass extends WinBase {

    @property(ListView)
    list: ListView = null;

    rankList: rankItemType[] = null;
    type: string = 'age';
    myRankData = null;

    upList: rankItemType[] = null;
    // myInfo = null;

    @property(rankItem)
    myInfo: rankItem = null;

    start () {
        
        ccs.netMgr._init();
        ccs.winMgr.showWin('loading');
        this.scheduleOnce(() => {
            this.getRank();
        }, 1)
        this.touchEndEventScale(this.nodes.house, () => {
            this.type = 'house';
            this.getRank();
        })
        this.touchEndEventScale(this.nodes.age, () => {
            this.type = 'age';
            this.getRank();
        })
    }
    _closeFuncCallback(): void {
        if(game.gamePlayer.gameOver) {
            game.gameCompany.init();
            game.gamePlayer.init();
            ccs.winMgr.closeWin('gameWin');
            ccs.winMgr.showWin('gameStartWin');
        }
    }
    sortList(sortId: string) {
        this.upList.sort((a: rankItemType, b: rankItemType) => {
            return  b[sortId] - a[sortId];
        })
    }
    getRank() {
        ccs.netMgr._callCloud("getRank", {
            action: "getRank",
            params: {type: this.type}
        },
        (res) => {
            if(res.data && res.data.length > 0) {
                this.upList = res.data;
                this.list.updateItems(this.upList.slice(0, 20));
                this.myRankData = this.upList.findIndex(val => val.id === game.gamePlayer.info.id);
                this.setMyRank();
            }
        })
    }
    setMyRank() {
        this.myInfo.setData({
            age: game.gamePlayer.info.age,
            name: game.gamePlayer.info.playerName,
            house: ccs.gf.getOmitNum(game.gamePlayer.info.house.price),
            rank: 1,
        },
        this.myRankData
        )
    }
    upRank() {
        game.gamePlayer.upRank(this.getRank);
    }
    onCell(node: cc.Node, idx: number, data: rankType) {
        node.getComponent(rankItem).setData(data, idx);
    }
}
