<template>
  <div v-if="!isLoading" class="max-w-[1152px] w-full h-full">
    <div class="relative">
      <div
        class="h-[400px] bg-no-repeat bg-center bg-cover"
        :style="{
          backgroundImage: `url(https://hkccinemas.azurewebsites.net/${this.filmData?.background})`,
        }"
      />
    </div>
    <div class="bg-[#06121E] w-full px-5 py-8">
      <div class="flex">
        <div class="mr-4">
          <img
            class="min-w-[300px] max-w-[300px] object-cover mb-8"
            :src="`https://hkccinemas.azurewebsites.net/${this.filmData?.image}`"
            alt=""
          />
          <Button watchBtn to="/cinemas" title="Đặt vé"> </Button>
        </div>
        <FilmDetails :data="this.filmData" />
      </div>
      <div v-if="showDate.length > 0" class="flex justify-center py-[56px]">
        <div class="max-w-[760px] w-full">
          <div class="font-bold text-[30px] text-textPrimary text-center mb-2">
            Lịch chiếu phim
          </div>

          <div
            class="w-full border border-solid border-[#ccc] rounded-lg min-h-[540px] pt-4"
          >
            <div class="">
              <div class="pb-[8px]">
                <div class="px-[20px] flex items-center gap-2">
                  <DateCard
                    v-for="(item, index) in showDate"
                    :data="item"
                    :key="index"
                    :selectedDate="selectedDate"
                    @handleChangeDate="getScheduleByShowDateAndFilm"
                  />
                </div>
              </div>
              <div class="">
                <MovieCard
                  class="border-t border-solid border-[#ccc]"
                  v-for="(item, index) in scheduleList.slice(0, currentCount)"
                  :key="index"
                  :data="item"
                />
              </div>
            </div>
            <button
              class="flex items-center justify-center bg-[#ccc] py-4 w-full rounded-b-md"
              @click="handleSeeMore"
            >
              See More
            </button>
          </div>
        </div>
      </div>
      <Cast :filmId="this.filmData?.id" />
      <!-- <Trailer :filmId="this.filmData?.id" /> -->
      <SimilarFilm :filmId="this.filmData?.id" />
      <CommentFilm :filmId="this.filmData?.id" />
    </div>
  </div>
  <Spinner v-if="isLoading" />
</template>

<script>
import Button from "@/components/Button/Button.vue";
import FilmDetails from "@/components/FilmDetails/FilmDetails.vue";
import Images from "@/components/Images/Images.vue";
import PlayIcon from "@/components/icons/PlayIcon.vue";
import Cast from "@/components/Cast/Cast.vue";
import Trailer from "@/components/Trailer/Trailer.vue";
import SimilarFilm from "@/components/SimilarFilm/SimilarFilm.vue";
import Modal from "@/components/Modal/Modal.vue";
import Seat from "@/components/Seat/Seat.vue";
import CommentFilm from "@/components/CommentFilm/CommentFilm.vue";
import axios from "axios";
import DateCard from "@/components/DateCard/DateCard.vue";
import MovieCard from "@/components/MovieCard/MovieCard.vue";
import Spinner from "@/components/Spinner/Spinner.vue";
import {
  getFilmById,
  GetScheduleByShowDateAndFilm,
  GetShowDatesByFilmId,
} from "@/services/FetchAPI";

export default {
  components: {
    Button,
    Images,
    FilmDetails,
    Cast,
    Trailer,
    SimilarFilm,
    Modal,
    Seat,
    CommentFilm,
    DateCard,
    MovieCard,
    Spinner,
  },
  data() {
    return {
      filmData: Object,
      isModalOpen: false,
      icon: {
        item: PlayIcon,
        class: "h-5 w-5",
      },
      filmId: this.$route.params.id,
      showDate: [],
      scheduleList: [],
      isLoading: true,
      count: 0,
      currentCount: 4,
    };
  },
  async created() {
    this.isLoading = true;
    await this.getData();
    await this.getShowDateByFilmId();
    this.isLoading = false;
  },
  watch: {
    "$route.params.id": function (newValue, oldValue) {
      this.filmId = this.$route.params.id;
      this.getData();
      this.getShowDateByFilmId();
    },
  },
  methods: {
    async getData() {
      try {
        const res = await getFilmById(this.$route.params.id);
        this.filmData = res.data;
      } catch (error) {
        console.error("Error fetching film data:", error);
      }
    },
    async getShowDateByFilmId() {
      try {
        const res = await GetShowDatesByFilmId(this.$route.params.id);
        this.showDate = res?.data;
        this.getScheduleByShowDateAndFilm(this.showDate[0]);
      } catch (error) {
        console.error("Error fetching show dates:", error);
      }
    },
    async getScheduleByShowDateAndFilm(showDate) {
      const dateOnly = showDate.date.split("T")[0];
      this.selectedDate = showDate.date;

      try {
        const res = await GetScheduleByShowDateAndFilm(
          this.$route.params.id,
          dateOnly
        );
        this.scheduleList = res.data;
        this.count = res.data.length ?? 0;
      } catch (error) {
        console.error("Error fetching schedules:", error);
      }
    },
    handleOpenModal() {
      this.$refs.modal.handleOpenModal();
    },
    handleCloseModal() {
      this.$refs.modal.handleCloseModal();
    },
    handleSeeMore() {
      if (this.currentCount === this.count) {
        this.currentCount = 4;
      } else {
        this.currentCount = this.count;
      }
      console.log(this.count);
    },
  },
};
</script>

<style></style>
