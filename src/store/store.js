import { createStore } from "vuex"; // Import createStore from Vuex
import { userStore } from "./UserStore";
import { bookingStore } from "./BookingStore";
export default createStore({
  modules: {
    user: userStore,
    booking: bookingStore,
  },
});
