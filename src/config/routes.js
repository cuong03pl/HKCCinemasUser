import HomePage from "@/Pages/HomePage.vue"
import MovieDetailPage from "@/Pages/MovieDetailPage.vue"
import LoginPage from "@/Pages/LoginPage.vue"
import RegisterPage from "@/Pages/RegisterPage.vue"
import DefaultLayout from "@/Layout/DefaultLayout.vue"
import NowShowingPage from "@/Pages/NowShowingPage.vue"

export  const routes =   [
    {
      path: "/",
      component: DefaultLayout,
      children: [
        { path: "/", component: HomePage, name: "home" },
        {path: "/movie/:id", component: MovieDetailPage},
        {path: "/nowshowing", component: NowShowingPage}
      ]
    },
    {path: "/login", component: LoginPage,},
    {path: "/register", component: RegisterPage},
    
  ]
