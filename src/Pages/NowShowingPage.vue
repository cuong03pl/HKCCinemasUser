<template>
  <div class="max-w-[1152px] w-full h-full min-h-[100vh] py-5">
    <!-- header -->
    <div class="flex justify-between">
      <div class="">
        <span class="text-[24px] font-bold text-textPrimary"
          >Phim đang chiếu trên HKCCinemas</span
        >
      </div>
    </div>

    <!-- content -->
    <div class="grid grid-cols-5 gap-4">
      <div class="flex justify-center" v-for="(item, key) in films" :key="key">
        <FilmItem :data="item" />
      </div>
    </div>
    <!-- pagination -->

    <div class="mt-5 flex justify-center">
      <!-- <Pagination /> -->
    </div>
  </div>
</template>

<script>
import Images from "@/components/Images/Images.vue";
import PauseCircleIcon from "@/components/icons/PauseCircleIcon.vue";
import Pagination from "@/components/Pagination/Pagination.vue";
import SearchIcon from "@/components/icons/SearchIcon.vue";
import FilmItem from "@/components/FilmList/FilmItem.vue";
import axios from "axios";
import { GetNowShowingFilms } from "@/services/FetchAPI";

export default {
  components: {
    Images,
    PauseCircleIcon,
    Pagination,
    SearchIcon,
    FilmItem,
  },
  data() {
    return {
      films: [],
    };
  },
  async created() {
    await this.getData();
  },
  methods: {
    async getData() {
      try {
        const res = await GetNowShowingFilms();
        this.films = res.data;
      } catch (error) {
        console.error("Error fetching films:", error);
      }
    },
  },
};
</script>

<style></style>
