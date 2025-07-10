// 后台管理常用数据字典，避免频繁调用接口
import {
  SET_CHANNELIST,
  SET_COMMON_DICT,
  CLEAR_DATADICT,
  CLEAR_LOCAL_DATADICT,
  CODE_LIST,
} from "./mutationsType";
import { getChannelList, getCommonDict } from "@/api/system/dataDict";
import { setStore, getStore, removeStore } from "@/util/store";
import website from "@/config/website";

const dataDict = {
  state: {
    channelList: getStore({ name: SET_CHANNELIST }) || [],
    commonDict: getStore({ name: SET_COMMON_DICT }) || {},
  },
  actions: {
    clearLocalStorage({ commit }) {
      commit(CLEAR_LOCAL_DATADICT);
    },
    clearDataDict({ commit }) {
      commit(CLEAR_DATADICT);
    },

    async getSingleDict({ commit, state }, code) {
      let data = state.commonDict;
      if (data[code]) {
        return data[code];
      } else {
        const res = await getCommonDict({ code });
        if (res?.data?.code == 200) {
          data[code] = res?.data?.data;
          commit(SET_COMMON_DICT, data);
          return data[code];
        }
      }
    },

    async getCommonDictCommit({ commit }) {
      try {
        let data = {};
        let requests = [];
        CODE_LIST.forEach((code) => {
          let p = () => getCommonDict({ code });
          requests.push(p);
        });
        const resList = await Promise.all(requests.map((fn) => fn()));
        CODE_LIST.forEach((code, index) => {
          if (resList[index]?.data?.code == 200) {
            data[code] = resList[index]?.data?.data;
          }
        });
        // console.log("data: ", data);
        commit(SET_COMMON_DICT, data);
        // return data;
      } catch (e) {
        console.log(e);
      }
    },

    getChannelListCommit({ commit }) {
      return new Promise((resolve) => {
        getChannelList().then((res) => {
          const data = res.data.data;
          //   const dataDict = {};
          const dataList = [];
          for (let item of data) {
            let code = item.code;
            let name = item.name;
            // dataDict[code] = name;
            dataList.push({ code, name });
          }
          commit(SET_CHANNELIST, dataList);
          resolve();
        });
      });
    },
  },
  mutations: {
    [SET_CHANNELIST]: (state, data) => {
      state.channelList = data;
      setStore({
        name: SET_CHANNELIST,
        content: data,
        type: "session",
      });
    },

    [SET_COMMON_DICT]: (state, data) => {
      state.commonDict = data;
      setStore({
        name: SET_COMMON_DICT,
        content: data,
        type: "session",
      });
    },

    [CLEAR_DATADICT]: (state) => {
      state.channelList = [];
      state.commonDict = {};
      removeStore({ name: SET_CHANNELIST, type: "session" });
      removeStore({ name: SET_COMMON_DICT, type: "session" });
    },

    [CLEAR_LOCAL_DATADICT]: (state) => {
      if (window.localStorage.getItem(website.key + "-" + SET_CHANNELIST)) {
        console.log("clear localstorage SET_CHANNELIST");
        removeStore({ name: SET_CHANNELIST });
      }
      if (window.localStorage.getItem(website.key + "-" + SET_COMMON_DICT)) {
        console.log("clear localstorage SET_COMMON_DICT");
        removeStore({ name: SET_COMMON_DICT });
      }
    },
  },
};

export default dataDict;
