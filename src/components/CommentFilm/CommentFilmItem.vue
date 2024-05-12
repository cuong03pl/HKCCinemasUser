<template>
  <div className="flex ml-2 mt-4  ">
    <Images
      class="rounded-[50%] h-[40px] w-[40px] object-cover"
      src=""
      :fallBack="image?.actingFallBack"
    ></Images>

    <div className="flex flex-col   text-textPrimary w-full ml-[20px]">
      <div className="bg-[#8b7b7b3b] w-full px-3 py-2 rounded-3xl ">
        <div>test</div>
        <div className="text-[#ccc]">test</div>
      </div>
    </div>
  </div>
</template>

<script>
import Images from "../Images/Images.vue";

export default {
  components: { Images },
};
</script>

<style></style>
