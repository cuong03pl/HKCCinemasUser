<template>
  <div className="mt-10">
      <h3 className="text-white font-bold text-xl mb-8">Trailer</h3>
      <div className="flex gap-4 grid grid-cols-3">
        <iframe
        v-for="(item, index) in trailers"
        :key="index"
        :src="item.link" 
        width="100%"
        height="100%"
        frameborder="0"
        allow="autoplay; encrypted-media"
        allowfullscreen
        ></iframe>    
      </div>
    </div>
</template>

<script>
import axios from 'axios';

export default {
  props: {
      filmId: Number
    },
    data() {
      return {
        trailers : [],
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
            axios.get(`https://localhost:7253/api/Trailers/${this.filmId}`)
                .then((res) => {
                    this.trailers =  res.data;
                    console.log(res.data);
                } )
                .catch((res) => console.log(res));
      },
    },
}
</script>

<style>

</style>