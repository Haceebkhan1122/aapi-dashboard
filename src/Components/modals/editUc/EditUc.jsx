import { Col, Form, Modal } from "react-bootstrap";
import { useState, useEffect } from "react";
import { toast } from "react-toastify";
import "./EditUc.scss";
import API from "../../../services/httpService";
import EditMohallaEntry from "../addUc/editMohallaEntry/EditMohallaEntry";
import { ConsoleSqlOutlined } from "@ant-design/icons";

const EditUc = ({
  handleCloseEditUc,
  setEditUc,
  editUc,
  ucData,
  districtListings,
  setEditMohallaEntry,
  handleCloseMohallaEntry,
  editMohallaEntry,
  getAllUcs,
  DeleteMohallaFunc,
}) => {
  const [selectedDistrict, setSelectedDistrict] = useState("");
  const [mohallaData, setMohallaData] = useState("");
 const [ucName, setUcName] = useState("");

useEffect(() => {
  if (ucData?.name) {
    setUcName(ucData.name);
  }
}, [ucData]);

  const confirmEdit = (data) => {
    setMohallaData(data);
    setEditUc(false);
    setEditMohallaEntry(true);
  };

  useEffect(() => {
    if (ucData?.district) {
      const district = districtListings?.find(
        (item) => item.name === ucData.district,
      );
      setSelectedDistrict(district?.id || "");
    }
  }, [ucData, districtListings]);

  const updateUc = async () => {
    const payload = {
    districtId: selectedDistrict,
    ucId: ucData?.id,
    name: ucName || ucData?.name
    }
    try {
      const res = await API.put(`/admin/uc/updateUc`,payload)
      if(res?.status){
        getAllUcs(); 
        setEditUc(false);
      }
    } catch (error) {
      console.log(error)
    }
  }

  const handleSubmit = (e) => {
  e.preventDefault();   
  updateUc();
};

  return (
    <>
      <Modal
        show={editUc}
        onHide={handleCloseEditUc}
        centered
        className="ucEditModalWholeContainer"
      >
        <Modal.Header closeButton className="titleUcModal">
          <Modal.Title>Edit UC</Modal.Title>
        </Modal.Header>
        <Modal.Body className="scrollable UcModal">
          <Form onSubmit={handleSubmit}>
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
              </div>
            </div>

            <div className="borderButton">
              <hr />
            </div>

            {ucData?.mohallas?.length > 0 ? (
              <>
                <div className="mohallaContainer">
                  <h3>Mohallas</h3>
                  <div className="mohallaBox">
                    <div className="mohallaTitles">
                      <h5>Name</h5>
                      <h5>Action</h5>
                    </div>

                    {ucData.mohallas?.map((mohalla) => (
                      <div className="mohallaData" key={mohalla.id}>
                        <div className="testBorder">
                          <div className="dataContainer">
                            <h6>{mohalla.name}</h6>
                            <div className="actionIcons">
                              <button
                                onClick={() => confirmEdit(mohalla)}
                                type="button"
                                className="editIcon"
                              />
                              <button onClick={(e) => DeleteMohallaFunc(e, mohalla?.id)} className="deleteIcon" />
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </>
            ) : (
              <div className="text-center mt-4">
                <p>No added Mohalla</p>
              </div>
            )}

            {/* ---------- Buttons ---------- */}
            <div className="button-wrapper">
              {/* <button
              type="button"
              className="cancelButton"
              onClick={handleCloseUc}
            >
              Cancel
            </button> */}
              <button type="submit" className="saveButton">
                Save
              </button>
            </div>
          </Form>
        </Modal.Body>
      </Modal>
      <EditMohallaEntry
        getAllUcs={getAllUcs}
        ucData={ucData}
        mohallaData={mohallaData}
        handleCloseMohallaEntry={handleCloseMohallaEntry}
        editMohallaEntry={editMohallaEntry}
      />
    </>
  );
};

export default EditUc;
