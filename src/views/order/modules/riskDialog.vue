<template>
  <el-dialog
    :title="title"
    :visible.sync="visible"
    class="risk-detail"
    width="86%"
    append-to-body="true"
    :before-close="handleClose"
  >
    <div class="header">
      <el-popconfirm title="确认获取最新报告数据吗？" @confirm="onClick">
        <el-button type="danger" class="updateBtn" slot="reference"
          >获取最新报告数据</el-button
        >
      </el-popconfirm>
      <span class="search-time">最后查询时间：{{ searchTime || "暂无" }} </span>
    </div>
    <div v-loading="loading" class="my-custom-spinner">
      <el-tabs type="card" v-model="activeTab">
        <el-tab-pane :name="RiskType.TZC">
          <span slot="label"><i class="el-icon-date"></i>探针C</span>
          <div v-if="!isEmptyRiskInfo">
            <probe-c :data="probeInfo"></probe-c>
          </div>
          <el-empty v-else description="未获取风控数据"></el-empty>
        </el-tab-pane>
        <el-tab-pane v-if="risk('buer')" :name="RiskType.XY">
          <span slot="label"><i class="el-icon-date"></i>新颜</span>
          <div v-if="!isEmptyRiskInfo">
            <base-info :data="userInfo"></base-info>
            <!-- <operator-info :data="this.operatorInfoData"></operator-info>
            <personal-info-court
              :courtData="personalInfoCourtData"
            ></personal-info-court> -->
            <radar-display :data="this.riskInfoData"></radar-display>
          </div>
          <el-empty v-else description="未获取风控数据"></el-empty>
        </el-tab-pane>
        <el-tab-pane v-if="risk('buer')" :name="RiskType.PAY">
          <span slot="label"><i class="el-icon-date"></i>支付行为</span>
          <div v-if="Object.keys(payBehaviorInfo).length">
            <pay-behavior-risk :data="payBehaviorInfo"></pay-behavior-risk>
          </div>
          <el-empty v-else description="未获取风控数据"></el-empty>
        </el-tab-pane>
        <el-tab-pane :name="RiskType.FY">
          <span slot="label"><i class="el-icon-date"></i>法院</span>
          <div v-if="!isEmptyRiskInfo">
            <personal-info-court
              :courtData="personalInfoCourtData"
            ></personal-info-court>
          </div>
          <el-empty v-else description="未获取风控数据"></el-empty>
        </el-tab-pane>
        <el-tab-pane :name="RiskType.SYS">
          <span slot="label"><i class="el-icon-date"></i>三要素</span>
          <div v-if="operatorInfoData">
            <operator-info :data="this.operatorInfoData"></operator-info>
          </div>
          <el-empty
            v-else
            :description="
              updateTimeDict[RiskType.SYS]
                ? '获取风控数据失败'
                : '未获取风控数据'
            "
          ></el-empty>
        </el-tab-pane>
        <el-tab-pane :name="RiskType.ONLINE">
          <span slot="label"><i class="el-icon-date"></i>在网时长</span>
          <div v-if="!isEmptyRiskInfo">
            <online-info :data="this.onlineDurationData"></online-info>
          </div>
          <el-empty v-else description="未获取风控数据"></el-empty>
        </el-tab-pane>

        <!-- <el-tab-pane :name="RiskType.BAIRONG">
          <span slot="label"><i class="el-icon-date"></i>百融</span>
          <div v-if="!isEmptyRiskInfo">
            <base-info :data="userInfo"></base-info>
            <detail-table-br :data="riskInfoBaiRongData"></detail-table-br>
          </div>
          <el-empty v-else description="未获取风控数据"></el-empty>
        </el-tab-pane>
        <el-tab-pane :name="RiskType.TIANCHUANG">
          <span slot="label"><i class="el-icon-date"></i>天创</span>
          <div v-if="Object.keys(daFuData).length">
            <dafu-risk :data="daFuData"></dafu-risk>
          </div>
          <el-empty v-else description="未获取风控数据"></el-empty>
        </el-tab-pane>
        <el-tab-pane :name="RiskType.XUANBEI">
          <span slot="label"><i class="el-icon-date"></i>轩贝租赁信息 </span>
          <div v-if="Object.keys(xuanBeiLeaseData).length">
            <xuanbei-risk :data="xuanBeiLeaseData"></xuanbei-risk>
          </div>
          <el-empty v-else description="未获取风控数据"></el-empty>
        </el-tab-pane> -->
      </el-tabs>
    </div>
  </el-dialog>
</template>
<script>
import { DataTypeCourt, RiskType } from "@/config/enums.js";
import { OperatorResultDict, OperatorTypeDict } from "@/const/enum";
import { getUserRiskDetail, getRiskDetail } from "@/api/order/clientrisk";
import operatorInfo from "../operatorInfo.vue";
import personalInfoCourt from "../personalInfoCourt.vue";
// import detailBaiRong from "./detailBaiRong.vue";
// import detailTableBr from "./detailTableBr.vue";
import radarDisplay from "../radarDisplay.vue";
import baseInfo from "./baseInfo.vue";
// import dafuRisk from "./dafuRisk.vue";
// import xuanbeiRisk from "./xuanbeiRisk.vue";
import onlineInfo from "./onlineInfo.vue";
import probeC from "./probeC.vue";
import payBehaviorRisk from "./payBehaviorRisk.vue";

export default {
  props: {
    data: { type: Object, default: () => ({}) },
  },
  components: {
    payBehaviorRisk,
    onlineInfo,
    // xuanbeiRisk,
    // dafuRisk,
    // detailTableBr,
    baseInfo,
    operatorInfo,
    personalInfoCourt,
    // detailBaiRong,
    radarDisplay,
    probeC,
  },
  data() {
    return {
      payBehaviorInfo: {},
      isRiskSearch: false, // 0806 判断调用接口类型
      updateTimeDict: {
        [RiskType.TZC]: "",
        [RiskType.XY]: "",
        [RiskType.PAY]: "",
        [RiskType.FY]: "",
        [RiskType.SYS]: "",
        [RiskType.ONLINE]: "",
      },
      RiskType,
      probeInfo: {},
      operatorInfoData: {},
      personalInfoCourtData: {},
      riskInfoData: {},
      riskInfoBaiRongData: {},
      userInfo: {},
      daFuData: {},
      xuanBeiLeaseData: {},
      onlineDurationData: {},

      clientId: "",
      isEmptyRiskInfo: false,
      loading: true,
      activeTab: RiskType.TZC,
      formData: {},
      title: "风控报告",
      DataTypeCourt,
      visible: false,
    };
  },
  computed: {
    searchTime() {
      return this.updateTimeDict[this.activeTab];
    },
  },
  mounted() {
    // this.onLoad();
  },
  methods: {
    risk(key) {
      return this.enable(
        key,
        process.env.VUE_APP_RISKID ? process.env.VUE_APP_RISKID : "1"
      );
    },
    jsonToObj(jsonString) {
      try {
        const obj = JSON.parse(jsonString);
        return obj;
      } catch (error) {
        console.log("解析风控JSON错误：", error, "jsonString: ", jsonString);
        return {};
      }
    },
    async onClick() {
      await this.onLoad(true);
    },
    processRiskInfo(resData) {
      if (Object.keys(resData).length) {
        this.isEmptyRiskInfo = false;
        // console.log("---", resData);

        // 0924 时间处理
        this.updateTimeDict[RiskType.TZC] = resData?.tanzhencUpdateTime;
        this.updateTimeDict[RiskType.XY] = resData?.respUpdateTime;
        this.updateTimeDict[RiskType.PAY] = resData?.zfxwLeaseUpdateTime;
        this.updateTimeDict[RiskType.FY] = resData?.personalUpdateTime;
        this.updateTimeDict[RiskType.SYS] = resData?.operatorUpdateTime;
        this.updateTimeDict[RiskType.ONLINE] = resData?.onlineUpdateTime;

        if (resData.respData) {
          const riskRes = this.jsonToObj(resData.respData);
          // console.log("riskRes: ", riskRes);
          if (riskRes?.data) {
            this.riskInfoData = riskRes.data;
          } else {
            console.log("全景雷达报告 为null!");
            this.riskInfoData = {};
          }
        } else {
          console.log("全景雷达报告 json为空!");
          this.riskInfoData = {};
        }
        // 支付行为分 1222
        if (resData.zfxwLeaseDataJson) {
          const payRes = this.jsonToObj(resData.zfxwLeaseDataJson);
          this.payBehaviorInfo = payRes.data;
        } else {
          console.log("支付行为分 json为空!");
          this.payBehaviorInfo = {};
        }
        this.$set(this, "payBehaviorInfo", this.payBehaviorInfo);
        // 0812 探针C
        if (resData.tanzhencDataJson) {
          const probeRes = this.jsonToObj(resData.tanzhencDataJson);
          // console.log("--------probeRes: ", probeRes);
          if (probeRes?.data) {
            this.probeInfo = probeRes.data;
          } else {
            console.log("探针C信息为空");
            this.probeInfo = {};
          }
        } else {
          this.probeInfo = {};
        }
        this.$set(this, "probeInfo", this.probeInfo);
        // console.log("---------: ", this.riskInfoData);
        // console.log("riskinfo: ", riskInfo);
        //在网时长 onlineDurationJson
        // if (resData.onlineDurationJson) {
        //   const onlineDuration = this.jsonToObj(resData.onlineDurationJson);
        //   this.onlineDurationData = onlineDuration.data;
        // } else {
        //   console.log("在网时长 json为空!");
        //   this.onlineDurationData = {};
        // }

        //在网时长
        if (resData.onlineDurationJson) {
          const operatorRes = this.jsonToObj(resData.onlineDurationJson);
          this.onlineDurationData = operatorRes.data;
          // console.log("在网时长", this.onlineDurationData);
        } else {
          console.log("在网时长 json为空!");
          this.onlineDurationData = {};
        }

        //运营商三要素 operatorInfoJson
        if (resData.operatorInfoJson) {
          const operatorRes = this.jsonToObj(resData.operatorInfoJson);
          this.operatorInfoData = operatorRes.data;
          // console.log("运营商----", this.operatorInfoData);
        } else {
          console.log("运营商三要素 json为空!");
          this.operatorInfoData = {};
        }

        // console.log("运营商： ", this.operatorInfo);
        //法院个人信息 personalInfoCourtJson
        if (resData.personalInfoCourtJson) {
          const courtRes = this.jsonToObj(resData.personalInfoCourtJson);
          this.personalInfoCourtData = courtRes.data;
        } else {
          console.log("法院个人信息 json为空!");
          this.personalInfoCourtData = {};
        }

        // console.log("法院信息：", this.personalInfoCourt);
        // 百融风控信息
        if (resData.brApiDataJson) {
          const riskBRRes = this.jsonToObj(resData.brApiDataJson);
          this.riskInfoBaiRongData = riskBRRes;
        } else {
          console.log("百融风控信息 json为空!");
          this.riskInfoBaiRongData = {};
        }
        // 天创 ⼤福分 风控信息
        if (resData.daFuDataJson) {
          const dafuRes = this.jsonToObj(resData.daFuDataJson);
          this.daFuData = dafuRes;
        } else {
          console.log("天创⼤福分风控信息 json为空!");
          this.daFuData = {};
        }
        this.$set(this, "daFuData", this.daFuData);
        // console.log("dafu: ", this.daFuData);
        // 轩贝租赁信息
        let xuanbeiRes;
        if (resData.xuanBeiLeaseDataJson) {
          xuanbeiRes = this.jsonToObj(resData.xuanBeiLeaseDataJson);
        } else {
          console.log("轩贝租赁信息 json为空!");
          xuanbeiRes = {};
        }

        // 0708 风控报告字段变动
        const isNew = resData?.isNew; // 1代表是新的结构，需要特殊处理
        // console.log(
        //   "----- isNew: ",
        //   isNew,
        //   this.operatorUpdateTime[RiskType.SYS]
        // );
        if (isNew === 1) {
          if (this.operatorInfoData) {
            this.operatorInfoData.resultMsg =
              OperatorResultDict[this.operatorInfoData.result] || "--";
            if (this.onlineDurationData?.TelPeriodXh) {
              this.operatorInfoData.operator =
                OperatorTypeDict[
                  this.onlineDurationData?.TelPeriodXh?.operation
                ];
            }
            // console.log(this.operatorInfoData, this.onlineDurationData);
          }
          let final_decision =
            this.personalInfoCourtData?.Rule?.result?.final_decision;
          let final_weight =
            this.personalInfoCourtData?.Rule?.result?.final_weight;
          let entryList = [];
          if (this.personalInfoCourtData?.ExecutionLimited) {
            for (let val of Object.values(
              this.personalInfoCourtData?.ExecutionLimited
            )) {
              if (!val?.sortTimeString) {
                val.sortTimeString = val.publishdate;
              }
              if (!val?.matchRatio) {
                val.matchRatio = val.signalRating;
              }
              if (!val?.body) {
                val.body = val.signalDesc;
              }
              if (!val?.court) {
                val.court = val.courtname;
              }
              if (!val?.caseNo) {
                val.caseNo = val.casecode;
              }
              val.dataType = "common"; // 兼容方案
              entryList.push(val);
            }
          }
          this.personalInfoCourtData.CourtDetail = { entryList };
          this.personalInfoCourtData.InfoVerification = {
            final_decision,
            final_weight,
          };
          this.personalInfoCourtData.code_detail = {};
        }

        this.$set(this, "xuanBeiLeaseData", xuanbeiRes);
        // console.log("xuanbeidata", this.xuanBeiLeaseData);

        this.$set(this, "operatorInfoData", this.operatorInfoData);
        this.$set(this, "personalInfoCourtData", this.personalInfoCourtData);
        this.$set(this, "riskInfoData", this.riskInfoData);
        this.$set(this, "riskInfoBaiRongData", this.riskInfoBaiRongData);
      } else {
        this.$set(this, "operatorInfo", {});
        this.$set(this, "personalInfoCourt", {});
        this.$set(this, "riskInfo", {});
        this.isEmptyRiskInfo = true;
      }
    },
    onLoad(isNew = false) {
      this.loading = true;
      this.time = new Date().getTime();
      console.log("this.activate tab: ", this.activeTab);
      // return;
      // let params = { isNew, id: this.clientId, riskType: this.activeTab };
      let params = { isNew, id: this.clientId, riskType: this.activeTab };
      if (isNew) {
        console.log("获取最新的风控信息参数：", params);
        // return;
      }
      const request = this.isRiskSearch ? getRiskDetail : getUserRiskDetail;
      return request(params)
        .then((res) => {
          //风控信息 respData
          const resData = res.data?.data;
          this.processRiskInfo(resData);
        })
        .catch((error) => {
          console.log("获取风控失败error:", error);
        })
        .finally(() => {
          this.loading = false;
        });
    },
    async open(clientId, title, userInfo = {}, isRiskSearch = false) {
      this.isRiskSearch = isRiskSearch;
      this.$set(this, "userInfo", userInfo);
      this.clientId = clientId;
      this.title = title;
      // console.log("open: ", this.clientId);
      await this.onLoad();
      // console.log("loaded: ");
      this.visible = true;
    },
    handleClose(done) {
      this.activeTab = "tzc";
      // this.formData = {};
      done();
    },
  },
  watch: {},
};
</script>
<style scoped lang="scss">
.risk-detail {
}

/* 调整加载图标的位置 */
.my-custom-spinner {
  ::v-deep .el-loading-mask {
    .el-loading-spinner {
      top: 24%;
    }
  }

  ::v-deep .el-tabs__content {
    margin-top: 20px;
    min-height: 420px;
  }
}
.updateBtn {
  margin-bottom: 16px;
}
.header {
  margin-bottom: 16px;
  display: flex;
  align-items: center;
  .search-time {
    color: #999;
    margin-left: 16px;
    font-size: 14px;
  }
}
</style>
