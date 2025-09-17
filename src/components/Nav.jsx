import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./Nav.css";

export default function Nav() {
  const [show, setShow] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchValue, setSearchValue] = useState("");

  const navigate = useNavigate();

  useEffect(() => {
    window.addEventListener("scroll", () => {
      if (window.scrollY > 50) {
        setShow(true);
      } else {
        setShow(false);
      }
    });

    return () => {
      window.removeEventListener("scroll", () => {});
    };
  }, []);

  const handleChange = (e) => {
    setSearchValue(e.target.value);
    navigate(`search?q=${e.target.value}`);
  };

  return (
    <div className={`nav ${show && "nav_black"}`}>
      <img
        className="nav_logo_img"
        src="//upload.wikimedia.org/wikipedia/commons/thumb/0/08/Netflix_2015_logo.svg/960px-Netflix_2015_logo.svg.png"
        alt="Netflix Logo"
        onClick={() => {
          navigate("/");
        }}
      />
      <div className="logo_right">
        {searchOpen && (
          <input
            value={searchValue}
            onChange={handleChange}
            className="nav_input"
            type="text"
            placeholder="영화, TV 프로그램 검색"
          />
        )}
        <img
          className="nav_search_img"
          src="https://img.icons8.com/?size=100&id=59878&format=png&color=FFFFFF"
          alt="Search Icon"
          onClick={() => setSearchOpen(true)}
        />
        <img
          className="nav_avatar_img"
          src="https://occ-0-8123-58.1.nflxso.net/dnm/api/v6/vN7bi_My87NPKvsBoib006Llxzg/AAAABW7Wui3ZqHqBvl3R__TmY0sDZF-xBxJJinhVWRwu7OmYkF2bdwH4nqfnyT3YQ-JshQvap33bDbRLACSoadpKwbIQIBktdtHjxw.png?r=201"
          alt="User Avatar"
        />
      </div>
    </div>
  );
}
