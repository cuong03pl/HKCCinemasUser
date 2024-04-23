<template>
    <div class="mt-10">
      <h3 class="text-white font-bold text-xl mb-8">Phim tương tự</h3>
      <Swiper :modules="modules" :space-between="30" :slides-per-view="4"  :free-mode="true" class="mySwiper !max-w-[845px]">
        <SwiperSlide v-for="(item, index) in similarFilms" :key="index" class="!w-[175px] select-none">
            <router-link :to="`/movie/${item.id}`" class="w-[185px] flex flex-col items-center mt-3 overflow-hidden relative hover:scale-105 hover:brightness-110 transition duration-300">
              <Images  class="object-cover rounded-xl  max-h-[150px]"
              :src="`https://localhost:7253/${item?.image}`"
               alt=""></images>
              <p class="text-[#dbdbdb] text-lg font-semibold text-center max-h-[56px] line-clamp-2">{{ item.title }} </p>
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
import axios from 'axios'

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
    },
    props: {
      filmId: Number
    },
    data() {
      return {
        similarFilms: []
      }
    },
    mounted() {
      this.getData();
    },
    methods: {
      getData() {
            axios.get(`https://localhost:7253/api/Films/getSimilarFilm/${this.$route.params.id}`)
                .then((res) => {
                  console.log(`https://localhost:7253/${res?.image}`);
                  
                  this.similarFilms = res.data;
                    console.log(res.data);
                } )
                .catch((res) => console.log(res));
      },
    },



  })


</script>
  

<style>

</style>