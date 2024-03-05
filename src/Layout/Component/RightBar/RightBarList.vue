<template>
  <div className="mt-10">
      <h3 className="font-bold text-xl text-textPrimary">Phim hay</h3>
      
        <RightBarItem v-for="(item, index) in 4" :key="index" />;
     
    </div>
</template>

<script>
import RightBarItem from './RightBarItem.vue';

export default {
    components: { RightBarItem }
}
</script>

<style>

</style>