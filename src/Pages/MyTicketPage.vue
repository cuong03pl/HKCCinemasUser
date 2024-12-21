<template>
  <div
    v-if="!isLoading"
    class="max-w-[1152px] w-full h-full min-h-[100vh] py-5"
  >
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
  <Spinner v-if="isLoading" />
</template>

<script>
import FilmItem from "@/components/FilmList/FilmItem.vue";
import Ticket from "@/components/Ticket/Ticket.vue";
import Pagination from "@/components/Pagination/Pagination.vue";
import axios from "axios";
import store from "@/store/store";
import Spinner from "@/components/Spinner/Spinner.vue";
import { getMyTickets } from "@/services/FetchAPI";
export default {
  components: { FilmItem, Pagination, Ticket, Spinner },
  watch: {
    async user(newUser) {
      if (newUser?.id) {
        await this.getData();
      }
    },
  },
  async mounted() {
    await this.getData();
    this.isLoading = false;
  },
  data() {
    return {
      tickets: [],
      isLoading: true,
    };
  },
  computed: {
    user() {
      return store.state.user.user;
    },
  },
  methods: {
    async getData() {
      try {
        const res = await getMyTickets(this.user?.id);
        this.tickets = res.data;
      } catch (error) {
        console.error("Error fetching tickets:", error);
      }
    },
  },
};
</script>

<style></style>
