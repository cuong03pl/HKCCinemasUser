<template>
  <div className="w-full mt-[24px]">
    <h3 className="text-[#fff] text-[24px] font-bold">Bình luận</h3>
    <div className="flex items-center h-[80px] py-5">
      <Images
        class="rounded-[50%] h-[48px] w-[48px]"
        :src="this.currentUser?.avatar"
        :fallBack="image?.actingFallBack"
      ></Images>
      <input
        v-model="comment_input"
        placeholder="Nhập bình luận"
        className="w-full mx-5 bg-[#8b7b7b3b] px-3 rounded-xl min-h-full block text-textPrimary outline-none border-none"
      />
      <div @click="createComment">
        <SubmitIcon class="w-[40px] h-[40px] text-[blue] cursor-pointer" />
      </div>
    </div>
    <div class="">
      <CommentFilmItem
        v-for="(item, index) in comments"
        :data="item"
        :key="index"
        :currentUserID="currentUser?.id"
        @getData="getData"
      />
    </div>
  </div>
</template>

<script>
import Images from "../Images/Images.vue";
import SubmitIcon from "../icons/SubmitIcon.vue";
import CommentFilmItem from "./CommentFilmItem.vue";
import axios from "axios";
import Menu from "../Menu/Menu.vue";
export default {
  components: { CommentFilmItem, SubmitIcon, Images, Menu },
  props: {
    filmId: Number,
  },
  data() {
    return {
      comments: [],
      comment_input: "",
      currentUser: undefined,
    };
  },
  created() {
    this.getData();
    this.GetCurrentUser();
  },
  watch: {
    filmId(newFilmId, oldFilmId) {
      this.getData();
    },
  },
  methods: {
    getData() {
      console.log(123);
      axios
        .get(`https://localhost:7253/getcommentbyfilmid/${this.filmId}`)
        .then((res) => (this.comments = res.data));
    },
    GetCurrentUser() {
      axios
        .get("https://localhost:7253/api/Account/profile", {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`, // Gửi token JWT trong tiêu đề Authorization
          },
        })
        .then((res) => {
          console.log(res);
          this.currentUser = res.data;
        })
        .catch((err) => {
          console.log(err);
        });
    },
    createComment() {
      const formData = new FormData();
      formData.append("content", this.comment_input);
      formData.append("userID", this.currentUser.id);
      formData.append("filmId", this.filmId);
      axios
        .post(`https://localhost:7253/api/Comments`, formData, {
          headers: { "Content-Type": "multipart/form-data" },
        })
        .then((res) => {
          this.getData();
          this.comment_input = "";
        });
    },
  },
};
</script>

<style></style>
