<template>
  <router-link
    to="/"
    @click="handleLogOut"
    className="flex items-center px-2 py-3 text-white"
  >
    <LogoutIcon class="w-[25px] h-[25px] mr-3" />
    <span className="font-medium text-base text-white">Đăng xuất</span>
  </router-link>
</template>

<script>
import LogoutIcon from "../icons/LogoutIcon.vue";
export default {
  components: { LogoutIcon },
  methods: {
    handleLogOut() {
      localStorage.removeItem("token");
      window.location.reload(true);
    },
  },
};
</script>

<style></style>
