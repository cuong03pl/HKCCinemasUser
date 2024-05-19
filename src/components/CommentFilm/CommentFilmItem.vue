<template>
  <div className="flex ml-2 mt-4 gap-2">
    <Images
      class="rounded-[50%] h-[40px] w-[40px] object-cover"
      :src="`${this.user?.avatar}`"
    ></Images>

    <div className="flex flex-col   text-textPrimary w-full ">
      <div
        className="bg-[#8b7b7b3b] w-full px-5 py-2 rounded-3xl flex justify-between"
      >
        <div class="">
          <div>{{ this.user?.userName }}</div>
          <div className="text-[#ccc]">{{ this.data.content }}</div>
        </div>
        <div class="opacity-60">{{ this.convertTime(this.data.time) }}</div>
      </div>
    </div>

    <!-- nếu là user mới hiển thị tooltip  -->
    <Tippy
      v-if="this.currentUserID"
      class="min-w-[40px]"
      ref="tooltip"
      trigger="click"
      interactive="true"
    >
      <MoreIcon
        @click="handleMenuComment"
        class="h-[32px] w-[32px] cursor-pointer"
      />
      <template #content>
        <Menu
          :data="
            this.isCommentUser
              ? this.menuDataCurrentUser
              : this.menuDataOtherUser
          "
        />
      </template>
    </Tippy>
  </div>
</template>

<script>
import { convertTime, randomAvatar } from "@/config/functions";
import Images from "../Images/Images.vue";
import axios from "axios";
import MoreIcon from "../icons/MoreIcon.vue";
import { Tippy } from "vue-tippy";
import Menu from "../Menu/Menu.vue";
export default {
  components: { Images, MoreIcon, Tippy, Menu },
  props: {
    data: Object,
    currentUserID: String,
  },
  data() {
    return {
      user: null,
      menuDataCurrentUser: [
        {
          title: "Xóa",
          to: null,
          actions: this.handleDeleteComment,
        },
        {
          title: "Sửa",
          to: null,
        },
      ],
      menuDataOtherUser: [
        {
          title: "Báo cáo",
          to: null,
          // actions: handleDeleteComment(),
        },
      ],
      isCommentUser: false,
    };
  },
  watch: {
    data: {
      handler: "getUser, checkCommentCurrentUser",
      immediate: true,
      show: false,
    },
  },
  mounted() {
    this.getUser();
    this.checkCommentCurrentUser();
  },
  methods: {
    async getUser() {
      try {
        const response = await axios.get(
          `https://localhost:7253/api/Users/getUserById/${this.data?.userID}`
        );
        this.user = response?.data;
      } catch (error) {
        this.error = "Failed to fetch data";
        console.error(error);
      }
    },
    async checkCommentCurrentUser() {
      try {
        const response = await axios.get(
          `https://localhost:7253/api/Comments/checkCommentCurrentUser`,
          {
            params: {
              userId: this.currentUserID,
              cmtId: this.data.id,
            },
          }
        );
        this.isCommentUser = response.data;
      } catch (error) {
        this.error = "Failed to fetch data";
        console.error(error);
      }
    },
    async handleDeleteComment() {
      console.log(this.data.id);
      try {
        const response = await axios.delete(
          `https://localhost:7253/api/Comments/deleteComment/${this.data?.id}`
        );
        this.$emit("getData");
        console.log(response);
      } catch (error) {
        this.error = "Failed to fetch data";
        console.error(error);
      }
    },
    handleMenuComment() {
      this.show = !this;
    },
    randomAvatar,
    convertTime,
  },
};
</script>

<style></style>
