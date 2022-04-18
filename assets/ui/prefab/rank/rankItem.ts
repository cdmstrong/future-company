/*
 * @Descripttion: 
 * @version: 请写项目版本
 * @Author: @cdm
 * @Date: 2022-03-01 16:05:20
 * @LastEditors: @cdm
 * @LastEditTime: 2022-03-09 14:12:30
 * No pains no gains
 */

import { ccs } from "../../../script/util/services";
import componentExd from "../win/componentExd";

const {ccclass, property} = cc._decorator;

export interface rankType {
    rank: number,
    age: number,
    name: string,
    house: string,
}
@ccclass
export default class rankItem extends componentExd{

    @property(cc.Label)
    rank: cc.Label = null;

    @property(cc.Label)
    score: cc.Label = null;

    @property(cc.Label)
    level: cc.Label = null;

    @property(cc.Label)
    houseName: cc.Label = null;

    setData(data: rankType, rank: number) {
        this.rank.string = rank? (rank + 1 + ""): "未上榜";
        this.score.string = ccs.gf.getOmitNum(data.age);
        this.level.string = data.name;
        this.houseName.string = data.house;
    }
  
}
