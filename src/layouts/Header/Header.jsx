import { useRef, useState } from "react";
import { Row, Col, Container } from "react-bootstrap";
import { Divider, Dropdown, theme } from "antd";
import { useClickAway } from "@uidotdev/usehooks";
import { useLocation, matchPath } from "react-router-dom";
import { useSelector } from "react-redux";
import Cookies from "js-cookie";
import "./header.scss";

const Header = () => {
  const searchQuery = useRef(null);
  const [searchPopper, setSearchPopper] = useState(false);
  const user = useSelector((state) => state.user.user);

  const handleLogoutShow = () => {
    Cookies.remove("Authorization");
    window.location.href = "/login";
  };

  const [textQuery, setTextQuery] = useState("");
  const location = useLocation();

  const routeConfig = [
    { path: "/", header: "Aapis & Rehbars" },
    { path: "/households", header: "Households" },
    { path: "/referrals", header: "Referrals" },
    { path: "/follow-up", header: "Followup" },
    { path: "/clinics", header: "Clinics & UCs" },
  ];

  let headerText = "";
  for (const route of routeConfig) {
    const match = matchPath(route.path, location.pathname);
    if (match) {
      headerText = route.header;
      break;
    }
  }

  const items = [
    {
      key: "4",
      label: (
        <button className="dropdown-item" onClick={handleLogoutShow}>
          <div className="inline2">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="18"
              height="18"
              viewBox="0 0 18 18"
              fill="none"
            >
              <g clip-path="url(#clip0_7613_9441)">
                <path
                  d="M3.37503 16.875H10.125C10.4233 16.8747 10.7092 16.756 10.9201 16.5451C11.1311 16.3342 11.2497 16.0483 11.25 15.75V14.0625H10.125V15.75H3.37503V2.25H10.125V3.9375H11.25V2.25C11.2497 1.95174 11.1311 1.66579 10.9201 1.45488C10.7092 1.24398 10.4233 1.12534 10.125 1.125H3.37503C3.07677 1.12534 2.79082 1.24398 2.57991 1.45488C2.36901 1.66579 2.25037 1.95174 2.25003 2.25V15.75C2.25037 16.0483 2.36901 16.3342 2.57991 16.5451C2.79082 16.756 3.07677 16.8747 3.37503 16.875Z"
                  fill="#19B3B5"
                />
                <path
                  d="M11.5797 11.5796L13.5968 9.5625H5.62503V8.4375H13.5968L11.5797 6.42037L12.375 5.625L15.75 9L12.375 12.375L11.5797 11.5796Z"
                  fill="#19B3B5"
                />
              </g>
              <defs>
                <clipPath id="clip0_7613_9441">
                  <rect width="18" height="18" fill="white" />
                </clipPath>
              </defs>
            </svg>

            <p>Log Out</p>
          </div>
        </button>
      ),
    },
  ];

  const ref = useClickAway(() => {
    setSearchPopper(false);
  });

  const searchByText = (e) => {
    const value = e.target.value;
    setTextQuery(value);
  };

  const handleFocus = () => {
    if (
      searchQuery.current?.trim() !== "" ||
      searchQuery.current?.trim() !== null
    ) {
      setSearchPopper(true);
    }
    if (
      searchQuery.current?.trim() == "" ||
      searchQuery.current?.trim() == null
    ) {
      setSearchPopper(false);
    }
  };

  return (
    <header
      className={`header_main ${location.pathname == "/" ? "padd" : "hiddd"}`}
    >
      <Container fluid className="h-100">
        <Row className="h-100">
          <Col lg={3}>
            <h1>{headerText}</h1>
          </Col>
          <Col lg={4} className="h-100">
            <div className="header_search">
              <div className="h-100 align-items-center d-none d-md-flex hk_searchbar">
                <div
                  className={
                    searchPopper ? "search-bar searcWithRes" : "search-bar"
                  }
                  ref={ref}
                >
                  <div className="cross_input">
                    <input
                      value={textQuery}
                      maxLength={50}
                      type="text"
                      placeholder="Search (Patient Name, Aapi, Rehbar)"
                      onChange={searchByText}
                      onFocus={handleFocus}
                      autoComplete="off"
                      name="search_input_random"
                    />
                  </div>
                  <div
                    className={
                      searchPopper
                        ? "searchIconWraper searcWithRes"
                        : "searchIconWraper"
                    }
                  >
                    <span className="arrow"></span>
                  </div>
                </div>
              </div>
            </div>
          </Col>
          <Col lg={5} className="h-100 d-none d-md-block">
            <div className="wraper_icons">
              <Divider type="vertical" className="hr" />
              <Dropdown
                menu={{
                  items,
                }}
              >
                <a onClick={(e) => e.preventDefault()} className="anchorsNav">
                  <div className="drop-content">
                    <div className="drop-info">
                      <h3>
                        {" "}
                        <b>{user?.name || ""} </b>
                      </h3>
                      <span> Role: {user?.role?.name || ""} </span>
                    </div>
                    <span className="arrow-down"> </span>
                  </div>
                </a>
              </Dropdown>
            </div>
          </Col>
        </Row>
      </Container>
    </header>
  );
};

export default Header;
