<template>
  <div className="w-full  pb-6  bg-bgPrimary">
      <div className="mx-8 mt-6">
        <div className="w-full relative h-[400px] ">
          <Banner />
        </div>
        <div className="relative h-[400px] mt-7">
          <MovieList />
        </div>
        </div>
    </div>
</template>

<script>
import Banner from '@/components/Banner/Banner.vue'
import MovieList from '@/components/MovieList/MovieList.vue'
export default {
  components: { Banner, MovieList },

}
</script>

<style>

</style>