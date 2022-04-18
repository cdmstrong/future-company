// import { Singleton } from "../decorate/Singleton";
// import { Constructor } from "../typed";

const { error, instantiate } = cc;

type onProgress = (finish: number, total: number, item: cc.AssetManager.RequestItem) => void;
type onComplete<T> = (error: Error, assets: T) => void;

// type AssetType<T = cc.Asset> = Constructor<T>;

// @Singleton
export class ResourceServices {
  public loadRes<T extends cc.Asset>(url: string, type: typeof cc.Asset) {
    //cc.log('[[[ load ]]]', url)
    return new Promise<T>((resolve, reject) => {
      if (type) {
        cc.resources.load(
          url,
          type,
          (error, asset) => {
            if (error) {
              cc.log("[spineLoader Error]" , error);
              reject(error);
            }
            resolve(asset as T);
          }
        );
      } else {
        cc.resources.load(url, (err, res) => {
          if (err) {
            error(err.message || err);
            reject(err.message);
            return;
          }
          resolve(res as T);
        });
      }
    });
  }
  


 
  public  getBattleIcon(str: string | number): string {
    return  "ui/battle/" + str;
  }
  public  getHeadIcon(str: string | number): string {
    return  "ui/head/" + str;
  }
  public  getAssetsIcon(str: string | number): string {
    return  "ui/assets/" + str;
  }
  public  getCompanyIcon(str: string | number): string {
    return  "ui/company/" + str;
  }
  public  getActionIcon(str: string | number): string {
    return  "ui/action/" + str;
  }
  public  getHospitalIcon(str: string | number): string {
    return  "ui/hospital/" + str;
  }
  public  getDiseaseIcon(str: string | number): string {
    return  "ui/disease/" + str;
  }
  public  getSchoolIcon(str: string | number): string {
    return  "ui/school/" + str;
  }
  public  getRankIcon(str: string | number): string {
    return  "ui/rank/" + str;
  }
  
}
