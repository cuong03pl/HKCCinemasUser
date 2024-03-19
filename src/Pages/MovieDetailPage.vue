<template>
  <div class="w-full">
            <div class="relative">
                <div class="h-[400px] bg-no-repeat bg-center bg-cover"
                :style="{ backgroundImage: 'url(https://image.tmdb.org/t/p/original/ycnO0cjsAROSGJKuMODgRtWsHQw.jpg)'}" />
            </div>
            <div class=" bg-[#06121E] w-full px-5 py-8">
                <div class="flex">
                    <div class="mr-4">
                        <Images
                            class="min-w-[300px] object-cover mb-8"
                            src="https://image.tmdb.org/t/p/w500/ptpr0kGAckfQkJeJIt8st5dglvd.jpg"
                            alt=""
                        />
                        <Button watchBtn @click="handleOpenModal"  title="Đặt vé">
                        </Button>
                    </div>
                    <FilmDetails />
                </div>
                <Cast />
                <Trailer />
                <SimilarFilm />
            </div>
            <Modal  ref="modal">
                <template v-slot:seat> 
                   <Seat :handleCloseModal="handleCloseModal" />
                </template>
            </Modal>
    </div>
</template>

<script>
import Button from '@/components/Button/Button.vue';
import FilmDetails from '@/components/FilmDetails/FilmDetails.vue';
import Images from '@/components/Images/Images.vue';
import PlayIcon from '@/components/icons/PlayIcon.vue';
import Cast from '@/components/Cast/Cast.vue';
import Trailer from '@/components/Trailer/Trailer.vue';
import SimilarFilm from '@/components/SimilarFilm/SimilarFilm.vue';
import Modal from '@/components/Modal/Modal.vue';
import Seat from '@/components/Seat/Seat.vue';

export default {
    components: { Button, Images, FilmDetails, Cast, Trailer, SimilarFilm, Modal, Seat },
    data(){
        return {
            isModalOpen: false,
            icon: {
                item: PlayIcon,
                class: "h-5 w-5"
            }
        }
    },
    methods: {
        handleOpenModal(){
           this.$refs.modal.handleOpenModal();
        },
        handleCloseModal(){
           this.$refs.modal.handleCloseModal();
        }
    }
}
</script>

<style>

</style>