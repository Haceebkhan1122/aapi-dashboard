import { Col, Form, Modal } from "react-bootstrap";
import { useState, useEffect } from "react";
import { toast } from "react-toastify";
import "./addDistrictModal.scss";
import API from "../../../services/httpService";

const AddDistrictModal = ({districtPop,handleDistrictMohalla,getDistrictDetails}) => {
    
  const [isLoading, setIsLoading] = useState(false);
  const [districtName, setDistrictName] = useState('');
  const [errorState, setErrorState] = useState('');

   const handleName = (e) => {
    setErrorState('')
     setDistrictName(e.target.value);
   }
  
     const handleDistrict = async (e) => {
    e.preventDefault();

    if (!districtName.trim()) {
      setErrorState('District name is required')
      return;
    }

    setIsLoading(true);
    try {

      const response = await API.post("/admin/district/addDistrict", {
        name: districtName.trim(),
      });
      if(response?.status){
        getDistrictDetails()
        handleDistrictMohalla();
        setDistrictName(""); 
      }
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Modal
      show={districtPop}
      onHide={handleDistrictMohalla}
      centered
      className="ucModalWholeContainer"
    >
      <Modal.Header closeButton className="titleUcModal">
        <Modal.Title>
         Add UC
        </Modal.Title>
      </Modal.Header>
      <Modal.Body className="scrollable disrtictModal">
        <Form onSubmit={handleDistrict}>
              <div className="d-flex mt-4 ">
                <div className="single w-100 ">
              <label>District Name *</label>
              <div className="filter-by-div ">
                <input maxLength={25} onChange={handleName} className="districtInput"/>
              </div>
              {errorState &&
                <p style={{color: '#e84e4e', marginTop:'2px'}}>{errorState}</p>
                }
            </div>
          </div>
          <div className="borderButton">
            <hr/>
          </div>

          {/* ---------- Buttons ---------- */}
          <div className="button-wrapper">
            <button
              type="button"
              className="cancelButton"
              onClick={handleDistrictMohalla}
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

export default AddDistrictModal;
