<template>
    <router-link to="/test">
        <Images
            src="https://image.tmdb.org/t/p/w500/vbz9AwbTuIATUUvEfmHoYedtuSk.jpg"
            alt=""
            class="select-none h-[120px] w-[120px] object-cover rounded-[50%] cursor-pointer border-transparent border-solid border-[1px] hover:border-[#cc7b19f7] "
        />
    </router-link>
    <router-link to="/test" class="text-[#dbdbdb] text-lg font-semibold text-center" >
        ABCD
    </router-link>
</template>

<script>
import Images from '../Images/Images.vue'
export default {
  components: { Images },

}
</script>

<style>

</style>