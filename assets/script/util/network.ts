
export class network {
    
    app: cloudbase.app.App = null;
    
    _init() {
        if(this.app) {
           return; 
        }
        this.app = cc.cloud && cc.cloud.initialize();
        let auth = this.app.auth({persistence: 'local'});
        auth.anonymousAuthProvider().signIn().then(res => {
        });
    }
    _callCloud(functionName: string, data: { action: string, params: object}, cb: Function) {
        if(!this.app) {
            this._init();
            return;
        }
        this.app.callFunction({
            name: functionName,
            data: data
        }).then(res => {
            cb(res.result);
        }).catch(
            console.error
        );
    }
}