<template>
    <div class="text-[24px] text-white">Phim 1</div>
    <div class="absolute w-full h-full rounded-2xl">
        <swiper
        :modules="modules"
        slides-per-view='auto'
        :space-between="30"
        :loop="true"
        :looped-slides="5"
        >
            <swiper-slide class="!w-[175px] select-none" v-for="(slide, index) in 10" :key="index">
                <MovieListItem />
            </swiper-slide>
        </swiper>
    </div>
  </template>
  
  <script>
   import { defineComponent } from 'vue'
  import { Pagination, Navigation } from 'swiper'
  import { Swiper, SwiperSlide } from 'swiper/vue'
  import 'swiper/css'
  import 'swiper/css/pagination'
  import 'swiper/css/navigation'
import MovieListItem from './MovieListItem.vue'

  export default defineComponent({
    name: 'swiper-example-loop',
    title: 'Loop mode / Infinite loop',
    url: import.meta.url,
    components: {
    Swiper,
    SwiperSlide,
    MovieListItem
},
    setup() {
      return {
        modules: [Pagination, Navigation]
      }
    }
  })
  </script>
  
  <style scoped>
  /* Your styles here */
  </style>
  