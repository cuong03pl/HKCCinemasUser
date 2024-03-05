<template>
    <router-link
      to="/"
      className="relative w-full flex flex-col items-center h-[400px] "
    >
      <Images
        fallBack={image.similarFilmFallBack}
        className="h-full w-full object-cover"
        src='https://image.tmdb.org/t/p/original/nTPFkLUARmo1bYHfkfdNpRKgEOs.jpg'
        alt=""
      />
      <div className="bg-gradient-to-r from-black to-transparent absolute top-0 right-0 left-0 bottom-0"></div>
      <div className="absolute max-w-[50%] left-0 flex flex-col justify-center h-full pl-12">
        <h3 className="text-[#5078FC] font-bold text-[30px] mb-4">
          tesst t tsstt st s
        </h3>
        <p className="text-white opacity-80 mb-2">
          Ngày phát hành: 02/10/2003
        </p>
        <p className="text-white opacity-80 h-[120px] text-ellipsis  line-clamp-5">
          Cuong 0 ngu
        </p>
      </div>
    </router-link>
  </template>
  
<script>
  import Images from '../Images/Images.vue'
  export default {
    components: {Images}
  }
</script>