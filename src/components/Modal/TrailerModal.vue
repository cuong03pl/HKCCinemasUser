<template>
  <div class="w-full h-full flex flex-col justify-center items-center">
    <div class="w-full max-w-[768px] max-h-[432px] h-full">
      <iframe
        :src="this.trailer?.link"
        width="100%"
        height="100%"
        frameborder="0"
        allow="autoplay; encrypted-media"
        allowfullscreen
      ></iframe>
    </div>
    <div
      class="w-full max-w-[768px] relative z-[1] flex flex-nowrap bg-black/40 bg-opacity-80 px-6 py-4 backdrop-blur sm:space-x-5 justify-end"
    >
      <div class="flex space-x-3">
        <div
          @click="this.$emit('handleCloseModal')"
          class="btn inline-block cursor-pointer rounded-md bg-gray-500 px-5 py-1.5 text-center text-sm font-bold text-gray-100 text-opacity-90 transition-all hover:bg-gray-600"
        >
          Đóng
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import axios from "axios";

export default {
  props: {
    filmId: Number,
  },
  data() {
    return {
      trailer: {},
    };
  },
  mounted() {
    console.log(this.filmId);
    this.getTrailer();
  },
  methods: {
    async getTrailer() {
      try {
        const response = await axios.get(
          `https://hkccinemas.azurewebsites.net/api/Trailers/${this.filmId}`
        );
        this.trailer = response.data[0];
        console.log(response);
      } catch (error) {
        this.error = "Failed to fetch data";
        console.error(error);
      }
    },
  },
};
</script>

<style></style>
