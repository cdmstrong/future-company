/*
 * @Descripttion: 
 * @version: 请写项目版本
 * @Author: @cdm
 * @Date: 2022-03-02 15:03:35
 * @LastEditors: @cdm
 * @LastEditTime: 2022-03-23 21:00:52
 * No pains no gains
 */
// Learn TypeScript:
//  - https://docs.cocos.com/creator/manual/en/scripting/typescript.html
// Learn Attribute:
//  - https://docs.cocos.com/creator/manual/en/scripting/reference/attributes.html
// Learn life-cycle callbacks:
//  - https://docs.cocos.com/creator/manual/en/scripting/life-cycle-callbacks.html

import { game } from "../../../script/game/game";
import { ccs } from "../../../script/util/services";
import componentExd from "../win/componentExd";

const {ccclass, property} = cc._decorator;

@ccclass
export default class heroInfo extends componentExd {

    @property(cc.ProgressBar)
    pro: cc.ProgressBar = null;

    @property(cc.Label)
    userName: cc.Label = null;

    @property(cc.Label)
    power: cc.Label = null;

    @property(cc.Label)
    day: cc.Label = null;

    @property(cc.Label)
    obt: cc.Label = null;
    
    @property(cc.Label)
    monthPay: cc.Label = null;

    @property(cc.Label)
    monthIncome: cc.Label = null;
    
    @property(cc.Label)
    money: cc.Label = null;

    @property(cc.Label)
    age: cc.Label = null;

    @property(cc.Node)
    disease: cc.Node = null;

    timer = 0;

    start () {
        this.upInfo();
        this.registerEvent('calTime', () => {
            this.calTime();
        })
    }
    setPower() {
        cc.Tween.stopAllByTarget(this.pro);
        cc.tween(this.pro)
        .to(0.5, {progress: game.gamePlayer.info.power/300})
        .call(() => {
            this.power.string = `体力：${game.gamePlayer.info.power}/300`
            if(game.gamePlayer.info.power <= 30) {
                this.power.node.color = ccs.gf.getColor("#A23030");
           } else {
                this.power.node.color = ccs.gf.getColor("#322C2C");
           }
        })
        .start();
    }
    upInfo() {
            this.addTime();
            this.setPower();
            this.userName.string = game.gamePlayer.info.playerName;
            this.calTime();
            this.age.string = game.gamePlayer.info.age + "岁";
            this.monthIncome.string = ccs.gf.getOmitNum(game.gamePlayer.info.monthIncome);
            this.monthPay.string = ccs.gf.getOmitNum(game.gamePlayer.info.monthPay);
            this.money.string = ccs.gf.getOmitNum(game.gamePlayer.info.money);
    }
    calTime() {
        let day = 31,time = game.gamePlayer.time;
        if(time.year < 2) {
            day = (12 * (2 - time.year) - time.month) * 30;
        }
        this.day.string = day - game.gamePlayer.time.day + '日';
        this.obt.string = "逾期：" + game.gamePlayer.info.overTime + "日";
        if(game.gamePlayer.info.overTime > 0) {
            this.obt.node.active = true;
        } else {
            this.obt.node.active = false;
        }   
    }
    addTime() {
        if(game.gamePlayer.info.illness) {
            this.disease.active = true;
            cc.tween(this.disease)
            .to(0.5, {opacity: 0}, {easing: "sineOutIn"})
            .to(0.5, {opacity: 255}, {easing: "sineOutIn"})
            .call(() => {
                cc.Tween.stopAllByTarget(this.disease);
                this.addTime();
            })
            .start();
        } else {
            cc.Tween.stopAllByTarget(this.disease);
            this.disease.active = false;
        }
    }
    setMoney() {
        this.monthIncome.string = ccs.gf.getOmitNum(game.gamePlayer.info.monthIncome);
        this.monthPay.string = ccs.gf.getOmitNum(game.gamePlayer.info.monthPay);
        this.money.string = ccs.gf.getOmitNum(game.gamePlayer.info.money);
    }
}
