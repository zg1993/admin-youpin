// 商品页面的各种计算

//租满归还
export const defaultReturn = {
  type:1,
  typeName: '租满归还',
  periodType: 2,//1 天 2 月
  billingCycle:0,
  showH5:1,
  showApp:1,
  typeTitle: '月供低 年年焕新',
  typeInfo: '（租期到期后需要用户归还商品）',
  rentRate: 0.8, //默认归还租金系数
  lateFeeRate: 0.2, //默认日滞纳金系数
  renewalRate: 0, //默认续租系数
  miniLease: 12, //默认最低租期
  miniType: 2, //默认最低租期单位(字典)(日/月) 1 2
  maxLease: 12, //默认最高租期
  maxType: 2, //默认最高租期单位(字典)(日/月) 1 2
  miniLeaseList: [[10,20,30],[12]], //默认最低租期单位(字典)(日/月/年)
  maxLeaseList: [
    [[20,30,60],[30,60],[60]],
    [[12]]
  ], //默认最低租期单位(字典)(日/月/年)
}
//灵活组
export const defaultFlexible = {
  type:3,
  typeName: '租满即送',
  billingCycle:0,
  showH5:1,
  showApp:1,
  periodType: 2,//1 天 2 月
  typeTitle: '个月内随时续租/买断/归还/续满即送',
  typeInfo: '（租期到期后用户可付买断尾款获得商品所有权，无需归还)',
  rentRate: 1, //默认归还租金系数
  lateFeeRate: 0.2, //默认日滞纳金系数
  renewalRate: 0, //默认续租系数
  miniLease: 3, //默认最低租期
  miniType: 2, //默认最低租期单位(字典)(日/月/年)1 2
  maxLease: 12, //默认最高租期
  maxType: 2, //默认最高租期单位(字典)(日/月/年)1 2
  miniLeaseList: [[10,20,30],[3,6,12]], //默认最低租期单位(字典)(日/月/年)
  maxLeaseList: [
    [[20,30,60],[30,60],[60]],
    [[12],[12],[12]]
  ], //默认最低租期单位(字典)(日/月/年)
}
//自定义短租
export const defaultCustomizeReturn = {
  type:2,
  typeName: '租满归还(短租)',
  periodType: 1,//1 天 2 月
  showH5:2,
  showApp:2,
  billingCycle:30,
  typeTitle: '自定义方案',
  typeInfo: '（租期到期后用户可选择归还或买断的商品）',
  rentRate: 0.8, //默认归还租金系数
  lateFeeRate: 0.2, //默认日滞纳金系数
  renewalRate: 0, //默认续租系数
  miniLease: 12, //默认最低租期
  miniType: 1, //默认最低租期单位(字典)(日/月/年)1 2
  maxLease: 36, //默认最高租期
  maxType: 1,//默认最高租期单位(字典)(日/月/年) 1 2
  miniLeaseList: [[6,12],[6,12]], //默认最低租期单位(字典)(日/月/年)
  maxLeaseList: [
    [[6,12,24],[6,12,24]],
    [[6,12,24],[6,12,24]],
  ], //默认最低租期单位(字典)(日/月/年)
}
//自定义短租
export const defaultCustomizeBuyout = {
  type:4,
  typeName: '租满即送(短租)',
  periodType: 1,//1 天 2 月
  showH5:2,
  showApp:2,
  billingCycle:30,
  typeTitle: '自定义方案',
  typeInfo: '（租期到期后用户可选择归还或买断的商品）',
  rentRate: 1, //默认归还租金系数
  lateFeeRate: 0.2, //默认日滞纳金系数
  renewalRate: 0, //默认续租系数
  miniLease: 12, //默认最低租期
  miniType: 1, //默认最低租期单位(字典)(日/月/年)1 2
  maxLease: 36, //默认最高租期
  maxType: 1,//默认最高租期单位(字典)(日/月/年) 1 2
  miniLeaseList: [[3,6,9,12],[12]], //默认最低租期单位(字典)(日/月/年)
  maxLeaseList: [
    [[12,24,36],[12,24,36],[12,24,36],[12,24,36]],
    [[12,24,36]]
  ], //默认最低租期单位(字典)(日/月/年)
}

export const defaultPlanInfo = {
  type_1:defaultReturn,
  type_3:defaultFlexible,
  type_2:defaultCustomizeReturn,
  type_4:defaultCustomizeBuyout,
}

export function selectOpion(){
  var option = [];
  for (const key in defaultPlanInfo) {
    var item = defaultPlanInfo[key];
    option.push({label:item.typeName,value:item.type})
  }
  return option;
}

export const checkNumber = (val) => {
  return parseFloat(val).toString() != "NaN";
}

function getRatio(){
  return process.env.VUE_APP_RATIO?process.env.VUE_APP_RATIO:"0.838";
}

export const floatObj = function () {

  /*
   * 判断obj是否为一个整数
   */
  function isInteger(obj) {
    return Math.floor(obj) === obj
  }

  /*
   * 将一个浮点数转成整数，返回整数和倍数。如 3.14 >> 314，倍数是 100
   * @param floatNum {number} 小数
   * @return {object}
   *   {times:100, num: 314}
   */
  function toInteger(floatNum) {
    var ret = {times: 1, num: 0};
    if (isInteger(floatNum)) {
      ret.num = floatNum;
      return ret
    }
    var strfi = floatNum + '';
    var dotPos = strfi.indexOf('.');
    var len = strfi.substr(dotPos + 1).length;
    var times = Math.pow(10, len);
    var intNum = parseInt(floatNum * times + 0.5, 10);
    ret.times = times;
    ret.num = intNum;
    return ret
  }

  /*
   * 核心方法，实现加减乘除运算，确保不丢失精度
   * 思路：把小数放大为整数（乘），进行算术运算，再缩小为小数（除）
   *
   * @param a {number} 运算数1
   * @param b {number} 运算数2
   * @param op {string} 运算类型，有加减乘除（add/subtract/multiply/divide）
   *
   */
  function operation(a, b, op) {
    var o1 = toInteger(a);
    var o2 = toInteger(b);
    var n1 = o1.num;
    var n2 = o2.num;
    var t1 = o1.times;
    var t2 = o2.times;
    var max = t1 > t2 ? t1 : t2;
    var result = null;
    switch (op) {
      case 'add':
        if (t1 === t2) { // 两个小数位数相同
          result = n1 + n2
        } else if (t1 > t2) { // o1 小数位 大于 o2
          result = n1 + n2 * (t1 / t2)
        } else { // o1 小数位 小于 o2
          result = n1 * (t2 / t1) + n2
        }
        return result / max;
      case 'subtract':
        if (t1 === t2) {
          result = n1 - n2
        } else if (t1 > t2) {
          result = n1 - n2 * (t1 / t2)
        } else {
          result = n1 * (t2 / t1) - n2
        }
        return result / max;
      case 'multiply':
        result = (n1 * n2) / (t1 * t2);
        return result;
      case 'divide':
        result = (n1 / n2) * (t2 / t1);
        return result
    }
  }

  // 加减乘除的四个接口
  function add(a, b) {
    return operation(a, b, 'add')
  }

  function subtract(a, b) {
    return operation(a, b, 'subtract')
  }

  function multiply(a, b) {
    return operation(a, b, 'multiply')
  }

  function divide(a, b) {
    return operation(a, b, 'divide')
  }

  // exports
  return {
    add: add,
    subtract: subtract,
    multiply: multiply,
    divide: divide
  }
}();

//每一期租金
export const calculatePerRentMoney  = (data,lease = 12) => {
  if (!lease){
    return 0
  }
  console.log("calculatePerRentMoney ---------------每一期租金",lease,data)
  var periodType = 2
  var billingCycle = 0;

  if (checkNumber(data.periodType)){
    periodType = parseInt(data.periodType);
  }
  if (checkNumber(data.billingCycle)){
    billingCycle = parseInt(data.billingCycle);
  }

  if (checkNumber(data.totalPricesRate)&&checkNumber(data.websitePrice)&&checkNumber(data.rentRate)&&checkNumber(data.buyoutBalancePayment)){
    var totalPricesRate = toFixed(parseFloat(data.totalPricesRate),2);
    var websitePrice = toFixed(parseFloat(data.websitePrice),2);
    var rentRate = toFixed(parseFloat(data.rentRate),2);
    var buyoutBalancePayment = toFixed(parseFloat(data.buyoutBalancePayment),2);
    console.log("calculatePerRentMoney ---------------每一期租金","totalPricesRate",totalPricesRate,"websitePrice",websitePrice,"lease",lease,"rentRate",rentRate,"buyoutBalancePayment",buyoutBalancePayment)
    if (data.packageName.type == 1){
      //租满归还 是官网价*总价系数除以最低租期
      var one = floatObj.multiply(totalPricesRate,websitePrice);
      var two = floatObj.multiply(one,rentRate)
      data.rentMoney = toFixed(floatObj.divide(two,lease),2);
      // console.log("calculatePerRentMoney 租满归还长租 计算每一期租金",totalPricesRate,websitePrice,two,data.rentMoney)
      return data.rentMoney
    } else if (data.packageName.type == 2){
      //租满归还短租 是官网价*总价系数除以最低租期
      var one = floatObj.multiply(totalPricesRate,websitePrice);
      var two = floatObj.multiply(one,rentRate)
      // data.rentMoney = lease === 0?0:toFixed(floatObj.divide(two,lease),2);
      data.rentMoney = lease === 0?0:toFixed(floatObj.divide(two,lease),2);
      // console.log("calculatePerRentMoney 租满归还短租 计算每一期租金",totalPricesRate,websitePrice,two,data.rentMoney)
      return data.rentMoney
    } else if (data.packageName.type == 3){
      //租满即送 灵活租 是官网价*总价系数-买断尾款 除以最低租期
      var one = floatObj.multiply(totalPricesRate,websitePrice);
      var two = floatObj.subtract(one,buyoutBalancePayment)
      var three = floatObj.multiply(two,rentRate)
      // console.log("calculatePerRentMoney 租满即送 计算每一期租金",totalPricesRate,websitePrice,buyoutBalancePayment,one,two)
      data.rentMoney = toFixed(floatObj.divide(three,lease),2);
      return data.rentMoney
    } else if (data.packageName.type == 4){
      //租满即送 灵活租 是官网价*总价系数-买断尾款 除以最低租期
      var one = floatObj.multiply(totalPricesRate,websitePrice);
      var two = floatObj.subtract(one,buyoutBalancePayment)
      var three = floatObj.multiply(two,rentRate)
      console.log("calculatePerRentMoney 租满即送 计算每一期租金",totalPricesRate,websitePrice,buyoutBalancePayment,one,two,three,lease)
      // data.rentMoney = toFixed(floatObj.divide(three,3),2);
      // data.rentMoney = lease === 0?0:toFixed(floatObj.divide(three,lease),2)
      data.rentMoney = lease === 0?0:toFixed(floatObj.divide(three,lease),2)
      console.log("calculatePerRentMoney 租满即送短租 计算每一期租金",one,two,three,lease,data.rentMoney)
      return data.rentMoney
    }
  }
  return ""
}

function Div(arg1, arg2) {
  var r1 = arg1.toString(),
      r2 = arg2.toString(),
      m, resultVal, d = arguments[2];
  m = (r2.split(".")[1] ? r2.split(".")[1].length : 0) - (r1.split(".")[1] ? r1.split(".")[1].length : 0);
  resultVal = Number(r1.replace(".", "")) / Number(r2.replace(".", "")) * Math.pow(10, m);
  return typeof d !== "number" ? Number(resultVal) : Number(resultVal.toFixed(parseInt(d)));
}

//高级版，租金算法 前6期是（合约价 * 0.618 / 6），后6期就是（合约价 - 前面6个月的总价）/6
export const calculateVipPerRentMoney  = (data,index,lease) => {
  console.log("计算前高后低",lease)
  if (checkNumber(data.totalPricesRate)&&checkNumber(data.websitePrice)&&checkNumber(data.rentRate)&&checkNumber(data.buyoutBalancePayment)){
    var totalPricesRate = toFixed(parseFloat(data.totalPricesRate),2);
    var websitePrice = toFixed(parseFloat(data.websitePrice),2);
    var rentRate = toFixed(parseFloat(data.rentRate),2);
    var buyoutBalancePayment = toFixed(parseFloat(data.buyoutBalancePayment),2);
    if (data.packageName.type == 1){
      //租满即送 租满归还 是官网价*总价系数除以最低租期
      var one = floatObj.multiply(totalPricesRate,websitePrice);
      var two = floatObj.multiply(one,rentRate)
      if (index<=6){
        data.rentMoney = toFixed(floatObj.divide(floatObj.multiply(two,parseFloat(getRatio())),6),2);
      }
      if (index>6 && index < 12){
        var rentMoney = toFixed(floatObj.divide(floatObj.multiply(two,parseFloat(getRatio())),6),2);
        var sixMonthMoney = toFixed(floatObj.multiply(parseFloat(rentMoney),6),2);
        data.rentMoney = toFixed(floatObj.divide(floatObj.subtract(two,sixMonthMoney),6),2);
      }

      if (index == 12){
        var rentMoney = toFixed(floatObj.divide(floatObj.multiply(two,parseFloat(getRatio())),6),2);
        var sixMonthMoney = toFixed(floatObj.multiply(parseFloat(rentMoney),6),2);
        var rentMoney2 = toFixed(floatObj.divide(floatObj.subtract(two,sixMonthMoney),6),2);
        data.rentMoney = toFixed(floatObj.subtract(floatObj.subtract(two,sixMonthMoney),floatObj.multiply(rentMoney2,5)),2);
      }
      console.log("租满归还 计算每一期租金",totalPricesRate,websitePrice,two,data.rentMoney)
      return data.rentMoney
    } else if (data.packageName.type == 2){
      //租满即送 租满归还 是官网价*总价系数除以最低租期
      var one = floatObj.multiply(totalPricesRate,websitePrice);
      var two = floatObj.multiply(one,rentRate)
      if (index<=6){
        data.rentMoney = toFixed(floatObj.divide(floatObj.multiply(two,parseFloat(getRatio())),6),2);
      }
      if (index>6 && index < 12){
        var rentMoney = toFixed(floatObj.divide(floatObj.multiply(two,parseFloat(getRatio())),6),2);
        var sixMonthMoney = toFixed(floatObj.multiply(parseFloat(rentMoney),6),2);
        data.rentMoney = toFixed(floatObj.divide(floatObj.subtract(two,sixMonthMoney),6),2);
      }

      if (index == 12){
        var rentMoney = toFixed(floatObj.divide(floatObj.multiply(two,parseFloat(getRatio())),6),2);
        var sixMonthMoney = toFixed(floatObj.multiply(parseFloat(rentMoney),6),2);
        var rentMoney2 = toFixed(floatObj.divide(floatObj.subtract(two,sixMonthMoney),6),2);
        data.rentMoney = toFixed(floatObj.subtract(floatObj.subtract(two,sixMonthMoney),floatObj.multiply(rentMoney2,5)),2);
      }
      return data.rentMoney
    } else if (data.packageName.type == 3){
      //租满即送 灵活租 是官网价*总价系数-买断尾款 除以最低租期
      var one = floatObj.multiply(totalPricesRate,websitePrice);
      var two = floatObj.subtract(one,buyoutBalancePayment)
      var three = floatObj.multiply(two,rentRate)
      console.log("租满即送 计算每一期租金",totalPricesRate,websitePrice,buyoutBalancePayment,one,two)

      if (index<=6){
        data.rentMoney = toFixed(floatObj.divide(floatObj.multiply(three,parseFloat(getRatio())),6),2);
      }
      if (index>6 && index < lease){
        var rentMoney = toFixed(floatObj.divide(floatObj.multiply(three,parseFloat(getRatio())),6),2);
        var sixMonthMoney = toFixed(floatObj.multiply(parseFloat(rentMoney),6),2);
        data.rentMoney = toFixed(floatObj.divide(floatObj.subtract(three,sixMonthMoney),lease-6),2);
      }

      if (index == lease){
        var rentMoney = toFixed(floatObj.divide(floatObj.multiply(three,parseFloat(getRatio())),6),2);
        var sixMonthMoney = toFixed(floatObj.multiply(parseFloat(rentMoney),6),2);
        var rentMoney2 = toFixed(floatObj.divide(floatObj.subtract(three,sixMonthMoney),lease-6),2);
        data.rentMoney = toFixed(floatObj.subtract(floatObj.subtract(three,sixMonthMoney),floatObj.multiply(rentMoney2,lease-7)),2);
      }

      return data.rentMoney
    }else if (data.packageName.type == 4){
      //租满即送 灵活租 是官网价*总价系数-买断尾款 除以最低租期
      var one = floatObj.multiply(totalPricesRate,websitePrice);
      var two = floatObj.subtract(one,buyoutBalancePayment)
      var three = floatObj.multiply(two,rentRate)
      console.log("租满即送 计算每一期租金",totalPricesRate,websitePrice,buyoutBalancePayment,one,two)

      if (index<=6){
        data.rentMoney = toFixed(floatObj.divide(floatObj.multiply(three,parseFloat(getRatio())),6),2);
      }
      if (index>6 && index < lease){
        var rentMoney = toFixed(floatObj.divide(floatObj.multiply(three,parseFloat(getRatio())),6),2);
        var sixMonthMoney = toFixed(floatObj.multiply(parseFloat(rentMoney),6),2);
        data.rentMoney = toFixed(floatObj.divide(floatObj.subtract(three,sixMonthMoney),lease-6),2);
      }

      if (index == lease){
        var rentMoney = toFixed(floatObj.divide(floatObj.multiply(three,parseFloat(getRatio())),6),2);
        var sixMonthMoney = toFixed(floatObj.multiply(parseFloat(rentMoney),6),2);
        var rentMoney2 = toFixed(floatObj.divide(floatObj.subtract(three,sixMonthMoney),lease-6),2);
        data.rentMoney = toFixed(floatObj.subtract(floatObj.subtract(three,sixMonthMoney),floatObj.multiply(rentMoney2,lease-7)),2);
      }
      return data.rentMoney
    }
  }
  return ""
}

//计算总价 官网价*总价系数
export const calculateAllMoney  = (data) => {
  if (checkNumber(data.totalPricesRate)&&checkNumber(data.websitePrice)){
    var totalPricesRate = toFixed(parseFloat(data.totalPricesRate),2);
    var websitePrice = toFixed(parseFloat(data.websitePrice),2);
    var one = floatObj.multiply(totalPricesRate,websitePrice);
    return toFixed(one,2);
  }
  return ""
}

//计算总租金 官网价*总价系数*租金系数
export const calculateRentMoney  = (data) => {
  if (checkNumber(data.totalPricesRate)&&checkNumber(data.websitePrice)){
    var totalPricesRate = toFixed(parseFloat(data.totalPricesRate),2);
    var websitePrice = toFixed(parseFloat(data.websitePrice),2);
    var rentRate = toFixed(parseFloat(data.rentRate),2);
    var one = floatObj.multiply(totalPricesRate,websitePrice);
    var buyoutBalancePayment = toFixed(parseFloat(data.buyoutBalancePayment),2);
    buyoutBalancePayment = buyoutBalancePayment<0?0:buyoutBalancePayment;
    if (data.packageName.type == 3 || data.packageName.type == 4){
      one = floatObj.subtract(one,buyoutBalancePayment)
    }
    var two = floatObj.multiply(one,rentRate);
    return toFixed(two,2);
  }
  return ""
}

//租满即送，计算租期内总租金 (官网价*总价系数 - 买断价) * 租期 / 12
export const calculateRentLimitMoney  = (data,lease,maxLease = 12) => {
  console.log("totalPricesRate",data)

  if (checkNumber(data.totalPricesRate)&&checkNumber(data.websitePrice)&&checkNumber(data.buyoutBalancePayment)){
    var totalPricesRate = toFixed(parseFloat(data.totalPricesRate),2);
    var websitePrice = toFixed(parseFloat(data.websitePrice),2);
    var buyoutBalancePayment = toFixed(parseFloat(data.buyoutBalancePayment),2);
    buyoutBalancePayment = buyoutBalancePayment<0?0:buyoutBalancePayment;

    var one = toFixed(floatObj.multiply(totalPricesRate,websitePrice),2);
    var two = toFixed(floatObj.subtract(one,buyoutBalancePayment),2);
    var three = toFixed(floatObj.multiply(two,lease),2);
    console.log("租满即送，计算租期内总租金",totalPricesRate,"websitePrice",websitePrice,"buyoutBalancePayment",buyoutBalancePayment,"one",one,"two",two,"three",three,"rent",toFixed(floatObj.divide(three,maxLease),2))
    //租满即送，计算租期内总租金 1.60 websitePrice 8999.00 buyoutBalancePayment 100.00 one 14398.40 two 14298.40 three 171580.80 rent 7149.20
    return toFixed(floatObj.divide(three,maxLease),2);
  }
  return ""
}

export const toFixed = (num, digit) =>{
  num = num?num:0;
  if(Object.is(parseFloat(num), NaN)) {
    throw new Error (`传入的值：${num}不是一个数字`);
  }
  num = parseFloat(num);
  return (Math.round((num + Number.EPSILON) * Math.pow(10, digit)) / Math.pow(10, digit)).toFixed(digit);
}

//计算第一期租金
export const calculateFirstPerRentMoney  = (data,lease) => {
  var  rentPerMoney = calculatePerRentMoney(data,lease);
  console.log("calculateFirstPerRentMoney 每一期租金",lease,rentPerMoney)
  var rentMoney = 0;
  if (data.packageName.type == 3 || data.packageName.type == 4){
    rentMoney = calculateRentLimitMoney(data,lease,lease)
    console.log("calculateFirstPerRentMoney 计算第一期租金 - 租金",lease,rentMoney)
  }else{
    rentMoney = calculateRentMoney(data);
  }

  console.log("calculateFirstPerRentMoney 总租金",rentMoney)

  // var rentRate = toFixed(parseFloat(data.rentRate),2);
  // rentMoney = floatObj.multiply(rentMoney,rentRate)

  if (checkNumber(rentMoney)&&checkNumber(rentPerMoney)&&checkNumber(lease)){
    var rentMoneyf = toFixed(parseFloat(rentMoney),2);
    var rentPerMoneyf = toFixed(parseFloat(rentPerMoney),2);
    var leasef = toFixed(parseFloat(lease),2);
    var one = floatObj.multiply(rentPerMoneyf,leasef - 1);

    console.log("calculateFirstPerRentMoney 计算第一期租金",rentMoneyf,rentPerMoneyf,leasef,one,floatObj.subtract(rentMoneyf,one))

    return toFixed(floatObj.subtract(rentMoneyf,one),2);
  }
  return ""
}

// 计算买断尾款
// 增长幅度公式： A = （总价系数 - 1.255）/ 3
// 第4个月系数：1.25 + A
// 第5个月系数：1.25 + A * 2
// 第6个月系数：1.25 + A * 3
// 后面6到12个月买断系数都和第6个月一样
//计算买断尾款
export const calculateBuyoutMoney  = (data,max = true) => {
  var periodType = 2
  var billingCycle = 0;
  var miniLease = 3;
  var maxLease = 12;
  if (checkNumber(data.periodType)){
    periodType = parseInt(data.periodType);
  }
  if (checkNumber(data.billingCycle)){
    billingCycle = parseInt(data.billingCycle);
  }
  if (checkNumber(data.miniLease)){
    miniLease = parseInt(data.miniLease);
  }
  if (checkNumber(data.maxLease)){
    maxLease = parseInt(data.maxLease);
  }
  var stage = max?maxLease:miniLease;
  if (checkNumber(data.totalPricesRate)&&checkNumber(data.websitePrice)&&checkNumber(data.rentRate)&&checkNumber(data.buyoutBalancePayment)){
    var totalPricesRate = toFixed(parseFloat(data.totalPricesRate),2);//总价系数
    var websitePrice = toFixed(parseFloat(data.websitePrice),2);//官网价
    var rentRate = toFixed(parseFloat(data.rentRate),2);//租金系数
    var buyoutBalancePayment = toFixed(parseFloat(data.buyoutBalancePayment),2);
    if (data.packageName.type == 1){
      var one = floatObj.multiply(totalPricesRate,websitePrice);
      var two = floatObj.subtract(1.00,rentRate)
      var three = floatObj.multiply(one,two)
      data.buyoutMoney = toFixed(three,2);
      // data.buyoutMoney = (totalPricesRate*websitePrice - (totalPricesRate*websitePrice*rentRate)),2);
      return data.buyoutMoney
    } else if (data.packageName.type == 2){
      var one = floatObj.multiply(totalPricesRate,websitePrice);
      var two = floatObj.subtract(1.00,rentRate)
      var three = floatObj.multiply(one,two)
      data.buyoutMoney = toFixed(three,2);
      // data.buyoutMoney = (totalPricesRate*websitePrice - (totalPricesRate*websitePrice*rentRate)),2);
      return data.buyoutMoney
    } else if (data.packageName.type == 3){
      var one = floatObj.multiply(totalPricesRate,websitePrice);
      var two = floatObj.subtract(one,buyoutBalancePayment)
      var three = floatObj.multiply(two,rentRate)
      var six = floatObj.subtract(one,three)
      data.buyoutMoney = toFixed(six,2);
      console.log("租满买断 长租 totalPricesRate:",totalPricesRate,"websitePrice:",websitePrice,"buyoutBalancePayment",buyoutBalancePayment,one,two,three,six)
      // data.buyoutMoney = (totalPricesRate*websitePrice-((totalPricesRate*websitePrice-buyoutBalancePayment)*rentRate/12*miniLease)+buyoutBalancePayment),2);
      return data.buyoutMoney
    }else if (data.packageName.type == 4){
      var one = floatObj.multiply(totalPricesRate,websitePrice);
      var two = floatObj.subtract(one,buyoutBalancePayment)
      var three = floatObj.multiply(two,rentRate)
      var six = floatObj.subtract(one,three)
      data.buyoutMoney = toFixed(six,2);
      console.log("租满买断 短租 totalPricesRate:",totalPricesRate,"websitePrice:",websitePrice,"buyoutBalancePayment",buyoutBalancePayment,one,two,three,six)
      // data.buyoutMoney = (totalPricesRate*websitePrice-((totalPricesRate*websitePrice-buyoutBalancePayment)*rentRate/12*miniLease)+buyoutBalancePayment),2);
      return data.buyoutMoney
    }
  }
  return ""
}
//计算滞纳金
export const calculateLateFeeMoney = (data) => {
  console.log("计算滞纳金",data)
  if (checkNumber(data.totalPricesRate)&&checkNumber(data.websitePrice)&&checkNumber(data.rentRate)&&checkNumber(data.buyoutBalancePayment)&&checkNumber(data.lateFeeMoney)){
    var totalPricesRate = toFixed(parseFloat(data.totalPricesRate),2);
    var websitePrice = toFixed(parseFloat(data.websitePrice),2);
    var rentRate = toFixed(parseFloat(data.rentRate),2);
    var lateFeeMoney = toFixed(parseFloat(data.lateFeeMoney),2);
    var buyoutBalancePayment = toFixed(parseFloat(data.buyoutBalancePayment),2);
    if (data.packageName.type == 1){
      return toFixed((totalPricesRate*websitePrice*rentRate/12/30*lateFeeMoney),2);
    } else if (data.packageName.type == 2){
      return toFixed((totalPricesRate*websitePrice*rentRate/12/30*lateFeeMoney),2);
    } else if (data.packageName.type == 3){
      // if (data.packageName.periodType == 1)
      return toFixed(((totalPricesRate*websitePrice-buyoutBalancePayment)*rentRate/12/30*lateFeeMoney),2);
    }else if (data.packageName.type == 4){
      return toFixed(((totalPricesRate*websitePrice-buyoutBalancePayment)*rentRate/12/30*lateFeeMoney),2);
    }
  }
}

export const isVip = () => {
  return process.env.VUE_APP_VERSION == "vip"
}

//返回待付已付信息
export const calculateMoneyStats = (bills) => {
  var money= 0.0;//账单总金额
  var real_money= 0.0;//账单实际总金额
  var fact_pay_money = 0.0;//已付
  var reduction_money = 0.0;//减免金额
  var coupon_money = 0.0;//优惠券抵消金额
  var deposit_money = 0.0;//押金抵消
  var first_money = 0.0;//首期
  var real_pay = 0.0;//实付
  for (const bill of bills) {
      money = floatObj.add(money,parseFloat(bill.money?bill.money:0));
      fact_pay_money = floatObj.add(fact_pay_money,parseFloat((bill.status == 2|| bill.status == 3)?(bill.money?bill.money:0):0.0));
      reduction_money = floatObj.add(reduction_money,parseFloat(bill.reductionMoney?bill.reductionMoney:0));
      coupon_money = floatObj.add(coupon_money,parseFloat(bill.couponMoney?bill.couponMoney:0));
      deposit_money = floatObj.add(deposit_money,parseFloat(bill.depositMoney?bill.depositMoney:0));
      first_money = floatObj.add(first_money,parseFloat((bill.firstBill == 2|| bill.first)?(bill.money?bill.money:0):0.0));
      if (bill.type != 2)
        real_money = floatObj.add(real_money,parseFloat(bill.money?bill.money:0));
  }
  real_pay = floatObj.subtract(fact_pay_money,reduction_money);
  return {
    money:money,
    firstMoney:first_money,
    factPayMoney:fact_pay_money,
    reductionMoney:reduction_money,
    couponMoney:coupon_money,
    depositMoney:deposit_money,
    realPay:real_pay,
    realMoney:real_money,
  }
}

//生成订单
export const newOrderBills = (goodsInfo,goodsSombination,lease) => {
  //根据商品信息和套餐，生成订单
  // var lease;
  var totalPricesRate;//总价系数
  var rentMoney;//租金
  var rentPerMoney;//每一期租金
  var extraServiceId;//增值服务
  const bills = [];
  //添加押金
  console.log("生成 1newOrderBills：",lease)
  const  data = Object.assign({totalPricesRate:goodsInfo.totalPricesRate},goodsSombination);
  //总租金
  const allMoney = calculateRentMoney(data);
  //每一期租金
  const  money = calculatePerRentMoney(data,lease);
  //第一期租金 等于 总租金-(每一期租金*(租期-1))
  const firstRentMoney = toFixed(allMoney - floatObj.multiply(money,lease-1),2);
  console.log("生成 3newOrderBills：",lease)
  console.log("生成 4newOrderBills：",lease,firstRentMoney)
  for (let i = 1; i <= lease; i++) {
    var rentBill = {};
    rentBill.money = (i == 1?firstRentMoney:money);//租金
    rentBill.type = 5
    rentBill.typeName = "租金"
    rentBill.orderNumber = i;
    rentBill.first = false;
    bills.push(rentBill)
  }

  return bills;
}

//生成订单 高级版
export const newVipOrderBills = (goodsInfo,goodsSombination,lease) => {
  //根据商品信息和套餐，生成订单
  // var lease;
  var totalPricesRate;//总价系数
  var rentMoney;//租金
  var rentPerMoney;//每一期租金
  var extraServiceId;//增值服务
  const bills = [];
  //添加押金

  const  data = Object.assign({totalPricesRate:goodsInfo.totalPricesRate},goodsSombination);

  for (let i = 1; i <= lease; i++) {
    var rentBill = {};
    rentBill.money = calculateVipPerRentMoney(data,i,lease);
    rentBill.type = 5
    rentBill.typeName = "租金"
    rentBill.orderNumber = i;
    rentBill.first = false;
    bills.push(rentBill)
  }

  return bills;
}

export const goodsPlanInfo = {
  defaultCycle : "2", //默认期数单位 1是天 2时月
  defaultTotalPricesRate : 1.3, //默认总价系数
  maxTotalPricesRate : 1.36, //默认总价系数
  billing_cycle_day : "7", //默认
  billing_cycle_month : "1", //默认
  miniIndex:function getMiniIndex(type,cycle,value){
    var data = defaultPlanInfo[type].miniLeaseList[cycle-1];
    for (const index in data) {
      if (data[index]==value){
        return index;
      }
    }
  }
}
