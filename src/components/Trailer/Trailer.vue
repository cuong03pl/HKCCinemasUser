<template>
  <div className="mt-10">
      <h3 className="text-white font-bold text-xl mb-8">Trailer</h3>
      <div className="flex gap-4">
        <iframe
        v-for="(item, index) in 3"
        :key="index"
        src="https://www.youtube.com/embed/6woimEePu9w?si=Zm_1QWF9IcmtdZJp" 
        width="100%"
        height="100%"
        frameborder="0"
        allow="autoplay; encrypted-media"
        allowfullscreen
        ></iframe>    
      </div>
    </div>
</template>

<script>
export default {

}
</script>

<style>

</style>