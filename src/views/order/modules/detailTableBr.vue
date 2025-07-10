<template>
  <div>
    <recommend-tag :type="data?.RiskStrategy?.final_decision"></recommend-tag>
    <!-- <recommend-tag type="Accept"></recommend-tag> -->
    <el-descriptions
      class="risk-desc"
      title="风控信息"
      :column="3"
      :size="size"
      border
    >
      <el-descriptions-item :span="3">
        <template slot="label"> 请求唯一流水号 </template>
        {{ data.swift_number || "--" }}
      </el-descriptions-item>

      <el-descriptions-item
        v-for="(item, index) in labelRiskStrategy"
        :label="item.label"
        :span="item.span"
        :key="index"
      >
        {{
          item.handle
            ? item.handle(getNestedValue(data?.RiskStrategy, item.keys))
            : getNestedValue(data?.RiskStrategy, item.keys)
        }}
      </el-descriptions-item>
    </el-descriptions>
    <!-- <level-title title="借贷意向"
      >
      <template slot="extra"><risk-tag :level="2"></risk-tag></template>
    </level-title> -->
    <sub-title
      title="本人在本机构借贷意向表现"
      :tips="tipsSelfOrg"
      class="talbe"
    >
      <el-table
        class="rules-table"
        :header-cell-style="{ 'background-color': '#f5f5f5', color: '#666' }"
        :data="selfOrgLoanList"
        style="width: 100%"
        v-if="selfOrgLoanList.length"
        border
      >
        <el-table-column prop="serviceType" label="申请次数"> </el-table-column>
        <el-table-column label="近7天" prop="d7_selfnum"> </el-table-column>
        <el-table-column label="近15天" prop="d15_selfnum"> </el-table-column>
        <el-table-column label="近1个月" prop="m1_selfnum"> </el-table-column>
        <el-table-column label="近3个月" prop="m3_selfnum"> </el-table-column>
        <el-table-column label="近6个月" prop="m6_selfnum"> </el-table-column>
        <el-table-column label="近12个月" prop="m12_selfnum"> </el-table-column>
      </el-table>
    </sub-title>

    <sub-title
      title="本人在各个客户类型借贷意向表现"
      v-if="clientTypeList.length"
    >
      <el-table
        class="rules-table"
        :header-cell-style="{ 'background-color': '#f5f5f5', color: '#666' }"
        :data="clientTypeList"
        style="width: 100%"
        v-if="clientTypeList.length"
        border
      >
        <el-table-column prop="serviceType" label="客户类型"> </el-table-column>
        <el-table-column label="近7天">
          <el-table-column prop="d7_orgnum" label="机构数"> </el-table-column>
          <el-table-column prop="d7_allnum" label="次数"> </el-table-column>
        </el-table-column>
        <el-table-column label="近15天">
          <el-table-column prop="d15_orgnum" label="机构数"> </el-table-column>
          <el-table-column prop="d15_allnum" label="次数"> </el-table-column>
        </el-table-column>
        <el-table-column label="近1个月">
          <el-table-column prop="m1_orgnum" label="机构数"> </el-table-column>
          <el-table-column prop="m1_allnum" label="次数"> </el-table-column>
        </el-table-column>
        <el-table-column label="近3个月">
          <el-table-column prop="m3_orgnum" label="机构数"> </el-table-column>
          <el-table-column prop="m3_allnum" label="次数"> </el-table-column>
        </el-table-column>
        <el-table-column label="近6个月">
          <el-table-column prop="m6_orgnum" label="机构数"> </el-table-column>
          <el-table-column prop="m6_allnum" label="次数"> </el-table-column>
        </el-table-column>
        <el-table-column label="近12个月">
          <el-table-column prop="m12_orgnum" label="机构数"> </el-table-column>
          <el-table-column prop="m12_allnum" label="次数"> </el-table-column>
        </el-table-column>
      </el-table>
    </sub-title>

    <sub-title title="本人在各个业务类型借贷意向表现">
      <el-table
        class="rules-table"
        :header-cell-style="{ 'background-color': '#f5f5f5', color: '#666' }"
        :data="serviceLoanList"
        style="width: 100%"
        v-if="serviceLoanList.length"
        border
      >
        <el-table-column prop="serviceType" label="业务类型"> </el-table-column>
        <el-table-column label="近7天">
          <el-table-column prop="d7_orgnum" label="机构数"> </el-table-column>
          <el-table-column prop="d7_allnum" label="次数"> </el-table-column>
        </el-table-column>
        <el-table-column label="近15天">
          <el-table-column prop="d15_orgnum" label="机构数"> </el-table-column>
          <el-table-column prop="d15_allnum" label="次数"> </el-table-column>
        </el-table-column>
        <el-table-column label="近1个月">
          <el-table-column prop="m1_orgnum" label="机构数"> </el-table-column>
          <el-table-column prop="m1_allnum" label="次数"> </el-table-column>
        </el-table-column>
        <el-table-column label="近3个月">
          <el-table-column prop="m3_orgnum" label="机构数"> </el-table-column>
          <el-table-column prop="m3_allnum" label="次数"> </el-table-column>
        </el-table-column>
        <el-table-column label="近6个月">
          <el-table-column prop="m6_orgnum" label="机构数"> </el-table-column>
          <el-table-column prop="m6_allnum" label="次数"> </el-table-column>
        </el-table-column>
        <el-table-column label="近12个月">
          <el-table-column prop="m12_orgnum" label="机构数"> </el-table-column>
          <el-table-column prop="m12_allnum" label="次数"> </el-table-column>
        </el-table-column>
      </el-table>
    </sub-title>

    <sub-title title="本人在异常时间段借贷意向表现">
      <el-table
        class="rules-table"
        :header-cell-style="{ 'background-color': '#f5f5f5', color: '#666' }"
        :data="abnormalTimeLoanList"
        style="width: 100%"
        v-if="abnormalTimeLoanList.length"
        border
      >
        <el-table-column prop="serviceType" label="客户类型"> </el-table-column>
        <el-table-column label="近7天">
          <el-table-column prop="d7_orgnum" label="机构数"> </el-table-column>
          <el-table-column prop="d7_allnum" label="次数"> </el-table-column>
        </el-table-column>
        <el-table-column label="近15天">
          <el-table-column prop="d15_orgnum" label="机构数"> </el-table-column>
          <el-table-column prop="d15_allnum" label="次数"> </el-table-column>
        </el-table-column>
        <el-table-column label="近1个月">
          <el-table-column prop="m1_orgnum" label="机构数"> </el-table-column>
          <el-table-column prop="m1_allnum" label="次数"> </el-table-column>
        </el-table-column>
        <el-table-column label="近3个月">
          <el-table-column prop="m3_orgnum" label="机构数"> </el-table-column>
          <el-table-column prop="m3_allnum" label="次数"> </el-table-column>
        </el-table-column>
        <el-table-column label="近6个月">
          <el-table-column prop="m6_orgnum" label="机构数"> </el-table-column>
          <el-table-column prop="m6_allnum" label="次数"> </el-table-column>
        </el-table-column>
        <el-table-column label="近12个月">
          <el-table-column prop="m12_orgnum" label="机构数"> </el-table-column>
          <el-table-column prop="m12_allnum" label="次数"> </el-table-column>
        </el-table-column>
      </el-table>
    </sub-title>

    <sub-title
      title="按身份证号/手机号预测各时间段申请意向表现"
      :showTip="false"
    >
      <el-table
        class="rules-table"
        :header-cell-style="{ 'background-color': '#f5f5f5', color: '#666' }"
        :data="time3CLoanList"
        style="width: 100%"
        v-if="time3CLoanList.length"
        border
      >
        <el-table-column prop="serviceType" label="客户类型"> </el-table-column>
        <el-table-column label="近3天">
          <el-table-column prop="d3_orgnum" label="机构数"> </el-table-column>
          <el-table-column prop="d3_allnum" label="次数"> </el-table-column>
        </el-table-column>
        <el-table-column label="近7天">
          <el-table-column prop="d7_orgnum" label="机构数"> </el-table-column>
          <el-table-column prop="d7_allnum" label="次数"> </el-table-column>
        </el-table-column>
        <el-table-column label="近14天">
          <el-table-column prop="d14_orgnum" label="机构数"> </el-table-column>
          <el-table-column prop="d14_allnum" label="次数"> </el-table-column>
        </el-table-column>
        <el-table-column label="近1个月">
          <el-table-column prop="m1_orgnum" label="机构数"> </el-table-column>
          <el-table-column prop="m1_allnum" label="次数"> </el-table-column>
        </el-table-column>
        <el-table-column label="近3个月">
          <el-table-column prop="m3_orgnum" label="机构数"> </el-table-column>
          <el-table-column prop="m3_allnum" label="次数"> </el-table-column>
        </el-table-column>
        <el-table-column label="近6个月">
          <el-table-column prop="m6_orgnum" label="机构数"> </el-table-column>
          <el-table-column prop="m6_allnum" label="次数"> </el-table-column>
        </el-table-column>
        <el-table-column label="近12个月">
          <el-table-column prop="m12_orgnum" label="机构数"> </el-table-column>
          <el-table-column prop="m12_allnum" label="次数"> </el-table-column>
        </el-table-column>
      </el-table>
    </sub-title>

    <sub-title title="按身份证号/手机号预测月份数、月申请次数命中详情">
      <el-table
        class="rules-table"
        :header-cell-style="{ 'background-color': '#f5f5f5', color: '#666' }"
        :data="month3CLoanList"
        style="width: 100%"
        v-if="month3CLoanList.length"
        border
      >
        <el-table-column prop="serviceType" label="客户类型"> </el-table-column>
        <el-table-column label="近3个月" prop="m3_monthnum"> </el-table-column>
        <el-table-column label="近6个月" prop="m6_monthnum"> </el-table-column>
        <el-table-column label="近12个月" prop="m12_monthnum">
        </el-table-column>
      </el-table>
    </sub-title>
  </div>
</template>
<script>
import {
  ClientBankRowsMap,
  ClientNBankRowsMap,
  CourtFinallyDecision,
  SceneTypeRiskStrategy,
  ProduceTypeRiskStrategy,
  TimeLoanStr,
  QueryType,
  PlatformType,
  BankType,
  NumToOrgBankMap,
  TimeLoanStr3C,
  COrgMap,
  CRowsType,
  Time3CRowtype,
  AbnormalTimetype,
} from "@/config/enums";
import subTitle from "./subTitle.vue";
import recommendTag from "./recommendTag.vue";
import levelTitle from "./levelTitle.vue";
import riskTag from "./riskTag.vue";

export default {
  components: { subTitle, recommendTag, levelTitle, riskTag },
  props: {
    data: { type: Object, required: false, default: () => ({}) },
  },
  data() {
    return {
      selfOrgLoanList: [], //在本机构借贷意向表现
      selfOrgTypeSort: ["bank", "nbank"],
      clientTypeList: [], //本人在各个客户类型借贷意向表现
      clientBankRows: ["bank", "tra", "ret"],
      clientNBankRows: [
        "nbank",
        "sloan",
        "nsloan",
        "cons",
        "finlea",
        "autofin",
        "else",
      ],

      // clientRows: [
      //   "bank",
      //   "bank-tra",
      //   "bank-ret",
      //   "nbank",
      //   "nbank-sloan",
      //   "nbank-nsloan",
      //   "nbank-cons",
      //   "nbank-finlea",
      //   "nbank-autofin",
      //   "nbank-else",
      // ],
      clientTypeRows: [],
      serviceLoanList: [], //业务类型借贷
      serviceTypeSort: [
        "rel",
        "caon",
        "caoff",
        "pdl",
        "af",
        "coon",
        "cooff",
        "oth",
      ],
      abnormalTimeLoanList: [], //本人在异常时间段借贷意向表现
      abnormalTimeRows: [
        "bank-night",
        "nbank-night",
        "bank-week",
        "nbank-week",
      ],
      // 申请意向-3C租赁
      time3CLoanList: [], //预测各时间段申请意向表现
      time3CRows: ["", "weekend", "night"],

      month3CLoanList: [], //预测月份数、月申请次数命中详情
      month3CRows: ["tot_mons", "avg_monnum", "max_monnum", "min_monnum"],
      clientTypeSort: [],

      tipsSelfOrg: [
        '1. 取值结果展示：按身份证号查询命中次数/按手机号查询命中次数。如："1/2"表示按身份证号查询命中1次，按手机号查询命中2次。',
        '2. 取值为"空"（空用"-"表示） "0" "N"——空：无申请记录；0：本机构无申请记录但其他非银机构有申请；N：申请次数详情。',
      ],
      ClientBankRowsMap,
      ClientNBankRowsMap,
      AbnormalTimetype,
      Time3CRowtype,
      CRowsType,
      COrgMap,
      TimeLoanStr3C,
      NumToOrgBankMap,
      TimeLoanStr,
      QueryType,
      PlatformType,
      BankType,
      ProduceTypeRiskStrategy,
      CourtFinallyDecision,

      sortTime: ["d7", "d15", "m1", "m3", "m6", "m12", "fst", "lst"],
      sortTime3C: ["d3", "d7", "d14", "m1", "m3", "m6", "m12"],
      labelRiskStrategy: [
        { keys: ["Rule", "weight"], span: 1, label: "规则集决策权重" },
        // 规则集决策结果；支持客户自定义权重区间："weight"="0"，"decision"="Accept"（通过）；"weight">="80"，"decision"="Reject"（拒绝）；"0"<"weight"<"80"，"decision"="Review"（复议）
        {
          keys: ["Rule", "decision"],
          span: 1,
          label: "规则集决策结果",
          handle: (str) => (str ? CourtFinallyDecision[str] : "--"),
        },
        //策略使用事件类型；借款：lend，注册：register，登录：login，提现：cash
        {
          keys: ["scene"],
          span: 1,
          label: "策略使用事件类型",
          handle: (str) => (str ? SceneTypeRiskStrategy[str] : "--"),
        },
        //策略使用平台；android，ios，web，线下
        { keys: ["platform"], span: 1, label: "策略使用平台" },
        { keys: ["strategy_id"], span: 1, label: "策略编号" },
        // 策略产品名称；制定策略时，制定的策略产品名称
        {
          keys: ["product_name"],
          span: 1,
          label: "策略产品名称",
        },
        // 略产品类型；返回对应具体编号：100081：线上现金分期；100082：线下现金分期；100084：信用卡（类信用卡）；100085：线上小额现金贷；100086：汽车金融；100087：线下消费分期；100099：其他
        {
          keys: ["product_type"],
          span: 1,
          label: "策略产品类型",
          handle: (str) => (str ? ProduceTypeRiskStrategy[str] : "--"),
        },
        // 最终决策结果；策略结果取决于规则、反欺诈风险识别、信用风险识别最终决策结果
        {
          keys: ["final_decision"],
          span: 1,
          label: "最终决策结果",
          handle: (str) => (str ? CourtFinallyDecision[str] : "--"),
        },
        { keys: ["strategy_version"], span: 1, label: "策略版本" },
      ],
    };
  },
  mounted() {
    // console.log("百融风控传值", this.data);
    // console.log("风控传值：", this.apply_report_detail);
    // console.log(Object.keys(TimeLoanStr3C));
    this.onLoad();
  },
  methods: {
    //3C租赁 预测月份数、月申请次数命中详情
    getMonth3CLoanList(obj) {
      const arr = [];
      for (let rowType of this.month3CRows) {
        let serviceName = this.CRowsType[rowType];
        let element = {
          serviceType: serviceName,
          m3_monthnum: "",
          m6_monthnum: "",
          m12_monthnum: "",
        };
        for (let timeStr of ["m3", "m6", "m12"]) {
          let itemById = obj[timeStr]?.id;
          let itemByCell = obj[timeStr]?.cell;
          let key = [timeStr, "monthnum"].join("_");
          let monthnumById = (itemById && itemById[rowType]) || "-";
          let monthnumByCell = (itemByCell && itemByCell[rowType]) || "-";
          element[key] = [monthnumById, monthnumByCell].join("/");
        }
        arr.push(element);
      }
      return arr;
    },
    // 3C租赁 号预测各时间段申请意向表现
    getTime3CLoanList(obj) {
      const arr = [];
      for (let rowType of this.time3CRows) {
        let serviceName = this.Time3CRowtype[rowType];
        let element = {
          serviceType: serviceName,
          d3_allnum: "",
          d3_orgnum: "",
          d7_allnum: "",
          d7_orgnum: "",
          d14_allnum: "",
          d14_orgnum: "",
          m1_allnum: "",
          m1_orgnum: "",
          m3_allnum: "",
          m3_orgnum: "",
          m6_allnum: "",
          m6_orgnum: "",
          m12_allnum: "",
          m12_orgnum: "",
        };
        for (let timeStr of this.sortTime3C) {
          let itemById = obj[timeStr]?.id;
          let itemByCell = obj[timeStr]?.cell;
          let allnum_key = [timeStr, "allnum"].join("_");
          let orgnum_key = [timeStr, "orgnum"].join("_");

          let getKeysAll = rowType ? [rowType, "allnum"].join("_") : "allnum";
          let getKeysOrg = rowType ? [rowType, "orgnum"].join("_") : "orgnum";

          let allnumById = (itemById && itemById[getKeysAll]) || "-";
          let allnumByCell = (itemByCell && itemByCell[getKeysAll]) || "-";

          let orgnumById = (itemById && itemById[getKeysOrg]) || "-";
          let orgnumByCell = (itemByCell && itemByCell[getKeysOrg]) || "-";

          element[allnum_key] = [allnumById, allnumByCell].join("/");
          element[orgnum_key] = [orgnumById, orgnumByCell].join("/");
        }
        arr.push(element);
      }
      return arr;
    },

    // 本人在异常时间段借贷意向表现
    getAbnormalTimeList(obj) {
      const arr = [];
      for (let rowType of this.abnormalTimeRows) {
        let [key1, key2] = rowType.split("-");

        let serviceName = this.AbnormalTimetype[rowType];
        let element = {
          serviceType: serviceName,
          d7_allnum: "",
          d7_orgnum: "",
          d15_allnum: "",
          d15_orgnum: "",
          m1_allnum: "",
          m1_orgnum: "",
          m3_allnum: "",
          m3_orgnum: "",
          m6_allnum: "",
          m6_orgnum: "",
          m12_allnum: "",
          m12_orgnum: "",
        };
        for (let timeStr of this.sortTime.slice(0, -2)) {
          let itemById = obj[timeStr]?.id;
          let itemByCell = obj[timeStr]?.cell;

          let allnum_key = [timeStr, "allnum"].join("_");
          let orgnum_key = [timeStr, "orgnum"].join("_");

          let itemByIdObj = itemById && itemById[key1];
          let itemByCellObj = itemByCell && itemByCell[key1];

          let getKeysAll = [key2, "allnum"].join("_");
          let getKeysOrg = [key2, "orgnum"].join("_");

          let allnumById = (itemByIdObj && itemByIdObj[getKeysAll]) || "-";
          let allnumByCell =
            (itemByCellObj && itemByCellObj[getKeysAll]) || "-";

          let orgnumById = (itemByIdObj && itemByIdObj[getKeysOrg]) || "-";
          let orgnumByCell =
            (itemByCellObj && itemByCellObj[getKeysOrg]) || "-";
          element[allnum_key] = [allnumById, allnumByCell].join("/");
          element[orgnum_key] = [orgnumById, orgnumByCell].join("/");
        }
        arr.push(element);
      }
      return arr;
    },
    // 本人在本机构借贷意向表现
    getSelfOrgList(obj) {
      const arr = [];
      for (let service of this.selfOrgTypeSort) {
        let serviceName = this.PlatformType[service];
        let element = {
          serviceType: serviceName,
          d7_selfnum: "",
          d15_selfnum: "",
          m1_selfnum: "",
          m3_selfnum: "",
          m6_selfnum: "",
          m12_selfnum: "",
        };
        for (let timeStr of this.sortTime.slice(0, -2)) {
          let itemById = obj[timeStr]?.id;
          let itemByCell = obj[timeStr]?.cell;
          let key = [timeStr, "selfnum"].join("_");
          let selfnumById = itemById
            ? itemById[service]
              ? itemById[service]?.selfnum
              : "-"
            : "-";
          let selfnumByCell = itemByCell
            ? itemByCell[service]
              ? itemByCell[service]?.selfnum
              : "-"
            : "-";

          element[key] = [selfnumById, selfnumByCell].join("/");
        }
        arr.push(element);
      }
      return arr;
    },
    //本人在各个客户类型借贷意向表现
    getClientTypeList(obj) {
      const arr = [];
      for (let rowType of this.clientBankRows) {
        let serviceName = this.ClientBankRowsMap[rowType];
        let element = {
          serviceType: serviceName,
          d7_allnum: "",
          d7_orgnum: "",
          d15_allnum: "",
          d15_orgnum: "",
          m1_allnum: "",
          m1_orgnum: "",
          m3_allnum: "",
          m3_orgnum: "",
          m6_allnum: "",
          m6_orgnum: "",
          m12_allnum: "",
          m12_orgnum: "",
        };
        for (let timeStr of this.sortTime.slice(0, -2)) {
          let itemById = obj[timeStr]?.id;
          let itemByCell = obj[timeStr]?.cell;
          let allnum_key = [timeStr, "allnum"].join("_");
          let orgnum_key = [timeStr, "orgnum"].join("_");

          let itemByIdObj = itemById && itemById?.bank;
          let itemByCellObj = itemByCell && itemByCell?.bank;

          let getKeysAll =
            "bank" == rowType ? "allnum" : [rowType, "allnum"].join("_");
          let getKeysOrg =
            "bank" == rowType ? "orgnum" : [rowType, "orgnum"].join("_");

          let allnumById = (itemByIdObj && itemByIdObj[getKeysAll]) || "-";
          let allnumByCell =
            (itemByCellObj && itemByCellObj[getKeysAll]) || "-";

          let orgnumById = (itemByIdObj && itemByIdObj[getKeysOrg]) || "-";
          let orgnumByCell =
            (itemByCellObj && itemByCellObj[getKeysOrg]) || "-";
          element[allnum_key] = [allnumById, allnumByCell].join("/");
          element[orgnum_key] = [orgnumById, orgnumByCell].join("/");
        }
        arr.push(element);
      }
      for (let rowType of this.clientNBankRows) {
        let serviceName = this.ClientNBankRowsMap[rowType];
        let element = {
          serviceType: serviceName,
          d7_allnum: "",
          d7_orgnum: "",
          d15_allnum: "",
          d15_orgnum: "",
          m1_allnum: "",
          m1_orgnum: "",
          m3_allnum: "",
          m3_orgnum: "",
          m6_allnum: "",
          m6_orgnum: "",
          m12_allnum: "",
          m12_orgnum: "",
        };
        for (let timeStr of this.sortTime.slice(0, -2)) {
          let itemById = obj[timeStr]?.id;
          let itemByCell = obj[timeStr]?.cell;
          let allnum_key = [timeStr, "allnum"].join("_");
          let orgnum_key = [timeStr, "orgnum"].join("_");

          let itemByIdObj = itemById && itemById?.nbank;
          let itemByCellObj = itemByCell && itemByCell?.nbank;

          let getKeysAll =
            "nbank" == rowType ? "allnum" : [rowType, "allnum"].join("_");
          let getKeysOrg =
            "nbank" == rowType ? "orgnum" : [rowType, "orgnum"].join("_");

          let allnumById = (itemByIdObj && itemByIdObj[getKeysAll]) || "-";
          let allnumByCell =
            (itemByCellObj && itemByCellObj[getKeysAll]) || "-";

          let orgnumById = (itemByIdObj && itemByIdObj[getKeysOrg]) || "-";
          let orgnumByCell =
            (itemByCellObj && itemByCellObj[getKeysOrg]) || "-";
          element[allnum_key] = [allnumById, allnumByCell].join("/");
          element[orgnum_key] = [orgnumById, orgnumByCell].join("/");
        }
        arr.push(element);
      }
      return arr;
    },

    // 业务类型借贷意向初始化
    getServiceLoanList(obj) {
      const arr = [];

      for (let service of this.serviceTypeSort) {
        let serviceName = this.PlatformType[service];
        let element = {
          serviceType: serviceName,
          d7_allnum: "",
          d7_orgnum: "",
          d15_allnum: "",
          d15_orgnum: "",
          m1_allnum: "",
          m1_orgnum: "",
          m3_allnum: "",
          m3_orgnum: "",
          m6_allnum: "",
          m6_orgnum: "",
          m12_allnum: "",
          m12_orgnum: "",
        };

        for (let timeStr of this.sortTime.slice(0, -2)) {
          let itemById = obj[timeStr]?.id;
          let itemByCell = obj[timeStr]?.cell;
          let allnum_key = [timeStr, "allnum"].join("_");
          let orgnum_key = [timeStr, "orgnum"].join("_");
          let allnumById = itemById
            ? itemById[service]
              ? itemById[service]?.allnum
              : "-"
            : "-";
          let allnumByCell = itemByCell
            ? itemByCell[service]
              ? itemByCell[service]?.allnum
              : "-"
            : "-";
          let orgnumById = itemById
            ? itemById[service]
              ? itemById[service]?.orgnum
              : "-"
            : "-";
          let orgnumByCell = itemByCell
            ? itemByCell[service]
              ? itemByCell[service]?.orgnum
              : "-"
            : "-";
          // let allnumById = itemById ? itemById[service]?.allnum : "-";
          // let allnumByCell = itemByCell ? itemByCell[service]?.allnum : "-";
          // let orgnumById = itemById ? itemById[service]?.orgnum : "-";
          // let orgnumByCell = itemByCell ? itemByCell[service]?.orgnum : "-";
          // console.log("allnumById: ", allnumById);
          element[allnum_key] = [allnumById, allnumByCell].join("/");
          element[orgnum_key] = [orgnumById, orgnumByCell].join("/");
        }
        arr.push(element);
      }
      // console.log("service loan arr: ", arr);
      return arr;
    },

    // 根据路径获取嵌套对象的值
    getNestedValue(data, keys) {
      return keys.reduce((obj, key) => {
        return obj && obj[key] !== undefined ? obj[key] : undefined;
      }, data);
    },
    handleStr() {},
    onLoad() {},
  },
  computed: {
    recommend() {
      return "Reject" == this.data?.RiskStrategy?.final_decision;
    },
  },
  watch: {
    clientId: function () {},
    data: {
      immediate: true,
      handler(val) {
        // console.log("watch detail bairong: ", val);
        if (val?.Rule) {
          // this.ruleList = this.getRuleList(val.Rule?.hit_rules);
          // console.log("hits-rule: ", this.ruleList);
        } else {
          console.log("watch bairong rule is empty", val);
        }
        if (val?.ApplyLoanStr) {
          const abnormalArr = this.getAbnormalTimeList(val.ApplyLoanStr);
          this.abnormalTimeLoanList = abnormalArr;
          const serviceArr = this.getServiceLoanList(val.ApplyLoanStr);
          const selfOrgArr = this.getSelfOrgList(val.ApplyLoanStr);
          this.serviceLoanList = serviceArr;
          this.selfOrgLoanList = selfOrgArr;
          const clientTypeArr = this.getClientTypeList(val.ApplyLoanStr);
          this.clientTypeList = clientTypeArr;
        }
        if (val?.ApplyLoanC) {
          const month3CArr = this.getMonth3CLoanList(val.ApplyLoanC);
          this.month3CLoanList = month3CArr;
          const time3CArr = this.getTime3CLoanList(val.ApplyLoanC);
          this.time3CLoanList = time3CArr;
        }
      },
    },
  },
};
</script>
<style lang="scss" scoped>
.rules-table {
  margin-top: 16px;
}
.risk-desc {
  margin-bottom: 16px;
}
</style>
