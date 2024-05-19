<template>
  <Teleport to="body">
    <div
      v-if="open"
      class="bg-[#36445cdf] fixed h-full w-full top-0 right-0 left-0 flex justify-center items-center z-[999]"
    >
      <slot name="seat"></slot>
      <slot name="payment"></slot>
      <slot name="notify"></slot>
      <slot name="trailer"></slot>
    </div>
  </Teleport>
</template>

<script>
export default {
  props: {},
  data() {
    return {
      open: false,
    };
  },
  methods: {
    handleCloseModal() {
      this.open = false;
    },
    handleOpenModal() {
      this.open = true;
    },
  },
};
</script>

<style></style>
