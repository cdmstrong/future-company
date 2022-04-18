export class TweenEx {
    static _pRandom = null;
    static _tempPos = cc.v2(0, 0);
    static _actionTag:number = 1;

    // 放大缩小提示动画
    static scaleInAndOutAction(node:cc.Node, isPlay:boolean = false, scale:number = 0, time:number = 0.5, scaleIn:number = 0.9, scaleOut: number = 1) {
        cc.Tween.stopAllByTarget(node);
        if(isPlay) {
            scale = scale || node.scaleX;
            return cc.tween(node).to(time, {scale: scale * scaleIn}).to(time, {scale: scale * scaleOut}).union().repeatForever().start();
        } else {
            node.scale = scale;
        }
    }

    static redTipAction(node: cc.Node, isPlay:boolean = false) {
        let nodeAny = node as any;
        if(!!nodeAny.__isRedTip != isPlay) {
            nodeAny.__isRedTip = isPlay;
            cc.Tween.stopAllByTarget(node);
            if(isPlay) {
                node.active = true;
                // 渐变动作
                node.opacity = 0;
                cc.tween(node).show().to(1, {opacity: 255}).call(()=>{
                    cc.tween(node).to(0.8, {opacity: 0}, {easing: 'sineIn'}).to(0.8, {opacity: 255}, {easing: 'sineOut'}).union().repeatForever().start();
                }).start();
            } else {
                cc.tween(node).to(1, {opacity: 0}).hide().start();
            }
            return true;
        }

        return false;
    }

    static flashAction(node: cc.Node, time:number, opacity:number = 0) {
        cc.Tween.stopAllByTarget(node);
        node.opacity = 255;
        return cc.tween(node).to(time, {opacity: opacity}, {easing: ()=>{cc.easeIn(2)}}).to(time, {opacity: 255}, {easing: ()=>{cc.easeOut(2)}}).union().repeatForever().start();
    }

    static circleAction(node: cc.Node, time:number) {
        cc.Tween.stopAllByTarget(node);
        node.angle = 0;
        return cc.tween(node).by(time, {angle: 180}).repeatForever().start();
    }

    static sineOutMove(node: cc.Node, time:number = 0.3, x?:number, y?:number) {
        let tag = this._stopByTag(node, 'sineOutMove');
        let partial:any = {};
        if(x != undefined && x != undefined) {
            partial.x = x;
        }
        if(y != undefined && y != undefined) { 
            partial.y = y;
        }
        return cc.tween(node).tag(tag).to(time, partial, {easing: 'sineOut'}).start();
    }

    static sineInMove(node: cc.Node, time:number = 0.3, x?:number, y?:number, func?:Function, target?:object) {
        let tag = this._stopByTag(node, 'sineInMove');
        let partial:any = {};
        if(x != undefined && x != undefined) {
            partial.x = x;
        }
        if(y != undefined && y != undefined) {
            partial.y = y;
        }
        let tween = cc.tween(node).tag(tag).to(time, partial, {easing: 'sineIn'});
        if(func) {
            tween.call(func, target);
        }
        return tween.start();
    }

    static delaySineInMove(node: cc.Node, delay:number = 0.1, time:number = 0.3, x?:number, y?:number) {
        let tag = this._stopByTag(node, 'delaySineInMove');
        let partial:any = {};
        if(x != undefined && x != undefined) {
            partial.x = x;
        }
        if(y != undefined && y != undefined) {
            partial.y = y;
        }
        return cc.tween(node).tag(tag).delay(delay).to(time, partial, {easing: 'sineIn'}).start();
    }

    static sineFadeIn(node: cc.Node, time: number = 0.3) {
        let tag = this._stopByTag(node, 'sineFadeIn');
        node.opacity = 0;
        return cc.tween(node).tag(tag).to(time, {opacity: 255}, {easing: 'sineIn'}).start();
    }

    static delaySineFadeIn(node: cc.Node, delay:number = 0.1, time: number = 0.3) {
        let tag = this._stopByTag(node, 'delaySineFadeIn');
        node.opacity = 0;
        return cc.tween(node).tag(tag).delay(delay).to(time, {opacity: 255}, {easing: 'sineIn'}).start();
    }

    static sineInScale(node: cc.Node, time: number = 0.3, scale:number = 1, initScale:number = 0.1) {
        let tag = this._stopByTag(node, 'sineInScale');
        node.scale = initScale;
        return cc.tween(node).tag(tag).to(time, {scale: scale}, {easing: 'sineIn'}).start();
    }

    static delaySineInAngle(node: cc.Node, delay:number = 0.3, time: number = 0.3, angle:number = 0, initAngle?:number) {
        let tag = this._stopByTag(node, 'delaySineInAngle');
        if(initAngle != undefined) {
            node.angle = initAngle;
        }
        return cc.tween(node).tag(tag).delay(delay).to(time, {angle: angle}, {easing: 'sineIn'}).start();
    }

    static tabBackInOut(node: cc.Node, y:number) {
        node.opacity = 0;
        return cc.tween(node).parallel(
            cc.tween(node).to(0.1, {opacity: 255}, {easing: 'sineIn'}),
            cc.tween(node).to(0.4, {y: y}, {easing:'backInOut'})
        ).start();
    }

    private static _stopByTag(node: cc.Node, actionName: string) {
        let key = '__' + actionName + 'Tag';
        let tNode = node as any;
        if(tNode[key]) {
            cc.Tween.stopAllByTag(tNode[key]);
        } else {
            tNode[key] = this._actionTag;
            this._actionTag++;
        }
        return tNode[key];
    }
}