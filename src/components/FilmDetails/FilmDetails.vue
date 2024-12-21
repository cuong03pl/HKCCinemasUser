<template>
  <div class="">
    <h2 class="font-semibold text-5xl mb-7 text-[#fff]">
      {{ this.data?.title }}
    </h2>

    <Button
      v-if="!isSelected && user"
      favouriteBtn
      @click="handelAddFavourite(this.data.id)"
      :leftIcon="icon"
      title="Yêu thích"
    >
    </Button>

    <Button
      v-if="isSelected && user"
      favouriteBtn
      class="opacity-55 min-w-[160px]"
      :leftIcon="icon"
      @click="handelRemoveFavourite(this.data.id)"
      title="Hủy yêu thích"
    >
    </Button>
    <Button
      v-if="!user"
      favouriteBtn
      class="cursor-not-allowed"
      :leftIcon="icon"
      title="Yêu thích"
    >
    </Button>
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
import axios from "axios";
import store from "@/store/store";
import {
  createFavourites,
  deleteFavourite,
  isFavourited,
} from "@/services/FetchAPI";
export default {
  components: { Button, Genres, Director },
  data() {
    return {
      icon: {
        item: FavouriteIcon,
        class: "h-5 w-5",
      },
      isSelected: false,
    };
  },
  props: {
    data: Object,
  },
  computed: {
    user() {
      return store.state.user.user;
    },
  },
  async created() {
    await this.isFavourited();
  },
  watch: {
    "$route.params.id": function (newValue, oldValue) {
      this.isFavourited();
    },
    user: function (newValue, oldValue) {
      this.isFavourited();
    },
  },
  methods: {
    convertTime,

    async handelAddFavourite(filmId) {
      const formData = new FormData();
      formData.append("userID", this.user.id);
      formData.append("filmId", filmId);

      try {
        await createFavourites(formData, {
          headers: { "Content-Type": "multipart/form-data" },
        });
        await this.isFavourited();
      } catch (error) {
        console.error("Error adding favourite:", error);
      }
    },

    async handelRemoveFavourite(filmId) {
      try {
        await deleteFavourite(filmId, this.user.id);
        await this.isFavourited();
      } catch (error) {
        console.error("Error removing favourite:", error);
      }
    },

    async isFavourited() {
      try {
        const res = await isFavourited(this.$route.params.id, this.user?.id);
        if (res.data) this.isSelected = true;
        else this.isSelected = false;
      } catch (error) {
        console.error("Error checking favourite status:", error);
      }
    },
  },

  mounted() {},
};
</script>

<style></style>
