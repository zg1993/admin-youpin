<template>
  <avue-crud
    :option="option"
    :table-loading="loading"
    ref="crud"
    @on-load="onLoad"
    :pagination="false"
    :data="data"
  >
    <!-- <template slot="menuLeft"> </template> -->
    <template #state="{ row }">
      <tag-common name="state" :value="row.state"></tag-common>
    </template>
  </avue-crud>
</template>

<script>
import { getCommonBillList as getList } from "@/api/bill";
import tagCommon from "@/components/common/tagCommon.vue";

import {
  GoodsAppTypeEnum,
  BillApproveTypeEnum,
  ApproveStatusDict,
  ApproveStatusEnum,
  BillApproveTypeDict,
} from "@/const/enum";

const stateSelect = [];
for (let [k, v] of Object.entries(ApproveStatusDict)) {
  if (k != GoodsAppTypeEnum.MINE) {
    stateSelect.push({
      label: v,
      value: k,
    });
  }
}

export default {
  components: { tagCommon },
  props: {
    applyType: {
      type: String,
      default: "",
    },
    orderNo: {
      type: String,
      default: "",
    },
  },
  data() {
    return {
      BillApproveTypeEnum,
      ApproveStatusDict,
      ApproveStatusEnum,
      records: [],
      query: {},
      loading: true,
      page: {
        pageSize: 100,
        currentPage: 1,
        total: 0,
        pagination: false,
      },
      selectionList: [],
      option: {
        pagination: false,
        searchShow: false,
        tip: false,
        border: true,
        index: true,
        menu: false,
        editBtn: false,
        delBtn: false,
        // selection: true,

        addBtn: false,
        column: [
          {
            label: "操作类型",
            prop: "applyType",
            formatter: ({ applyType }) => {
              return BillApproveTypeDict[applyType];
            },
          },
          {
            label: "申请人",
            prop: "applicantName",
          },
          {
            label: "申请时间",
            prop: "applyDate",
          },
          {
            label: "申请备注",
            prop: "reason",
            minWidth: 120,
            overHidden: true,
            showOverflowTooltip: true,
          },
          {
            label: "申请状态",
            prop: "state",

            slot: true,
            type: "select",
            dicData: stateSelect,
            minWidth: 100,
          },
          { label: "审核人", prop: "approvalName", minWidth: 60 },
          {
            label: "驳回原因",
            prop: "approvalReason",
            minWidth: 120,
            overHidden: true,
            showOverflowTooltip: true,
          },
        ],
      },
      data: [],
    };
  },
  computed: {
    ids() {
      let ids = [];
      this.selectionList.forEach((ele) => {
        ids.push(ele.id);
      });
      return ids.join(",");
    },
  },
  mounted() {},
  activated() {
    this.refreshList();
  },
  methods: {
    refreshList() {
      this.onLoad(this.page, this.params);
    },
    onLoad(page, params = {}) {
      this.loading = true;
      getList(
        1,
        100,
        Object.assign(params, this.query, {
          applyType: undefined,
          orderNo: this.orderNo,
        })
      ).then((res) => {
        // console.log("----res", res);
        const data = res.data.data;
        this.page.total = data.total;
        this.data = data.records;

        this.loading = false;
        this.selectionClear();
      });
    },
  },
};
</script>

<style lang="scss" scoped>
.custom-menu {
  display: flex;
}
</style>
