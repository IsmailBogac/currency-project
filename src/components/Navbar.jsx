import { useEffect, useState } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";

function Navbar() {
  return (
    <nav className="navbar navbar-expand-sm  navbar-light bg-light  ">
      <div className="container">
        <span className="logo">

        <NavLink className="navbar-brand " to={"/"}>
          <img src="../images/logo.png" alt="logo" className="logo"  />
        </NavLink>
        </span>
        <button
          className="navbar-toggler"
          type="button"
          data-toggle="collapse"
          data-target="#navbarSupportedContent"
          aria-controls="navbarSupportedContent"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse justify-content-center" id="navbarSupportedContent">
          <ul className="navbar-nav mr-auto ">
            <li className="nav-item ">
              <NavLink className="nav-link" to={"/"}>
                Anasayfa
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to={"/news"}>
                Haberler
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to={"/markets"}>
                Piyasalar
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to={"/analysis"}>
                Analiz
              </NavLink>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}
 
export default Navbar;
