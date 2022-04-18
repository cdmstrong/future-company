

import { ccs } from "../util/services";
import { WinBase } from "./WinBase";

const {ccclass, property} = cc._decorator;

@ccclass
export default class shopWin extends WinBase {

    start () {
        this.touchEndEventScale(this.nodes.music, () => {
            if(!cc.audioEngine.isMusicPlaying()) {
                cc.audioEngine.resumeMusic();
                ccs.winMgr.showWin("toast", {msg: `音乐开`});
            } else {
                cc.audioEngine.pauseMusic();
                ccs.winMgr.showWin("toast", {msg: `音乐关`});
            }
        });
        this.touchEndEventScale(this.nodes.exit, () => {
            ccs.winMgr.closeWin('gameWin');
            this._close();
            ccs.winMgr.showWin('gameStartWin');
        })
    }
    
    
}
