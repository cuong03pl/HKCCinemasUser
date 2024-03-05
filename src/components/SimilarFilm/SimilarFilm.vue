<template>
    <div class="mt-10">
      <h3 class="text-white font-bold text-xl mb-8">Phim tương tự</h3>
      <Swiper :modules="modules" :space-between="30" :slides-per-view="4"  :free-mode="true" class="mySwiper !max-w-[845px]">
        <SwiperSlide v-for="(item, index) in 7" :key="index" class="!w-[175px] select-none">
            <router-link :to="`/test123`" class="w-[185px] flex flex-col items-center mt-3 overflow-hidden relative hover:scale-105 hover:brightness-110 transition duration-300">
              <Images  class="object-cover rounded-xl min-h-[100px] h-full" src="https://image.tmdb.org/t/p/w500/5tyybf7QOSdRlLEOiDC7EmD6ChY.jpg" alt=""></images>
              <p class="text-[#dbdbdb] text-lg font-semibold text-center max-h-[56px] line-clamp-2">abcd </p>
              <rate-film small :size-icon="'h-3 w-3'" :data="item?.vote_average"></rate-film>
            </router-link>
        </SwiperSlide>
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
import Images from '../Images/Images.vue'

export default defineComponent({
    name: 'swiper-example-loop',
    title: 'Loop mode / Infinite loop',
    url: import.meta.url,
    components: {
    Swiper,
    SwiperSlide,
    Images,
},
    setup() {
      return {
        modules: [Pagination, Navigation]
      }
    }
  })


</script>
  

<style>

</style>