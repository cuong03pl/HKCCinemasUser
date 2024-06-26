<template>
  <div class="bg-bgPrimary h-full">
    <Header></Header>
    <div class="flex justify-center min-h-[100vh]">
      <router-view></router-view>
    </div>
  </div>
</template>

<script>
import Header from "@/components/Header/Header.vue";
import RightBar from "./Component/RightBar/RightBar.vue";
export default {
  components: {
    Header,
    RightBar,
  },
};
</script>

<style></style>
