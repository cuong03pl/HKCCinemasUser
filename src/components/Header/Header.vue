<template>
  <div
    class="bg-bgPrimary sticky top-0 px-5 py-4 flex justify-between z-[1000000]"
  >
    <router-link to="/" className="flex items-center justify-center ">
      <Logo class="h-[45px] w-[165px] fill-[#e50914]"></Logo>
    </router-link>
    <div className="flex items-center gap-10">
      <HeaderItem to="/" title="Trang Chủ"> </HeaderItem>
      <HeaderItem to="/nowshowing" title="Phim đang chiếu"> </HeaderItem>
      <HeaderItem to="/" title="Phim sắp ra mắt"> </HeaderItem>
      <HeaderItem to="/cinemas" title="Rạp chiếu"> </HeaderItem>
      <Search />
    </div>
    <div class="">
      <AccountMore />
    </div>
  </div>
</template>

<script>
import AccountMore from "../AccountMore/AccountMore.vue";
import Search from "../Search/Search.vue";
import FavouriteIcon from "../icons/FavouriteIcon.vue";
import HomeIcon from "../icons/HomeIcon.vue";
import Logo from "../icons/Logo.vue";
import UserIcon from "../icons/UserIcon.vue";
import HeaderItem from "./HeaderItem.vue";
export default {
  components: {
    HeaderItem,
    Logo,
    HomeIcon,
    FavouriteIcon,
    UserIcon,
    AccountMore,
    Search,
  },
  data() {
    return {
      HomeIcon,
      FavouriteIcon,
      UserIcon,
    };
  },
};
</script>

<style></style>
