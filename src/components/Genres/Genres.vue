<template>
    <div class="mb-5 flex">
        <router-link v-for="(item, index) in genresList"  :key="index" to="/test"
            class="border-[1px] mr-[10px] flex items-center justify-center border-solid border-white text-[#b5b5b5] rounded-3xl px-2 py-2 cursor-pointer hover:bg-[#007ACC] hover:text-white"
        >
            {{ item.name }}
        </router-link>
    </div>
    
</template>

<script>
import axios from 'axios';

export default {
    props: {
        filmId: Number,
        
    },
    data() {
        return {
            genresList: []
        }
    },
    mounted() {
        console.log(this.filmId);
        this.getData();
    },
    methods: {
        getData() {
            console.log(`https://localhost:7253/api/Categories/getAllCategoriesByFilmId/${this?.filmId}`);
            axios.get(`https://localhost:7253/api/Categories/getAllCategoriesByFilmId/${this?.filmId}`)
                .then((res) => {
                   this.genresList = res.data;
                   console.log(res.data);
                } )
                .catch((res) => console.log(res));
        },
    },
}
</script>

<style>

</style>