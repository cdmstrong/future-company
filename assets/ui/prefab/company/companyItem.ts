import { game } from "../../../script/game/game";
import { companyType } from "../../../script/game/gameType";
import { ccs } from "../../../script/util/services";
import componentExd from "../win/componentExd";

const {ccclass, property} = cc._decorator;

@ccclass
export default class NewClass extends componentExd {

    @property(cc.Sprite)
    icon: cc.Sprite = null;

    @property(cc.Label)
    comName: cc.Label = null;

    @property(cc.Label)
    money: cc.Label = null;

    @property(cc.Label)
    level: cc.Label = null;

    @property(cc.Node)
    income: cc.Node = null;

    @property(cc.Node)
    turnMoney: cc.Node = null;


    @property(cc.Label)
    workSpeed: cc.Label = null;

    @property(cc.Label)
    allStock: cc.Label = null;

    @property(cc.Label)
    pro: cc.Label = null;

    @property(cc.Label)
    order: cc.Label = null;

    @property(cc.Node)
    orderBtn: cc.Node = null;

    @property(cc.Label)
    works: cc.Label = null;

    @property(cc.Label)
    wage: cc.Label = null;

    @property(cc.ProgressBar)
    stockPro: cc.ProgressBar = null;

    @property(cc.ProgressBar)
    productPro: cc.ProgressBar = null;

    @property(cc.Label)
    cost: cc.Label = null;
    
    @property(cc.Label)
    productState: cc.Label = null;
    
    @property(cc.Label)
    price: cc.Label = null;

    @property(cc.Label)
    rent: cc.Label = null;

    timer = 0;
    speed = 1;
    id = -1;
    start() {
        this.inPro();
        
    }
    levelUp() {
        this.speed ++;
    }
    setData(data: companyType) {
        let effect = game.gamePlayer.calEffect();
        this.id = data.id;
        this.speed = data.level;
        ccs.spriteExd.setSprite(this.icon.node, ccs.resMgr.getCompanyIcon(data.id));
        this.comName.string = data.name;
        this.level.string = 'Lv.' + data.level;
        this.works.string = ccs.gf.getOmitNum(data.works) + "人";
        this.wage.string = ccs.gf.getOmitNum(data.works * data.wage) + "元";
        this.rent.string = ccs.gf.getOmitNum(data.level * data.inverst * 0.02) + "元"
        this.workSpeed.string = ccs.gf.getOmitNum(data.works * data.speed * effect) + "/天";
        this.cost.string = ccs.gf.getOmitNum(data.price * 0.1) + "/件";
        this.order.string = ccs.gf.getOmitNum(data.order.length || 0) + "单";
        this.allStock.string = ccs.gf.getOmitNum(data.stock);
        this.stockPro.progress = data.stock / data.maxStock;
        this.price.string = data.price + "/件";
        this.money.string = ccs.gf.getOmitNum(data.money);
        this.pro.string = ccs.gf.getOmitNum(data.stock / data.maxStock * 100) + "%"
        this.setProState();
        this.setIncome(data);
        this.touchEndEventScale(this.income, () => {
             game.gameCompany.addMoney(data.id);
             this.money.string = ccs.gf.getOmitNum(data.money);
        })
        this.touchEndEventScale(this.orderBtn, () => {
            ccs.winMgr.showWin('orderWin', {id: data.id});
            
       })
        this.touchEndEventScale(this.turnMoney, () => {
            ccs.winMgr.showWin('popCompanyMoneyWin', {id: data.id});
       })
       this.touchEndEventScale(this.productState.node.parent, () => {
           game.gameCompany.myCompany.inProduct = !game.gameCompany.myCompany.inProduct;
           this.setProState();
           if(game.gameCompany.myCompany.inProduct) {
               this.inPro();
           }
       })
    }
    setProState() {
        this.productState.string = game.gameCompany.myCompany.inProduct? "停止":"开工";
    }
    inPro() {
        
        cc.tween(this.productPro)
        .by(2, {progress: 1}, { easing: "sineInOut"})
        .call(() => {
            this.productPro.progress = 0;
            cc.Tween.stopAllByTarget(this.pro);
            if(game.gameCompany.myCompany && game.gameCompany.myCompany.inProduct) {
                this.inPro();
            }
        })
        .start();
    }
    setIncome(data: companyType) {
        // this.income.string = ccs.gf.getOmitNum(data.monthIncome || 0) + "元";
        // this.income.string = ccs.gf.getOmitNum(data.yearIncome) + "元";
    }
}
