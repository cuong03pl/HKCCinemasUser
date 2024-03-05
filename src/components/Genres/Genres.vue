<template>
    <div class="mb-5 flex">
        <router-link v-for="(item, index) in 3"  :key="index" to="/test"
            class="border-[1px] mr-[10px] flex items-center justify-center border-solid border-white text-[#b5b5b5] rounded-3xl px-2 py-2 cursor-pointer hover:bg-[#007ACC] hover:text-white"
        >
            Kinh dị
        </router-link>
    </div>
    
</template>

<script>
export default {

}
</script>

<style>

</style>