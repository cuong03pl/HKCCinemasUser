<template>
  <div
      class="right-bar min-w-[30%] bg-bgPrimary  overflow-auto sticky top-0 h-screen  w-[25%] border-l-[1px] border-solid border-[#16182333] flex flex-col pt-5 px-[42px] pb-5">
      <AccountMore  />
      <search />
      <RightBarList  />  
    </div>
</template>

<script>
import AccountMore from '@/components/AccountMore/AccountMore.vue'
import Search from '@/components/Search/Search.vue'
import RightBarList from './RightBarList.vue';
export default {
  components: { AccountMore, Search, RightBarList },

}
</script>

<style>

</style>