<template>
  <div class="max-w-[1152px] w-full h-full min-h-[100vh] py-5">
    <!-- header -->
    <div class="flex justify-between">
      <div class="">
        <span class="text-[24px] font-bold text-textPrimary"
          >Phim sắp ra mắt trên HKCCinemas</span
        >
      </div>
      <!-- <div class="">
        <div class="relative p-1">
          <input
            type="text"
            placeholder="Tìm theo tên phim ..."
            class="block w-full items-center justify-center rounded border border-gray-300 bg-white px-2 py-1.5 text-sm outline-none"
            value=""
          /><span
            class="absolute right-3 top-3 border-none opacity-50 outline-none"
            aria-label="Search"
          >
            <SearchIcon class="h-4 w-4" />
          </span>
        </div>
      </div> -->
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
import { GetUpcomingFilms } from "@/services/FetchAPI";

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
        const res = await GetUpcomingFilms();
        this.films = res.data;
      } catch (error) {
        console.error("Error fetching upcoming films:", error);
      }
    },
  },
};
</script>

<style></style>
