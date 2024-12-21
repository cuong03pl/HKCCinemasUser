<template>
  <div class="mt-10">
    <h3 class="text-white font-bold text-xl mb-8">Diễn viên</h3>
    <Swiper
      :modules="modules"
      :space-between="10"
      :slides-per-view="5"
      :free-mode="true"
      class="mySwiper"
    >
      <SwiperSlide
        v-for="(item, index) in casts"
        :key="index"
        class="!w-[160px] select-none flex flex-col items-center"
      >
        <CastItem :cast="item" />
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
import CastItem from "./CastItem.vue";
import axios from "axios";
import { getActorByFimlId } from "@/services/FetchAPI";

export default defineComponent({
  name: "swiper-example-loop",
  title: "Loop mode / Infinite loop",
  url: import.meta.url,
  components: {
    Swiper,
    SwiperSlide,
    CastItem,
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
      casts: [],
    };
  },
  async mounted() {
    await this.getData();
  },
  watch: {
    filmId(newFilmId, oldFilmId) {
      this.getData();
    },
  },
  methods: {
    async getData() {
      try {
        const res = await getActorByFimlId(this?.filmId);
        this.casts = res.data;
      } catch (error) {
        console.error("Error fetching actors by film ID:", error);
      }
    },
  },
});
</script>

<style></style>
