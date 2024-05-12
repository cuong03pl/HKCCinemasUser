<template>
  <div className="w-full mt-[24px]">
    <h3 className="text-[#fff] text-[24px] font-bold">Bình luận</h3>
    <div className="flex items-center h-[80px] py-5">
      <Images
        class="rounded-[50%] h-[48px] w-[48px]"
        src=""
        :fallBack="image?.actingFallBack"
      ></Images>
      <input
        v-model="comment_input"
        placeholder="Nhập bình luận"
        className="w-full mx-5 bg-[#8b7b7b3b] px-3 rounded-xl min-h-full block text-textPrimary outline-none border-none"
      />
      <div onClick="{handleSubmit}">
        <SubmitIcon class="w-[40px] h-[40px] text-[blue] cursor-pointer" />
      </div>
    </div>

    <comment-film-item />
  </div>
</template>

<script>
import Images from "../Images/Images.vue";
import SubmitIcon from "../icons/SubmitIcon.vue";
import CommentFilmItem from "./CommentFilmItem.vue";
export default {
  components: { CommentFilmItem, SubmitIcon, Images },
};
</script>

<style></style>
