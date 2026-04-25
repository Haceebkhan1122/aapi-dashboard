import { Col, Form, Modal } from "react-bootstrap";
import { useState, useEffect } from "react";
import { toast } from "react-toastify";
import "./addUc.scss";
import API from "../../../services/httpService";

const AddUc = ({ showUcPop, handleCloseUc, districtListings }) => {
  const [selectedDistrict, setSelectedDistrict] = useState("");
  const [ucName, setUcName] = useState("");
  const [ucError, setUcError] = useState("");
  const [districtError, setDistrictError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleUc = async (e) => {
    e.preventDefault();

    let hasError = false;

    setDistrictError("");
    setUcError("");

    if (!selectedDistrict) {
      setDistrictError("Please select a district");
      hasError = true;
    }

    if (!ucName.trim()) {
      setUcError("UC name is required");
      hasError = true;
    }

    if (hasError) return;

    setIsLoading(true);
    try {
      const payload = {
        districtId: selectedDistrict,
        name: ucName.trim(),
      };

      const res = await API.post("/admin/uc/addUc", payload);
      if(res?.status){
      setSelectedDistrict("");
      setUcName("");
      handleCloseUc();
      }

    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Modal
      show={showUcPop}
      onHide={handleCloseUc}
      centered
      className="ucModalWholeContainer"
    >
      <Modal.Header closeButton className="titleUcModal">
        <Modal.Title>Add UC</Modal.Title>
      </Modal.Header>
      <Modal.Body className="scrollable UcModal">
        <Form onSubmit={handleUc}>
          <div className="d-flex gap-5 mt-4 ">
            <div className="single w-100 ">
              <label>District*</label>
              <div className="filter-by-div ">
                <Form.Select
                  className="filter"
                  value={selectedDistrict}
                  onChange={(e) => setSelectedDistrict(e.target.value)}
                >
                  <option value="">Select District</option>
                  {districtListings?.map((district) => (
                    <option key={district.id} value={district.id}>
                      {district.name}
                    </option>
                  ))}
                </Form.Select>
              </div>
              {districtError && <p style={{color: '#e84e4e', marginTop:'2px'}}>
                {districtError}
                </p>
                }
            </div>

            <div className="single w-100">
              <label>UC Name *</label>
              <div className="filter-by-div">
                <Form.Control
                  type="text"
                  maxLength={10}
                  placeholder="Enter UC name"
                  value={ucName}
                  onChange={(e) => setUcName(e.target.value)}
                  className="filter"
                />
              </div>
               {ucError && <p style={{color: '#e84e4e', marginTop:'2px'}}>
                {ucError}
                </p>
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
              onClick={handleCloseUc}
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

export default AddUc;
