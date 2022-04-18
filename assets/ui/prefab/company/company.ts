import { companyInfoType } from "../../../script/game/gameType";


export class company {
    companyInfo: companyInfoType = null;

    init(data?: companyInfoType) {
        if(data)  {
           return this.companyInfo = data;
        }
        //@ts-ignore
        this.companyInfo = {};
        data = {
            id: 123,
            name: "疼逊",
            desc: "未来的帝国",
            level: 1,
            money: 123,
            payMonth: 12,
            incomeMonth: 123,
            openBranch: [{
                id: 12,
                type: 1,
                name: "研发部",
                desc: "公司的核心部门",
                level: 1,
                pressure: 12,
                levelCost: 10000,
                worker: 22,
                maxWorker: 35,
                tec: 12, //科技
                effect: 1,
                productCount: 12,
            },
            {
                id: 132,
                productCount: 1,
                effect: 1,
                type: 2,
                name: "业务部",
                desc: "公司的核心部门",
                level: 1,
                pressure: 32,
                levelCost: 20000,
                worker: 2,
                maxWorker: 5,
                tec: 12, //科技
            }
            ]
        }
        //设置所有属性
        for(let key in data) {
            this.setAttr(key,data[key]);
        }
    }
    //设置属性
    setAttr(attrName: string, value: any) {
        this.companyInfo[attrName] = value;
    }
}