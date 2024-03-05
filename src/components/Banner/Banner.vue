<template>
    <swiper class="!absolute top-0 left-0 w-full h-full  rounded-2xl overflow-x-hidden" :modules="modules" navigation>
        <swiper-slide v-for="(item, index) in 4" :key="index">
            <BannerItem></BannerItem>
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
    }
  })
</script>
