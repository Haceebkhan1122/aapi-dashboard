import WraperLayout from "../../Components/wraperLayout/WraperLayout";
import "./login.scss";
import { Row, Col } from "react-bootstrap";
import CarouselFront from "../../Components/carouselFront/CarouselFront";
import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { API } from "../../services/httpService";
import { ToastContainer, toast, Bounce } from "react-toastify";
import Cookies from "js-cookie";
import "react-toastify/dist/ReactToastify.css";
import { useDispatch } from "react-redux";
import { loginSuccess } from "../../redux/slices/loginSlice";

const ResetPassword = () => {
  const [indicationMessage, setIndicationMessage] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      handleResetPassword(e);
    }
  };

  // helper to extract & normalize token/email from URL
  const getQueryParams = () => {
    const params = new URLSearchParams(window.location.search);
    const token = params.get("token") || "";
    let email = params.get("email") || "";
    email = decodeURIComponent(email);
    return { token, email };
  };

  // new handler for resetting password
  const handleResetPassword = async (e) => {
    e?.preventDefault?.();
    try {
      const { token, email } = getQueryParams();

      const payload = {
        email,
        token,
        password: newPassword,
        password_confirmation: confirmPassword,
      };

      const res = await API.post("/admin/resetPassword", payload);
      if (res?.status == true) {
        setNewPassword("");
        setConfirmPassword("");
        setIndicationMessage(res?.responseMessage);
        navigate("/login");
      } else {
        setIndicationMessage(res?.responseMessage);
      }
    } catch (error) {
      console.log(error);
      setIndicationMessage("Failed to reset password. Try again.");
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
                    <h3>Reset Password?</h3>
                    <p>Enter your new password</p>
                  </div>
                  <div className="otp-form number">
                    <div className="single_field">
                      <input
                        type="password"
                        placeholder="Enter New Password"
                        value={newPassword}
                        onKeyDown={handleKeyDown}
                        onChange={(e) => setNewPassword(e.target.value)}
                      />
                    </div>

                    <div className="single_field">
                      <input
                        type="password"
                        placeholder="Confirm Password"
                        onKeyDown={handleKeyDown}
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                      />
                    </div>

                    <div className="form-button">
                      <button
                        type="button"
                        className="green-main-btn"
                        onClick={handleResetPassword}
                      >
                        Confirm
                      </button>
                    </div>

                    <p className="dont-account">
                      Don’t have an account? <span>Contact Administrator</span>
                    </p>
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
export default ResetPassword;
