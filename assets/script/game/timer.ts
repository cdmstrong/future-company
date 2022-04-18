import { game } from "./game";


export default class timer {
    time: {
        month: 1,
        day: 1,
    }
    timer: number = 0;
    addTime(dt) {
        this.timer += dt;
        if(this.timer >= 1) {
            this.time.day +=1;
            if(this.time.day %10 == 0) {
                this.calCompanyBranchWork();
            }
            if(this.time.day >= 30) {
                this.time.day = 1;
                this.time.month += 1;
                if(this.time.month > 12) {
                    this.time.month = 1;
                }
            }
        }
    }
    //10天计算一次
    calCompanyBranchWork() {
        let branchList = game.gameCompany.companyInfo.openBranch;
        //计算工作效率 公式为 员工的工作量 * 工作效率
        let work = 0;
        branchList.forEach(branch => {
            branch.productCount = branch.worker * branch.effect;
            
        })
    }
}
