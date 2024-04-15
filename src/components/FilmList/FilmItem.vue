<template>
  <router-link
        :to="`/movie/${this.data.id}`"
        className="w-[175px] flex flex-col items-center mt-6 overflow-hidden relative hover:scale-105 hover:brightness-110 transition duration-300"
    >
        <Images
        className="object-cover rounded-xl min-h-[260px]"
        :src="`https://localhost:7253/${this.data.image}`"
        alt=""
        />
        <p className="text-center font-semibold text-lg max-h-[56px] line-clamp-2 text-textPrimary">
          {{ this.data.title }}
        </p>
        <Rating sizeIcon="h-4 w-4" :data="data?.rating" />
  </router-link>
</template>

<script>
import Images from '../Images/Images.vue'
import Rating from '../Rating/Rating.vue';
export default {
  components: { Images, Rating },
  props: {
    data: Object
  }
}
</script>

<style>

</style>