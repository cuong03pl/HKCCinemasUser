<template>
  <div class="relative">
    <router-link
      class="w-full flex flex-col items-center h-[400px]"
      :to="`/movie/${data.id}`"
    >
      <img
        class="h-full w-full object-cover"
        :src="`https://hkccinemas.azurewebsites.net/${data.image}`"
        alt=""
      />
      <div
        class="bg-gradient-to-r from-black to-transparent absolute top-0 right-0 left-0 bottom-0"
      ></div>
      <div
        class="absolute max-w-[50%] left-0 flex flex-col justify-center h-full pl-12"
      >
        <h3 class="text-[#5078FC] font-bold text-[30px] mb-4">
          {{ data.title }}
        </h3>
        <p class="text-white opacity-80 mb-2">
          Ngày phát hành: {{ convertTime(data.releaseDate) }},
        </p>
        <p class="text-white opacity-80 h-[120px] text-ellipsis line-clamp-5">
          {{ data.detail }}
        </p>
      </div>
    </router-link>
    <div class="absolute top-[50%] left-[50%] select-none">
      <PauseCircleIcon @click.stop="handleOpenModal" class="w-10 h-10" />
    </div>
  </div>
  <modal ref="modal">
    <template v-slot:trailer>
      <TrailerModal :filmId="data.id" @handleCloseModal="handleCloseModal" />
    </template>
  </modal>
</template>

<script>
import Images from "../Images/Images.vue";
import { convertTime } from "../../config/functions";
import PauseCircleIcon from "../icons/PauseCircleIcon.vue";
import TrailerModal from "../Modal/TrailerModal.vue";
import Modal from "../Modal/Modal.vue";
export default {
  components: { Images, PauseCircleIcon, TrailerModal, Modal },
  props: {
    data: Object,
  },
  methods: {
    convertTime,
    handleOpenModal() {
      this.$refs.modal.handleOpenModal();
    },
    handleCloseModal() {
      this.$refs.modal.handleCloseModal();
    },
  },
};
</script>
