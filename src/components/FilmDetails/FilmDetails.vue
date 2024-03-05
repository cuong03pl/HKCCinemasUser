<template>
  <div class="">
        <h2 class="font-semibold text-5xl mb-7 text-[#fff]">
            Phim ABCD
        </h2>
        <Button favouriteBtn
            :leftIcon="icon"
            title="Yêu thích"
        >
        </Button>
        <Genres />
        <Director />

        <!-- ngay khoi chieu -->
        <div class="flex mt-2">
            <span class="w-[120px] block text-[#7a7a7a] ">KHỞI CHIẾU: </span>
            <span class="font-bold  cursor-pointer text-[#dbdbdb]">
              20/12/2000
            </span>
        </div>

        <div class="text-[#b5b5b5] mt-6">Ana is an ambitious intern dreaming of a career in the art world while trying to impress her demanding boss Claire. When she's upgraded to first class on a work trip, she meets handsome Will, who mistakes Ana for her boss– a white lie that sets off a glamorous chain of events, romance and opportunity, until her fib threatens to surface.</div>
    </div>
</template>

<script>
import Button from '../Button/Button.vue'
import Director from '../Director/Director.vue'
import Genres from '../Genres/Genres.vue'
import FavouriteIcon from '../icons/FavouriteIcon.vue'
export default {
  components: { Button, Genres, Director },
    data(){
        return {
            icon: {
                item: FavouriteIcon,
                class: "h-5 w-5"
            }
        }
    }
}
</script>

<style>

</style>