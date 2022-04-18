require('../AnyThinkAds/ATJSSDK');
require("../AnyThinkAds/ATRewardedVideoJSSDK") 
require("./AnyThinkAds/ATBannerJSSDK"); 

export class adClass {
    debugMode: boolean = false;//广告调试模式
    appId: string = "a6242cdcf3b2dd"//"a6098dcc2b65d5";  
    appkey: string = "f0b22d9a956154f3d71568d05d015fda"//'f0b22d9a956154f3d71568d05d015fda';
    placementID: string = "b6242cde825170"//"b60cd3c15b2923"; //视频广告位id
    sceneVideoId: string = "f6243e1a974741";
    alreadyInit: boolean =  false;
    placementBannerID: string = "b6103cef679220";


    _init() {
        if(cc.sys.isNative){
            if(this.alreadyInit) return ; //初始化过的化直接返回
            ATJSSDK.setLogDebug(this.debugMode);
            ATJSSDK.initSDK(this.appId, this.appkey);
            ATRewardedVideoJSSDK.setAdListener(this);
            this.loadVideoAd();  
            this.loadBannerAd();
            this.alreadyInit = true;
        }
    }
    loadVideoAd() {
        ATRewardedVideoJSSDK.loadRewardedVideo(this.placementID, {});
       
    }

    showAd(cb) {
        // ATRewardedVideoJSSDK.showAd(this.placementID());
        
        if(!this.checkReady) {
            this.loadVideoAd();
        }
        ATRewardedVideoJSSDK.showAdInScenario(this.placementID, this.sceneVideoId);
        this.callback = cb;
    }
    
    checkReady() {
        ATJSSDK.printLog("AnyThinkRewardedVideoDemo::checkReady()   " + (ATRewardedVideoJSSDK.hasAdReady(this.placementID) ? true : false));

        var adStatusInfo = ATRewardedVideoJSSDK.checkAdStatus(this.placementID);
        ATJSSDK.printLog("AnyThinkRewardedVideoDemo::checkAdStatus()   " + adStatusInfo);
        return ATRewardedVideoJSSDK.hasAdReady(this.placementID) ? true : false;
    }
    onRewardedVideoAdLoaded(id) {
        ATJSSDK.printLog("AnyThinkRewardedVideoDemo::onRewardedVideoAdLoaded(" + id + ")");
    }
    //广告加载失败
    onRewardedVideoAdFailed(placementId, errorInfo) {
      ATJSSDK.printLog("AnyThinkRewardedVideoDemo::onRewardedVideoAdFailed(" + placementId + ", " + errorInfo + ")");
    }
    //广告开始播放
    onRewardedVideoAdPlayStart(placementId, callbackInfo) {
       ATJSSDK.printLog("AnyThinkRewardedVideoDemo::onRewardedVideoAdPlayStart(" + placementId + ", " + callbackInfo + ")");
    }
    //广告播放结束
    onRewardedVideoAdPlayEnd(placementId, callbackInfo) {
        ATJSSDK.printLog("AnyThinkRewardedVideoDemo::onRewardedVideoAdPlayEnd(" + placementId + ", " + callbackInfo + ")");
    }
    //广告播放失败
    onRewardedVideoAdPlayFailed(placementId, errorInfo, callbackInfo) {
        ATJSSDK.printLog("AnyThinkRewardedVideoDemo::onRewardedVideoAdPlayFailed(" + placementId + ", " + errorInfo + ", " + callbackInfo + ")");
    }
    //广告被关闭
    onRewardedVideoAdClosed(placementId, callbackInfo) {
        this.loadVideoAd();
    }
    //广告被点击
    onRewardedVideoAdPlayClicked(placementId, callbackInfo) {
        ATJSSDK.printLog("AnyThinkRewardedVideoDemo::onRewardedVideoAdPlayClicked(" + placementId + ", " + callbackInfo + ")");
    }
    //激励成功，开发者可在此回调中下发奖励，一般先于onRewardedVideoAdClosed回调，服务器激励则不一定
    onReward(placementId, callbackInfo) {
        // this.callback.call(this, callbackInfo);
        this.callback(callbackInfo);
        cc.log('播放完成')
        // this.cb(callbackInfo);
        ATJSSDK.printLog("AnyThinkRewardedVideoDemo::onReward(" + placementId + ", " + callbackInfo + ")");
    }
    callback(callbackInfo: any) {
        
    }
    loadBannerAd() {
        // ATRewardedVideoJSSDK.showAd(this.placementID());
        
        var setting = {};
        setting[ATBannerJSSDK.kATBannerAdLoadingExtraBannerAdSizeStruct] = ATBannerJSSDK.createLoadAdSize(cc.view.getFrameSize().width, 150);
        ATBannerJSSDK.loadBanner(this.placementBannerID, setting);
    }
    checkBannerCache() {
        return ATBannerJSSDK.hasAdReady(this.placementBannerID);
    }
    showBannerAd() {
        if(!this.checkBannerCache) {
            this.loadBannerAd();
        }
        //展示广告
        ATBannerJSSDK.showAdInPosition(this.placementBannerID, ATBannerJSSDK.kATBannerAdShowingPositionTop);
    }
}