import { createStore } from "vuex";
import createPersistedState from "vuex-persistedstate";
import { userStore } from "./UserStore";
import { bookingStore } from "./BookingStore";
export default createStore({
  modules: {
    user: userStore,
    booking: bookingStore,
  },
  plugins: [createPersistedState()],
});
