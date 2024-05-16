<template>
  <div className="flex ml-2 mt-4  ">
    <Images
      class="rounded-[50%] h-[40px] w-[40px] object-cover"
      :src="randomAvatar()"
      :fallBack="image?.actingFallBack"
    ></Images>

    <div className="flex flex-col   text-textPrimary w-full ml-[20px]">
      <div
        className="bg-[#8b7b7b3b] w-full px-5 py-2 rounded-3xl flex justify-between"
      >
        <div class="">
          <div>{{ user.userName }}</div>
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
      user: {},
    };
  },
  mounted() {
    console.log(this.data);
    this.getUserName();
  },
  methods: {
    getUserName() {
      axios
        .get(
          `https://localhost:7253/api/Users/getUserById/${this.data?.userID}`
        )
        .then((res) => {
          this.user = res.data;
        })
        .catch((err) => console.log(err));
    },
    randomAvatar,
    convertTime,
  },
};
</script>

<style></style>
