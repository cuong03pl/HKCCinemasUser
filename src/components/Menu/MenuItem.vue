<template>
  <li>
    <Button
      menuBtn
      :to="this.data.to"
      @click="this.data?.action"
      :title="data.title"
      :leftIcon="this.data?.icon"
      class="w-full block text-left px-4 py-2 !text-[black] hover:bg-gray-200 cursor-pointer"
    >
      {{ data.title }}
    </Button>
  </li>
</template>

<script>
import Button from "../Button/Button.vue";

export default {
  components: { Button },
  props: {
    data: Object,
  },
};
</script>

<style></style>
