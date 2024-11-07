<template>
  <div
    @click="handleChangeDate(data)"
    :class="{
      '!border-pink-500': selectedDate == data.date,
    }"
    class="w-16 cursor-pointer overflow-hidden rounded border py-0 text-center transition-all border-gray-300 hover:border-gray-400"
  >
    <div
      class="mx-auto justify-center py-1 text-lg font-semibold bg-[#ffffff58]"
    >
      {{ convertTime(data?.date).split("-")[0] }}
    </div>
    <div
      class="text-nowrap flex h-6 items-center justify-center text-xs text-gray-400"
    >
      {{ isCurrentDay(data?.date) ? "Hôm nay" : getDayOfWeek(data?.date) }}
    </div>
  </div>
</template>

<script>
import { convertTime, getDayOfWeek, isCurrentDay } from "@/config/functions";

export default {
  props: {
    data: Object,
    selectedDate: Date,
  },
  data() {
    return {
      selectDate: null,
      isSelect: false,
    };
  },
  methods: {
    convertTime,
    getDayOfWeek,
    isCurrentDay,
    handleChangeDate(date) {
      this.$emit("handleChangeDate", date);
      this.selectDate = date;
    },
  },
};
</script>

<style></style>
