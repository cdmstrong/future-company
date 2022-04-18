/*
 * @Descripttion: 
 * @version: 请写项目版本
 * @Author: @cdm
 * @Date: 2021-12-09 10:47:04
 * @LastEditors: @cdm
 * @LastEditTime: 2022-03-10 19:59:52
 * No pains no gains
 */

import { game } from "../../../script/game/game";
import { ccs } from "../../../script/util/services";
import { WinBase } from "../../../script/wins/WinBase";

const {ccclass, property} = cc._decorator;

@ccclass
export default class NewClass extends WinBase{
    @property(cc.AudioClip)
    music: cc.AudioClip = null;

    start () {
        // ccs.dataMgr.initJson();
        game.gamePlayer.init();
        game.gameCompany.init();
        ccs.netMgr._init();
        if(cc.sys.isNative) {
            // ccs.AD._init();
            // ccs.AD.loadVideoAd();
            // ccs.AD.showBannerAd();
        }
        
        this.touchEndEventScale(this.nodes.life, () => {
           ccs.saveMgr.clearGame();
           ccs.winMgr.showWin('gameWin');
        })
        this.touchEndEventScale(this.nodes.rank, () => {
            ccs.winMgr.showWin("rankWin")
        })
        this.touchEndEventScale(this.nodes.music, () => {
            if(!cc.audioEngine.isMusicPlaying()) {
                cc.audioEngine.resumeMusic();
                ccs.winMgr.showWin("toast", {msg: `音乐开`});
            } else {
                cc.audioEngine.pauseMusic();
                ccs.winMgr.showWin("toast", {msg: `音乐关`});
            }
        })
        cc.audioEngine.playMusic(this.music, true);
        game.gamePlayer.music = this.music;
        this.touchEndEventScale(this.nodes.continue, () => {
            ccs.saveMgr.loadGame(() => {
                ccs.winMgr.showWin('gameWin');
            });
        })
    }
    

    // update (dt) {}
}
