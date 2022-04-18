import { game } from "../../../script/game/game";
import { cardType, houseType, skillType, workType } from "../../../script/game/gameType";
import { ccs } from "../../../script/util/services";
import { infoObj, strObj } from "../main/heroItem";

/*
 * @Descripttion: 
 * @version: 请写项目版本
 * @Author: @cdm
 * @Date: 2021-12-16 17:48:04
 * @LastEditors: @cdm
 * @LastEditTime: 2022-03-24 10:47:58
 * No pains no gains
 */
export interface bullet {
    value: number
}
export interface info {
    cardType: any; //特殊卡类型，下个月必定抽中这个类型卡
    "id": string,
    "playerName": string,
    "age": number,
    "sex": string,
    "edu": number,
    "skill": skillType,
    "money": number,
    "product": number[],
    "life": number,
    "lucky": number,
    "hungry": number,
    "sleep": number,
    "health": number,
    "desire": number,
    "power": number,
    "learn": number,
    "charm": number,
    "boss": number,
    "monthPay": number,
    "monthIncome": number,
    "monthPayCom": number, //固定支出
    "monthIncomeCom": number, //固定收入
    work: workType,
    overTime: number, //逾期时间
    overMoney: number, //逾期罚款
    house: houseType,
    illness: number,
    isPay: boolean,
    card: number,
    log: string, //记录文本
    chance: number, //免费次数
    car?: boolean,
    timeSpeed: number,//时间速度
}

export default class player {
    ads: any = null;
    info: info = null;
    music = null;
    gameOver = false;
    time = {
        day: 1,
        year: 1,
        month: 1,
    }
    luckyAdd = 0;
    drawCost: number = 200;
    // 增加时间
    addDay() {
        this.time.day ++;
        game.gameCompany.addOrderTime();
        game.gameCompany.reduceOrderDelayTime();
        if(this.info.overMoney > 0) {
            this.info.overMoney += this.obetMoney();
            this.info.overTime ++;
            if(this.info.overTime >= 180) {
                // this.upRank();
                this.gameOver = true;
                ccs.winMgr.showWin('popAlert', {content: `房子太久没交房贷，已被强制收回，游戏结束`, title: "破产", onClose: () => {
                    ccs.winMgr.closeAllWin();
                    ccs.saveMgr.clearGame();
                    ccs.winMgr.showWin('gameStartWin');
                    // ccs.winMgr.showWin("rankWin")
                }});
            }
            ccs.mainEmitter.emit('upHouse');
        }
        if(this.time.day > 30) {
            this.time.day = 1;
            // 支付工资
            ccs.mainEmitter.emit('nextMonth');
        }
        //增加公司产量
        game.gameCompany.addCompanyProduct();
    }
    calEffect() {
        return (game.gamePlayer.info.learn+ game.gamePlayer.info.charm+ game.gamePlayer.info.boss)/300
    }
    obetMoney() {
        //逾期钱/天
        return this.info.overMoney * (0.049 / 365 * 1.3);
    }
    fixMonthPay(year: number, monthPay: number) {
        this.info.house.monthPay = monthPay;
        this.info.house.allMonth = year * 12;
        this.info.house.month = year * 12;
    }
    calMonthPay() {
        //计算每个月应还多少本金
        let monthPay = (this.info.house.price - this.info.house.payFirst)/this.info.house.allMonth;
        return monthPay * this.info.house.month;
    }
    backMoney() {
        if(this.time.year < 2) {
            return ccs.winMgr.showWin('toast', { msg: '房子还没交房，别急'});
        }
        if(this.info.isPay && this.info.overMoney <= 0) {
            return ccs.winMgr.showWin('toast', { msg: '这个月贷款还过了'});
        }
        let payMoney = this.info.overMoney + (this.info.isPay? 0: this.info.house.monthPay)
        //还钱
        if(this.info.money < payMoney) {
            return ccs.winMgr.showWin('toast', { msg: '口袋的余额不足，努力奋斗吧！'});
        }
        this.payMoney(-payMoney);
        ccs.winMgr.showWin('toast', { msg: '成功偿还房贷'});
        this.addLog('成功偿还房贷' + ccs.gf.getOmitNum(payMoney));
        this.info.overMoney = 0;
        this.info.overTime = 0;
        this.info.isPay = true;
    }
    bankAll() {
        //全款还
        // if(this.time.year < 2) {
        //     return ccs.winMgr.showWin('toast', { msg: '房子还没交房，别急'});
        // }
        let allMoney = this.calMonthPay();
        if(this.info.money < allMoney) {
            return ccs.winMgr.showWin('toast', {msg: "金钱不足"});
        }
        this.payMoney(-allMoney);
        this.info.house.month = 0;
        this.upRank();
        this.gameOver = true;
        ccs.winMgr.showWin('popAlert', {content: `年级${this.info.age}就买了房，让人称赞，你的日子也从此走上幸福美满，祝贺你`, title: "大圆满", onClose: () => {
            ccs.winMgr.showWin("rankWin")
        }});
       
    }
    addTime() {
        this.time.month += 1;
        this.info.card = 8;
        game.gameCompany.payWage();
        game.gameCompany.addCompanyProduct(30 - this.time.day);
        game.gameCompany.addOrderTime(30 - this.time.day);
        game.gameCompany.reduceOrderDelayTime(30 - this.time.day);
        this.time.day = 0; //清空时间
        if(this.time.year >= 2) {
            if(!this.info.isPay ) {
                //没还
                this.info.overMoney += this.info.house.monthPay;
                this.info.overTime += 30;
                this.addLog(`当前房贷已逾期${this.info.overTime}天，需要还款${this.info.overMoney}， 超过6个月没交房贷将被强制收回产权`);
            }
            this.info.house.month --;
        }
        if(this.time.year === 3 && this.time.month === 1)  {
            ccs.winMgr.showWin("popAlert", {content: `你买的${this.info.house.name} 已成功交付，接下来需要还房贷了`});
        }
        this.info.isPay = false; //重置为未还贷款
        this.addLog(` *******第${this.time.year}年 ${this.time.month}个月 *******`);
        ccs.saveMgr.saveGame();
        this.luckyAdd = 0;
        this.info.monthIncome = 0;
        //工作
        if(this.info.work) {
            this.payMoney(this.info.work.income + this.info.edu/20)
        }
        
        this.info.money -= this.info.monthPayCom;
        this.info.money += this.info.monthIncomeCom;
        this.info.monthPay = this.info.monthPayCom;
        this.info.monthIncome += this.info.monthIncomeCom;
        // 、、房贷
        // let houses = this.houseList.filter(val => val.month < 360);
        // houses.forEach(val => {
        if(this.time.year > 2) {
            if(this.info.money < this.info.house.monthPay) {
                this.info.house.debt ++;
                if(this.info.house.debt >= 5){
                    ccs.winMgr.showWin('popAlert', {content: "房产濒临强制收回，是否获取未来市长的投资（获取2个月的期限）", cb: () => {
                        ccs.AD.showAd((cb) => {
                            if(cb) {
                                this.info.house.debt -= 2;
                            }
                        })
                    }});
                }
                if(this.info.house.debt > 6) {

                    ccs.winMgr.showWin('popAlert', {content: "您已破产，游戏结束 ", cb: () => {
                        ccs.saveMgr.clearGame();
                        ccs.winMgr.showWin('gameStartWin');
                    }});
                    // return cc.game.end();
                }
            } else {
                this.info.house.month -= (1 + this.info.house.debt);
                this.payMoney(-(this.info.house.monthPay + this.info.house.debt * this.info.house.monthPay));
                if(this.info.house.month <= 0) {
                    this.info.house.month = 0;
                    this.upRank();
                    this.gameOver = true;
                    ccs.winMgr.showWin('popAlert', {content: `年级${this.info.age}就买了房，让人称赞，你的日子也从此走上幸福美满，祝贺你`, title: "大圆满", onClose: () => {
                        ccs.winMgr.showWin("rankWin")
                    }});
                   
                }
            }
        }
        this.handlerSkill();
        if(this.info.money <= 0 && this.info.house.debt > 0) {
            ccs.winMgr.showWin('toast', {msg: "资金紧张，6个月没还贷款将被强制收回房子哦"});
        }
        
        this.handlerEffect(); //每年变化属性
        if(this.time.month >= 12) {
            this.info.log += ` ******* 第${this.time.year}年******* \n `;
            ccs.mainEmitter.emit('addEvent');
            // if(this.time.year > 10) {
            //     ccs.winMgr.showWin('popAlert', {content: '可惜，你未能在三十年内买房成功，下辈子继续努力吧'});
            //     ccs.saveMgr.initGame();
            //     ccs.winMgr.closeWin('gameWin');
            //     ccs.winMgr.showWin('gameStartWin');
            //     return ;
            // }
            // game.gameCompany.resetYearIncome();
            this.time.month = 1;
            this.time.year += 1;
            ccs.mainEmitter.emit('yearPass');
            
            //年龄增长
            this.info.age += 1;
            if(this.info.age >= 26 && !this.info.car) {
                ccs.winMgr.showWin('popAlert', {content: "看着浮躁的社会，年轻人都开上了汽车，你还在挤着公交地铁，是否要入手一辆汽车，提升个人魅力和生活品质", title: '浮躁的社会',
                cb: () => {
                        this.info.charm += 12;
                        setTimeout(() => {
                            ccs.winMgr.showWin('popAlert', {content: "你花了点积蓄，买下了人生的第一台车，每个月支出 + 1500", title: '4s店'})
                        }, 500)
                        this.addLog('你购买了人生第一辆车，感觉生活品质得到了提升，支出增加' + 1500 + "/月， 魅力提升" + 12)
                    }
                })
            }
            if(this.info.age === 26) {
                this.info.monthPayCom += 1000;
                ccs.winMgr.showWin('popAlert', {content: "26岁这年，你遇到了命中的她，你们一起步入了婚姻的殿堂, 支出增加1000/月"});
            } else if(this.info.age === 27) {
                this.info.monthPayCom += 2000;
                ccs.winMgr.showWin('popAlert', {content: "27岁这年，你们家中新增了成员，你也扮演了更重要的角色，你感觉到房子才是家的港湾，支出增加2000/月"});
            } else if(this.info.age === 30) {
                ccs.winMgr.showWin('popAlert', {content: "30岁这年，你的孩子上了幼儿园，你选择的是？", ensureText: "普通幼儿园", cancelText: '贵族幼儿园', cb: () => {
                    this.info.monthPayCom += 2000;
                },
                cancel: () => {
                    this.info.monthPayCom += 20000;
                }
                });
            } else if(this.info.age === 33) {
                ccs.winMgr.showWin('popAlert', {content: "33岁这年，你孩子上小学了，你选择的是？", ensureText: "普通小学", cancelText: '贵族小学', cb: () => {
                },
                cancel: () => {
                    this.info.monthPayCom += 7000;
                }
                });
            }
        }
        ccs.mainEmitter.emit('upHouse')
        ccs.mainEmitter.emit('heroInfo');
    }
    handlerSkill(once?:boolean) {
        let skill = this.info.skill;    
        if(!skill) return;
        if(once) {
            if(this.info.skill.type === 1) {
                let num = 1;
                for(let key in skill.effect) {
                    num = this.info.skill.level * skill.effect[key];
                    this.info[key] = ccs.gf.handlerCount(this.info[key], num, 0, 600);
                }
                return;
            }
        } else {
            if(this.info.skill.id === "income") {
                this.payMoney(this.info.skill.level * this.info.skill.effect['monthIncome'])
            } else if(this.info.skill.id === 'pay'){
                this.payMoney(-this.info.skill.level * this.info.skill.effect['monthPay'])
            }else if(this.info.skill.id == 'chance') {
                
                    this.info.chance += Math.floor(this.info.skill.level * this.info.skill.effect['card']);
                
                
            } else if(this.info.skill.id === 'count'){
                this.info.card += Math.floor(this.info.skill.level* this.info.skill.effect['card'])
            }else {
                for(let key in skill.effect) {
                    this.info[key] = ccs.gf.handlerCount(this.info[key], skill.effect[key], 0, 600);
                }
            }
        }
    }
    payMoney(money: number): boolean {
        if(isNaN(money) || isNaN(money)) {
            cc.error('money的值错误' + money);
            return false
        }
        
        this.info.money += money;
        if(money < 0) {
            if(this.info.money < money) {
                ccs.winMgr.showWin("toast", {msg: "金钱不足"});
                return false
            }
            this.info.monthPay += Math.abs(money);
            return true
        } else {
            this.info.monthIncome += money;
        }
    }
    // getMaxHouse() {
    //     let houses = this.houseList.filter(val => val.month === 0);
    //     houses.sort((a, b) => b.price - a.price);
    //     return houses[0];
    // }
    upRank(cb?) {
        let info = game.gamePlayer.info;
        let myInfo = {
            age: info.age,
            name: info.playerName,
            house: this.info.house.price
        }
        ccs.netMgr._callCloud("getRank", {
            action: "upRank",
            params: myInfo,
        },(res) => {
            ccs.winMgr.showWin('toast', { msg: "成功参与买房榜，快看看你上榜了没"});
            if(cb) {
                cb();
            }
            ccs.winMgr.closeWin('gameWin');
            ccs.winMgr.showWin('gameStartWin');
            // cc.director.pause();
        })
    }
    useCard(data: cardType, idx: number) {
        this.payMoney(-data.cost);
        let str = "成功使用" + data.name;
        this.info.power = ccs.gf.handlerCount(this.info.power, -data.count, 0, 600);
        
        switch (data.type) {
            case "boss": //产业升级
                if(data.effect["level"] === 3) {
                    let suc = game.gameCompany.delCompany();
                    if(!suc) return ccs.winMgr.showWin('toast', {msg: "暂无在营企业"});
                    ccs.mainEmitter.emit('levelUp');
                } else if(data.effect["level"] === 2) {
                    let suc = game.gameCompany.addLevel();
                    if(!suc) {
                        game.gamePlayer.payMoney(data.cost); return;
                    }
                    str += "升级了产业";
                } else {
                    ccs.winMgr.showWin('companyWin');
                    // game.gameCompany.invest();
                    ccs.mainEmitter.emit('levelUp');
                    str += '投资了一项资产';
                }
                break;
                case "skill": //
                    if(data.effect['level'] === 2) {
                        if(!this.info.skill ) return ccs.winMgr.showWin('toast', {msg: "你还没有天赋"});
                        if(this.info.skill.level >= 20) {
                            return ccs.winMgr.showWin("toast", {msg: "天赋技能已满级"});
                        }
                        if(this.info.skill.type === 3) {
                            this.info.skill.level += 0.5;
                        } else {
                            this.info.skill.level ++;
                        }
                        this.handlerSkill(true);
                        break;
                    }
                    this.randomSkill();
                    str += '更换了天赋技能';
                    break;
                    case "live": //
                        let max = 300;
                        str += data.desc;
                        for(let val in data.effect) {
                            if(val === "money") {
                                this.payMoney(data.effect[val]);
                                max = 999999999999;
                            } else {
                                this.info[val] = ccs.gf.handlerCount(this.info[val], data.effect[val], 0, max);
                            }
                            str += "，" + strObj[val] + "：" + (data.effect[val] > 0? "+" +data.effect[val]: data.effect[val]);
                        }
                        if(data.id === 'die') {
                            if(Math.random() <= 0.4) {
                                ccs.winMgr.showWin('popAlert', {content: "你在讨债过程中不幸被打成重伤，住院3个月"}, () => {
                                    this.info.life -= 3;
                                })
                            }
                        }
                        break;
                        case "edu": 
                            if(data.id === 'daxue') {
                                if(this.info.edu === 4) {
                                    this.info.edu = 5;
                                }
                            } else if(data.id === 'shoushi') {
                                if(this.info.edu === 5) {
                                    this.info.edu = 6;
                                }
                            } else if(data.id === "boshi") {
                                if(this.info.edu === 6) {
                                    this.info.edu = 7;
                                }
                            } else {
                                if(this.info.edu > 4) {
                                    return;
                                }
                                this.info.edu += 1;
                                if(this.info.edu > 4) this.info.edu = 4;
                            }
                            for(let val in data.effect) {
                                this.info[val] = ccs.gf.handlerCount(this.info[val], 0, data.effect[val]);
                            }
                            str += data.desc;
                            ccs.mainEmitter.emit('reEdu');
                            break;
                            case "work":
                                if(data.effect["work"] == 2) {
                                    if(this.info.work.curExp < this.info.work.level * 2) {
                                        ccs.winMgr.showWin('toast', {msg: "晋升失败，老板觉得你资历不够"});
                                        this.addLog("晋升失败，老板觉得你资历不够");
                                        break;
                                    }
                                    if(this.info.work.level >= 9) {
                                         ccs.winMgr.showWin('toast', {msg: "已达到职业顶峰"});
                                         break;
                                    }
                                    this.info.work.curExp -= this.info.work.level * 2;
                                    str += "成功晋升" + this.info.work.name + "当前职级：" + this.info.work.level;
                                    this.info.work.level ++;
                                    this.info.work.income += this.info.work.income * this.info.work.gains[this.info.work.level - 1];
                                } else if(data.effect["work"] == 1){
                                    this.randomWork();
                                    str += "成为一名" + this.info.work.name;
                                } else {
                                    this.info.work.curExp ++;
                                    ccs.winMgr.showWin('toast', {msg: "努力工作，经验 +1"});
                                    this.addLog("努力工作，经验 +1" + (this.info.work.curExp >= this.info.work.level *2?"老板看你的眼光都不一样了。":""));
                                }
                                break;
                                case "time":
                                    this.time.year = ccs.gf.handlerCount(this.time.year, data.effect[data.type], 0, 9999);
                                    this.info.age += data.effect[data.type];
                                    str += data.desc;
                                    break;
                                    case "house":
                                    //    this.info.buyHouse += 1;
                                        this.info.isPay = true;
                                    //    str += data.desc;
                                        break;
                                        case "illness":
                                            max = 300;
                                            this.info.illness = null;
                                            for(let val in data.effect) {
                                                if(val === "money") {
                                                    this.payMoney(data.effect[val]);
                                                    max = 999999999999;
                                                }
                                                this.info[val] = ccs.gf.handlerCount(this.info[val], data.effect[val], 0, max);
                                            }
                                            str += data.desc;
                                            break;
                                            case "name":
                                                ccs.winMgr.showWin('popInput');
                                                break;
                                                case 'card':
                                                    this.info.chance += data.effect['card'];
                                                    break;
                                                    case 'cardType':
                                                        this.info.cardType = data.effect['cardType'];
                                                        break;
                                                        case 'company':
                                                            game.gameCompany.useCard(data);
                                                            break;
                                                                default:
                                                                    break;
        }
        if(this.info.hungry <= 20) { //饥饿
            this.info.power = ccs.gf.handlerCount(this.info.power, 0, -Math.random() * 50);
            this.info.life = ccs.gf.handlerCount(this.info.life, 0, -0.1, 300);
            this.addLog('你快饿死了');
        }
        ccs.winMgr.showWin('toast', { msg: str});
        this.addLog(str);
        ccs.mainEmitter.emit('reInfo');
        ccs.mainEmitter.emit('heroInfo');
        ccs.mainEmitter.emit('useCard', idx);
    }
    randomSkill() {
        let list = ccs.dataMgr.getJsonData('ability');
        this.info.skill = ccs.gf.getDataByPer(list);
        ccs.mainEmitter.emit('reTalent');            
    }
    // 处理玩家属性变化
    handlerEffect() {
        //
        for(let key in infoObj) {
            let val = null;
            if(key === "desire") {
                val = -10;
            } else if(key === "health") {
               val = -10;
            } else if(key === "hungry") {
                val = -35;
            } else if(key === "life") {
                val = -1;
            } else if(key === 'power') {
                val = 110;
            } 
            if(val != null) {
                this.info[key] = ccs.gf.handlerCount(this.info[key], val, 0, key === "life"? 600: 300);
            }
        }
        this.info["power"] = ccs.gf.handlerCount(this.info["power"], 150, 0, 300);
        //疾病的话，就更新状态
        if(this.info.illness) { //生病
            this.info.power = ccs.gf.handlerCount(this.info.power, 0, -20);
            this.info.life = ccs.gf.handlerCount(this.info.life, 0, -0.2, 600);
            this.info.desire = ccs.gf.handlerCount(this.info.desire, 0, -10);
            this.addLog('你生病了，危险');
        }
        if(this.info.hungry <= 20) { //饥饿
            this.info.power = ccs.gf.handlerCount(this.info.power, 0, -Math.random() * 50);
            this.info.life = ccs.gf.handlerCount(this.info.life, 0, -0.1, 300);
            this.addLog('你快饿死了');
        }
        if(this.info.desire <= 20) { //欲望
            this.info.life = ccs.gf.handlerCount(this.info.life, 0, -0.2, 600);
            this.info.charm = ccs.gf.handlerCount(this.info.charm, 0, -4);
            this.info.power = ccs.gf.handlerCount(this.info.power, 0, -10);
            this.addLog('你的生活一片狼藉，需要找点乐子');
        }
        if(this.info.power <= 10) { //精力
            this.info.life = ccs.gf.handlerCount(this.info.life, 0, -0.2, 600);
            this.info.learn = ccs.gf.handlerCount(this.info.learn, -Math.random(), 0);
            this.addLog('你的浑身无力，需要补充能量');
        }
        let ill = ccs.gf.randomInt(1, this.info.power);
        if(ill <= 30) {
            this.info.illness = 1;
        }
        //有工作,根据工作进行变化属性
        if(this.info.work) {
            let effect = this.info.work.effect;
            for(let key in effect) {
                this.info[key] = ccs.gf.handlerCount(this.info[key], effect[key]);
            }
        }
    }
    init() {
        let abilityList = ccs.dataMgr.getJsonData('ability');
        this.ads = ccs.dataMgr.getJsonData("shop");
        this.info = ccs.dataMgr.getJsonData("player")["1"];
        this.info.money = 200000 //ccs.gf.randomInt(3000, 30000); //初始基金
        this.info.edu = ccs.gf.randomInt(0, 6); //ccs.dataMgr.getJsonData('edu')
        // this.info.house = 0; //初始化房子数量
        this.info.life = 180;
        this.info.log = "";
        this.info.age = 23; //初始化房子数量
        // this.info.buyHouse = 0; //购房资格
        this.info.overMoney = 0;
        this.info.overTime = 0;
        this.info.monthPayCom = 3000; //月支出
        this.info.monthIncomeCom = 0; //月收入
        this.info.monthPay = this.info.monthPayCom;
        this.info.monthIncome = 0;
        this.randomWork();
        // this.houseList = ccs.dataMgr.getJsonData('house');
        this.info.skill = ccs.gf.getDataByPer(abilityList);
        this.info.card = 8;
        this.info.lucky = 10;
        this.info.chance = 0;
        this.info.timeSpeed = 2.5;
        // this.info.illness = 1;
        this.handlerSkill();
    }
    randomWork() {
        if(this.info.work) {
            this.info.work.level -= 2;
            if(this.info.work.level <= 1) this.info.work.level = 1;
        }
        let list = ccs.dataMgr.getJsonData('workType');
        let max = 6;
        if(this.info.edu === 6) {
            max = 9;
        } else if(this.info.edu === 7) {
            max = 11;
        } else if(this.info.edu === 8){
            max = 12;
        }
        this.info.work = list[ccs.gf.randomInt(0, max)];
    }
    // 重新开始
    restart() {
        this.init();
    }
    //工厂收入
    addIncome(money: number) {
        this.payMoney(money);
    }
    // 抽卡
    drawCard(): boolean{
        let canUse = true
        if(this.info.chance > 0) {
            this.info.chance -= 1;            
        } else {
            canUse = this.payMoney(-this.drawCost);
            if(!canUse) return false;
            this.drawCost *= 2;

        }
        this.luckyAdd += 1;
        this.addLog("当月ssr卡概率增加" + this.luckyAdd + "%");
        ccs.saveMgr.saveGame();
        return true
    }
    addLog(str) {
        this.info.log +='\n'+ str;
        if(this.info.log.length >= 300) {
            this.info.log = this.info.log.substring(this.info.log.length - 300)
        }
        ccs.mainEmitter.emit('addEvent');
    }
    setCardType(type) {
        this.info.cardType = type;
    }
}