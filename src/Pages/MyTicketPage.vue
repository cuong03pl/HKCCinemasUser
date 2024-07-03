<template>
  <div class="max-w-[1152px] w-full h-full min-h-[100vh] py-5">
    <!-- header -->
    <div class="flex justify-between">
      <div class="">
        <span class="text-[24px] font-bold">Danh sách vé </span>
      </div>
    </div>
    <div class="mt-8">
      <Ticket />
    </div>
  </div>
</template>

<script>
import FilmItem from "@/components/FilmList/FilmItem.vue";
import Ticket from "@/components/Ticket/Ticket.vue";
import Pagination from "@/components/Pagination/Pagination.vue";
import axios from "axios";
export default {
  components: { FilmItem, Pagination, Ticket },
  mounted() {
    this.getData();
  },
  data() {
    return {
      films: [],
    };
  },
  methods: {
    getData() {
      axios
        .get(
          `https://localhost:7253/api/Films/GetAllFilmByCategory/${this.$route.params.id}`
        )
        .then((res) => {
          console.log(res);
          this.films = res.data;
        });
    },
  },
};
</script>

<style></style>
