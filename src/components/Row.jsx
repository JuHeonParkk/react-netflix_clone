import React, { useState, useEffect } from "react";
import axios from "../api/axios";
import "./Row.css";
import MovieModal from "./MovieModal/index";
// import Swiper core and required modules
import { Navigation, Pagination } from "swiper/modules";

import { Swiper, SwiperSlide } from "swiper/react";

// Import Swiper styles
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/scrollbar";

export default function Row({ title, id, fetchURL, isLargeRow }) {
  // 영화 상태정보 관리
  const [movies, setMovies] = useState([]);
  // 모달 상태 관리
  const [modalOpen, setModalOpen] = useState(false);
  // 선택한 영화 정보 상태관리
  const [movieSelected, setMovieSelected] = useState({});

  // 영화 정보 가져오기
  useEffect(() => {
    fetchMovieData();
  }, []);

  const fetchMovieData = async () => {
    const request = await axios.get(fetchURL);
    console.log("request", request);
    setMovies(request.data.results);
  };

  // 클릭 이벤트
  const handleClick = (movie) => {
    setModalOpen(true);
    setMovieSelected(movie);
  };

  return (
    <section className="row">
      <h2>{title}</h2>
      <Swiper
        modules={[Navigation, Pagination]}
        spaceBetween={10}
        loop={true}
        slidesPerView={5}
        navigation
        pagination={{ clickable: true }}
      >
        <div id={id} className="row_posters">
          {movies.map((movie) => (
            <SwiperSlide>
              <img
                key={id}
                className={`row_poster ${isLargeRow && "row_posterLarge"}`}
                src={`https://image.tmdb.org/t/p/original${
                  isLargeRow ? movie.poster_path : movie.backdrop_path
                }`}
                alt={movie.name}
                onClick={() => handleClick(movie)}
              />
            </SwiperSlide>
          ))}
        </div>
      </Swiper>
      {modalOpen && (
        <MovieModal {...movieSelected} setModalOpen={setModalOpen} />
      )}
    </section>
  );
}
