<template>
  <div
    v-if="!isLoading"
    class="max-w-[1000px] w-full h-full min-h-[100vh] py-5"
  >
    <!-- header -->
    <div class="">
      <div class="">
        <span class="block text-[24px] font-bold text-center text-textPrimary"
          >Rạp chiếu phim trên HKCCinemas</span
        >
      </div>
    </div>

    <!-- content -->
    <div class="w-full border border-solid border-[#ccc] rounded-lg">
      <!-- cinemas list -->
      <div
        class="px-3 flex gap-5 py-[12px] border-b border-b-[#ccc] border-solid"
      >
        <div
          class="flex flex-col justify-center items-center cursor-pointer"
          v-for="(item, index) in cinemasCategories"
          :key="index"
          @click="getCinemasList(item.id)"
        >
          <span
            :class="{ '!border-pink-500': categorySelect === item.id }"
            class="border border-solid border-[#ccc] rounded-lg p-[4px]"
          >
            <Images
              class="max-w-[48px]"
              :src="`https://hkccinemas.azurewebsites.net/${item.image}`"
              alt=""
            />
          </span>
          <div class="font-thin text-[12px] text-textPrimary">
            {{ item.name }}
          </div>
        </div>
      </div>
      <div class="h-[550px] overflow-scroll">
        <!-- cinemas item -->
        <div class="">
          <CinemasInfo
            v-for="(item, index) in cinemasList"
            :data="item"
            :key="index"
          />
        </div>
      </div>
    </div>
  </div>
  <Spinner v-if="isLoading" />
</template>

<script>
import Images from "@/components/Images/Images.vue";
import PauseCircleIcon from "@/components/icons/PauseCircleIcon.vue";
import Pagination from "@/components/Pagination/Pagination.vue";
import SearchIcon from "@/components/icons/SearchIcon.vue";
import LocateIcon from "@/components/icons/LocateIcon.vue";
import ArrowDownIcon from "@/components/icons/ArrowDownIcon.vue";
import LocateFilter from "@/components/Filter/LocateFilter.vue";
import CinemasInfo from "@/components/CinemasInfo/CinemasInfo.vue";
import axios from "axios";
import Spinner from "@/components/Spinner/Spinner.vue";
import {
  getAllCinemasCategories,
  GetCinemasByCategoryId,
} from "@/services/FetchAPI";

export default {
  components: {
    Images,
    PauseCircleIcon,
    Pagination,
    SearchIcon,
    LocateIcon,
    ArrowDownIcon,
    LocateFilter,
    CinemasInfo,
    Images,
    Spinner,
  },
  data() {
    return {
      cinemasCategories: [],
      cinemasList: [],
      categorySelect: null,
      isLoading: true,
    };
  },
  async created() {
    this.isLoading = true;
    await this.getCinemasCategories();
    this.isLoading = false;
  },
  methods: {
    async getCinemasCategories() {
      try {
        const res = await getAllCinemasCategories();
        this.cinemasCategories = res.data;
        await this.getCinemasList(this.cinemasCategories[0].id);
      } catch (error) {
        console.error("Failed to fetch cinemas categories:", error);
      }
    },

    async getCinemasList(categoryId) {
      try {
        this.categorySelect = categoryId;
        const res = await GetCinemasByCategoryId(categoryId);
        this.cinemasList = res.data;
      } catch (error) {
        console.error("Failed to fetch cinemas list:", error);
      }
    },
  },
};
</script>

<style></style>
