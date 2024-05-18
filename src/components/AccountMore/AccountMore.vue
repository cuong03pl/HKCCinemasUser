<template>
  <div className="flex items-center justify-end mb-5 w-full ">
    <div v-if="currentUser" className="flex items-center">
      <span className="mr-2 text-base text-textPrimary">
        {{ this.currentUser.userName }}
      </span>
      <Images
        :src="this.currentUser.avatar"
        alt=""
        className="w-[30px] cursor-pointer h-[30px] rounded-[50%]"
      />
    </div>

    <Button v-if="!currentUser" loginBtn to="/login" title="Đăng nhập"></Button>
  </div>
</template>

<script>
import Images from "../Images/Images.vue";
import Button from "../Button/Button.vue";
import axios from "axios";
import { randomAvatar } from "../../config/functions";
export default {
  components: { Images, Button },
  data() {
    return {
      currentUser: undefined,
    };
  },
  mounted() {
    this.GetCurrentUser();
  },
  methods: {
    GetCurrentUser() {
      axios
        .get("https://localhost:7253/api/Account/profile", {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`, // Gửi token JWT trong tiêu đề Authorization
          },
        })
        .then((res) => {
          this.currentUser = res.data;
        })
        .catch((err) => {
          console.log(err);
        });
    },
    randomAvatar,
  },
};
</script>

<style></style>
