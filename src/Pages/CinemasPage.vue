<template>
  <div class="max-w-[1000px] w-full h-full min-h-[100vh] py-5">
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
      <!-- Filter -->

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
        <!-- search -->
        <!-- <div class="relative z-20 px-3 py-2">
          <input
            type="text"
            placeholder="Tìm theo tên rạp ..."
            class="block h-9 w-full outline-none items-center justify-center rounded border border-gray-200 bg-gray-50 py-1 pl-3 pr-10 text-sm"
            value=""
          /><span
            class="absolute right-5 top-4 border-none opacity-50 outline-none"
            aria-label="Search"
          >
            <SearchIcon class="w-4 h-4" />
          </span>
        </div> -->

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
  },
  data() {
    return {
      cinemasCategories: [],
      cinemasList: [],
      categorySelect: null,
    };
  },
  created() {
    this.getCinemasCategories();
  },
  methods: {
    getCinemasCategories() {
      axios
        .get("https://hkccinemas.azurewebsites.net/api/CinemasCategories")
        .then((res) => {
          this.cinemasCategories = res.data;
          this.getCinemasList(res.data[0].id);
          console.log(res);
        });
    },
    getCinemasList(categoryId) {
      this.categorySelect = categoryId;
      axios
        .get(
          `https://hkccinemas.azurewebsites.net/api/Cinemas/GetCinemasByCategoryId/${categoryId}`
        )
        .then((res) => {
          this.cinemasList = res.data;
          console.log(res);
        });
    },
  },
};
</script>

<style></style>
