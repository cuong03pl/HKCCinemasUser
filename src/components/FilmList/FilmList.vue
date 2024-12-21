<template>
  <div>
    <div class="text-[24px] text-white font-bold">{{ title }}</div>
    <div class="absolute w-full rounded-2xl">
      <swiper
        :modules="modules"
        slides-per-view="auto"
        :space-between="30"
        :loop="true"
        :looped-slides="5"
      >
        <swiper-slide
          class="!w-[175px] select-none"
          v-for="(data, index) in films"
          :key="index"
        >
          <FilmItem :data="data" />
        </swiper-slide>
      </swiper>
    </div>
  </div>
</template>

<script>
import { defineComponent } from "vue";
import { Pagination, Navigation } from "swiper";
import { Swiper, SwiperSlide } from "swiper/vue";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import FilmItem from "./FilmItem.vue";
import axios from "axios";
import { getFilmList } from "@/services/FetchAPI";

export default defineComponent({
  name: "swiper-example-loop",
  title: "Loop mode / Infinite loop",
  url: import.meta.url,
  components: {
    Swiper,
    SwiperSlide,
    FilmItem,
  },
  setup() {
    return {
      modules: [Pagination, Navigation],
    };
  },
  props: {
    title: String,
    params: String,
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
        const res = await getFilmList(this.params);
        this.films = res.data;
      } catch (error) {
        console.error("Error fetching film list:", error);
      }
    },
  },
});
</script>

<style scoped>
/* Your styles here */
</style>
