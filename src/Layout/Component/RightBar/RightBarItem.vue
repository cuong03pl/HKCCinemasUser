<template>
  <div className="flex mt-4">
      <Images
        
        className="w-[80px] h-[120px] rounded-xl mr-3"
        src="https://image.tmdb.org/t/p/w500/zVMyvNowgbsBAL6O6esWfRpAcOb.jpg"
        
      />
      <div className="flex flex-col justify-between">
        <div>
          <Link
            to="/"
            className="font-semibold mt-1 block text-textPrimary"
          >
            Phim ABCD
          </Link>
        </div>
        <div className="flex items-center">
          <div className="font-bold text-black bg-[#f5c518] py-1 px-2  flex justify-center items-center rounded-xl">
            IMDb
          </div>
          <span className="text-[#a2a2be] ml-2  font-bold">
            5
          </span>
        </div>
      </div>
    </div>
</template>

<script>
import Images from '@/components/Images/Images.vue';

export default {
    components: { Images }
}
</script>

<style>

</style>