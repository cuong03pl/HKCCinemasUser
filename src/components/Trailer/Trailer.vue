<template>
  <div class="mt-10">
    <h3 class="text-white font-bold text-xl mb-8">Trailer</h3>
    <div class="flex gap-4 grid grid-cols-3">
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
import { getTrailerById } from "@/services/FetchAPI";
import axios from "axios";

export default {
  props: {
    filmId: Number,
  },
  data() {
    return {
      trailers: [],
    };
  },
  mounted() {
    this.getData();
  },
  watch: {
    filmId(newFilmId, oldFilmId) {
      this.getData();
    },
  },
  methods: {
    async getData() {
      try {
        const res = await getTrailerById(this.filmId);
        this.trailers = res.data;
      } catch (error) {
        console.log(error);
      }
    },
  },
};
</script>

<style></style>
