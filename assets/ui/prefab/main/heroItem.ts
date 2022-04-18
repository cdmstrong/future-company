import { ccs } from "../../../script/util/services";

const {ccclass, property} = cc._decorator;
export const infoObj = {
    "desire": "娱乐",
    // power: "精力",
    'hungry': '饥饿',
    life: "生命",
    lucky: "幸运值",
    learn: "学习",
    "charm": "魅力",
    boss: "商业",
}
export const strObj = {
    "desire": "娱乐",
     "power": "精力",
    'hungry': '饥饿',
    life: "生命",
    money: "金钱",
    lucky: "幸运值",
    learn: "学习",
    "charm": "魅力",
    boss: "商业",
}
export const infoDesc = {
    "desire" : "生活中的悲伤与忧愁，代表了你的心情，降低到危险值会影响到你的寿命，精力以及魅力，尽量保持好的心情",
    "hungry" : "人体的能量来源，空着肚子可没法干活，饿肚子会使得整个人没有精力",
    "life" : "你的寿命倒计时，单位是/月， 尽量维持较长的寿命",
    "lucky" : "你的幸运值，这将会影响到你的抽卡概率，未来公司事业的产值，对你的人生影响重大",
    "learn" : "代表了一个人的智商，智商越高，升职加薪的概率越大，生活中的事业也会更顺利",
    "charm" : "代表了一个人的魅力，情商越高，在生活中的成功率也越大，公司的管理也会越容易",
    "boss" : "代表了一个人的财商，对市场的敏锐程度，财商越高，生意做得越容易",
}
@ccclass
export default class NewClass extends cc.Component {

    @property(cc.Label)
    attrName: cc.Label = null;

    @property(cc.Label)
    cur: cc.Label = null;

    @property(cc.Label)
    max: cc.Label = null;

    @property(cc.RichText)
    desc: cc.RichText = null;

    start () {

    }
    setData(data: any) {
       
        
        this.max.string =  "/" + (data.value > 300?data.value + 100: 300);
    }
}
