<template>
  <div className="flex items-center justify-end mb-5 w-full ">
      
        <!-- <div className="flex items-center">
          <span className="mr-2 text-base text-textPrimary">
            Cuong HK
          </span>
          <Images
            src="https://lh3.googleusercontent.com/a/AItbvmloBO_60-Lv9QJ4dBKLVknlcbtxswl-eRFKwSj0=s96-c"
            alt=""
            className="w-[30px] cursor-pointer h-[30px] rounded-[50%]"
          />
        </div> -->
      
          <Button loginBtn to="/helo" title="Đăng nhập"></Button>
    </div>
</template>

<script>
import Images from '../Images/Images.vue';
import Button from '../Button/Button.vue';
export default {
    components: { Images, Button }
}
</script>

<style>

</style>