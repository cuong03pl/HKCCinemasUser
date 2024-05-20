<template>
  <div class="max-w-[1152px] w-full h-full min-h-[100vh] py-5">
    <!-- header -->
    <div class="flex justify-between">
      <div class="">
        <span class="text-[24px] font-bold">Phim chiếu trên HKCCinemas</span>
      </div>
      <div class="">
        <div class="relative p-1">
          <input
            type="text"
            placeholder="Tìm theo tên phim ..."
            class="block w-full items-center justify-center rounded border border-gray-300 bg-white px-2 py-1.5 text-sm outline-none"
            value=""
          /><span
            class="absolute right-3 top-3 border-none opacity-50 outline-none"
            aria-label="Search"
          >
            <SearchIcon class="h-4 w-4" />
          </span>
        </div>
      </div>
    </div>

    <!-- content -->
    <div class="grid grid-cols-5 gap-4">
      <div class="flex justify-center" v-for="(item, key) in 10" :key="key">
        <div class="">
          <div className="w-[175px] flex flex-col items-center mt-6 ">
            <div class="relative">
              <router-link to="/">
                <Images
                  className="object-cover rounded-xl min-h-[260px] overflow-hidden  hover:scale-95 hover:brightness-110 transition duration-300"
                  src="https://homepage.momocdn.net/cinema/s256x384/momo-cdn-api-220615130929-637908953699678697.jpg"
                  alt=""
                />
              </router-link>
              <div class="absolute top-[40%] left-[40%] select-none">
                <PauseCircleIcon class="w-10 h-10 cursor-pointer" />
              </div>
            </div>

            <router-link to="/">
              <span
                className="flex text-left w-full mt-2 font-semibold text-lg max-h-[56px] line-clamp-2 text-[#262626] hover:text-[#5985FF]"
              >
                test
              </span>
            </router-link>
            <!-- <Rating sizeIcon="h-4 w-4" :data="data?.rating" /> -->
          </div>
        </div>
        <!-- <Modal ref="modal">
            <template v-slot:trailer>
              <TrailerModal
                :filmId="data.id"
                @handleCloseModal="handleCloseModal"
              />
            </template>
          </Modal> -->
      </div>
    </div>
    <!-- pagination -->

    <div class="mt-5 flex justify-center">
      <Pagination />
    </div>
  </div>
</template>

<script>
import Images from "@/components/Images/Images.vue";
import PauseCircleIcon from "@/components/icons/PauseCircleIcon.vue";
import Pagination from "@/components/Pagination/Pagination.vue";
import SearchIcon from "@/components/icons/SearchIcon.vue";

export default {
  components: {
    Images,
    PauseCircleIcon,
    Pagination,
    SearchIcon,
  },
};
</script>

<style></style>
