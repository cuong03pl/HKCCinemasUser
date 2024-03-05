<template>
  <div class="mt-10">
        <h3 class="text-white font-bold text-xl mb-8">Diễn viên</h3>
        <Swiper :modules="modules" :space-between="10" :slides-per-view="5"  :free-mode="true" class=" mySwiper !max-w-[845px]">
            <SwiperSlide v-for="(item, index) in 6" :key="index" class=" !w-[160px] select-none flex flex-col items-center">
                <CastItem  />
               <div class="text-white">{{ index }}</div> 
            </SwiperSlide>
        </Swiper>
    </div>
</template>

<script>
   import { defineComponent } from 'vue'
  import { Pagination, Navigation } from 'swiper'
  import { Swiper, SwiperSlide } from 'swiper/vue'
  import 'swiper/css'
  import 'swiper/css/pagination'
  import 'swiper/css/navigation'
import CastItem from './CastItem.vue';

export default defineComponent({
    name: 'swiper-example-loop',
    title: 'Loop mode / Infinite loop',
    url: import.meta.url,
    components: {
    Swiper,
    SwiperSlide,
    CastItem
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