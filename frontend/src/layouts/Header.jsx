import React from "react";
import logo from "@/assets/images/mlr.png";
import { Search, ShoppingCart } from "lucide-react";
function Header() {
  return (
    <>
  <div className="header-main">
        <div className="announcement-bar">
        <h3>BUY 1, GET 1 FREE ON ALL GLASSES!</h3>
      </div>
      <header className="header">
        <div className="header-left flex flex-col">
        <button className="menu-toggle" aria-label="Toggle menu">
              <svg
            width="23"
            height="17"
            viewBox="0 0 23 17"
            fill="none"
            stroke="currentColor"
            xmlns="http://www.w3.org/2000/svg"
          >
            <line
              x1="1"
              y1="1.75"
              x2="21.5"
              y2="1.75"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="square"
            ></line>
            <line
              x1="1"
              y1="8.5"
              x2="14.75"
              y2="8.5"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="square"
            ></line>
            <line
              x1="1"
              y1="15.25"
              x2="10.25"
              y2="15.25"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="square"
            ></line>
          </svg>
        </button>
        </div>
        <div className="icon">
            <img src={logo} alt="logo" />
        </div>
        <div className="header-right">
            <button className="search-toggle" aria-label="Toggle search">
                <Search size={20} />
       
            </button>
            <button className="cart" >
                <ShoppingCart size={20} />
            </button>
        </div>
      </header>
  </div>
    </>
  );
}

export default Header;
