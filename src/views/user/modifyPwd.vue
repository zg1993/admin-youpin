<template>
  <div>
    <basic-container>
      <avue-form
        :option="option"
        v-model="form"
        @tab-click="handleTabClick"
        @submit="handleSubmit"
      ></avue-form>
    </basic-container>
  </div>
</template>

<script>
import option from "@/const/user/info";
import { getUserInfo, update, updatePassword } from "@/api/system/user";
import func from "@/util/func";

export default {
  data() {
    return {
      index: 0,
      option: {
        tabs: true,
        tabsActive: 1,
        group: [
          {
            label: "修改密码",
            prop: "password",
            column: [
              {
                label: "原密码",
                span: 12,
                row: true,
                type: "password",
                prop: "oldPassword",
              },
              {
                label: "新密码",
                span: 12,
                row: true,
                type: "password",
                prop: "newPassword",
              },
              {
                label: "确认密码",
                span: 12,
                row: true,
                type: "password",
                prop: "newPassword1",
              },
            ],
          },
        ],
      },
      form: {},
    };
  },
  created() {
    this.handleWitch();
  },
  methods: {
    handleSubmit(form, done) {
      updatePassword(
        form.oldPassword,
        form.newPassword,
        form.newPassword1
      ).then(
        (res) => {
          if (res.data.success) {
            this.$message({
              type: "success",
              message: "修改密码成功!",
            });
          } else {
            this.$message({
              type: "error",
              message: res.data.msg,
            });
          }
          done();
        },
        (error) => {
          window.console.log(error);
          done();
        }
      );
    },
    handleWitch() {
      if (this.index === 0) {
        getUserInfo().then((res) => {
          const user = res.data.data;
          this.form = {
            id: user.id,
            avatar: user.avatar,
            name: user.name,
            realName: user.realName,
            phone: user.phone,
            email: user.email,
          };
        });
      }
    },
    handleTabClick(tabs) {
      this.index = func.toInt(tabs.index);
      this.handleWitch();
    },
  },
};
</script>

<style></style>
