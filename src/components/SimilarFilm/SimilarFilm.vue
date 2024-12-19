<template>
  <div class="mt-10">
    <h3 class="text-white font-bold text-xl mb-8">Phim tương tự</h3>
    <Swiper
      :modules="modules"
      :space-between="30"
      :slides-per-view="4"
      :free-mode="true"
      class="mySwiper"
    >
      <SwiperSlide
        v-for="(item, index) in similarFilms"
        :key="index"
        class="!w-[175px] select-none"
      >
        <FilmItem :data="item" />
      </SwiperSlide>
    </Swiper>
  </div>
</template>

<script>
import { defineComponent } from "vue";
import { Pagination, Navigation } from "swiper";
import { Swiper, SwiperSlide } from "swiper/vue";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import Images from "../Images/Images.vue";
import axios from "axios";
import FilmItem from "../FilmList/FilmItem.vue";

export default defineComponent({
  name: "swiper-example-loop",
  title: "Loop mode / Infinite loop",
  url: import.meta.url,
  components: {
    Swiper,
    SwiperSlide,
    Images,
    FilmItem,
  },
  setup() {
    return {
      modules: [Pagination, Navigation],
    };
  },
  props: {
    filmId: Number,
  },
  data() {
    return {
      similarFilms: [],
    };
  },
  mounted() {
    this.getData();
  },
  watch: {
    filmId(newValue, oldValue) {
      this.getData();
    },
  },
  methods: {
    getData() {
      axios
        .get(
          `https://hkccinemas.azurewebsites.net/api/Films/getSimilarFilm/${this.filmId}`
        )
        .then((res) => {
          this.similarFilms = res.data;
        })
        .catch((res) => console.log(res));
    },
  },
});
</script>

<style></style>
