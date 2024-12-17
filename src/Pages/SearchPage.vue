<template>
  <div class="max-w-[1152px] w-full h-full min-h-[100vh] py-5">
    <!-- header -->
    <div class="flex justify-between">
      <div class="">
        <span class="text-[24px] font-bold">Kết quả của: {{ q }}</span>
      </div>
    </div>

    <!-- content -->
    <div class="grid grid-cols-5 gap-4">
      <div class="flex justify-center" v-for="(item, key) in films" :key="key">
        <FilmItem :data="item" />
      </div>
    </div>
    <!-- pagination -->
  </div>
</template>

<script>
import FilmItem from "@/components/FilmList/FilmItem.vue";
import Pagination from "@/components/Pagination/Pagination.vue";
import axios from "axios";
export default {
  components: { FilmItem, Pagination },
  mounted() {
    this.getData();
  },
  data() {
    return {
      films: [],
      q: this.$route.query.q || "",
    };
  },
  watch: {
    "$route.query.q"(newVal, oldVal) {
      this.q = newVal;
      this.getData();
    },
  },
  methods: {
    getData() {
      axios
        .get(`https://hkccinemas.azurewebsites.net/api/Films/search`, {
          params: { Keyword: this.q },
        })
        .then((res) => {
          console.log(res);
          this.films = res.data;
        });
    },
  },
};
</script>

<style></style>
