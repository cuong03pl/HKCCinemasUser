<template>
  <div class="flex items-center pt-3 px-4">
    <div class="mr-3">Vị trí</div>
    <div class="flex items-center space-x-3">
      <div
        class="relative flex h-[40px] w-[140px] flex-none cursor-pointer flex-nowrap items-center rounded border pl-4 text-sm font-semibold hover:bg-gray-50"
      >
        <LocateIcon class="h-4 w-4 mr-2" />
        <span
          class="block min-w-0 overflow-hidden text-ellipsis whitespace-nowrap"
          >Hà Nội</span
        >
        <div class="absolute right-3">
          <ArrowDownIcon />
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import ArrowDownIcon from "../icons/ArrowDownIcon.vue";
import LocateIcon from "../icons/LocateIcon.vue";
export default {
  components: { ArrowDownIcon, LocateIcon },
};
</script>

<style></style>
