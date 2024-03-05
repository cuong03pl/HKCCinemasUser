<template>
  <div class=" bg-bgPrimary sticky top-0 h-screen px-5 py-4  flex justify-between flex-col  border-r-[1px] border-solid border-[#16182333]">
    <div>
        <router-link to="/" className="flex items-center justify-center">
          <Logo class="h-[45px] w-[165px] fill-[#e50914]"></Logo>
        </router-link>
        <div className="mt-10">
          <HeaderItem 
            to="/"
            title="Trang Chủ"
            :icon="HomeIcon"
            > </HeaderItem>

            <HeaderItem 
            to="/favourite"
            title="Yêu Thích"
            :icon="FavouriteIcon"
            > </HeaderItem>
        </div>
    </div> 
    <div className="">
        <!-- {login && ( -->
          
            <HeaderItem
              to="/account"
              :icon="UserIcon"
              title="Tài khoản"
            />
            <logout />
          
        <!-- )} -->
      </div> 
  </div>
</template>

<script>
import FavouriteIcon from '../icons/FavouriteIcon.vue';
import HomeIcon from '../icons/HomeIcon.vue';
import Logo from '../icons/Logo.vue'
import UserIcon from '../icons/UserIcon.vue';
import Logout from '../Logout/Logout.vue';
import HeaderItem from './HeaderItem.vue'
export default {
  components: { HeaderItem, Logo, HomeIcon, FavouriteIcon, UserIcon, Logout },
  data(){
    return {
      HomeIcon,
      FavouriteIcon,
      UserIcon
    }
  }
}
</script>

<style>

</style>