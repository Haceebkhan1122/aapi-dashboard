import WraperLayout from "../../Components/wraperLayout/WraperLayout";
import "./login.scss";
import { Row, Col } from "react-bootstrap";
import CarouselFront from "../../Components/carouselFront/CarouselFront";
import { useState, useEffect } from "react";
import { Input } from "antd";
import { EyeInvisibleOutlined, EyeOutlined } from "@ant-design/icons";
import { Link, useNavigate } from "react-router-dom";
import { API } from '../../services/httpService';
import { ToastContainer, toast, Bounce } from "react-toastify";
import Cookies from "js-cookie";
import "react-toastify/dist/ReactToastify.css";
import { useDispatch } from "react-redux";
import { loginSuccess } from "../../redux/slices/loginSlice";
const LoginPage = () => {
  const [isName, setIsName] = useState("");
  const [isPassword, setIsPassword] = useState("");
  const [indicationMessage, setIndicationMessage] = useState("");
  const [view, setView] = useState("login"); // "login" | "forgot" | "reset"
  const [forgotEmail, setForgotEmail] = useState("");
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const loginAPI = async () => {
    try {
      const data = {
        email: isName,
        password: isPassword,
      }
      const res = await API.post(`/admin/login`, data)
      if (res?.status == true) {
        Cookies.set('Authorization', `Bearer ${res?.token}`)
        dispatch(loginSuccess(res?.user));
        setIndicationMessage(res?.responseMessage)
        if(res?.token){
          navigate('/')
        } else {
          navigate('/')
        }
      } else {
        setIndicationMessage(res?.responseMessage)
      }
    } catch (error) {
      console.log(error)
      setIndicationMessage('An error occurred. Please try again later.')
    }
  }
  const handleSubmit = (e) => {
    e.preventDefault();
    loginAPI()
  };
  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      handleSubmit(e);
    }
  };

  const handleForgetPassword = async () => {
    const email = forgotEmail;
    if (!email) {
      toast.error("Please enter an email");
      return;
    }
    try {
      const res = await API.post(`/admin/forgetPassword`, { email });
      if (res?.status == true) {
        setIndicationMessage(res?.responseMessage);
      }else {
        setIndicationMessage(res?.responseMessage);
      }
    } catch (error) {
      console.log(error);
      setIndicationMessage("Failed to send reset instructions. Try again.");
    }
  };

  useEffect(() => {
    let timeOut = setTimeout(() => {
      setIndicationMessage("");
    }, 2000);
    return () => clearTimeout(timeOut);
  }, [indicationMessage]);
  return (
    <>
      <WraperLayout className={"loginPage"}>
        {indicationMessage !== "" && (
          <div className="showPoup">{indicationMessage}</div>
        )}
        <Row>
          <Col lg={6}>
            <div className="left-wrap">
              <CarouselFront />
            </div>
          </Col>
          <Col lg={6}>
            <div className="right-wrap">
              <Row className="align-items-center">
                <Col lg={8}>
                  <div className="text">
                    {view === "login" && (
                      <>
                        <h3>Ready to Log In?</h3>
                        <p>Enter credentials to login your account</p>
                      </>
                    )}
                    {view === "forgot" && (
                      <>
                        <h3>Forgot Password?</h3>
                        <p>Enter your email address for instructions</p>
                      </>
                    )}
                  </div>
                  <div className="otp-form number">
                    {view === "login" && (
                      <>
                        <div className="single_field">
                          <input
                            type="text"
                            placeholder="Email address"
                            value={isName}
                            onChange={(e) => setIsName(e.target.value)}
                            onKeyDown={handleKeyDown}
                          />
                        </div>
                        <div className="single_field">
                          <Input.Password
                            className="mb-2"
                            placeholder="Password"
                            name="password"
                            maxLength={50}
                            value={isPassword}
                            onKeyDown={handleKeyDown}
                            onChange={(e) => setIsPassword(e.target.value)}
                            iconRender={(visible) =>
                              visible ? (
                                <EyeOutlined />
                              ) : (
                                <EyeInvisibleOutlined />
                              )
                            }
                          />
                          <a
                            onClick={() => {
                              setForgotEmail(isName);
                              setView("forgot");
                            }}
                            className="ps-3"
                          >
                            Forgot password?
                          </a>
                        </div>
                        <div className="form-button">
                          <button
                            type="submit"
                            className="green-main-btn"
                            onClick={handleSubmit}
                          >
                            LOGIN
                          </button>
                        </div>
                        <p className="dont-account">
                          Don’t have an account?{" "}
                          <span>Contact Administrator</span>{" "}
                        </p>
                      </>
                    )}

                    {view === "forgot" && (
                      <>
                        <div className="single_field">
                          <input
                            type="email"
                            placeholder="Enter email address"
                            value={forgotEmail}
                            onKeyDown={handleKeyDown}
                            onChange={(e) => setForgotEmail(e.target.value)}
                          />
                        </div>

                        <div className="form-button">
                          <button
                            type="button"
                            className="green-main-btn"
                            onClick={handleForgetPassword}
                          >
                            Send
                          </button>
                        </div>

                        <p className="dont-account">
                          Remembered?{" "}
                          <span
                            style={{
                              cursor: "pointer",
                              textDecoration: "underline",
                            }}
                            onClick={() => setView("login")}
                          >
                            Back to login
                          </span>
                        </p>
                      </>
                    )}
                  </div>
                </Col>
              </Row>
            </div>
          </Col>
        </Row>
        <ToastContainer
          position="top-center"
          autoClose={2000}
          hideProgressBar={false}
          newestOnTop={false}
          closeOnClick={false}
          rtl={false}
          pauseOnFocusLoss
          draggable
          pauseOnHover
          theme="colored"
        />
      </WraperLayout>
    </>
  );
};
export default LoginPage;
