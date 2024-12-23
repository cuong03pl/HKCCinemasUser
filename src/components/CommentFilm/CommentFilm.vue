<template>
  <div class="w-full mt-[24px]">
    <h3 class="text-[#fff] text-[24px] font-bold">Bình luận</h3>

    <!-- Nếu đã đăng nhập mới hiển thị  -->
    <div v-if="user" class="flex items-center h-[80px] py-5">
      <Images
        class="rounded-[50%] h-[48px] w-[48px]"
        :src="this.user?.avatar"
        :fallBack="image?.actingFallBack"
      ></Images>
      <input
        v-model="comment_input"
        @keyup.enter="createComment"
        placeholder="Nhập bình luận"
        class="w-full mx-5 bg-[#8b7b7b3b] px-3 rounded-xl min-h-full block text-textPrimary outline-none border-none"
      />
      <div @click="createComment">
        <SubmitIcon class="w-[40px] h-[40px] text-[blue] cursor-pointer" />
      </div>
    </div>
    <!--  Nếu chưa đăng nhập hiển thị giao diện yêu cầu đăng nhập -->
    <div v-if="!user" class="">
      <div class="text-center font-bold text-textPrimary">
        Bạn chưa đăng nhập hãy đăng nhập để có thể bình luận !
      </div>
      <div class="flex justify-center mt-3">
        <Button title="Đăng nhập" to="/login" loginBtn></Button>
      </div>
    </div>
    <div class="">
      <CommentFilmItem
        v-for="(item, index) in comments"
        :data="item"
        :key="index"
        :currentUserID="user?.id"
        @getData="getData"
      />
    </div>
  </div>
</template>

<script>
import Images from "../Images/Images.vue";
import SubmitIcon from "../icons/SubmitIcon.vue";
import CommentFilmItem from "./CommentFilmItem.vue";
import Menu from "../Menu/Menu.vue";
import Button from "../Button/Button.vue";
import { createComment, getCommentByFilmId } from "@/services/FetchAPI";
export default {
  components: { CommentFilmItem, SubmitIcon, Images, Menu, Button },
  props: {
    filmId: Number,
  },
  data() {
    return {
      comments: [],
      comment_input: "",
    };
  },
  async created() {
    await this.getData();
  },
  watch: {
    filmId(newFilmId, oldFilmId) {
      this.getData();
    },
  },
  computed: {
    user() {
      return this.$store.state.user.user;
    },
  },
  methods: {
    async getData() {
      try {
        const res = await getCommentByFilmId(this.filmId);
        this.comments = res.data;
      } catch (error) {
        console.error("Error fetching comments:", error);
      }
    },

    async createComment() {
      const formData = new FormData();
      formData.append("content", this.comment_input);
      formData.append("userID", this.user.id);
      formData.append("filmId", this.filmId);

      try {
        await createComment(formData, {
          headers: { "Content-Type": "multipart/form-data" },
        });
        await this.getData();
        this.comment_input = "";
      } catch (error) {
        console.error("Error creating comment:", error);
      }
    },
  },
};
</script>

<style></style>
