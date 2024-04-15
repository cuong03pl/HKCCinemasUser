import HomePage from "@/Pages/HomePage.vue"
import MovieDetailPage from "@/Pages/MovieDetailPage.vue"
import DefaultLayout from "@/Layout/DefaultLayout.vue"

export  const routes =   [
    {
      path: "/",
      component: DefaultLayout,
      children: [
        { path: "/", component: HomePage },
        {path: "/movie/:id", component: MovieDetailPage}
      ]
    }
  ]
