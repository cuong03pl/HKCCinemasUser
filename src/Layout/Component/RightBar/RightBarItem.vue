<template>
  <div class="flex mt-4">
    <Images
      class="w-[80px] h-[120px] rounded-xl mr-3"
      src="https://image.tmdb.org/t/p/w500/zVMyvNowgbsBAL6O6esWfRpAcOb.jpg"
    />
    <div class="flex flex-col justify-between">
      <div>
        <Link to="/" class="font-semibold mt-1 block text-textPrimary">
          Phim ABCD
        </Link>
      </div>
      <div class="flex items-center">
        <div
          class="font-bold text-black bg-[#f5c518] py-1 px-2 flex justify-center items-center rounded-xl"
        >
          IMDb
        </div>
        <span class="text-[#a2a2be] ml-2 font-bold"> 5 </span>
      </div>
    </div>
  </div>
</template>

<script>
import Images from "@/components/Images/Images.vue";

export default {
  components: { Images },
};
</script>

<style></style>
