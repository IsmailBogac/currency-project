import React from "react";
import { NavLink } from "react-router-dom";

function Footer() {
  return (
    <div className="footer bg-dark">
      <div className="container">
        <h2 className="footer-logo">Footer</h2>
      </div>
      <div className="nav-links footer-links  ">
        <ul className="navbar-nav mr-auto">
          <li className="nav-item">
            <NavLink to={"/"} className="nav-link footer-link">
              Anasayfa
            </NavLink>
          </li>
          <li className="nav-item">
            <NavLink to={"/news"} className="nav-link footer-link">
              Haberlar
            </NavLink>
          </li>
          <li className="nav-item">
            <NavLink to={"/markets"} className="nav-link footer-link">
              Markets
            </NavLink>
          </li>
          <li className="nav-item">
            <NavLink to={"/analysis"} className="nav-link footer-link">
              Analiz
            </NavLink>
          </li>
        </ul>
      </div>

      <div className="nav-links footer-links  ">
        <ul className="navbar-nav mr-auto">
          <li className="nav-item">
            <NavLink to={"/"} className="nav-link footer-link">
              Anasayfa
            </NavLink>
          </li>
          <li className="nav-item">
            <NavLink to={"/news"} className="nav-link footer-link">
              Haberlar
            </NavLink>
          </li>
          <li className="nav-item">
            <NavLink to={"/markets"} className="nav-link footer-link">
              Markets
            </NavLink>
          </li>
          <li className="nav-item">
            <NavLink to={"/analysis"} className="nav-link footer-link">
              Analiz
            </NavLink>
          </li>
        </ul>
      </div>
      <p className="rights">© 2025 all right reserved</p>
    </div>
  );
}

export default Footer;
