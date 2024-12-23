<template>
  <div>
    <Images
      :src="`https://hkccinemas.azurewebsites.net/${cast.image}`"
      alt=""
      class="select-none h-[120px] w-[120px] object-cover rounded-[50%] cursor-pointer border-transparent border-solid border-[1px] hover:border-[#cc7b19f7]"
    />
  </div>
  <div class="text-[#dbdbdb] text-lg font-semibold text-center">
    {{ cast.name }}
  </div>
</template>

<script>
import Images from "../Images/Images.vue";
export default {
  components: { Images },
  props: {
    cast: Object,
  },
};
</script>

<style></style>
