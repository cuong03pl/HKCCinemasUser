<template>
  <div class="w-full">
            <div class="relative">
                <div class="h-[400px] bg-no-repeat bg-center bg-cover"
                :style="{ backgroundImage: `url(https://localhost:7253/${this.filmData?.image})`}" />
            </div>
            <div class=" bg-[#06121E] w-full px-5 py-8">
                <div class="flex">
                    <div class="mr-4">
                        <img
                            class="min-w-[300px] max-w-[300px] object-cover mb-8"
                            :src=" `https://localhost:7253/${this.filmData?.image}`"
                            alt=""
                        />
                        <Button watchBtn @click="handleOpenModal"  title="Đặt vé">
                        </Button>
                    </div>
                    <FilmDetails :data="this.filmData"/>
                </div>
                <Cast :filmId="this.filmData?.id"/>
                <Trailer  :filmId="this.filmData?.id" />
                <SimilarFilm :filmId="this.filmData?.id" />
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
import axios from 'axios';

export default {
    components: { Button, Images, FilmDetails, Cast, Trailer, SimilarFilm, Modal, Seat },
    data(){
        return {
            filmData: Object,
            isModalOpen: false,
            icon: {
                item: PlayIcon,
                class: "h-5 w-5"
            },
            filmId: this.$route.params.id
        }
    },
    created() {
        this.getData();
    },
    watch: {
        '$route.params.id': function(newValue, oldValue) {
            this.filmId =  this.$route.params.id;
            this.getData();
        }
    },
    methods: {
        getData() {
            axios.get(`https://localhost:7253/api/Films/${this.$route.params.id}`)
                .then((res) => {
                    console.log(this.filmId);
                    console.log(`https://localhost:7253/${res.data.image}`);
                    this.filmData = res.data;
                } )
                .catch((res) => console.log(res));
        },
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