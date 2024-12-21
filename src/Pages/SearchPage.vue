<template>
  <div
    v-if="!isLoading"
    class="max-w-[1152px] w-full h-full min-h-[100vh] py-5"
  >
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
  </div>
  <Spinner v-if="isLoading" />
</template>

<script>
import FilmItem from "@/components/FilmList/FilmItem.vue";
import Pagination from "@/components/Pagination/Pagination.vue";
import Spinner from "@/components/Spinner/Spinner.vue";
import { SearchFilm } from "@/services/FetchAPI";
import axios from "axios";
export default {
  components: { FilmItem, Pagination, Spinner },
  async mounted() {
    await this.getData();
    this.isLoading = false;
  },
  data() {
    return {
      films: [],
      q: this.$route.query.q || "",
      isLoading: true,
    };
  },
  watch: {
    async "$route.query.q"(newVal, oldVal) {
      this.q = newVal;
      await this.getData();
    },
  },
  methods: {
    async getData() {
      try {
        const res = await SearchFilm({
          params: { Keyword: this.q },
        });
        this.films = res.data;
      } catch (error) {
        console.error("Error fetching films:", error);
      }
    },
  },
};
</script>

<style></style>
