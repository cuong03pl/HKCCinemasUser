<template>
    <router-link to="/test">
        <Images
            :src="`https://localhost:7253/${cast.image}`"
            alt=""
            class="select-none h-[120px] w-[120px] object-cover rounded-[50%] cursor-pointer border-transparent border-solid border-[1px] hover:border-[#cc7b19f7] "
        />
    </router-link>
    <router-link to="/test" class="text-[#dbdbdb] text-lg font-semibold text-center" >
        {{ cast.name }}
    </router-link>
</template>

<script>
import Images from '../Images/Images.vue'
export default {
  components: { Images },
    props: {
        cast: Object
    }
}
</script>

<style>

</style>