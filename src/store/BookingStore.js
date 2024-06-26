export const bookingStore = {
  state: {
    schedule: null,
    ticket: null,
    seats: [],
  },
  mutations: {
    setSchedule(state, schedule) {
      state.schedule = schedule;
    },
    setTicket(state, ticket) {
      state.ticket = ticket;
    },
    setSeats(state, seats) {
      state.seats = seats;
    },
  },
  actions: {},
  getters: {
    schedule: (state) => state.schedule,
    seats: (state) => state.seats,
    ticket: (state) => state.ticket,
  },
};
