<template>
  <div class="max-w-[1152px] w-full h-full pb-6 bg-bgPrimary">
    <div class="mx-8 mt-6">
      <div class="w-full relative h-[400px]">
        <Banner />
      </div>
      <div class="relative mt-7">
        <FilmList
          class="h-[400px]"
          params="getNowShowingFilms"
          title="Phim đang chiếu"
        />
        <FilmList
          class="h-[400px]"
          params="getUpcomingFilms"
          title="Phim sắp chiếu"
        />
        <FilmList class="h-[400px]" params="getTop5" title="Phim nổi bật" />
      </div>
    </div>
  </div>
</template>

<script>
import Banner from "@/components/Banner/Banner.vue";
import FilmList from "@/components/FilmList/FilmList.vue";

export default {
  components: { Banner, FilmList },
  computed: {
    user() {
      return this.$store.state.user.user;
    },
  },
  mounted() {
    console.log(this.user);
  },
};
</script>

<style></style>
