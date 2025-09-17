import React, { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "../../api/axios";
import "./SearchPage.css";
import { useDebounce } from "../../hooks/useDebounce";

export default function SearchPage() {
  const navigate = useNavigate();
  // searchTerm이 바뀔 때마다 새로운 데이터 상세정보 가져오기
  const [searchResults, setSearchResults] = useState([]);

  // 쿼리 파라미터를 쉽게 가져오기 위한 커스텀 훅
  const query = new URLSearchParams(useLocation().search);
  const searchTerm = query.get("q"); // 쿼리 파라미터에서 'q'의 값을 가져옴 즉, 검색값을 가지고 옴
  const debounceSearchTerm = useDebounce(searchTerm, 500); // 500ms 딜레이

  useEffect(() => {
    if (debounceSearchTerm) {
      fetchSearchMovie(debounceSearchTerm);
    }
  }, [debounceSearchTerm]); // deBounceSearchTerm이 바뀔 때마다 계속 fetchSearchMovie 함수를 호출

  const fetchSearchMovie = async (searchTerm) => {
    console.log("searchTerm:", searchTerm);
    try {
      const request = await axios.get(
        `/search/multi?include_adult=false&query=${searchTerm}`
      );
      setSearchResults(request.data.results);
    } catch (error) {
      console.log("error:", error);
    }
  };

  const renderSearchResults = () => {
    return searchResults.length > 0 ? (
      <section className="search-container">
        {searchResults.map((movie) => {
          if (movie.backdrop_path !== null && movie.media_type !== "person") {
            const movieImageUrl =
              "https://image.tmdb.org/t/p/w500" + movie.backdrop_path;
            return (
              <div className="movie" key={movie.id}>
                <div
                  onClick={() => navigate(`/${movie.id}`)}
                  className="movie_column-poster"
                >
                  <img
                    src={movieImageUrl}
                    alt="movie"
                    className="movie_poster"
                  />
                </div>
              </div>
            );
          }
        })}
      </section>
    ) : (
      <section className="no-results">
        <div className="no-results_text">
          <p>"{debounceSearchTerm}" 찾으시는 결과가 없습니다.</p>
        </div>
      </section>
    );
  };

  return renderSearchResults();
}
