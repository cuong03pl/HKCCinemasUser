<template>
  <div className="flex ml-2 mt-4  ">
    <Images
      class="rounded-[50%] h-[40px] w-[40px] object-cover"
      :src="`${this.user?.avatar}`"
    ></Images>

    <div className="flex flex-col   text-textPrimary w-full ml-[20px]">
      <div
        className="bg-[#8b7b7b3b] w-full px-5 py-2 rounded-3xl flex justify-between"
      >
        <div class="">
          <div>{{ this.user?.userName }}</div>
          <div className="text-[#ccc]">{{ this.data.content }}</div>
        </div>
        <div class="opacity-60">{{ this.convertTime(this.data.time) }}</div>
      </div>
    </div>
  </div>
</template>

<script>
import { convertTime, randomAvatar } from "@/config/functions";
import Images from "../Images/Images.vue";
import axios from "axios";

export default {
  components: { Images },
  props: {
    data: Object,
  },
  data() {
    return {
      user: null,
    };
  },
  watch: {
    data: {
      handler: "getUser",
      immediate: true,
    },
  },
  mounted() {
    this.getUser();
  },
  methods: {
    async getUser() {
      try {
        const response = await axios.get(
          `https://localhost:7253/api/Users/getUserById/${this.data?.userID}`
        );
        this.user = response?.data;
      } catch (error) {
        this.error = "Failed to fetch data";
        console.error(error);
      }
    },

    randomAvatar,
    convertTime,
  },
};
</script>

<style></style>
