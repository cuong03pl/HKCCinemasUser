<template>
    <div class="flex  bg-bgPrimary h-full">
        <Header></Header>
        <div class="flex justify-between w-full">
          <router-view></router-view>
          <RightBar />
        </div>
    </div>
  </template>
  

<script>
import Header from '@/components/Header/Header.vue';
import RightBar from './Component/RightBar/RightBar.vue';
  export default {
    components: {
    Header,
    RightBar
}
  }
  </script>
  
  <style>
  
  </style>