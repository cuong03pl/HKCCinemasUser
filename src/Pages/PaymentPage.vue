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
import {
  convertTime,
  convertTimeSpan,
  convertVND,
  generateOrderCode,
} from "@/config/functions";
import axios from "axios";
import NotifyModal from "@/components/Modal/NotifyModal.vue";
import Modal from "@/components/Modal/Modal.vue";
import router from "@/router";
import QRCode from "qrcode";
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
  async mounted() {
    try {
      await this.getSchedule();
      await this.getTicket();
      await this.getSeats();
      await this.createBooking();
      // await this.checkPay();
    } catch (error) {
      console.error("Error during mounted lifecycle:", error);
    }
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
    async getSchedule() {
      try {
        const res = await axios.get(
          `https://hkccinemas.azurewebsites.net/api/Schedules/${this.scheduleId}`
        );
        this.schedule = res.data;
      } catch (error) {
        console.error("Error fetching schedule:", error);
      }
    },
    async getTicket() {
      try {
        const res = await axios.get(
          `https://hkccinemas.azurewebsites.net/api/Tickets/${this.ticketId}`
        );
        this.ticket = res.data;
      } catch (error) {
        console.error("Error fetching ticket:", error);
      }
    },

    async getSeats() {
      try {
        const formData = new FormData();
        this.seatIds.forEach((item) => {
          formData.append("seatIds[]", item);
        });
        const res = await axios.post(
          `https://hkccinemas.azurewebsites.net/GetSeatsByIds`,
          formData
        );
        this.seats = res.data;
      } catch (error) {
        console.error("Error fetching seats:", error);
      }
    },
    async createBooking() {
      try {
        const orderCode = generateOrderCode();
        const formData = new FormData();

        formData.append("orderCode", orderCode);
        formData.append("userId", this.user.user.id);
        formData.append("ticketId", this.ticket.id);
        this.seatIds.forEach((item) => {
          formData.append("seatIds[]", item);
        });
        const res = await axios.post(
          "https://hkccinemas.azurewebsites.net/api/BookingUser",
          formData,
          {
            headers: { "Content-Type": "multipart/form-data" },
          }
        );

        clearInterval(this.intervalId);
        this.message = "Đặt vé thành công";
        await this.sendMail(orderCode);
        this.$refs.modal.handleOpenModal();
      } catch (error) {
        console.error("Error creating booking:", error);
      }
    },
    async checkPay() {
      this.intervalId = setInterval(async () => {
        try {
          const paymentSuccess = await this.checkPayment();
          if (paymentSuccess) {
            clearInterval(this.intervalId);
            await this.createBooking();
          }
        } catch (error) {
          console.error("Error checking payment:", error);
        }
      }, 3000);
    },

    handleCloseModal() {
      this.$router.push("/myticket");
    },
    async uploadImageToServer(base64Image) {
      const url = "https://hkccinemas.azurewebsites.net/api/ImageUpload/upload";

      const now = Date.now();
      const randomSixDigits = Math.floor(100000 + Math.random() * 900000);
      const fileName = `${now}_${randomSixDigits}.png`;
      // Chuyển đổi base64 thành Blob
      const base64Data = base64Image.split(",")[1];
      const byteCharacters = atob(base64Data);
      const byteNumbers = new Array(byteCharacters.length);
      for (let i = 0; i < byteCharacters.length; i++) {
        byteNumbers[i] = byteCharacters.charCodeAt(i);
      }
      const blob = new Blob([new Uint8Array(byteNumbers)], {
        type: "image/png",
      });

      const formData = new FormData();
      formData.append("image", blob, fileName); // Gửi ảnh với tên file là image.png

      try {
        const response = await axios.post(url, formData, {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        });

        return response.data.url; // Trả về đường dẫn hình ảnh đã được tải lên
      } catch (error) {
        console.error("Gửi ảnh thất bại:", error);
        throw error;
      }
    },

    async generateQRCode(orderCode) {
      console.log(orderCode);
      try {
        const qrCodeDataUrl = await QRCode.toDataURL(orderCode);
        return qrCodeDataUrl;
      } catch (error) {
        console.error("Error generating QR code:", error);
        return "";
      }
    },
    async sendMail(orderCode) {
      const qrcodeUrl = await this.generateQRCode(orderCode);
      const urlImg =
        "https://hkccinemas.azurewebsites.net" +
        (await this.uploadImageToServer(qrcodeUrl));
      const email_template = `
    <div class="bg-white max-w-[640px] min-w-[500px]">
      <div class="py-[28px] px-[24px] border-b border-solid border-[#ccc]">
        <div class="text-[#21262c] font-bold text-[22px] text-center">
          ${this.schedule?.film?.title}
        </div>
        <div class="text-[#1d9ec9] font-bold text-[16px] text-center">
         ${this.schedule?.cinemas?.name}
        </div>
        <div class="text-[14px] text-center">
          ${this.schedule?.cinemas?.address}
        </div>
      </div>
      <div class="py-[24px] border-b border-solid border-[#ccc]">
        <div class="text-center">MÃ VÉ</div>
        <div class="text-[28px] font-bold text-[#21262c] text-center">
          ${orderCode}
        </div>
        <div class="flex justify-center">
          <img
            height="auto"
            src="${urlImg}"
            style="display: block; height: auto; width: 220px; font-size: 14px"
            class="CToWUd a6T"
          />
        </div>
        <div class="flex flex-col justify-center items-center py-[24px]">
          <span>SUẤT CHIẾU</span>
          <span class="font-medium text-[22px]">${convertTimeSpan(
            this.schedule?.startTime
          )} -
              ${convertTimeSpan(this.schedule?.endTime)}  ${convertTime(
        this.schedule?.showDate?.date
      )}</span>
        </div>
      </div>
      <div class="px-[24px] pb-[32px]">
        <div
          class="flex justify-between p-[12px] border-dashed border-b-[1px] border-[#bfccd9]"
        >
          <span class="text-[16px] text-[#5a7087]">Phòng chiếu</span>
          <span class="text-[16px] font-bold">${
            this.schedule?.room?.roomName
          }</span>
        </div>

        <div
          class="flex justify-between p-[12px] border-dashed border-b-[1px] border-[#bfccd9]"
        >
          <span class="text-[16px] text-[#5a7087]">Ghế</span>
          <span class="text-[16px] font-bold">${this.seats
            ?.map((item) => item.name)
            .join(", ")}</span>

        </div>

        <div
          class="flex justify-between p-[12px] border-dashed border-b-[1px] border-[#bfccd9]"
        >
          <span class="text-[16px] text-[#5a7087]">Tổng tiền</span>
          <span class="text-[16px] font-bold">${convertVND(
            this.ticket?.price * this.seats?.length
          )} VND</span>
        </div>

        <div
          class="flex justify-between p-[12px] border-dashed border-b-[1px] border-[#bfccd9]"
        >
          <span class="text-[16px] text-[#5a7087]">Số tiền giảm giá</span>
          <span class="text-[16px] font-bold">0 VND</span>
        </div>

        <div
          class="flex justify-between p-[12px] border-dashed border-b-[1px] border-[#bfccd9]"
        >
          <span class="text-[16px] text-[#5a7087]">Số tiền thanh toán</span>
          <span class="text-[16px] font-bold">${convertVND(
            this.ticket?.price * this.seats?.length
          )} VND</span>
        </div>
      </div>
    </div>`;

      const formData = new FormData();
      formData.append("To", "cuongculebarca@gmail.com");
      formData.append("Subject", "Xác nhận vé xem phim");
      formData.append("Body", email_template);

      try {
        await axios.post(
          "https://hkccinemas.azurewebsites.net/api/SendMail",
          formData,
          {
            headers: { "Content-Type": "multipart/form-data" },
          }
        );
        console.log("Email đã được gửi thành công!");
      } catch (error) {
        console.error("Gửi email thất bại:", error);
      }
    },
  },
};
</script>

<style></style>
