<template>
  <router-link :to="to" class="flex items-center px-2 py-3 text-white">
      <component :is="icon" class="w-[25px] h-[25px] mr-3"></component>
      <span class="font-medium text-base">{{ title }}</span>
  </router-link>
</template>

<script>
export default {
  props: {
    to: String,
    title: String,
    icon: { type: [Object, Array], default: null } 
    
  },
  data(){
    
  },
  mounted(){
   
    console.log(this.linkRouter);
  }
}

</script>

<style>
.router-link-active {
  color: #5985FF;
}
</style>