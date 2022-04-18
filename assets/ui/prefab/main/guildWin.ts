/*
 * @Descripttion: 
 * @version: 请写项目版本
 * @Author: @cdm
 * @Date: 2022-03-10 20:18:21
 * @LastEditors: @cdm
 * @LastEditTime: 2022-03-14 16:00:15
 * No pains no gains
 */
// Learn TypeScript:
//  - https://docs.cocos.com/creator/manual/en/scripting/typescript.html
// Learn Attribute:
//  - https://docs.cocos.com/creator/manual/en/scripting/reference/attributes.html
// Learn life-cycle callbacks:
//  - https://docs.cocos.com/creator/manual/en/scripting/life-cycle-callbacks.html

import { WinBase } from "../../../script/wins/WinBase";
import heroItem from "./heroItem";

const {ccclass, property} = cc._decorator;

const guildData = [
    {name: "个人信息", content: "查看个人信息，包含年龄财产信息", x: 0, y: 561.038, sizeX: 720, sizeY: 135},
    {name: "产业基地", content: "你所投资的产业会出现在这里，当生产进度完成后可以获取收益，你可以运用知识使他运转的更快", x: -161.741, y: 140.334, sizeX: 345, sizeY: 628},
    {name: "个人信息", content: "这里显示了关于你的身体信息，你需要时刻关注，保持在正常的范围内，你还可以查看天赋等详细信息", x: 164.561, y: 181.448, sizeX: 345, sizeY: 628},
    {name: "天赋异禀", content: "点击天赋可查看当前等级和天赋效果", x: 164.561, y: 353, sizeX: 345, sizeY: 58},
    {name: "结清贷款", content: "点击房产可以结清贷款", x: 164.561, y: 403, sizeX: 345, sizeY: 58},
    {name: "抽卡商人", content: "你可以点击这里购买卡片，获得相应的效果，每种卡片刷出的概率不同，每个月将会刷新，注意使用卡片需要的条件", x: 11, y: -336, sizeX: 699, sizeY: 347},
    {name: "购买资产", content: "你可以点击这里购买相应的资产，房贷也需要在这里进行偿还", x: 0, y: -581.336, sizeX: 699, sizeY: 120},
    {name: "开始闯荡", content: "教程结束，你可以尽情享受社会的美好（毒打）了", x: 0, y: 0, sizeX: 0, sizeY: 0},


];
@ccclass
export default class guildWin extends WinBase {

    @property(cc.Node)
    guild: cc.Node = null;
    
    @property(heroItem)
    tips: heroItem = null;
    
    guildIdx = 0;
    start () {
        this.setGuild();
        this.touchEndEventScale(this.nodes.continue, () => {
            this.setGuild();
        })
    }
    setGuild() {
        if(this.guildIdx ===  2) {
            this.nodes.btn_close.position = cc.v3(260.591, -404.179);
            this.nodes.continue.position = cc.v3(260.591, -474.063);
        } else {
            this.nodes.btn_close.position = cc.v3(245.243, 57);
            this.nodes.continue.position = cc.v3(244.749, -79);
        }
        if(this.guildIdx === 5) {
            this.nodes.tips.position = cc.v3(-148, 25.273);
        } else {
            this.nodes.tips.position = cc.v3(-148, -299.967);
        }
        let obj = guildData[this.guildIdx];
        this.tips.attrName.string = obj.name;
        this.tips.desc.string = obj.content;
        this.guild.width = obj.sizeX;
        this.guild.height = obj.sizeY;
        this.guild.x = obj.x;
        this.guild.y = obj.y;
        this.guild.children[0].x = -obj.x;
        this.guild.children[0].y = -obj.y;
        this.guildIdx ++ ;
        if(this.guildIdx > guildData.length - 1) this._close();
    }
    _closeFuncCallback() {
        cc.director.resume();
    }
    // update (dt) {}
}
