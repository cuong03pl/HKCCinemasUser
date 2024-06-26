<template>
  <div
    class="max-w-[1152px] w-full h-[100vh] py-5 flex justify-center items-center"
  >
    <div class="rounded-xl px-4 py-8 bg-slate-400 min-w-[80%]">
      <div class="flex gap-8">
        <div class="w-[60%]">
          {{ console.log(schedule) }}
          <div class="font-bold text-[28px] mb-5">
            {{ schedule.film.title }}
          </div>
          <div class="flex justify-between mb-3">
            <div class="flex gap-3">
              <span>Thời gian: </span>
              <span class="font-bold"
                >{{ convertTimeSpan(schedule.startTime) }} -
                {{ convertTimeSpan(schedule.endTime) }}</span
              >
            </div>
            <div class="flex items-end gap-3">
              <span>Ngày chiếu: </span>
              <span class="font-bold">{{
                convertTime(schedule.showDate.date)
              }}</span>
            </div>
          </div>
          <div class="flex flex-col mb-3">
            <span>Rạp</span>
            <span class="font-bold text-[16px]">{{
              schedule.cinemas.name
            }}</span>
            <span>{{ schedule.cinemas.address }}</span>
          </div>
          <div class="flex justify-between mb-3">
            <div class="flex gap-3">
              <span>Phòng chiếu: </span>
              <span class="font-bold text-[16px]">{{
                schedule.room.roomName
              }}</span>
            </div>
            <div class="flex items-end gap-3">
              <span>Định dạng: </span>
              <span class="font-bold text-[16px]">2D</span>
            </div>
          </div>
          <div class="flex justify-between mb-3">
            <div class="flex gap-3">
              <span>Ghế: </span>
              <div class="flex">
                <span
                  v-for="(item, index) in seats"
                  :key="index"
                  class="font-bold text-[16px]"
                  >{{ item.name + (index < seats.length - 1 ? ", " : "") }}
                </span>
              </div>
            </div>
            <div class="flex gap-3 text-[16px]">
              <div>Giá vé:</div>
              <div class="font-bold">{{ convertVND(ticket.price) }} VND</div>
            </div>
          </div>
          <div class="flex justify-between">
            <div class=""></div>
            <div class="">
              <div class="font-bold text-[16px]">
                Tạm tính: {{ convertVND(ticket.price * seats.length) }} VND
              </div>
            </div>
          </div>
        </div>
        <div class="w-[40%]">
          <!-- <div class="text-white text-center">Quét mã QR để thanh toán</div> -->
          <div class="flex justify-center items-center mt-3">
            <img :src="paymentConfig(ticket.price * seats.length)" alt="" />
          </div>
        </div>
      </div>
      <CloseIcon
        @click="handleCloseModal"
        class="w-[20px] h-[20px] mr-3 absolute top-[10px] right-0"
      ></CloseIcon>
    </div>
  </div>
</template>

<script>
import store from "@/store/store";
import CloseIcon from "../components/icons/CloseIcon.vue";
import { paymentConfig } from "../config/PaymentConfig";
import { convertTime, convertTimeSpan, convertVND } from "@/config/functions";
export default {
  props: {
    handleCloseModal: Function,
  },
  computed: {
    schedule() {
      return store.getters.schedule;
    },
    seats() {
      return store.getters.seats;
    },
    ticket() {
      return store.getters.ticket;
    },
  },
  components: { CloseIcon },
  methods: {
    paymentConfig,
    convertTimeSpan,
    convertTime,
    convertVND,
  },
};
</script>

<style></style>
