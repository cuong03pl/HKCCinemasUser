<template>
  <div
    v-if="!isLoading"
    class="max-w-[1152px] w-full h-full min-h-[100vh] py-5"
  >
    <!-- header -->
    <div class="flex justify-between">
      <div class="">
        <span class="text-[24px] font-bold text-textPrimary"
          >Danh sách phim bạn đã yêu thích
        </span>
      </div>
    </div>

    <!-- content -->
    <div class="grid grid-cols-5 gap-4">
      <div class="flex justify-center" v-for="(item, key) in films" :key="key">
        <FilmItem :data="item" />
      </div>
    </div>
  </div>
  <Spinner v-if="isLoading" />
</template>

<script>
import FilmItem from "@/components/FilmList/FilmItem.vue";
import Pagination from "@/components/Pagination/Pagination.vue";
import Spinner from "@/components/Spinner/Spinner.vue";
import { getFavouritesByUserId } from "@/services/FetchAPI";
import axios from "axios";
export default {
  components: { FilmItem, Pagination, Spinner },
  async mounted() {
    this.isLoading = true;
    await this.getData();
    this.isLoading = false;
  },
  data() {
    return {
      films: [],
      isLoading: true,
    };
  },
  computed: {
    user() {
      return this.$store.state.user.user;
    },
  },
  watch: {
    user: async function (newValue, oldValue) {
      await this.getData();
    },
  },
  methods: {
    async getData() {
      try {
        const res = await getFavouritesByUserId(this.user?.id);
        this.films = res.data;
      } catch (error) {
        console.error("Error fetching favourites:", error);
      }
    },
  },
};
</script>

<style></style>
