import HomePage from "@/Pages/HomePage.vue"
import MovieDetailPage from "@/Pages/MovieDetailPage.vue"
import LoginPage from "@/Pages/LoginPage.vue"
import RegisterPage from "@/Pages/RegisterPage.vue"
import DefaultLayout from "@/Layout/DefaultLayout.vue"
import NowShowingPage from "@/Pages/NowShowingPage.vue"
import CinemasPage from "@/Pages/CinemasPage.vue"
import CinemasDetailPage from "@/Pages/CinemasDetailPage.vue"
import UpcomingFilmPage from "@/Pages/UpcomingFilmPage.vue"

export  const routes =   [
    {
      path: "/",
      component: DefaultLayout,
      children: [
        { path: "/", component: HomePage, name: "home" },
        {path: "/movie/:id", component: MovieDetailPage},
        {path: "/nowshowing", component: NowShowingPage},
        {path: "/upcoming", component: UpcomingFilmPage},
        {path: "/cinemas", component: CinemasPage},
        {path: "/cinemas/detail/:id", component: CinemasDetailPage}
      ]
    },
    {path: "/login", component: LoginPage,},
    {path: "/register", component: RegisterPage},
    
  ]
