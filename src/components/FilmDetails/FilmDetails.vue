<template>
  <div class="">
    <h2 class="font-semibold text-5xl mb-7 text-[#fff]">
      {{ this.data?.title }}
    </h2>
    <Button favouriteBtn :leftIcon="icon" title="Yêu thích"> </Button>
    <Genres v-if="this.data?.id" :filmId="this.data?.id" />
    <div class="text-[#b5b5b5] my-6 italic">{{ this.data?.synopsis }}</div>

    <div class="flex mt-2">
      <span class="w-[120px] block text-[#7a7a7a]">THỜI LƯỢNG: </span>
      <span class="font-bold cursor-pointer text-[#dbdbdb]">
        {{ this.data?.duration }} phút
      </span>
    </div>
    <div class="flex mt-2">
      <span class="w-[120px] block text-[#7a7a7a]">ĐẠO DIỄN: </span>
      <span class="font-bold cursor-pointer text-[#dbdbdb]">
        {{ this.data?.director }}
      </span>
    </div>

    <!-- ngay khoi chieu -->
    <div class="flex mt-2">
      <span class="w-[120px] block text-[#7a7a7a]">KHỞI CHIẾU: </span>
      <span class="font-bold cursor-pointer text-[#dbdbdb]">
        {{ convertTime(this.data?.releaseDate) }}
      </span>
    </div>

    <div class="text-[#b5b5b5] mt-6">{{ this.data?.detail }}</div>
  </div>
</template>

<script>
import Button from "../Button/Button.vue";
import Director from "../Director/Director.vue";
import Genres from "../Genres/Genres.vue";
import FavouriteIcon from "../icons/FavouriteIcon.vue";
import { convertTime } from "../../config/functions";
export default {
  components: { Button, Genres, Director },
  data() {
    return {
      icon: {
        item: FavouriteIcon,
        class: "h-5 w-5",
      },
    };
  },
  props: {
    data: Object,
  },
  methods: {
    convertTime,
  },
  mounted() {},
};
</script>

<style></style>
