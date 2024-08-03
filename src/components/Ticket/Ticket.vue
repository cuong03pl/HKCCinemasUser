<template>
  <div class="flex gap-7 mb-5" v-for="(item, index) in data" :key="index">
    <div class="">
      <img
        :src="`https://hkccinemas.azurewebsites.net${item?.schedule?.film?.image}`"
        alt=""
        class="w-[150px] h-full rounded-2xl"
      />
    </div>
    <div class="">
      <router-link
        class="text-[30px] font-bold text-textPrimary"
        :to="`/movie/${item?.schedule?.film?.id}`"
        >{{ item?.schedule?.film?.title }}</router-link
      >
      <div class="flex gap-10">
        <div class="flex">
          <span class="opacity-80 w-[100px] block text-[#ccc]">
            Thời gian:
          </span>
          <span class="font-bold text-textPrimary"
            >{{ convertTimeSpan(item.schedule?.startTime) }} -
            {{ convertTimeSpan(item.schedule?.endTime) }}</span
          >
        </div>
        <div class="flex">
          <span class="opacity-80 w-[100px] block text-[#ccc]"
            >Ngày chiếu:
          </span>
          <span class="font-bold text-textPrimary">{{
            convertTime(item?.schedule?.showDate?.date)
          }}</span>
        </div>
      </div>

      <div class="">
        <div class="flex">
          <span class="opacity-80 w-[100px] block text-[#ccc]">
            Rạp chiếu:
          </span>
          <span class="font-bold text-textPrimary">{{
            item?.schedule?.cinemas?.name
          }}</span>
        </div>
        <div class="flex">
          <span class="opacity-80 w-[100px] block text-[#ccc]">Địa chỉ: </span>
          <span class="font-bold text-textPrimary">{{
            item?.schedule?.cinemas?.address
          }}</span>
        </div>
      </div>

      <div class="">
        <div class="flex">
          <span class="opacity-80 w-[100px] block text-[#ccc]">
            Phòng chiếu:
          </span>
          <span class="font-bold text-textPrimary">{{
            item?.schedule?.room?.roomName
          }}</span>
        </div>
        <div class="flex">
          <span class="opacity-80 w-[100px] block text-[#ccc]">Ghế: </span>
          <span class="font-bold text-textPrimary">{{ item?.seat?.name }}</span>
        </div>
      </div>
    </div>
  </div>
</template>
<!-- Những Mảnh Ghép Cảm Xúc 2

Giá vé:
80.000 VND
Tạm tính: 160.000 VND -->
<script>
import { convertTimeSpan, convertTime } from "@/config/functions";
export default {
  props: {
    data: Object,
  },
  methods: {
    convertTimeSpan,
    convertTime,
  },
};
</script>

<style></style>
