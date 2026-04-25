import { Fragment, useEffect, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Header from "./Header/Header";
import SideBar from "./Sidebar/Sidebar";
import { useDispatch } from "react-redux";
import Toast from "./Toast/Toast";
import { Dropdown, DropdownButton } from "react-bootstrap";
import { isMobile } from "react-device-detect";
import Cookies from "js-cookie";

const Layouts = ({ children }) => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [hideLayout, setHideLayout] = useState(false);
  const location = useLocation();
  const [loading, setLoading] = useState(false);
  const [showBack, setShowback] = useState("");
  const dropdownRef = useRef(null);

  const cookiesGet = Cookies.get("Authorization");

  useEffect(() => {

    if (location.pathname === "/login" || location.pathname === "/reset-password") {
      setHideLayout(true);
    } else {
      setHideLayout(false);
    }
  }, [location]);

  // Redirect to login if not authenticated
   

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setShowback(false);
      }
    };
    document.addEventListener("click", handleOutside);
    return () => {
      document.removeEventListener("click", handleOutside);
    };
  }, []);

  return (
    <Fragment>
      {hideLayout ? (
        children
      ) : (
        <section className="layoutMain">
          {loading && <Loader />}
          <SideBar />
          <div className={`bottom__layout ${showBack ? "bg_color" : ""}`}>
            <Header />
            <section className="bodyWraperLayout">{children}</section>
          </div>
        </section>
      )}
    </Fragment>
  );
};

export default Layouts;
