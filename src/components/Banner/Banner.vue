<template>
  <swiper
    class="!absolute top-0 left-0 w-full h-full rounded-2xl overflow-x-hidden"
    :modules="modules"
    navigation
  >
    <swiper-slide v-for="(item, index) in bannerItems" :key="index">
      <BannerItem :data="item"></BannerItem>
    </swiper-slide>
  </swiper>
</template>

<script>
import { defineComponent } from "vue";

import { Swiper, SwiperSlide } from "swiper/vue";
import "swiper/css";
import "swiper/css/navigation";
import { Navigation } from "swiper";
import BannerItem from "./BannerItem.vue";
import axios from "axios";
import { getTop5Film } from "@/services/FetchAPI";

export default defineComponent({
  name: "swiper-example-navigation",
  title: "Navigation",
  url: import.meta.url,
  components: {
    Swiper,
    SwiperSlide,
    BannerItem,
  },
  setup() {
    return {
      modules: [Navigation],
    };
  },
  data() {
    return {
      bannerItems: [],
    };
  },
  async created() {
    await this.loadData();
  },
  methods: {
    async loadData() {
      try {
        const res = await getTop5Film();
        this.bannerItems = res.data;
      } catch (error) {
        console.error("Error fetching top 5 films:", error);
      }
    },
  },
});
</script>
