import HomePage from "@/Pages/HomePage.vue";
import MovieDetailPage from "@/Pages/MovieDetailPage.vue";
import LoginPage from "@/Pages/LoginPage.vue";
import RegisterPage from "@/Pages/RegisterPage.vue";
import DefaultLayout from "@/Layout/DefaultLayout.vue";
import NowShowingPage from "@/Pages/NowShowingPage.vue";
import CinemasPage from "@/Pages/CinemasPage.vue";
import CinemasDetailPage from "@/Pages/CinemasDetailPage.vue";
import UpcomingFilmPage from "@/Pages/UpcomingFilmPage.vue";
import SearchPage from "@/Pages/SearchPage.vue";
import CategoryFilmPage from "@/Pages/CategoryFilmPage.vue";
import FavouritePage from "@/Pages/FavouritePage.vue";
import PaymentPage from "@/Pages/PaymentPage.vue";
import MyTicketPage from "@/Pages/MyTicketPage.vue";
import TestMailPage from "@/Pages/TestMailPage.vue";

export const routes = [
  {
    path: "/",
    component: DefaultLayout,
    children: [
      { path: "/", component: HomePage, name: "home" },
      { path: "/movie/:id", component: MovieDetailPage },
      { path: "/nowshowing", component: NowShowingPage },
      { path: "/upcoming", component: UpcomingFilmPage },
      { path: "/cinemas", component: CinemasPage },
      { path: "/cinemas/detail/:id", component: CinemasDetailPage },
      { path: "/search/:q", component: SearchPage },
      { path: "/category/:id", component: CategoryFilmPage },
      { path: "/favourite", component: FavouritePage },
      { path: "/pay", component: PaymentPage, name: "pay" },
      { path: "/myticket", component: MyTicketPage },
      { path: "/test", component: TestMailPage },
    ],
  },
  { path: "/login", component: LoginPage },
  { path: "/register", component: RegisterPage },
];
