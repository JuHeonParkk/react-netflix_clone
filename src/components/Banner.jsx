import React, { useEffect, useState } from "react";
import "./Banner.css";
import axios from "../api/axios";
import requests from "../api/requests";
import styled from "styled-components";

export default function Banner() {
  // 영화 정보를 담을 상태 만들기
  const [movie, setMovie] = useState([]);
  // 재생 버튼 클릭 여부
  const [isClicked, setIsClicked] = useState(false);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    // fetchNowPlaying : 현재 상영 중인 영화 정보
    const request = await axios.get(requests.fetchNowPlaying);

    // 랜덤으로 movie ID를 가져오기
    const movieId =
      request.data.results[
        Math.floor(Math.random() * request.data.results.length)
      ].id;

    const { data: movieDetail } = await axios.get(`movie/${movieId}`, {
      params: { append_to_response: "videos" },
    });
    setMovie(movieDetail);
  };
  console.log(movie);

  const truncate = (str, n) => {
    return str?.length > n ? str.substr(0, n - 1) + "..." : str;
  };

  if (!isClicked) {
    return (
      <div
        className="banner_container"
        style={{
          backgroundImage: `url("https://image.tmdb.org/t/p/original/${movie.backdrop_path}")`,
          backgroundSize: "cover",
          backgroundPosition: "top center",
        }}
      >
        <div className="banner_contents">
          <h1 className="banner_title">
            {movie.title || movie.name || movie.orignal_name}
          </h1>
          <div className="banner_description">
            {truncate(movie.overview, 100)}
          </div>
          <div className="banner_buttons">
            <button
              className="banner_button play"
              onClick={() => {
                setIsClicked(true);
              }}
            >
              재생
            </button>
            <button className="banner_button info">상세정보</button>
          </div>
        </div>
        <div className="banner--fadeBottom" />
      </div>
    );
  } else {
    return (
      <Container>
        <HomeContainer>
          <Iframe
            width="640"
            height="360"
            src={`https://www.youtube.com/embed/${movie.videos.results[0].key}?controls=0&autoplay=1&loop=1&mute=1&playlist=${movie.videos.results[0].key}`}
            title="YouTube video player"
            frameborder="0"
            allow="autoplay; fullscreen"
            allowfullscreen
          ></Iframe>
        </HomeContainer>
      </Container>
    );
  }
}

// styled components
const Container = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  flex-direction: column;
  width: 100%;
  height: 100vh;
`;

const HomeContainer = styled.div`
  width: 100%;
  height: 100%;
`;

const Iframe = styled.iframe`
  width: 100%;
  height: 100%;
  z-index: -1;
  opacity: 0.65;
  border: none;

  &::after {
    content: "";
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
  }
`;
