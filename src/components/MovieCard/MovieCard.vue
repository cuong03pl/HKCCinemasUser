<template>
  <div class="block w-full px-4 py-4 text-left">
    <div class="grid grid-cols-4 gap-4">
      <div class="col-span-1">
        <div class="w-full">
          <img
            :src="`https://hkccinemas.azurewebsites.net/${data?.film?.image}`"
            class="h-full w-full object-cover object-center max-w-[120px]"
          />
        </div>
      </div>
      <div class="col-span-3">
        <div class="">
          <div
            class="mb-1 flex origin-left scale-90 flex-row flex-nowrap space-x-2"
          >
            <div
              class="jsx-eac8bcf445f41f1d inline-flex h-5 items-center justify-center rounded-sm bg-opacity-80 px-1 text-xs font-semibold text-white text-opacity-95 cinema-rate-yellow"
              style="min-width: 20px"
            >
              13+
            </div>
          </div>
          <div class="font-semibold text-textPrimary">
            <a
              class="text"
              href="/cinema/kingdom-of-the-planet-of-the-apes-23705"
              >{{ data?.film?.title }}</a
            >
          </div>
          <div class="flex mt-1">
            <div
              class="text-[13px] font-thin text-gray-400"
              v-for="(item, index) in categoryFilms"
              :key="index"
            >
              {{ item?.name
              }}<span v-if="index < categoryFilms.length - 1">, </span>
            </div>
          </div>
        </div>
        <div class="text-white text-[14px]">
          {{ data?.cinemas?.name + "  |  " + data?.cinemas?.address }}
        </div>
        <div class="mb-4 mt-2">
          <div class="mb-2 text-sm font-semibold text-gray-400">2D Phụ đề</div>
          <div class="flex justify-between">
            <div
              class="flex items-center whitespace-nowrap rounded-md border border-sky-400 bg-sky-100/5 px-2 py-1 text-center text-sky-600"
            >
              <strong class="text-md font-semibold">{{
                convertTimeSpan(data.startTime)
              }}</strong>
              ~ {{ convertTimeSpan(data?.endTime) }}
            </div>
            <div class="">
              <Button watchBtn @click="handleBook(data)" title="Đặt vé">
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
  <Modal ref="modal">
    <template v-slot:seat>
      <Seat
        :handleCloseModal="handleCloseModal"
        :data="data"
        :seats="seats"
        :ticket="ticket"
      />
    </template>
  </Modal>
</template>

<script>
import { convertTime, convertTimeSpan } from "@/config/functions";
import Modal from "../Modal/Modal.vue";
import Seat from "../Seat/Seat.vue";
import axios from "axios";
import Button from "../Button/Button.vue";
import store from "@/store/store";
import {
  getAllCategoriesByFilmId,
  GetScheduleByShowDateAndCinemasAndFilm,
  GetSeatByRoomId,
  GetTicketByScheduleId,
} from "@/services/FetchAPI";

export default {
  components: { Modal, Seat, Button },
  props: {
    data: {},
  },
  created() {
    this.getCategoryFilm();
    this.getSeatByRoomId();
    this.getSchedule();
    this.getTicketByScheduleId();
  },
  data() {
    return {
      categoryFilms: [],
      seats: [],
      ticket: null,
      scheduleId: null,
    };
  },
  methods: {
    handleBook(data) {
      store.commit("setTicket", this.ticket);
      store.commit("setSchedule", data);
      this.$refs.modal.handleOpenModal();
      this.getTicketByScheduleId();
    },
    handleCloseModal() {
      this.$refs.modal.handleCloseModal();
    },

    async getCategoryFilm() {
      try {
        const res = await getAllCategoriesByFilmId(this.data?.film?.id);
        this.categoryFilms = res.data;
      } catch (error) {
        console.error("Failed to fetch category films:", error);
      }
    },
    async getSeatByRoomId() {
      try {
        const res = await GetSeatByRoomId(this?.data.room.id);
        this.seats = res.data;
      } catch (error) {
        console.error("Failed to fetch seats:", error);
      }
    },
    async getTicketByScheduleId() {
      try {
        const res = await GetTicketByScheduleId(this?.data.id);
        this.ticket = res.data;
      } catch (error) {
        console.error("Failed to fetch ticket:", error);
      }
    },
    async getSchedule() {
      try {
        const response = await GetScheduleByShowDateAndCinemasAndFilm(
          this?.data?.showDate?.id,
          this?.data?.cinemas?.id,
          this?.data?.film?.id
        );
        this.scheduleId = response.id;
      } catch (error) {
        console.error("Failed to fetch schedule:", error);
      }
    },

    convertTime,
    convertTimeSpan,
  },
};
</script>

<style></style>
