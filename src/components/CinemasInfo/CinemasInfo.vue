<template>
  <div class="cursor-pointer border-t border-solid border-t-[#ccc]">
    <div class="relative block px-4 py-3">
      <div class="rap-detail flex flex-nowrap items-center">
        <div class="flex-none">
          <div
            class="flex h-9 w-9 flex-none items-center justify-center overflow-hidden rounded border border-gray-200 bg-white"
          >
            <Images
              class="object-cover"
              :src="`https://hkccinemas.azurewebsites.net/${data?.image}`"
              alt=""
            />
          </div>
        </div>
        <div class="min-w-0 flex-1 pl-4">
          <div class="mb-0 text-md font-semibold leading-tight text-gray-800">
            <router-link
              class="text-textPrimary hover:text-[#5985FF]"
              :to="`/cinemas/detail/${data?.id}`"
              >{{ data?.name }}</router-link
            >
          </div>
          <div class="flex flex-nowrap items-center text-tiny text-gray-500">
            <div class="truncate">
              {{ data?.address }}
            </div>
            <div class="pl-2 false">
              <a
                class="inline-block text-blue-500 whitespace-nowrap relative z-10 hover:text-blue-700 cursor-pointer btn-gg"
                >[ Bản đồ ]</a
              >
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import Images from "../Images/Images.vue";
export default {
  components: { Images },
  props: {
    data: Object,
  },
};
</script>

<style></style>
