<template>
    <swiper class="!absolute top-0 left-0 w-full h-full  rounded-2xl overflow-x-hidden" :modules="modules" navigation>
        <swiper-slide v-for="(item, index) in bannerItems" :key="index">
            <BannerItem :data="item"></BannerItem>
        </swiper-slide>
    </swiper>
  </template>
  
  <script>
  import { defineComponent } from 'vue'
  
  import { Swiper, SwiperSlide } from 'swiper/vue'
  import 'swiper/css'
  import 'swiper/css/navigation'
  import { Navigation } from 'swiper'
  import BannerItem from './BannerItem.vue'
import axios from 'axios'

  export default defineComponent({
    name: 'swiper-example-navigation',
    title: 'Navigation',
    url: import.meta.url,
    components: {
        Swiper,
        SwiperSlide,
        BannerItem
    },
    setup() {
      return {
        modules: [Navigation]
      }
    },
    data() {
      return {
        bannerItems: [],
      }
    },
    created() {
      this.loadData();
    },
    methods: {
      loadData(){
            axios.get("https://localhost:7253/api/Films/getTop5")
            .then((res) => {
              this.bannerItems = res.data;
              console.log(res.data)
            } )
      }
    }
  })
</script>
