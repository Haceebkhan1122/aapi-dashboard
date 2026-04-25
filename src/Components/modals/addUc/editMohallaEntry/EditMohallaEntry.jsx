import { Col, Form, Modal } from "react-bootstrap";
import { useState, useEffect } from "react";
import { toast } from "react-toastify";
import "./EditMohallaEntry.scss";
import API from "../../../../services/httpService";

const EditMohallaEntry = ({
  editMohallaEntry,
  handleCloseMohallaEntry,
  mohallaData,
  ucData,
  getAllUcs,
}) => {
  const [mohallaName, setMohallaName] = useState(mohallaData?.name);

  useEffect(() => {
  if (mohallaData?.name) {
    setMohallaName(mohallaData.name);
  }
}, [mohallaData]);


  const updateMohalla = async (e) => {
    e.preventDefault();
    const payload = {
      mohallaId: mohallaData?.id,
      ucId: mohallaData?.uc_id,
      name: mohallaName,
    };
    try {
      const res = await API.put(`/admin/mohalla/updateMohalla`, payload);
      if(res?.status){
        handleCloseMohallaEntry()
        getAllUcs(); 
      }
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <Modal
      show={editMohallaEntry}
      onHide={handleCloseMohallaEntry}
      centered
      className="ucEditModalWholeContainer"
    >
      <Modal.Header closeButton className="titleUcModal">
        <Modal.Title>Add UC</Modal.Title>
      </Modal.Header>
      <Modal.Body className="scrollable UcModal">
        <Form onSubmit={updateMohalla}>
          <div className="d-flex gap-5 mt-4 ">
            <div className="single w-100">
              <label>UC*</label>
              <div className="filter-by-div">
                <Form.Control
                  type="text"
                  maxLength={10}
                  disabled
                  placeholder="Enter UC name"
                  value={ucData?.name}
                  className="filter"
                />
              </div>
            </div>

            <div className="single w-100 ">
              <label>Mohalla Name *</label>
              <div className="filter-by-div ">
                <Form.Control
                  type="text"
                  maxLength={25}
                  placeholder="Enter UC name"
                  value={mohallaName}
                  onChange={(e) => setMohallaName(e.target.value)}
                  className="filter"
                />
              </div>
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
              onClick={handleCloseMohallaEntry}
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

export default EditMohallaEntry;
