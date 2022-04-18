/*
 * @Descripttion: 
 * @version: 请写项目版本
 * @Author: @cdm
 * @Date: 2021-12-16 17:20:26
 * @LastEditors: @cdm
 * @LastEditTime: 2022-03-09 10:20:54
 * No pains no gains
 */
import { dataServices } from "./dataService";
import { ResourceServices } from "./ResourceService";
import { prefabServices } from "../res/resourceMgr";
import { winClass } from "./winServices";
import { gameService } from "./saveService";
import { network } from "./network";
import { GlobalFunc } from "./Func";
import { adClass } from "./ad";
import { spriteClass } from "./SpritExd";
import { TouchExtend } from "./TouchExd";



export namespace ccs {

    export const prefabMgr = new prefabServices();
    export const dataMgr = new dataServices(); //管理游戏的配置数据
    export const resMgr = new ResourceServices(); //资源事件
    export const gf = new GlobalFunc(); //全局方法
    export const winMgr = new winClass(); //窗口管理
    export const saveMgr = new gameService(); //游戏保存
    export const netMgr = new network(); //云服务
    export const touchEx = new TouchExtend();  //触摸的扩展类
    
    export const AD = new adClass();// 广告
    export const spriteExd = new spriteClass(); //图片扩展类
    // 布局
    export const LayoutType = cc.Enum({
        Horizontal: 0,
        Vertical: 1
    });
    export const mainEmitter = new cc.Node();
}