<template>
  <div class="h-[50px] relative w-full border-[1.5px] border-transparent border-solid flex items-center bg-[#ccc] py-3 px-4 pr-0 rounded-[92px] focus-within:border-[1.5px] focus-within:border-[#16182333] focus-within:border-solid ">
        <!-- input search -->
        <input
          class=" flex items-center text-base w-[150px] h-full outline-none text-black bg-transparent "
          placeholder="Tìm theo tên"
          v-model="searchValue"
          
        />

        <!-- button clear -->
        <span
          @click="handleClear"
          class="px-2 cursor-pointer absolute right-[52px]"
        >
           <ClearIcon v-if="searchValue" class="h-4 w-4" />
        </span>

        <div class="w-[1px] bg-[#1618231f] absolute right-[52px] h-full"></div>

        <!-- button search -->
        <router-link
          :to="`/search/${searchValue}`"
          @click="handleClear"
          :class="{'block h-[46px] w-[52px]': true, 'pointer-events-none opacity-50': !searchValue}"
          >
          <button class="flex items-center absolute right-0 justify-center h-[46px] w-[52px] hover:bg-[#16182308] rounded-r-[92px]">
            <SearchIcon class="h-[20px] w-[20px]" />
          </button>
        </router-link>
      </div>
</template>

<script>
import ClearIcon from '../icons/ClearIcon.vue'
import SearchIcon from '../icons/SearchIcon.vue';
export default {
  components: { ClearIcon, SearchIcon },
    data(){
        return {
            searchValue: ""
        }
    },
    methods: {
        handleClear(){
            console.log(123);
            this.searchValue = "";
        }
    }
}
</script>

<style>

</style>