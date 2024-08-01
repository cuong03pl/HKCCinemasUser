<template>
  <div class="mb-5 flex">
    <router-link
      v-for="(item, index) in genresList"
      :key="index"
      :to="`/category/${item.id}`"
      class="border-[1px] mr-[10px] flex items-center justify-center border-solid border-white text-[#b5b5b5] rounded-3xl px-2 py-2 cursor-pointer hover:bg-[#007ACC] hover:text-white"
    >
      {{ item.name }}
    </router-link>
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
      genresList: [],
    };
  },
  mounted() {
    this.getData();
  },
  methods: {
    getData() {
      axios
        .get(
          `https://hkccinemas.azurewebsites.net/api/Categories/getAllCategoriesByFilmId/${this?.filmId}`
        )
        .then((res) => {
          this.genresList = res.data;
        })
        .catch((res) => console.log(res));
    },
  },
};
</script>

<style></style>
