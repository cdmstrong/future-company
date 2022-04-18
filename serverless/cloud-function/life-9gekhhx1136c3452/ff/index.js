
'use strict';
const tcb = require('@cloudbase/node-sdk');
const app = tcb.init();
const auth = app.auth();
const db = app.database();
exports.main = async (event, context) => {
  console.log("Hello World");
  console.log(event);
  console.log(event["non-exist"]);
  console.log(context);
  return event;
};
