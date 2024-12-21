<template>
  <div v-if="!isLoading" class="w-full h-full min-h-[100vh]">
    <!-- Thông tin rạp -->
    <div
      class="relative min-h-[440px] z-10 flex flex-wrap items-end bg-gray-900 pb-4 text-opacity-95 shadow-sm"
    >
      <div
        class="h-full absolute top-0 left-0 right-0 z-0 w-full overflow-hidden bg-cover bg-center bg-no-repeat"
        :style="{
          backgroundImage: `url(https://hkccinemas.azurewebsites.net/${cinemas.background})`,
        }"
      ></div>
      <div class="overlay"></div>
      <div class="absolute w-full z-[3] bottom-[10%] left-[15%]">
        <div class="flex gap-6">
          <div
            class="w-[100px] h-[100px] p-[4px] border border-solid border-black bg-black rounded-md"
          >
            <img
              class=""
              :src="`https://hkccinemas.azurewebsites.net/${cinemas.image}`"
              alt=""
            />
          </div>
          <div class="">
            <div class="font-bold text-[30px] text-textPrimary">
              {{ cinemas.name }}
            </div>
            <div class="font-thin text-[15px] text-textPrimary">
              {{ cinemas.address }}
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Lịch chiếu -->
    <div class="flex justify-center py-[56px]">
      <div class="max-w-[760px] w-full">
        <div class="font-bold text-[30px] text-textPrimary text-center mb-2">
          Lịch chiếu phim {{ cinemas.name }}
        </div>

        <div
          class="w-full border border-solid border-[#ccc] rounded-lg min-h-[540px] py-4"
        >
          <div class="">
            <div class="pb-[8px]">
              <div class="px-[20px] flex items-center gap-2">
                <DateCard
                  v-for="(item, index) in showDate"
                  :data="item"
                  :key="index"
                  :selectedDate="selectedDate"
                  @handleChangeDate="getFilmsByShowDateAndCinemas"
                />
              </div>
            </div>
            <div class="">
              <MovieCard
                class="border-t border-solid border-[#ccc]"
                v-for="(item, index) in scheduleList"
                :key="index"
                :data="item"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
  <Spinner v-if="isLoading" />
</template>

<script>
import LocateFilter from "@/components/Filter/LocateFilter.vue";
import SearchIcon from "@/components/icons/SearchIcon.vue";
import CinemasInfo from "@/components/CinemasInfo/CinemasInfo.vue";
import DateCard from "@/components/DateCard/DateCard.vue";
import MovieCard from "@/components/MovieCard/MovieCard.vue";
import axios from "axios";
import Spinner from "@/components/Spinner/Spinner.vue";
import {
  GetAllScheduleByShowDateAndCinemas,
  GetAllShowDateByCinemasId,
  getCinemasById,
} from "@/services/FetchAPI";

export default {
  components: {
    LocateFilter,
    SearchIcon,
    CinemasInfo,
    DateCard,
    MovieCard,
    Spinner,
  },
  data() {
    return {
      cinemasId: this.$route.params.id,
      cinemas: {},
      showDate: [],
      scheduleList: [],
      selectedId: null,
      selectSeats: [],
      isLoading: true,
    };
  },
  methods: {
    async getCinemasById() {
      try {
        const res = await getCinemasById(this?.cinemasId);
        this.cinemas = res.data;
      } catch (error) {
        console.error("Failed to fetch cinemas:", error);
      }
    },

    async getShowDateByCinemasId() {
      try {
        const res = await GetAllShowDateByCinemasId(this?.cinemasId);
        this.showDate = res.data;

        await this.getFilmsByShowDateAndCinemas(this.showDate[0]);
      } catch (error) {
        console.error("Failed to fetch show dates:", error);
      }
    },

    async getFilmsByShowDateAndCinemas(showDate) {
      try {
        this.selectedDate = showDate.date;
        const dateOnly = showDate.date.split("T")[0];
        const res = await GetAllScheduleByShowDateAndCinemas(
          this.cinemasId,
          dateOnly
        );
        this.scheduleList = res.data;
      } catch (error) {
        console.error("Failed to fetch films:", error);
      }
    },
  },

  async created() {
    await this.getCinemasById();
    await this.getShowDateByCinemasId();
    this.isLoading = false;
  },
};
</script>

<style>
.overlay {
  content: "";
  z-index: 2;
  position: absolute;
  width: 100%;
  min-height: 440px;
  height: 100%;
  top: 0;
  left: 0;
  background: linear-gradient(
    to bottom,
    rgba(0, 0, 0, 0) 0,
    rgba(0, 0, 0, 0) 30%,
    rgba(0, 0, 0, 0.8) 100%
  );
}
</style>
