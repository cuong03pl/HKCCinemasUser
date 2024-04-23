<template>
  <div class="mt-10">
        <h3 class="text-white font-bold text-xl mb-8">Diễn viên</h3>
        <Swiper :modules="modules" :space-between="10" :slides-per-view="5"  :free-mode="true" class=" mySwiper !max-w-[845px]">
            <SwiperSlide v-for="(item, index) in casts" :key="index" class=" !w-[160px] select-none flex flex-col items-center">
                <CastItem :cast ="item" />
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
import axios from 'axios'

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
    },
    props: {
      filmId: Number
    },
    data() {
      return {
        casts : [],
      }
    },
    mounted() {
      this.getData();
    },
    watch: {
      filmId(newFilmId, oldFilmId){
        this.getData();
      }
    },
    methods: {
      getData() {
            axios.get(`https://localhost:7253/api/Actors/getActorByFimlId/${this.filmId}`)
                .then((res) => {
                    this.casts =  res.data;
                } )
                .catch((res) => console.log(res));
      },
    },
  })


</script>

<style>

</style>