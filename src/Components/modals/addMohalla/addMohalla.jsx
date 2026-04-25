import { Col, Form, Modal } from "react-bootstrap";
import { useState, useEffect } from "react";
import { toast } from "react-toastify";
import "./addMohalla.scss";
import API from "../../../services/httpService";

const AddMohalla = ({ mohallaPop, handleCloseMohalla, cleanUcs,getAllUcs }) => {
  const [ucName, setUcName] = useState("");
  const [mohallaName, setMohallaName] = useState("");
  const [ucNameError, setUcNameError] = useState("");
  const [mohallaError, setMohallaError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

    const handleMohalla = async (e) => {
    e.preventDefault();

    let hasError = false;

    setMohallaError("");
    setUcNameError("");

    if (!mohallaName) {
      setMohallaError("Please select a mohalla");
      hasError = true;
    }

    if (!ucName.trim()) {
      setUcNameError("UC name is required");
      hasError = true;
    }

    if (hasError) return;

    setIsLoading(true);
    try {
      const payload = {
        name: mohallaName,
        ucId: ucName.trim(),
      };

      const res = await API.post("/admin/mohalla/addMohalla", payload);
      if(res?.status){
      setMohallaName("");
      setUcName("");
      getAllUcs();
      handleCloseMohalla();
      }

    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Modal
      show={mohallaPop}
      onHide={handleCloseMohalla}
      centered
      className="ucModalWholeContainer"
    >
      <Modal.Header closeButton className="titleUcModal">
        <Modal.Title>Add Mohalla</Modal.Title>
      </Modal.Header>
      <Modal.Body className="scrollable UcModal">
        <Form onSubmit={handleMohalla}>
          <div className="d-flex gap-5 mt-4 ">
            <div className="single w-100 ">
              <label>Select UC*</label>
              <div className="filter-by-div ">
                <Form.Select
                  className="filter"
                  value={ucName}
                  onChange={(e) => setUcName(e.target.value)}
                >
                  <option value="">Select UC</option>
                  {cleanUcs?.map((uc) => (
                    <option key={uc.id} value={uc.id}>
                      {uc.name}
                    </option>
                  ))}
                </Form.Select>
              </div>
              {ucNameError &&
                <p style={{color: '#e84e4e', marginTop:'2px'}}>{ucNameError}</p>
                }
            </div>

            <div className="single w-100 ">
              <label>Mohalla Name *</label>
              <div className="filter-by-div ">
                <Form.Control
                  type="text"
                  maxLength={50}
                  placeholder="Enter UC name"
                  value={mohallaName}
                  onChange={(e) => setMohallaName(e.target.value)}
                  className="filter"
                />
              </div>
              {mohallaError &&
                <p style={{color: '#e84e4e', marginTop:'2px'}}>{mohallaError}</p>
                }
            </div>
          </div>
          <div className="borderButton">
            <hr />
          </div>

          {/* ---------- Buttons ---------- */}
          <div className="button-wrapper">
            <button
              type="button"
              className="cancelButton"
              onClick={handleCloseMohalla}
            >
              Cancel
            </button>
            <button type="submit" className="saveButton">
              Save
            </button>
          </div>
        </Form>
      </Modal.Body>
    </Modal>
  );
};

export default AddMohalla;
