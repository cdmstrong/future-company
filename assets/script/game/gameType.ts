
export interface KeyObject<T> {
    [index: string] : T;
}
export type rankItemType = {
    id: string | number,
    name: string,
    money: number,
    monthIncome: number,
    age: number, //年龄
    work: string, //工作
    child: number,
}

// 技能
export type skillType = {
    level: number,
    "id": number | string,
    "percent": number,
    "name": string,
    "desc": string,
    effect: object,//当前经验
    type: number, // 1代表一次性， 2代表每个月
}
//关系属性
export type workType = {
    "id": number | string,
    "name": string,
    "income": number, //本月工资
     wage: number, //应得工资
    "levelName":string[],
    "exp": number[],
    "gains": number[],
     need: string,
    "lock": boolean,
     level: number, //当前等级
     workTime: number,//每天上班时间
     curExp: number,//当前经验
     power: number,
     desc: string,
     startTime: number[], //上班开始时间
     unWorkDay: number, //旷工时间
     costTime: number, //路程
     pressure: number, //今日是否打卡过
     effect: object,
}
//公司 公司职位： ceo， 能力：
export type companyType = {
    name: string,
    id: number,
    desc: string,
    level: number,
    earnPercent: number,
    income: number, //盈利基数
    yearIncome: number, //年收入
    state: number,
    monthIncome: number, //月收入
    price: number,
    money: number,
    speed: number,
    inverst: number,
    wage: number,
    works: number,
    maxStock: number,
    stock: number, 
    order?: orderType[],
    keep: number,
    inProduct: boolean,
}
export interface orderType {
    count: number,
    name: string,
    price: number,
    time: number, //剩余时间
    allTime?: number, //总时间
    delayTime: number,
    finish: boolean,
}


//证书
export type cardType = {
    id: string,
    name: string,
    count: number,
    effect: object,
    desc: string,
    type: string,
    percent: number,
    cost: number,
}

export type houseType = {
    id: number,
    name: string,
    desc: string,
    price: number,
    payFirst: number,
    monthPay: number,
    debt: number,
    month: number,
    icon: string,
    ten: number,
    twenty: number,
    allMonth: number,
}

//软件公司
export type branchItemType = {
    id: number,
    type: number,
    name: string,
    desc: string,
    level: number,
    pressure: number,
    levelCost: number,
    worker: number,
    maxWorker: number,
    tec: number, //科技
    effect: number, //工作效率
    productCount: number, //生产数量
}

export interface companyInfoType {
    id: number,
    name: string,
    desc: string,
    level: number,
    money: number,
    payMonth: number,
    incomeMonth: number,
    openBranch: branchItemType[],
}
export interface workerType {
    id: number,
    name: string,
    edu: number,
    profession: number, //专业
    iq: number, //智商
    manager: number, //管理
    desire: number, //欲望
    exp: number, //经验
    skillLevel: number, //专业等级
    workLevel: number, //职级
    wage: number, //工资
    pleased: number, //满意程度 ，太低降低工作效率
    effect: number, //效率
}