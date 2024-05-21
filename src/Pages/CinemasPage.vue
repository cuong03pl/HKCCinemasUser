<template>
  <div class="max-w-[1000px] w-full h-full min-h-[100vh] py-5">
    <!-- header -->
    <div class="">
      <div class="">
        <span class="block text-[24px] font-bold text-center"
          >Rạp chiếu phim trên HKCCinemas</span
        >
      </div>
    </div>

    <!-- content -->
    <div class="w-full border border-solid border-[#ccc] rounded-lg">
      <!-- Filter -->
      <div class="flex items-center pt-3 px-4">
        <div class="mr-3">Vị trí</div>
        <div class="flex items-center space-x-3">
          <div
            class="relative flex h-[40px] w-[140px] flex-none cursor-pointer flex-nowrap items-center rounded border pl-4 text-sm font-semibold hover:bg-gray-50"
          >
            <LocateIcon class="h-4 w-4 mr-2" />
            <span
              class="block min-w-0 overflow-hidden text-ellipsis whitespace-nowrap"
              >Hà Nội</span
            >
            <div class="absolute right-3">
              <ArrowDownIcon />
            </div>
          </div>
        </div>
      </div>

      <!-- cinemas list -->
      <div
        class="px-3 flex gap-5 py-[12px] border-b border-b-[#ccc] border-solid"
      >
        <div
          class="flex flex-col justify-center items-center cursor-pointer"
          v-for="(item, index) in 6"
          :key="index"
        >
          <span class="border border-solid border-[#ccc] rounded-lg p-[4px]">
            <img
              src="https://homepage.momocdn.net/next-js/_next/static/public/cinema/dexuat-icon.svg"
              alt=""
            />
          </span>
          <div class="font-thin text-[12px]">Tất cả</div>
        </div>
      </div>
      <div class="h-[550px] overflow-scroll">
        <!-- search -->
        <div class="relative z-20 px-3 py-2">
          <input
            type="text"
            placeholder="Tìm theo tên rạp ..."
            class="block h-9 w-full outline-none items-center justify-center rounded border border-gray-200 bg-gray-50 py-1 pl-3 pr-10 text-sm"
            value=""
          /><span
            class="absolute right-5 top-4 border-none opacity-50 outline-none"
            aria-label="Search"
          >
            <SearchIcon class="w-4 h-4" />
          </span>
        </div>

        <!-- cinemas item -->
        <div class="">
          <div
            v-for="(item, index) in 20"
            :key="index"
            class="cursor-pointer border-t border-solid border-t-[#ccc]"
          >
            <div class="relative block px-4 py-3">
              <div class="rap-detail flex flex-nowrap items-center">
                <div class="flex-none">
                  <div
                    class="flex h-9 w-9 flex-none items-center justify-center overflow-hidden rounded border border-gray-200 bg-white"
                  >
                    <img
                      class="object-cover"
                      src="https://app.momo.vn/icon/momo_app_v2/img/app_icon/ic_cgv.png"
                      alt=""
                    />
                  </div>
                </div>
                <div class="min-w-0 flex-1 pl-4">
                  <div
                    class="mb-0 text-md font-semibold leading-tight text-gray-800"
                  >
                    <a
                      class="text-gray-800 hover:text-pink-500"
                      alt="CGV Artemis Hà Nội"
                      href="/cinema/rap/cgv/cgv-artemis-ha-noi-79"
                      >CGV Artemis Hà Nội</a
                    >
                  </div>
                  <div
                    class="flex flex-nowrap items-center text-tiny text-gray-500"
                  >
                    <div class="truncate">
                      Tầng 6, Tòa nhà Artemis, số 3, Lê Trọng Tấn, Phường Khương
                      Mai, Quận Thanh Xuân, Thành phố Hà Nội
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
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import Images from "@/components/Images/Images.vue";
import PauseCircleIcon from "@/components/icons/PauseCircleIcon.vue";
import Pagination from "@/components/Pagination/Pagination.vue";
import SearchIcon from "@/components/icons/SearchIcon.vue";
import LocateIcon from "@/components/icons/LocateIcon.vue";
import ArrowDownIcon from "@/components/icons/ArrowDownIcon.vue";

export default {
  components: {
    Images,
    PauseCircleIcon,
    Pagination,
    SearchIcon,
    LocateIcon,
    ArrowDownIcon,
  },
};
</script>

<style></style>
