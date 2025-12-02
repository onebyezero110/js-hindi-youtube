const accountId =2337455
let accountEmail = "onebyezero@gmail.com" 
var accountPassword ="12345" 
accountCity="jaipur"
let accountState;

/*
preffer not to use var 
because of issue in block scope and functional scope
*/
 
//accountId=2332322  //not allowed
accountEmail="onezero@gmail.com"
accountPassword="3456"
accountCity="jammu"

console.table([accountId,accountState ,accountPassword,accountEmail, accountCity])
//console.log(accountId);
