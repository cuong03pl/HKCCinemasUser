<template>
   <div class="absolute right-2 flex items-center px-1 top-2  rounded-2xl bg-[#5985FF] text-[white] text-[14px]">
      <span className="font-semibold mr-1">{{ data }}</span>
      <StarIcon />
    </div>
</template>

<script>
import StarIcon from '../icons/StarIcon.vue'
export default {
  components: { StarIcon },
  props: {
    data: String
  }
}
</script>

<style>

</style>