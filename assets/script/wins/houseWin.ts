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
import rankItem, { rankType } from "../../ui/prefab/rank/rankItem";
import shopItem from "../../ui/prefab/rank/shopItem";
import { game } from "../game/game";
import { houseType, rankItemType } from "../game/gameType";
import ListView from "../util/ListView/listView";
import { ListViewAdapter } from "../util/ListView/ListViewAdapter";
import { ccs } from "../util/services";
import { WinBase } from "./WinBase";

const {ccclass, property} = cc._decorator;

@ccclass
export default class shopWin extends WinBase {

    @property(ListView)
    list: ListView = null;
    moneyArr = [
        {
            min: 0, max:100
        },
        {
            min: 100, max:200
        },
        {
            min: 200, max:300
        },
        {
            min: 300, max:500
        },
        {
            min: 500, max:1000
        },
        {
            min: 1000, max:999999999
        },
    ]
    // @ts-ignore
    houseList: houseType = [];
    start () {
        ccs.winMgr.showWin('popInput');
        this.registerEvent('help', () => {
            ccs.winMgr.showWin('popAlert', {cancelText: "买", content: "欢迎来到未来城地产中心，您相貌非凡，气宇轩昂，一看就不是普通人，需要买房吗？", title: "销售小姐", onClose: () => {
                this.scheduleOnce(() => {
                    ccs.winMgr.showWin('popAlert', {cancelText: "买",content: "是的，我们想要挑选一套心仪的房子，作为我们在大城市的第一套房，还请介绍下房产的情况", title: '你妈妈', onClose: () => {
                        this.scheduleOnce(() => {
                            ccs.winMgr.showWin('popAlert', {cancelText: "豪横",content: "好的，以下是我们的房产信息，根据您的预算，也有不同的价格和选择，不知道您的预算是？",title: "预算多少？", onClose: () => {
                                this.showHouse(false);
                            }})
                        })
                    }})
                }, 0.3);
    
            }})
        })
        this.registerEvent('upHouse', this.upHouse.bind(this));
        this.upHouse();
       
        this.nodes.money.children.forEach((val, idx) => {
            this.touchEndEventScale(val, () => {
                this.houseList = ccs.dataMgr.getJsonData('house').filter(val => val.price >= (this.moneyArr[idx].min * 10000) && val.price < (this.moneyArr[idx].max * 10000))
                this.upHouse();
                this.showHouse(true);
            })
        })
        this.touchEndEventScale(this.nodes.reChoose, () => {
            this.showHouse(false);
        })
    }
    showHouse(house) {
        this.nodes.house.active = house;
        this.nodes.money.active = !house;
        this.nodes.info.getComponent(cc.Label).string = house? "房产中心": "选择你要购买的房子？";
    }
    upHouse() {
        // @ts-ignore
        this.list.updateItems(this.houseList);
    }
    
    onCell(node: cc.Node, idx: number, data: any) {
        node.getComponent(houseItem).setData(data, idx);
        
    }
}
