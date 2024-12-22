import { deleteMethod, get, post, put } from "@/utils/request";

// get all
export const getAllFilmByCategory = async (id) => {
  const res = await get(`Films/GetAllFilmByCategory/${id}`);
  return res;
};
export const getFilmList = async (params) => {
  const res = await get(`Films/${params}`);
  return res;
};
export const GetAllShowDateByCinemasId = async (id, params) => {
  const res = await get(`ShowDates/GetAllShowDateByCinemasId/${id}`, params);
  return res;
};
export const GetAllScheduleByShowDateAndCinemas = async (id, date, params) => {
  const res = await get(
    `Schedules/GetAllScheduleByShowDateAndCinemas/${id}?date=${date}`,
    params
  );
  return res;
};
export const getAllCinemasCategories = async (params) => {
  const res = await get("CinemasCategories", params);
  return res;
};
export const GetCinemasByCategoryId = async (id, params) => {
  const res = await get(`Cinemas/GetCinemasByCategoryId/${id}`, params);
  return res;
};
export const getFavouritesByUserId = async (id, params) => {
  const res = await get(`Favourites/getFavouritesByUserId/${id}`, params);
  return res;
};
export const GetShowDatesByFilmId = async (id, params) => {
  const res = await get(`Schedules/GetShowDatesByFilmId/${id}`, params);
  return res;
};
export const GetScheduleByShowDateAndFilm = async (id, date, params) => {
  const res = await get(
    `Schedules/GetScheduleByShowDateAndFilm/${id}?date=${date}`,
    params
  );
  return res;
};
export const getMyTickets = async (id, params) => {
  const res = await get(`BookingUser/${id}`, params);
  return res;
};

export const GetNowShowingFilms = async (params) => {
  const res = await get("Films/getNowShowingFilms", params);
  return res;
};
export const GetUpcomingFilms = async (params) => {
  const res = await get("Films/getUpcomingFilms", params);
  return res;
};
export const GetSeatsByIds = async (params) => {
  const res = await post("Seats/GetSeatsByIds", params);
  return res;
};
export const getTop5Film = async (params) => {
  const res = await get("Films/getTop5", params);
  return res;
};

export const getActorByFimlId = async (id, params) => {
  const res = await get(`Actors/getActorByFimlId/${id}`, params);
  return res;
};
export const getCommentByFilmId = async (id, params) => {
  const res = await get(`Comments/getcommentbyfilmid/${id}`, params);
  return res;
};

export const getAllCategoriesByFilmId = async (id, params) => {
  const res = await get(`Categories/getAllCategoriesByFilmId/${id}`, params);
  return res;
};

export const GetSeatByRoomId = async (id, params) => {
  const res = await get(`Seats/GetSeatByRoomId/${id}`, params);
  return res;
};

export const getSimilarFilm = async (id, params) => {
  const res = await get(`Films/getSimilarFilm/${id}`, params);
  return res;
};

// get one

export const getCinemasById = async (id, params) => {
  const res = await get(`Cinemas/${id}`, params);
  return res;
};
export const getAllShowDateByCinemasId = async (id, params) => {
  const res = await get(`ShowDates/GetAllShowDateByCinemasId/${id}`, params);
  return res;
};
export const getFilmById = async (id, params) => {
  const res = await get(`Films/${id}`, params);
  return res;
};

export const getScheduleById = async (id, params) => {
  const res = await get(`Schedules/${id}`, params);
  return res;
};
export const getTicketById = async (id, params) => {
  const res = await get(`Tickets/${id}`, params);
  return res;
};

export const getUserById = async (id, params) => {
  const res = await get(`Users/getUserById/${id}`, params);
  return res;
};
export const getTrailerById = async (id, params) => {
  const res = await get(`Trailers/${id}`, params);
  return res;
};

export const GetTicketByScheduleId = async (id, params) => {
  const res = await get(`Tickets/GetTicketByScheduleId/${id}`, params);
  return res;
};
export const getShowdateById = async (id, params) => {
  const res = await get(`ShowDates/${id}`, params);
  return res;
};
export const GetRoomById = async (id, params) => {
  const res = await get(`Rooms/${id}`, params);
  return res;
};
export const GetScheduleByShowDateAndCinemasAndFilm = async (
  showDateId,
  cinemasId,
  filmId,
  params
) => {
  const res = await get(
    `Schedules/GetScheduleByShowDateAndCinemasAndFilm/${showDateId}/${cinemasId}/${filmId}`,
    params
  );
  return res;
};

// search

export const SearchFilm = async (params) => {
  const res = await get(`Films/search`, params);
  return res;
};

// auth

export const Login = async (params) => {
  const res = await post(`Account/login`, params, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return res;
};
export const register = async (params) => {
  const res = await post(`Account/register`, params, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return res;
};
export const getProfile = async (params) => {
  const res = await get(`Account/profile`, params, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return res;
};

// create
export const createBookingUser = async (data, params) => {
  const res = await post(`BookingUser`, data, params);
  return res;
};
export const createComment = async (data, params) => {
  const res = await post(`Comments`, data, params);
  return res;
};
export const createFavourites = async (data, params) => {
  const res = await post(`Favourites`, data, params);
  return res;
};

// upload image
export const uploadImage = async (data, params) => {
  const res = await post(`ImageUpload/upload`, data, params);
  return res;
};

// send mail
export const sendMail = async (data, params) => {
  const res = await post(`SendMail`, data, params);
  return res;
};

// check
export const checkCommentCurrentUser = async (params) => {
  const res = await get(`Comments/checkCommentCurrentUser`, params);
  return res;
};

export const isAvailable = async (seatId, id, params) => {
  const res = await get(`Seats/isAvailable/${seatId}/${id}`, params);
  return res;
};

export const isFavourited = async (id, user_id, params) => {
  const res = await get(`Favourites/isFavourited/${id}/${user_id}`, params);
  return res;
};

// delete
export const deleteComment = async (id, data, params) => {
  const res = await deleteMethod(`Comments/deleteComment/${id}`, data, params);
  return res;
};

export const deleteFavourite = async (film_id, user_id, params) => {
  const res = await deleteMethod(
    `Favourites/deleteFavourite/${film_id}/${user_id}`,
    params
  );
  return res;
};
