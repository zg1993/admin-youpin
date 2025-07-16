import dayjs from "dayjs";
import { validatenull } from "./validate";
import store from "@/store/index";

//表单序列化
export const serialize = (data) => {
  let list = [];
  Object.keys(data).forEach((ele) => {
    list.push(`${ele}=${data[ele]}`);
  });
  return list.join("&");
};
export const getObjType = (obj) => {
  var toString = Object.prototype.toString;
  var map = {
    "[object Boolean]": "boolean",
    "[object Number]": "number",
    "[object String]": "string",
    "[object Function]": "function",
    "[object Array]": "array",
    "[object Date]": "date",
    "[object RegExp]": "regExp",
    "[object Undefined]": "undefined",
    "[object Null]": "null",
    "[object Object]": "object",
  };
  if (obj instanceof Element) {
    return "element";
  }
  return map[toString.call(obj)];
};

/**
 * 对象深拷贝
 */
export const deepClone = (data) => {
  var type = getObjType(data);
  var obj;
  if (type === "array") {
    obj = [];
  } else if (type === "object") {
    obj = {};
  } else {
    //不再具有下一层次
    return data;
  }
  if (type === "array") {
    for (var i = 0, len = data.length; i < len; i++) {
      obj.push(deepClone(data[i]));
    }
  } else if (type === "object") {
    for (var key in data) {
      obj[key] = deepClone(data[key]);
    }
  }
  return obj;
};
/**
 * 设置灰度模式
 */
export const toggleGrayMode = (status) => {
  if (status) {
    document.body.className = document.body.className + " grayMode";
  } else {
    document.body.className = document.body.className.replace(" grayMode", "");
  }
};
/**
 * 设置主题
 */
export const setTheme = (name) => {
  document.body.className = name;
};

/**
 * 加密处理
 */
export const encryption = (params) => {
  let { data, type, param, key } = params;
  let result = JSON.parse(JSON.stringify(data));
  if (type == "Base64") {
    param.forEach((ele) => {
      result[ele] = btoa(result[ele]);
    });
  } else if (type == "Aes") {
    param.forEach((ele) => {
      result[ele] = window.CryptoJS.AES.encrypt(result[ele], key).toString();
    });
  }
  return result;
};

/**
 * 浏览器判断是否全屏
 */
export const fullscreenToggel = () => {
  if (fullscreenEnable()) {
    exitFullScreen();
  } else {
    reqFullScreen();
  }
};
/**
 * esc监听全屏
 */
export const listenfullscreen = (callback) => {
  function listen() {
    callback();
  }
  document.addEventListener("fullscreenchange", function () {
    listen();
  });
  document.addEventListener("mozfullscreenchange", function () {
    listen();
  });
  document.addEventListener("webkitfullscreenchange", function () {
    listen();
  });
  document.addEventListener("msfullscreenchange", function () {
    listen();
  });
};
/**
 * 浏览器判断是否全屏
 */
export const fullscreenEnable = () => {
  var isFullscreen =
    document.isFullScreen ||
    document.mozIsFullScreen ||
    document.webkitIsFullScreen;
  return isFullscreen;
};

/**
 * 浏览器全屏
 */
export const reqFullScreen = () => {
  if (document.documentElement.requestFullScreen) {
    document.documentElement.requestFullScreen();
  } else if (document.documentElement.webkitRequestFullScreen) {
    document.documentElement.webkitRequestFullScreen();
  } else if (document.documentElement.mozRequestFullScreen) {
    document.documentElement.mozRequestFullScreen();
  }
};
/**
 * 浏览器退出全屏
 */
export const exitFullScreen = () => {
  if (document.documentElement.requestFullScreen) {
    document.exitFullScreen();
  } else if (document.documentElement.webkitRequestFullScreen) {
    document.webkitCancelFullScreen();
  } else if (document.documentElement.mozRequestFullScreen) {
    document.mozCancelFullScreen();
  }
};
/**
 * 递归寻找子类的父类
 */

export const findParent = (menu, id) => {
  for (let i = 0; i < menu.length; i++) {
    if (menu[i].children.length != 0) {
      for (let j = 0; j < menu[i].children.length; j++) {
        if (menu[i].children[j].id == id) {
          return menu[i];
        } else {
          if (menu[i].children[j].children.length != 0) {
            return findParent(menu[i].children[j].children, id);
          }
        }
      }
    }
  }
};
/**
 * 判断2个对象属性和值是否相等
 */

/**
 * 动态插入css
 */

export const loadStyle = (url) => {
  const link = document.createElement("link");
  link.type = "text/css";
  link.rel = "stylesheet";
  link.href = url;
  const head = document.getElementsByTagName("head")[0];
  head.appendChild(link);
};
/**
 * 判断路由是否相等
 */
export const diff = (obj1, obj2) => {
  delete obj1.close;
  var o1 = obj1 instanceof Object;
  var o2 = obj2 instanceof Object;
  if (!o1 || !o2) {
    /*  判断不是对象  */
    return obj1 === obj2;
  }

  if (Object.keys(obj1).length !== Object.keys(obj2).length) {
    return false;
    //Object.keys() 返回一个由对象的自身可枚举属性(key值)组成的数组,例如：数组返回下表：let arr = ["a", "b", "c"];console.log(Object.keys(arr))->0,1,2;
  }

  for (var attr in obj1) {
    var t1 = obj1[attr] instanceof Object;
    var t2 = obj2[attr] instanceof Object;
    if (t1 && t2) {
      return diff(obj1[attr], obj2[attr]);
    } else if (obj1[attr] !== obj2[attr]) {
      return false;
    }
  }
  return true;
};
/**
 * 根据字典的value显示label
 */
export const findByvalue = (dic, value) => {
  let result = "";
  if (validatenull(dic)) return value;
  if (
    typeof value == "string" ||
    typeof value == "number" ||
    typeof value == "boolean"
  ) {
    let index = 0;
    index = findArray(dic, value);
    if (index != -1) {
      result = dic[index].label;
    } else {
      result = value;
    }
  } else if (value instanceof Array) {
    result = [];
    let index = 0;
    value.forEach((ele) => {
      index = findArray(dic, ele);
      if (index != -1) {
        result.push(dic[index].label);
      } else {
        result.push(value);
      }
    });
    result = result.toString();
  }
  return result;
};
/**
 * 根据字典的value查找对应的index
 */
export const findArray = (dic, value) => {
  for (let i = 0; i < dic.length; i++) {
    if (dic[i].value == value) {
      return i;
    }
  }
  return -1;
};
/**
 * 生成随机len位数字
 */
export const randomLenNum = (len, date) => {
  let random = "";
  random = Math.ceil(Math.random() * 100000000000000)
    .toString()
    .substr(0, len ? len : 4);
  if (date) random = random + Date.now();
  return random;
};
/**
 * 打开小窗口
 */
export const openWindow = (url, title, w, h) => {
  // Fixes dual-screen position                            Most browsers       Firefox
  const dualScreenLeft =
    window.screenLeft !== undefined ? window.screenLeft : screen.left;
  const dualScreenTop =
    window.screenTop !== undefined ? window.screenTop : screen.top;

  const width = window.innerWidth
    ? window.innerWidth
    : document.documentElement.clientWidth
    ? document.documentElement.clientWidth
    : screen.width;
  const height = window.innerHeight
    ? window.innerHeight
    : document.documentElement.clientHeight
    ? document.documentElement.clientHeight
    : screen.height;

  const left = width / 2 - w / 2 + dualScreenLeft;
  const top = height / 2 - h / 2 + dualScreenTop;
  const newWindow = window.open(
    url,
    title,
    "toolbar=no, location=no, directories=no, status=no, menubar=no, scrollbars=no, resizable=yes, copyhistory=no, width=" +
      w +
      ", height=" +
      h +
      ", top=" +
      top +
      ", left=" +
      left
  );

  // Puts focus on the newWindow
  if (window.focus) {
    newWindow.focus();
  }
};

/**
 * 获取顶部地址栏地址
 */
export const getTopUrl = () => {
  return window.location.href.split("/#/")[0];
};

/**
 * 获取url参数
 * @param name 参数名
 */
export const getQueryString = (name) => {
  let reg = new RegExp("(^|&)" + name + "=([^&]*)(&|$)", "i");
  let r = window.location.search.substr(1).match(reg);
  if (r != null) return unescape(decodeURI(r[2]));
  return null;
};

export const getGenderByIdNumber = (idNumber) => {
  if (idNumber) {
    let genderCode; // 性别代码
    if (idNumber.length == 18) {
      // 二代身份证号码长度为18位（第17位为性别代码）
      genderCode = idNumber.charAt(16);
    } else if (idNumber.length == 15) {
      // 一代身份证号码长度为15位（第15位为性别代码）
      genderCode = idNumber.charAt(14);
    }
    if (genderCode && !isNaN(genderCode)) {
      // 两代身份证号码的性别代码都为男奇女偶
      if (parseInt(genderCode) % 2 == 0) {
        return "女";
      }
      return "男";
    }
  }
};

export const getAge = function (identityCard) {
  if (!identityCard) {
    return "";
  }
  let len = (identityCard + "").length;
  let strBirthday = "";
  if (len == 18) {
    //处理18位的身份证号码从号码中得到生日和性别代码
    strBirthday =
      identityCard.substr(6, 4) +
      "/" +
      identityCard.substr(10, 2) +
      "/" +
      identityCard.substr(12, 2);
  }
  if (len == 15) {
    let birthdayValue = "";
    birthdayValue = identityCard.charAt(6) + identityCard.charAt(7);
    if (parseInt(birthdayValue) < 10) {
      strBirthday =
        "20" +
        identityCard.substr(6, 2) +
        "/" +
        identityCard.substr(8, 2) +
        "/" +
        identityCard.substr(10, 2);
    } else {
      strBirthday =
        "19" +
        identityCard.substr(6, 2) +
        "/" +
        identityCard.substr(8, 2) +
        "/" +
        identityCard.substr(10, 2);
    }
  }
  let birthDate = new Date(strBirthday);
  let nowDateTime = new Date();
  let age = nowDateTime.getFullYear() - birthDate.getFullYear();
  //再考虑月、天的因素;.getMonth()获取的是从0开始的，这里进行比较，不需要加1
  if (
    nowDateTime.getMonth() < birthDate.getMonth() ||
    (nowDateTime.getMonth() == birthDate.getMonth() &&
      nowDateTime.getDate() < birthDate.getDate())
  ) {
    age--;
  }
  return age;
};

//处理货币和数字，显示易于阅读
export function formatMoney(money, language = "en") {
  // 保留原有值的小数
  if (money === undefined) return "";
  let fractionDigits = 0;
  let value = String(money);
  let valueSplit = value.split(".");
  if (valueSplit.length == 2) {
    fractionDigits = valueSplit[1].length;
  }
  return "en" == language
    ? Intl.NumberFormat("en-US", {
        minimumFractionDigits: fractionDigits,
        maximumFractionDigits: fractionDigits,
      }).format(money)
    : Intl.NumberFormat("zh-CN", {
        style: "currency",
        currency: "CNY",
        minimumFractionDigits: fractionDigits,
        maximumFractionDigits: fractionDigits,
      }).format(money);
}

// 旧方法有时间优化后可以丢弃
export function handleMoney(str) {
  const regex = /(\d+|\+)/g; // 匹配数字或 "+"
  if (!str) {
    return "--";
  }
  const matches = [...str.matchAll(regex)].map((m) => m[0]);
  if (1 == matches.length) {
    return formatMoney(matches[0]);
  } else {
    // 暂时不优化区间显示
    return str;
    // let joinStr = "+" == matches[1] ? "+" : formatMoney(matches[1]);
    // return `${formatMoney(matches[0])}~${joinStr}`;
  }
}

export function desensitizeIdCard(idCard) {
  return idCard.replace(/^(\d{6})\d{8}(\d{4})$/, "$1********$2");
}

// 通过给定的时间范围获取日期范围
export function getDateRange(startDate, endDate, dateFormat = "MM-DD") {
  const result = [];
  let current = dayjs(startDate);
  let end = dayjs(endDate);
  while (current.isBefore(end) || current.isSame(end)) {
    result.push(current.format(dateFormat));
    current = current.add(1, "day");
  }
  return result;
}

// form使用详情赋值
export function formAssign(target, source) {
  if (source && Object.keys(source).length) {
    for (let [k, v] of Object.entries(source)) {
      if ((v == "" && target[k]) || v == -1 || k == "clientExtendInfo") {
        // console.log(`${k}: ${v}`);
      } else {
        target[k] = v;
      }
    }
  }
}

// 通过创建a标签取下载文档，相比window.open更灵活
export function downloadFile(url, filename = "file") {
  let dlLink = document.createElement("a");
  dlLink.href = url;
  dlLink.download = filename;
  document.body.appendChild(dlLink);
  dlLink.click();
  setTimeout(() => {
    document.body.removeChild(dlLink);
  });
}

// 通过请求方式可以通过签名验证
// export async function downloadWithAuth(url, filename = "file") {
//   const response = await fetch(url, {
//     headers: { Authorization: "Bearer xxx" },
//   });
//   const blob = await response.blob();
//   const blobUrl = URL.createObjectURL(blob);

//   const dlLink = document.createElement("a");
//   dlLink.href = blobUrl;
//   dlLink.download = filename;
//   document.body.appendChild(dlLink);
//   dlLink.click();

//   setTimeout(() => {
//     document.body.removeChild(dlLink);
//     URL.revokeObjectURL(blobUrl);
//   }, 100);
// }

// 拼接url和query参数
export function buildUrl(baseUrl, params) {
  const url = new URL(baseUrl);
  const searchParams = new URLSearchParams();
  for (const key in params) {
    if (params[key] !== undefined && params[key] !== null) {
      searchParams.append(key, params[key]);
    }
  }
  url.search = searchParams.toString();
  return url.toString();
}

//兼容 中闽的image src 是完整地址，之前使用的是https://jindisc.oss-cn-hangzhou.aliyuncs.com/ + 后端返回的拼接地址
export function compatibleUrl(url) {
  return url.startsWith("http") ? url : store.state.common.cloudDomain + url;
}

// 数组去重（保留最后一个相同元素）
export function keepLastDuplicates(arr) {
  const map = new Map();
  arr.forEach((item, index) => {
    map.set(item, index);
  });
  return arr.filter((item, index) => map.get(item) === index);
}

// 时间显示 今天只显示时分，昨天显示昨天+时分， 今年显示月日+时分，其余显示年月日+时分
// 接受参数可以是时间戳和字符串
export function formatDisplayTime(time) {
  let now = dayjs();
  let displayTime = dayjs(time);
  let diffDays = now.diff(displayTime, "day");
  if (diffDays == 1 && now.date() == displayTime.date()) {
    return displayTime.format("HH:mm");
  } else if (diffDays <= 1 && now.date() - displayTime.date() == 1) {
    return `昨天 ${displayTime.format("HH:mm")}`;
  } else if (displayTime.year() == now.year()) {
    return displayTime.format("MM-DD HH:mm");
  } else {
    return displayTime.format("YYYY-MM-DD HH:mm");
  }
}

// 去除查询参数前后的空格（包括）
export function trimmedParams(params) {
  const trimParams = Object.keys(params).reduce((acc, key) => {
    acc[key] =
      typeof params[key] === "string" ? params[key].trim() : params[key];
    return acc;
  }, {});
  return trimParams;
}

// 处理路径或者url拼接
export function joinUrlPaths(...parts) {
  return parts
    .map((part) => part.replace(/^\/+|\/+$/g, ""))
    .filter((part) => part)
    .join("/");
}

//原生js base64编码和解码， 处理unicode字符
export function encodeUnicodeBase64(str) {
  return btoa(
    encodeURIComponent(str).replace(/%([0-9A-F]{2})/g, (match, p1) =>
      String.fromCharCode("0x" + p1)
    )
  );
}

export function decodeUnicodeBase64(str) {
  return decodeURIComponent(
    atob(str)
      .split("")
      .map((c) => "%" + ("00" + c.charCodeAt(0).toString(16)).slice(-2))
      .join("")
  );
}

//动态加载js文件
export function loadScript(src) {
  return new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = src;
    script.onload = resolve;
    script.onerror = reject;
    document.head.appendChild(script);
  });
}
