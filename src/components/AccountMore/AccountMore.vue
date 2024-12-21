<template>
  <div class="flex items-center w-full">
    <Tippy
      v-if="currentUser"
      class="min-w-[40px] cursor-pointer"
      ref="tooltip"
      trigger="click"
      interactive="true"
      placement="bottom"
    >
      <div class="flex items-center">
        <span class="mr-2 text-base text-textPrimary">
          {{ this.currentUser.userName }}
        </span>
        <Images
          :src="this.currentUser.avatar"
          alt=""
          class="w-[30px] cursor-pointer h-[30px] rounded-[50%]"
        />
      </div>
      <template #content>
        <Menu :data="this.menuDataUser" />
      </template>
    </Tippy>

    <Button v-if="!currentUser" loginBtn to="/login" title="Đăng nhập"></Button>
  </div>
</template>

<script>
import Images from "../Images/Images.vue";
import Button from "../Button/Button.vue";
import axios from "axios";
import { randomAvatar } from "../../config/functions";
import { Tippy } from "vue-tippy";
import Menu from "../Menu/Menu.vue";
import UserIcon from "../icons/UserIcon.vue";
import LogoutIcon from "../icons/LogoutIcon.vue";
import FavouriteIcon from "../icons/FavouriteIcon.vue";
import { getProfile } from "@/services/FetchAPI";

export default {
  components: { Images, Button, Tippy, Menu, UserIcon },
  data() {
    return {
      currentUser: undefined,
      menuDataUser: [
        {
          title: "Tài khoản",
          to: "/account",
          icon: {
            item: UserIcon,
            class: "h-5 w-5",
          },
        },
        {
          title: "Yêu thích",
          to: "/favourite",
          icon: {
            item: FavouriteIcon,
            class: "h-5 w-5",
          },
        },
        {
          title: "Vé đã đặt",
          to: "/myticket",
          icon: {
            item: FavouriteIcon,
            class: "h-5 w-5",
          },
        },
        {
          title: "Đăng xuất",
          to: null,
          icon: {
            item: LogoutIcon,
            class: "h-5 w-5",
          },
          action: this.handleLogOut,
        },
      ],
      userMenuData: [{}],
    };
  },
  async mounted() {
    await this.GetCurrentUser();
  },
  methods: {
    async GetCurrentUser() {
      try {
        const res = await getProfile({
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        });
        this.currentUser = res.data;
        this.$store.commit("setUser", res.data);
      } catch (err) {
        console.error("Error fetching user profile:", err);
      }
    },
    randomAvatar,
    handleLogOut() {
      localStorage.removeItem("token");
      window.location.reload(true);
    },
  },
};
</script>

<style></style>
