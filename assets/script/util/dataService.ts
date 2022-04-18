
import {companyType} from '../game/gameType';
import { ccs } from './services';
//负责读取游戏的配置数据
const fileArr = [
    "player",
    "company",
    "card",
    "ability",
    "workType",
    "shop",
    "house",
]

export class dataServices {

    gameJson = {
        "player": [],
        "company": [],
        "ability": [],
        "card": [],
        "workType": [],
        "shop": [],
        "house": []
    };
    
    //读取所有的文件
    async initJson() {
        fileArr.forEach(async val => {
            this.gameJson[val] = (await ccs.resMgr.loadRes<cc.JsonAsset>('gameData/'+val, cc.JsonAsset)).json;
        })
    }
    getData(dataName: string) {
        return this.gameJson[dataName];
    }
    getJsonData(dataName: string) {
        return JSON.parse(JSON.stringify(this.gameJson[dataName]));
    }
    getDataById(dataName: string, id: number | string) {
        return this.getJsonData(dataName).find(val => val.id == id);
    }
   
    // 、、取公司数据
    getCompanyList(): companyType[] {
        return this.getJsonData("company");
    }
    getCompanyById(id: string | number): companyType {
        return this.getDataById("company", id);
    }
}
