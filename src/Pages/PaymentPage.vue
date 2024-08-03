<template>
  <div class="max-w-[1152px] w-full py-5 flex justify-center items-center">
    <div
      class="rounded-xl px-4 py-8 min-w-[80%] border-solid border-[#ccc] border"
    >
      <div class="flex gap-8">
        <div class="w-[60%]">
          <div class="font-bold text-[28px] mb-5 text-textPrimary">
            {{ this.schedule?.film?.title }}
          </div>
          <div class="flex gap-3 mb-4">
            <span class="w-[100px] text-[#ccc]">Thời gian: </span>
            <span class="font-bold text-textPrimary"
              >{{ convertTimeSpan(this.schedule?.startTime) }} -
              {{ convertTimeSpan(this.schedule?.endTime) }}</span
            >
          </div>
          <div class="flex gap-3 mb-4">
            <span class="w-[100px] text-[#ccc]">Ngày chiếu: </span>
            <span class="font-bold text-textPrimary">{{
              convertTime(this.schedule?.showDate?.date)
            }}</span>
          </div>
          <div class="flex gap-3 mb-4">
            <span class="w-[100px] text-[#ccc]">Rạp: </span>
            <span class="font-bold text-textPrimary">{{
              this.schedule?.cinemas?.name
            }}</span>
          </div>
          <div class="flex gap-3 mb-4">
            <span class="w-[100px] text-[#ccc]">Địa điểm: </span>
            <span class="font-bold text-textPrimary">{{
              this.schedule?.cinemas?.address
            }}</span>
          </div>
          <div class="flex gap-3 mb-4">
            <span class="w-[100px] text-[#ccc]">Phòng chiếu: </span>
            <span class="font-bold text-textPrimary text-[16px]">{{
              this.schedule?.room?.roomName
            }}</span>
          </div>
          <div class="flex gap-3 mb-4">
            <span class="w-[100px] text-[#ccc]">Định dạng: </span>
            <span class="font-bold text-textPrimary text-[16px]">2D</span>
          </div>
          <div class="flex gap-3 mb-4">
            <span class="w-[100px] text-[#ccc]">Ghế: </span>
            <div class="flex">
              <span
                v-for="(item, index) in seats"
                :key="index"
                class="font-bold text-textPrimary text-[16px]"
                >{{ item.name + (index < seats.length - 1 ? ", " : "") }}
              </span>
            </div>
          </div>
          <div class="flex gap-3 mb-4 text-[16px]">
            <div class="w-[100px] text-[#ccc]">Giá vé:</div>
            <div class="font-bold text-textPrimary">
              {{ convertVND(this.ticket?.price) }} VND/vé
            </div>
          </div>
          <div class="flex justify-between">
            <div class=""></div>
            <div class="">
              <div class="font-bold text-textPrimary text-[24px]">
                Tạm tính:
                {{ convertVND(this.ticket?.price * seats?.length) }} VND
              </div>
            </div>
          </div>
        </div>
        <div class="w-[40%]">
          <div class="text-white text-center">Quét mã QR để thanh toán</div>
          <div class="flex justify-center items-center mt-3">
            <img :src="paymentConfig(ticket?.price * seats.length)" alt="" />
          </div>
        </div>
      </div>
      <CloseIcon
        @click="handleCloseModal"
        class="w-[20px] h-[20px] mr-3 absolute top-[10px] right-0"
      ></CloseIcon>
    </div>

    <Modal ref="modal">
      <template v-slot:notify>
        <NotifyModal :message="message" :handleCloseModal="handleCloseModal" />
      </template>
    </Modal>
  </div>
</template>

<script>
import store from "@/store/store";
import CloseIcon from "../components/icons/CloseIcon.vue";
import { checkPayment, paymentConfig } from "../config/PaymentConfig";
import { convertTime, convertTimeSpan, convertVND } from "@/config/functions";
import axios from "axios";
import NotifyModal from "@/components/Modal/NotifyModal.vue";
import Modal from "@/components/Modal/Modal.vue";
import router from "@/router";
export default {
  props: {
    handleCloseModal: Function,
  },

  computed: {
    scheduleId() {
      return this.$route.query.scheduleId;
    },
    ticketId() {
      return this.$route.query.ticketId;
    },
    seatIds() {
      const seats = this.$route.query.seat;
      return Array.isArray(seats) ? seats : [seats];
    },
    user() {
      return store.state.user;
    },
  },
  mounted() {
    this.getSchedule();
    this.getTicket();
    this.getSeats();

    this.checkPay();
  },
  data() {
    return {
      schedule: null,
      ticket: null,
      seats: [],
      message: "",
      intervalId: null,
    };
  },
  components: { CloseIcon, NotifyModal, Modal },
  methods: {
    paymentConfig,
    convertTimeSpan,
    convertTime,
    convertVND,
    getSchedule() {
      axios
        .get(
          `https://hkccinemas.azurewebsites.net/api/Schedules/${this.scheduleId}`
        )
        .then((res) => {
          this.schedule = res.data;
        });
    },
    getTicket() {
      axios
        .get(
          `https://hkccinemas.azurewebsites.net/api/Tickets/${this.ticketId}`
        )
        .then((res) => {
          this.ticket = res.data;
        });
    },

    getSeats() {
      const formData = new FormData();
      this.seatIds.forEach((item) => {
        formData.append("seatIds[]", item);
      });
      axios
        .post(`https://hkccinemas.azurewebsites.net/GetSeatsByIds`, formData)
        .then((res) => {
          this.seats = res.data;
        });
    },
    createBooking() {
      const formData = new FormData();
      formData.append("userId", this.user.user.id);
      formData.append("ticketId", this.ticket.id);
      this.seatIds.forEach((item) => {
        formData.append("seatIds[]", item);
      });
      axios
        .post(
          "https://hkccinemas.azurewebsites.net/api/BookingUser",
          formData,
          {
            headers: { "Content-Type": "multipart/form-data" },
          }
        )
        .then((res) => {
          clearInterval(this.intervalId);
          this.message = "Đặt vé thành công";
          this.$refs.modal.handleOpenModal();
        })
        .catch((err) => {
          console.log(err);
        });
    },
    checkPay() {
      this.intervalId = setInterval(async () => {
        const paymentSuccess = await checkPayment();
        if (paymentSuccess) {
          clearInterval(this.intervalId);
          this.createBooking();
          return;
        }
      }, 3000);
    },

    handleCloseModal() {
      router.push("/myticket");
    },
  },
};
</script>

<style></style>
