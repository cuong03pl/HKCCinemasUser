<template>
  <div class="">
    <div class="w-[175px] flex flex-col items-center mt-6">
      <div class="relative">
        <router-link :to="`/movie/${this.data.id}`">
          <Images
            class="object-cover rounded-xl min-h-[260px] overflow-hidden hover:scale-95 hover:brightness-110 transition duration-300"
            :src="`https://hkccinemas.azurewebsites.net/${this.data.image}`"
            alt=""
          />
        </router-link>
        <div class="absolute top-[40%] left-[40%] select-none">
          <PauseCircleIcon
            @click.stop="handleOpenModal"
            class="w-10 h-10 cursor-pointer"
          />
        </div>
      </div>

      <router-link :to="`/movie/${this.data.id}`">
        <span
          class="flex text-left w-full mt-2 font-semibold text-lg max-h-[56px] line-clamp-2 text-[#dbdbdb] hover:text-[#5985FF]"
        >
          {{ this.data.title }}
        </span>
      </router-link>
      <!-- <Rating sizeIcon="h-4 w-4" :data="data?.rating" /> -->
    </div>
  </div>
  <Modal ref="modal">
    <template v-slot:trailer>
      <TrailerModal :filmId="data.id" @handleCloseModal="handleCloseModal" />
    </template>
  </Modal>
</template>

<script>
import Images from "../Images/Images.vue";
import Modal from "../Modal/Modal.vue";
import TrailerModal from "../Modal/TrailerModal.vue";
import Rating from "../Rating/Rating.vue";
import PauseCircleIcon from "../icons/PauseCircleIcon.vue";
export default {
  components: { Images, Rating, PauseCircleIcon, Modal, TrailerModal },
  props: {
    data: Object,
  },
  methods: {
    handleOpenModal() {
      this.$refs.modal.handleOpenModal();
    },
    handleCloseModal() {
      this.$refs.modal.handleCloseModal();
    },
  },
};
</script>

<style></style>
