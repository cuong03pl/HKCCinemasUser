<template>
  <div class="rounded-xl w-[900px]">
    <!-- header -->
    <div class="bg-[pink] flex justify-between px-[16px] py-[12px]">
      <PrevIcon
        @click="handleCLose"
        class="left-3 h-6 shrink-0 cursor-pointer text-white transition-all hover:opacity-70"
      />
      <div class="text-white font-bold text-[16px]">Mua vé xem phim</div>
      <div></div>
    </div>
    <!-- seat -->
    <div class="flex flex-col justify-center items-center py-8 bg-black">
      <!-- man hinh -->
      <div class="flex flex-col">
        <div class="w-[256px] h-[4px] bg-white"></div>
        <div class="text-center text-white">Màn hình</div>
      </div>
      <!-- cho ngoi -->
      <div>
        <div class="mt-3 grid grid-cols-10 gap-2">
          <Button
            @click="handleListSeat(item)"
            :value="item"
            :class="{
              'bg-[#722ed1] w-[30px] h-[30px] text-white rounded-lg': true,
              'opacity-60': seatArray.includes(item),
            }"
            v-for="(item, index) in seats"
            :key="index"
            :title="item.name"
          >
            {{ console.log(item) }}
          </Button>
        </div>
      </div>
      <!-- thong tin cac ghe -->
      <div class="flex gap-6 mt-4">
        <div class="flex items-center gap-2">
          <div class="bg-[#404040] w-[16px] h-[16px] rounded-md"></div>
          <span class="text-white">Đã đặt</span>
        </div>
        <div class="flex items-center gap-2">
          <div class="bg-[#722ed1] w-[16px] h-[16px] rounded-md"></div>
          <span class="text-white">Ghế thường</span>
        </div>
        <div class="flex items-center gap-2">
          <div class="bg-[#f5222d] w-[16px] h-[16px] rounded-md"></div>
          <span class="text-white">Ghế VIP</span>
        </div>
      </div>
    </div>
    <!-- thong tin phim + tong tien -->
    <div class="bg-white p-[16px]">
      <!-- ten phim + do tuoi -->
      <div class="flex mb-[4px]">
        <div
          class="bg-[#9b2020] min-w-[20px] text-[12px] text-white px-[8px] font-bold flex items-center"
        >
          C18
        </div>
        <div class="uppercase text-[16px] text-[#262626] font-bold ml-[8px]">
          {{ data?.film.title }}
        </div>
      </div>
      <!-- thong tin suat chieu -->
      <div class="flex text-[#F97316] text-[13px]">
        {{ convertTimeSpan(data?.startTime) }} ~
        {{ convertTimeSpan(data?.endTime) }} · {{ convertTime(showDate) }} ·
        Phòng chiếu {{ room?.name }} · 2D Phụ đề
      </div>
      <!-- cho ngoi da chon-->
      <div class="border-solid border-y border-[#ccc] py-[6px] h-[50px]">
        <div class="flex justify-between items-center h-full">
          <div class="flex items-center">Chỗ ngồi</div>
          <div
            v-if="seatArray.length > 0"
            class="flex items-center space-x-2 rounded-lg border border-gray-200 px-3 py-1"
          >
            <div class="max-w-[700px] !truncate">
              <!-- <div class="flex gap-1"> -->
              <span class="mr-1" v-for="(item, index) in seatArray" :key="index"
                >{{ item.name
                }}<span
                  v-if="seatArray.length > 1 && index < seatArray.length - 1"
                  >,</span
                >
              </span>
              <!-- </div> -->
            </div>
            <ClearSeatIcon @click="handleRemoveSeat" />
          </div>
        </div>
      </div>
      <!-- tong tien + thanh toan -->
      <div v-if="user" class="flex justify-between items-center pt-[12px]">
        <div class="">
          <span>Tạm tính</span>
          <div class="text-[18px] font-bold">{{ convertVND(total) }}đ</div>
        </div>
        <button
          @click="handleOpenModal"
          :class="
            this.seatArray.length > 0
              ? 'cursor-pointer'
              : 'cursor-not-allowed opacity-70'
          "
          class="py-[8px] px-[32px] bg-[#D82D8B] flex items-center font-bold text-white rounded-lg"
        >
          Mua vé
        </button>
        <Modal ref="modal">
          <template v-slot:payment>
            <Payment :handleCloseModal="handleCloseModal" />
          </template>
        </Modal>
      </div>
      <div v-if="!user" class="">
        <div class="text-center font-bold">
          Bạn chưa đăng nhập hãy đăng nhập để có thể bình luận !
        </div>
        <div class="flex justify-center mt-3">
          <Button title="Đăng nhập" to="/login" loginBtn></Button>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { convertTime, convertTimeSpan, convertVND } from "@/config/functions";
import ClearSeatIcon from "../icons/ClearSeatIcon.vue";
import PrevIcon from "../icons/PrevIcon.vue";
import Modal from "../Modal/Modal.vue";
import Payment from "../Payment/Payment.vue";
import axios from "axios";
import Button from "../Button/Button.vue";
export default {
  components: { PrevIcon, ClearSeatIcon, Payment, Modal, Button },
  props: {
    handleCloseModal: Function,
    data: Object,
    seats: Array,
    ticket: Object,
  },
  data() {
    return {
      seatArray: [],
      newData: [],
      showDate: null,
      room: null,
      total: 0,
      selectSeats: [],
      currentUser: undefined,
    };
  },
  created() {
    this.getShowDateById();
    this.getRoomById();
    this.GetCurrentUser();
  },
  computed: {
    user() {
      return this.$store.state.user;
    },
  },
  methods: {
    handleListSeat(seat) {
      if (this.seatArray.includes(seat)) {
        var data = this.seatArray.filter((item) => item != seat);
        this.seatArray = [...data];
      } else {
        this.seatArray = [...this.seatArray, seat];
      }
      this.total = this.seatArray.length * this.ticket.price;
      console.log(this.seatArray);
    },

    getShowDateById() {
      axios
        .get(`https://localhost:7253/api/ShowDates/${this.data?.showDateId}`)
        .then((res) => {
          this.showDate = res.data.date;
          console.log(res);
          console.log(this.data);
        });
    },
    getRoomById() {
      axios
        .get(`https://localhost:7253/api/Rooms/${this.data?.roomId}`)
        .then((res) => {
          this.room = res.data;
          console.log(res);
        });
    },
    GetCurrentUser() {
      axios
        .get("https://localhost:7253/api/Account/profile", {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`, // Gửi token JWT trong tiêu đề Authorization
          },
        })
        .then((res) => {
          this.currentUser = res.data;
        })
        .catch((err) => {
          console.log(err);
        });
    },
    createBooking() {
      console.log(this.seatArray);
      console.log(this.ticket);
      var formData = new FormData();
      formData.append("userId", this.currentUser.id);
      formData.append("ticketId", this.ticket.id);
      if (this.seatArray) {
        this.seatArray?.forEach((item) => {
          formData.append("seatIds[]", item.id);
        });
      }
      console.log(formData);
      axios
        .post("https://localhost:7253/api/BookingUser", formData, {
          headers: { "Content-Type": "multipart/form-data" },
        })
        .then((res) => {
          console.log(res);
        })
        .catch((err) => {
          if (err.response.status == 400) {
            this.message = "Vui lòng nhập đầy đủ thông tin";
            this.toggleModalMessage = true;
          }
        });
    },
    handleRemoveSeat() {
      this.seatArray = [];
    },
    handleCLose() {
      this.handleCloseModal();
    },
    handleOpenModal() {
      // this.$refs.modal.handleOpenModal();
      this.createBooking();
    },
    handleCloseModal() {
      this.$refs.modal.handleCloseModal();
    },
    convertTimeSpan,
    convertTime,
    convertVND,
  },
};
</script>

<style></style>
