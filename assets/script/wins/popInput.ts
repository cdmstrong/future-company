/*
 * @Descripttion: 
 * @version: 请写项目版本
 * @Author: @cdm
 * @Date: 2021-12-16 17:20:27
 * @LastEditors: @cdm
 * @LastEditTime: 2022-03-24 10:36:05
 * No pains no gains
 */
// Learn TypeScript:
//  - https://docs.cocos.com/creator/manual/en/scripting/typescript.html
// Learn Attribute:
//  - https://docs.cocos.com/creator/manual/en/scripting/reference/attributes.html
// Learn life-cycle callbacks:
//  - https://docs.cocos.com/creator/manual/en/scripting/life-cycle-callbacks.html

import { game } from "../game/game";
import { ccs } from "../util/services";
import { WinBase } from "./WinBase";

const {ccclass, property} = cc._decorator;
//通用弹窗
@ccclass
export default class popInput extends WinBase {

    @property(cc.Label)
    title: cc.Label = null;

    @property(cc.EditBox)
    content: cc.EditBox = null;

    @property(cc.Label)
    ensureText: cc.Label = null;

    @property(cc.Label)
    cancelText: cc.Label = null;
    familyNames = new Array(
        "赵", "钱", "孙", "李", "周", "吴", "郑", "王", "冯", "陈", 
        "褚", "卫", "蒋", "沈", "韩", "杨", "朱", "秦", "尤", "许",
        "何", "吕", "施", "张", "孔", "曹", "严", "华", "金", "魏", 
        "陶", "姜", "戚", "谢", "邹", "喻", "柏", "水", "窦", "章",
        "云", "苏", "潘", "葛", "奚", "范", "彭", "郎", "鲁", "韦", 
        "昌", "马", "苗", "凤", "花", "方", "俞", "任", "袁", "柳",
        "酆", "鲍", "史", "唐", "费", "廉", "岑", "薛", "雷", "贺", 
        "倪", "汤", "滕", "殷", "罗", "毕", "郝", "邬", "安", "常",
        "乐", "于", "时", "傅", "皮", "卞", "齐", "康", "伍", "余", 
        "元", "卜", "顾", "孟", "平", "黄", "和", "穆", "萧", "尹"
        );
    givenNames = new Array(
        "子璇", "淼", "国栋", "夫子", "瑞堂", "甜", "敏", "尚", "国贤", "贺祥", "晨涛", 
        "昊轩", "易轩", "益辰", "益帆", "益冉", "瑾春", "瑾昆", "春齐", "杨", "文昊", 
        "东东", "雄霖", "浩晨", "熙涵", "溶溶", "冰枫", "欣欣", "宜豪", "欣慧", "建政", 
        "美欣", "淑慧", "文轩", "文杰", "欣源", "忠林", "榕润", "欣汝", "慧嘉", "新建", 
        "建林", "亦菲", "林", "冰洁", "佳欣", "涵涵", "禹辰", "淳美", "泽惠", "伟洋", 
        "涵越", "润丽", "翔", "淑华", "晶莹", "凌晶", "苒溪", "雨涵", "嘉怡", "佳毅", 
        "子辰", "佳琪", "紫轩", "瑞辰", "昕蕊", "萌", "明远", "欣宜", "泽远", "欣怡", 
        "佳怡", "佳惠", "晨茜", "晨璐", "运昊", "汝鑫", "淑君", "晶滢", "润莎", "榕汕", 
        "佳钰", "佳玉", "晓庆", "一鸣", "语晨", "添池", "添昊", "雨泽", "雅晗", "雅涵", 
        "清妍", "诗悦", "嘉乐", "晨涵", "天赫", "玥傲", "佳昊", "天昊", "萌萌", "若萌"
        );
    start () {
        this.content.placeholder = game.gamePlayer.info.playerName;
        if(this._args.ensureText){
            this.ensureText.string = this._args.ensureText;
        }
        if(this._args.cancelText) {
            this.cancelText.string = this._args.cancelText;
        }
        
        this.touchEndEventScale(this.nodes.ensure, (res) => {
            //点击确定按钮
            if(ccs.gf.isFunction(this._args.cb)) {
                this._args.cb(res);
            }
            if(this.content.string.length <= 0) {
                return 
            }
            this._close();
        });
        this.touchEndEventScale(this.nodes.gamble, (res) => {
            //点击随机按钮
            this.randomName();
            
        });
        
        if(this._args.isPause) {
            cc.director.pause();
        }
    }
    randomName() {
        let firstName = this.familyNames[ccs.gf.randomInt(0, this.familyNames.length -1 )];
        let lastName = this.givenNames[ccs.gf.randomInt(0, this.givenNames.length -1 )];
        this.content.string = firstName + lastName;
    }
    _closeFuncCallback(): void {
        game.gamePlayer.info.playerName = this.content.string;
        ccs.mainEmitter.emit('help');
    }
}
