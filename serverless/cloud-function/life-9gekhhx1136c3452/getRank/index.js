/*
 * @Descripttion: 
 * @version: 请写项目版本
 * @Author: @cdm
 * @Date: 2022-03-09 11:12:34
 * @LastEditors: @cdm
 * @LastEditTime: 2022-03-09 14:08:46
 * No pains no gains
 */

'use strict';
const tcb = require('@cloudbase/node-sdk');
const tcb_config = {env: 'life-9gekhhx1136c3452'};
const app = tcb.init(tcb_config);
app.auth();
const db = app.database();
exports.main = async (event, context, callback) => {
  let { action, type } = event;
  switch(action) {
    case 'getRank': //获取排名
      return await db.collection('rank').orderBy(type,'asc').limit(100).get();
    case 'upRank': //上传排名
      let myRank = await db.collection('rank').where({id: event.params.id}).get();
      if(myRank.data.length > 0) {
        await db.collection('rank').where({id: event.params.id}).update(event.params);
        return await db.collection('rank').get();
      }else {
        return await db.collection('rank').add(event.params);
      }
    case 'getName'://获取我的排名
      let tmpRank = await db.collection('rank').where({name: event.params.name}).get();
      if(tmpRank.data && tmpRank.data.length > 0) {
        return false;
      }else {
        return true;
      }
    case "setName": //更新排名
      return await db.collection('rank').add(event.params);

  }
};
