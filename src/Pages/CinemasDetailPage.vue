<template>
  <div class="w-full h-full min-h-[100vh]">
    <!-- Thông tin rạp -->
    <div
      class="relative min-h-[440px] z-10 flex flex-wrap items-end bg-gray-900 pb-4 text-opacity-95 shadow-sm"
    >
      <div
        class="h-full absolute top-0 left-0 right-0 z-0 w-full overflow-hidden bg-cover bg-center bg-no-repeat"
        :style="{
          backgroundImage: `url(https://localhost:7253/${cinemas.background})`,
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
              :src="`https://localhost:7253/${cinemas.image}`"
              alt=""
            />
          </div>
          <div class="">
            <div class="font-bold text-[30px]">{{ cinemas.name }}</div>
            <div class="font-thin text-[15px]">
              {{ cinemas.address }}
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Lịch chiếu -->
    <div class="flex justify-center py-[56px]">
      <div class="max-w-[760px] w-full">
        <div class="font-bold text-[30px]">
          Lịch chiếu phim {{ cinemas.name }}
        </div>

        <div
          class="w-full border border-solid border-[#ccc] rounded-lg min-h-[540px]"
        >
          <div class="border-t border-solid border-[#ccc]">
            <!-- search  -->

            <div class="">
              <div class="pb-[8px]">
                <CinemasInfo />
                <div class="px-[20px] flex items-center gap-2">
                  <DateCard
                    v-for="(item, index) in showDate"
                    :data="item"
                    :key="index"
                    :selectedId="selectedId"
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
  </div>
</template>

<script>
import LocateFilter from "@/components/Filter/LocateFilter.vue";
import SearchIcon from "@/components/icons/SearchIcon.vue";
import CinemasInfo from "@/components/CinemasInfo/CinemasInfo.vue";
import DateCard from "@/components/DateCard/DateCard.vue";
import MovieCard from "@/components/MovieCard/MovieCard.vue";
import axios from "axios";

export default {
  components: { LocateFilter, SearchIcon, CinemasInfo, DateCard, MovieCard },
  data() {
    return {
      cinemasId: this.$route.params.id,
      cinemas: {},
      showDate: [],
      scheduleList: [],
      selectedId: null,
      selectSeats: [],
    };
  },
  methods: {
    getCinemasById() {
      axios
        .get(`https://localhost:7253/api/Cinemas/${this?.cinemasId}`)
        .then((res) => (this.cinemas = res.data));
    },
    getShowDateByCinemasId() {
      axios
        .get(
          `https://localhost:7253/api/ShowDates/GetAllShowDateByCinemasId/${this?.cinemasId}`
        )
        .then((res) => {
          this.showDate = res.data;
          console.log(res.data[0].id);
          this.getFilmsByShowDateAndCinemas(res.data[0].id);
        });
    },
    getFilmsByShowDateAndCinemas(showDateId) {
      this.selectedId = showDateId;
      axios
        .get(
          `https://localhost:7253/api/Schedules/GetAllScheduleByShowDateAndCinemas/${showDateId}/${this?.cinemasId}`
        )
        .then((res) => {
          this.scheduleList = res.data;
          console.log(res);
        });
    },
  },
  created() {
    this.getCinemasById();
    this.getShowDateByCinemasId();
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
