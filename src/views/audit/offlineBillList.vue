<template>
  <bill-approve-common
    :apply-type="applyType"
    :columns="columns"
  ></bill-approve-common>
</template>

<script>
import { mapGetters } from "vuex";
import billApproveCommon from "./billApproveCommon.vue";
import { BillApproveTypeEnum } from "@/const/enum";
import { formatMoney } from "@/util/util";

export default {
  components: { billApproveCommon },
  data() {
    return {
      applyType: BillApproveTypeEnum.OFFLINE,
      columns: [
        {
          label: "线下履约金额",
          prop: "modifiedAmount",
          minWidth: 100,
          formatter: ({ modifiedAmount }) => formatMoney(modifiedAmount),
        }, // 金额修改都是 modifiedAmount字段

        {
          label: "申请凭证",
          prop: "extendField1",
          minWidth: 140,
          type: "img",
          fileType: "img",
          imgHeight: 100,
          imgWidth: 100,
          propsHttp: {
            home: this.$store.state.common.cloudDomain,
          },
        },
      ],
    };
  },
  computed: {
    ...mapGetters(["permission"]),
    permissionList() {
      return {
        addBtn: this.vaildData(this.permission.indexcoupongoods_add, false),
        viewBtn: this.vaildData(this.permission.indexcoupongoods_view, false),
        delBtn: this.vaildData(this.permission.indexcoupongoods_delete, false),
        editBtn: this.vaildData(this.permission.indexcoupongoods_edit, false),
      };
    },
  },
  methods: {},
};
</script>

<style></style>
