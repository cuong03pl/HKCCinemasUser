<template>
  <div class="bg-[#009578] flex items-center justify-center h-[100vh]">
    <div class="bg-white px-[24px] py-[32px] w-[500px] rounded-lg">
      <h2 class="text-center text-[24px] font-bold">Đăng kí</h2>
      <!-- Email -->
      <div class="mt-[20px]">
        <div class="px-[10px] py-[8px] border border-[#ccc] rounded-lg">
          <input
            class="w-full outline-none text-[16px] font-medium"
            type="email"
            v-model="email"
            placeholder="Nhập email của bạn"
          />
        </div>
        <div v-if="this.errors.Email" class="">
          <span class="text-[#ee2929] font-normal text-[14px]">{{
            this.errors.Email[0]
          }}</span>
        </div>
      </div>
      <!-- UserName -->
      <div class="mt-[20px]">
        <div class="px-[10px] py-[8px] border border-[#ccc] rounded-lg">
          <input
            class="w-full outline-none text-[16px] font-medium"
            type="text"
            v-model="username"
            placeholder="Nhập username của bạn"
          />
        </div>
        <div v-if="this.errors.Username" class="">
          <span class="text-[#ee2929] font-normal text-[14px]">{{
            this.errors.Username[0]
          }}</span>
        </div>
      </div>
      <!-- Password -->
      <div class="mt-[20px]">
        <div
          class="px-[10px] py-[8px] border border-[#ccc] rounded-lg flex items-center"
        >
          <input
            class="w-full outline-none text-[16px] font-medium"
            type="password"
            v-model="password"
            placeholder="Nhập mật khẩu của bạn"
            ref="password"
          />
          <div class="cursor-pointer">
            <HidePasswordIcon
              v-if="!this.isShowPassword"
              class="w-[20px] h-[20px]"
              @click="handleShowPassword"
            />
            <ShowPasswordIcon
              v-if="this.isShowPassword"
              class="w-[20px] h-[20px]"
              @click="handleHidePassword"
            />
          </div>
        </div>
        <div v-if="this.errors.Password" class="">
          <span class="text-[#ee2929] font-normal text-[14px]">{{
            this.errors.Password[0]
          }}</span>
        </div>
      </div>
      <!-- Confirm Password -->
      <div class="mt-[20px]">
        <div
          class="px-[10px] py-[8px] border border-[#ccc] rounded-lg flex items-center"
        >
          <input
            class="w-full outline-none text-[16px] font-medium"
            type="password"
            v-model="confirmPassword"
            placeholder="Nhập mật khẩu xác nhận"
            ref="confirmpassword"
          />
          <div class="cursor-pointer">
            <HidePasswordIcon
              v-if="!this.isShowConfirmPassword"
              class="w-[20px] h-[20px]"
              @click="handleShowConfirmPassword"
            />
            <ShowPasswordIcon
              v-if="this.isShowConfirmPassword"
              class="w-[20px] h-[20px]"
              @click="handleHideConfirmPassword"
            />
          </div>
        </div>
        <div v-if="this.errors.ConfirmPassword" class="">
          <span class="text-[#ee2929] font-normal text-[14px]">{{
            this.errors.ConfirmPassword[0]
          }}</span>
        </div>
      </div>
      <!-- Button -->
      <div class="mt-[20px]">
        <div class="flex justify-center">
          <Button loginBtn @click="registerAccount" title="Đăng kí" />
        </div>
        <div class="flex justify-center mt-[20px] gap-1">
          <span> Bạn đã có tài khoản? </span>
          <RouterLink to="/login" class="text-[#009578] font-medium">
            Đăng nhập</RouterLink
          >
        </div>
      </div>
    </div>
    <Modal ref="modal">
      <template v-slot:notify>
        <NotifyModal :message="message" :handleCloseModal="handleCloseModal" />
      </template>
    </Modal>
  </div>
</template>

<script>
import Button from "@/components/Button/Button.vue";
import HidePasswordIcon from "@/components/icons/HidePasswordIcon.vue";
import ShowPasswordIcon from "@/components/icons/ShowPasswordIcon.vue";
import { RouterLink } from "vue-router";
import axios from "axios";
import Modal from "@/components/Modal/Modal.vue";
import NotifyModal from "@/components/Modal/NotifyModal.vue";
import { register } from "@/services/FetchAPI";
export default {
  components: {
    Button,
    RouterLink,
    HidePasswordIcon,
    ShowPasswordIcon,
    Modal,
    NotifyModal,
  },
  data() {
    return {
      isShowPassword: false,
      isShowConfirmPassword: false,
      email: "",
      username: "",
      password: "",
      confirmPassword: "",
      errors: {},
      message: "",
    };
  },
  methods: {
    handleShowPassword() {
      this.$refs.password.type = "text";
      this.isShowPassword = true;
    },
    handleHidePassword() {
      this.$refs.password.type = "password";
      this.isShowPassword = false;
    },
    handleShowConfirmPassword() {
      this.$refs.confirmpassword.type = "text";
      this.isShowConfirmPassword = true;
    },
    handleHideConfirmPassword() {
      this.$refs.confirmpassword.type = "password";
      this.isShowConfirmPassword = false;
    },
    handleCloseModal() {
      this.$refs.modal.handleCloseModal();
    },
    async registerAccount() {
      try {
        const formData = new FormData();
        formData.append("email", this.email);
        formData.append("username", this.username);
        formData.append("password", this.password);
        formData.append("confirmpassword", this.confirmPassword);

        const res = await register(formData, {
          headers: { "Content-Type": "multipart/form-data" },
        });

        this.$refs.modal.handleOpenModal();
        this.errors = {};
        this.message = res.data[0].description || res.data;
      } catch (err) {
        this.errors = err.response?.data?.errors || {
          general: "An error occurred",
        };
      }
    },
  },
};
</script>

<style></style>
