import { Link, NavLink } from "react-router-dom";
import { useState } from "react";
import { useMediaQuery } from "@mui/material";
import { useLocation } from "react-router-dom";
import { useSelector } from "react-redux";
import reacrchLogo from "../../assets/images/svg/researchLogo.svg";
import rehbar from "../../assets/images/svg/rehbar.svg";
import houseHold from "../../assets/images/svg/household.svg";
import referal from "../../assets/images/svg/referal.svg";
import followup from "../../assets/images/svg/followup.svg";
import clinics from "../../assets/images/svg/clinics.svg";
import Cookies from "js-cookie";
import "./navbar.scss";

const Navbar = () => {
  const [navShow, setNavShow] = useState(false);
  const isMobile = useMediaQuery("(max-width:768px)");
  const location = useLocation();
  const user = useSelector((state) => state.user.user);

  const handleNavShow = () => {
    setNavShow(!navShow);
  };

  const handleLinkNav = () => {
    setNavShow(false);
  };

  const handleLogoutShow = () => {
    Cookies.remove("Authorization");
    window.location.href = "/login";
  };

  const MENU = [
    { to: "/", label: "Aapis & Rehbars", icon: rehbar },
    { to: "/households", label: "Households", icon: houseHold },
    { to: "/referrals", label: "Referrals", icon: referal },
    { to: "/follow-up", label: "Followup", icon: followup },
    { to: "/clinics", label: "Clinics & UCs", icon: clinics },
  ];

  return (
    <section className={`${navShow ? "navShow" : ""} navbar`}>
      <div className="fade_bg"></div>
      <Link className="navbar-brand d-none d-md-block p-0 me-0" to="/"></Link>
      {location.pathname == "/" && isMobile && (
        <>
          <button
            className="navbar-toggler"
            type="button"
            onClick={handleNavShow}
          >
            <span className="navbar-toggler-icon"></span>
          </button>
        </>
      )}

      <div className="navbar-collapse" id="navbarNav">
        {!isMobile ? (
          <>
            <img
              src={reacrchLogo}
              alt=""
              style={{ margin: "auto", width: "100%", height: "95px" }}
            />
            <div className="wraper_list_navb">
              <ul className="navbar-nav">
                {MENU?.map((item) => (
                  <li
                    className="nav-item"
                    key={item.to}
                    onClick={handleLinkNav}
                    aria-current={item.to === "/" ? "page" : undefined}
                  >
                    <NavLink
                      to={item.to}
                      className="nav-link"
                      activeClassName="active"
                    >
                      <img src={item.icon} alt="logo" />
                      {item.label}
                    </NavLink>
                  </li>
                ))}
              </ul>
            </div>
          </>
        ) : (
          <ul className="navbar-nav">
            <li className="nav-item d-md-none d-block">
              <div className="sidebar-head">
                <Link to="" className="homeLink">
                  <div className="profile-data">
                    <div className="profile-info ml-2">
                      <p className="small-text">{user?.name || ""}</p>
                      <p className="xsmall-text">Role: {user?.role?.name || ""}</p>
                    </div>
                  </div>
                </Link>
              </div>
            </li>

            {MENU?.map((item) => (
              <li className="nav-item" key={item.to} onClick={handleLinkNav}>
                <Link to={item.to} className="nav-link" aria-current={item.to === "/" ? "page" : undefined}>
                  <img src={item.icon} alt="" className="me-2" />
                  {item.label}
                </Link>
              </li>
            ))}
            <li className="nav-item">
              <button className="nav-link" onClick={handleLogoutShow}>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="35"
                  height="34"
                  viewBox="0 0 35 34"
                  fill="none"
                >
                  <path
                    d="M17.5326 5.06982C17.8086 5.06982 18.0733 5.17946 18.2684 5.3746C18.4636 5.56975 18.5732 5.83442 18.5732 6.1104C18.5732 6.38638 18.4636 6.65105 18.2684 6.8462C18.0733 7.04135 17.8086 7.15098 17.5326 7.15098C14.8649 7.15098 12.3063 8.21075 10.4199 10.0972C8.53351 11.9836 7.47373 14.5421 7.47373 17.2099C7.47373 19.8777 8.53351 22.4362 10.4199 24.3226C12.3063 26.209 14.8649 27.2688 17.5326 27.2688C17.8086 27.2688 18.0733 27.3784 18.2684 27.5736C18.4636 27.7687 18.5732 28.0334 18.5732 28.3094C18.5732 28.5854 18.4636 28.85 18.2684 29.0452C18.0733 29.2403 17.8086 29.35 17.5326 29.35C14.3129 29.35 11.225 28.0709 8.94832 25.7942C6.67162 23.5175 5.39258 20.4296 5.39258 17.2099C5.39258 13.9901 6.67162 10.9023 8.94832 8.62557C11.225 6.34886 14.3129 5.06982 17.5326 5.06982Z"
                    fill="#FC5C5C"
                  />
                  <path
                    d="M23.7351 13.7827C23.5513 13.5854 23.4512 13.3245 23.4559 13.0549C23.4607 12.7854 23.5699 12.5281 23.7606 12.3375C23.9512 12.1468 24.2084 12.0376 24.478 12.0329C24.7476 12.0281 25.0085 12.1282 25.2057 12.312L29.3681 16.4743C29.5629 16.6694 29.6724 16.9339 29.6724 17.2096C29.6724 17.4854 29.5629 17.7499 29.3681 17.945L25.2057 22.1073C25.1105 22.2095 24.9956 22.2915 24.868 22.3484C24.7403 22.4053 24.6025 22.4359 24.4628 22.4383C24.3231 22.4408 24.1843 22.4151 24.0547 22.3628C23.9252 22.3104 23.8075 22.2325 23.7087 22.1337C23.6098 22.0349 23.5319 21.9172 23.4796 21.7876C23.4273 21.6581 23.4016 21.5193 23.404 21.3796C23.4065 21.2398 23.4371 21.102 23.494 20.9744C23.5508 20.8468 23.6328 20.7319 23.7351 20.6366L26.1215 18.2502H14.7584C14.4824 18.2502 14.2177 18.1406 14.0226 17.9454C13.8274 17.7503 13.7178 17.4856 13.7178 17.2096C13.7178 16.9337 13.8274 16.669 14.0226 16.4738C14.2177 16.2787 14.4824 16.1691 14.7584 16.1691H26.1215L23.7351 13.7827Z"
                    fill="#FC5C5C"
                  />
                </svg>
                Logout
              </button>
            </li>
          </ul>
        )}
      </div>
    </section>
  );
};

export default Navbar;
