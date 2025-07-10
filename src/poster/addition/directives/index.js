import store from "@/store";
import Vue from "vue";
import { Message } from "element-ui";

function hasPermission(permissionList) {
  const permission = store.getters.permission;
  let isShow = false;
  for (let item of permissionList) {
    if (permission[item]) {
      isShow = true;
      break;
    }
  }
  return isShow;
}

const directives = {
  // v-permission='COMPANY_ADMIN'
  // v-permission='ADMIN'
  permission: {
    // inserted(el, binding, vnode) {
    //   try {
    //     let value = binding.value || [];
    //     const roles = store.getters.user_roles;
    //     if (typeof value === "string") {
    //       value = [value];
    //     }
    //     if (value && value instanceof Array && value.length > 0) {
    //       const permissionRoles = value;
    //       const hasPermission = roles.some((role) =>
    //         permissionRoles.includes(role)
    //       );
    //       console.log("hasPermission: ", !hasPermission);
    //       if (!hasPermission) {
    //         el.parentNode && el.parentNode.removeChild(el);
    //       }
    //     } else {
    //       throw new Error("need roles!");
    //     }
    //   } catch (e) {
    //     console.log(e);
    //     el.parentNode && el.parentNode.removeChild(el);
    //   }
    // },
    inserted(el, binding, vnode) {
      if (!hasPermission(binding.value)) {
        el.parentNode.removeChild(el);
      }
    },
  },
  copy: {
    inserted(el, { value }) {
      // console.log("---, el value", el, value);
      // console.log("---inserted: ", !!el.handler);
      el.style.cursor = "pointer";
      el.$value = value;
      el.handler = () => {
        // console.log("handle---", el.$value);
        Vue.prototype
          .$copyText(`${el.$value}`)
          .then(() => {
            Message({ type: "success", message: "复制成功" });
          })
          .catch((e) => {
            console.log("e: ", e);
            Message({
              type: "warning",
              message: "浏览器不支持自动复制！",
            });
          });
      };
      el.addEventListener("click", el.handler);
    },
    componentUpdated(el, { value }) {
      el.$value = value;
    },
    unbind(el, binding, vnode) {
      el.removeEventListener("click", el.handler);
    },
  },
};

export default directives;
