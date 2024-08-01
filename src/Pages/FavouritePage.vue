<template>
  <div class="max-w-[1152px] w-full h-full min-h-[100vh] py-5">
    <!-- header -->
    <div class="flex justify-between">
      <div class="">
        <span class="text-[24px] font-bold text-textPrimary"
          >Danh sách phim bạn đã yêu thích
        </span>
      </div>
    </div>

    <!-- content -->
    <div class="grid grid-cols-5 gap-4">
      <div class="flex justify-center" v-for="(item, key) in films" :key="key">
        <FilmItem :data="item" />
      </div>
    </div>
  </div>
</template>

<script>
import FilmItem from "@/components/FilmList/FilmItem.vue";
import Pagination from "@/components/Pagination/Pagination.vue";
import store from "@/store/store";
import axios from "axios";
export default {
  components: { FilmItem, Pagination },
  mounted() {
    this.getData();
  },
  data() {
    return {
      films: [],
    };
  },
  computed: {
    user() {
      return this.$store.state.user.user;
    },
  },
  watch: {
    user: function (newValue, oldValue) {
      this.getData();
    },
  },
  methods: {
    getData() {
      axios
        .get(
          `https://hkccinemas.azurewebsites.net/api/Favourites/getFavouritesByUserId/${this.user?.id}`
        )
        .then((res) => {
          this.films = res.data;
        });
    },
  },
};
</script>

<style></style>
