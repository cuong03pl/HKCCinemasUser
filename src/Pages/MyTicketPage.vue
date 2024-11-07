<template>
  <div class="max-w-[1152px] w-full h-full min-h-[100vh] py-5">
    <!-- header -->
    <div class="flex justify-between">
      <div class="">
        <span class="text-[24px] font-bold text-textPrimary"
          >Danh sách vé đã đặt</span
        >
      </div>
    </div>
    <div class="mt-8">
      <Ticket
        v-for="(item, index) in tickets"
        :data="item.detail"
        :key="index"
      />
    </div>
  </div>
</template>

<script>
import FilmItem from "@/components/FilmList/FilmItem.vue";
import Ticket from "@/components/Ticket/Ticket.vue";
import Pagination from "@/components/Pagination/Pagination.vue";
import axios from "axios";
import store from "@/store/store";
export default {
  components: { FilmItem, Pagination, Ticket },
  watch: {
    user(newUser) {
      if (newUser?.id) {
        this.getData();
      }
    },
  },
  mounted() {
    this.getData();
  },
  data() {
    return {
      tickets: [],
    };
  },
  computed: {
    user() {
      return store.state.user.user;
    },
  },
  methods: {
    getData() {
      axios
        .get(
          `https://hkccinemas.azurewebsites.net/api/BookingUser/${this.user?.id}`
        )
        .then((res) => {
          this.tickets = res.data;
        });
    },
  },
};
</script>

<style></style>
