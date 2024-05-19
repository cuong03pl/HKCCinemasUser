<template>
  <li>
    <button
      :to="this.data.to"
      @click="this.data?.actions"
      class="w-full block text-left px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-600 dark:hover:text-white cursor-pointer"
    >
      {{ data.title }}
    </button>
  </li>
</template>

<script>
export default {
  props: {
    data: Object,
  },
};
</script>

<style></style>
