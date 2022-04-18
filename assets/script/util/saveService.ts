/*
 * @Descripttion: 
 * @version: 请写项目版本
 * @Author: @cdm
 * @Date: 2022-03-01 16:05:19
 * @LastEditors: @cdm
 * @LastEditTime: 2022-03-14 11:18:08
 * No pains no gains
 */
//游戏的管理类
import { game } from "../game/game";
import { ccs } from "./services";

export class gameService {

    saveState: boolean = false; //存档状态
    music = null;
    constructor() {
        if(ccs.gf.getLocalData("info")){
            this.saveState = true;
        }
    }
    //播放音乐
    changeMusic() {
        cc.log(cc.audioEngine.isMusicPlaying());
        if(!cc.audioEngine.isMusicPlaying()) {
            cc.audioEngine.resumeMusic();
            ccs.winMgr.showWin("toast", {msg: `音乐开`});
        } else {
            cc.audioEngine.pauseMusic();
            ccs.winMgr.showWin("toast", {msg: `音乐关`});
        }
    }
    loadGame(cb?: Function) {
        if(this.saveState) {
            //读取游戏进度
            //修改游戏的工作配置文件
            this.loadPlayer();
            ccs.winMgr.showWin("toast", { msg: "读取成功" });
            if(cb) {
                cb();
            }
        } else {
            ccs.winMgr.showWin("toast", { msg: "没有存档" });
        }
    }
    loadPlayer() {
        game.gamePlayer.info = ccs.gf.getLocalData('info');
        game.gamePlayer.time = ccs.gf.getLocalData('time');
        game.gameCompany.myCompany = ccs.gf.getLocalData('company');
        game.gamePlayer.ads = ccs.gf.getLocalData('ads');

    }
    saveGame(cb?: Function) {
        this.saveState = true;
        ccs.gf.saveData("info", game.gamePlayer.info);
        ccs.gf.saveData("time", game.gamePlayer.time);
        ccs.gf.saveData("company", game.gameCompany.myCompany);
        ccs.gf.saveData("ads", game.gamePlayer.ads);
        //背包数据
        // ccs.winMgr.showWin("toast", { msg: "保存成功" });
        if(cb) {
            cb();
        }
    }
    clearGame() {
        this.saveState = false;
        ccs.gf.clearData();
    }
    initGame() {
        this.clearGame();
        game.gamePlayer.info = ccs.gf.getLocalData('info');
        game.gamePlayer.time = ccs.gf.getLocalData('time');
    }

}