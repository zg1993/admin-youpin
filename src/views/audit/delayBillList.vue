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

export default {
  components: { billApproveCommon },
  data() {
    return {
      applyType: BillApproveTypeEnum.DELAY,
      columns: [
        { label: "延期日期", prop: "extendField1", minWidth: 100 }, // 金额修改都是 modifiedAmount字段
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
