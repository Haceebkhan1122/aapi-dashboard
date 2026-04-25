import { Form, Modal } from "react-bootstrap";
import { useState, useEffect } from "react";
import { toast } from "react-toastify";
import "./upsertClusterLeadModal.scss";
import {
  addClusterLeadAPI,
  updateClusterLeadAPI,
  getClusterLeadDetailAPI,
} from "../../../apis/clusterlead/clusterlead.api";
import { getAllDistrict } from "../../../apis/aapis/aapi.api";

const UpsertClusterLeadModal = ({
  showUpsertClusterLeadModal,
  handleCloseUpsertClusterLeadModal,
  onSuccess,
  mode,
  selectedRow,
  fetchClusterLeads,
  setIndicationMessage,
}) => {
  const [fullName, setFullName] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [district, setDistrict] = useState("");
  const [districtList, setDistrictList] = useState([]);
  const [loadingDropdowns, setLoadingDropdowns] = useState(false);
  const [isActive, setIsActive] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (showUpsertClusterLeadModal && mode === "Add") {
      setFullName("");
      setPhoneNumber("");
      setDistrict("");
      setIsActive(false);
    }
  }, [showUpsertClusterLeadModal, mode]);

  useEffect(() => {
    if (!showUpsertClusterLeadModal) return;

    setLoadingDropdowns(true);

    getAllDistrict()
      .then((districtRes) => {
        setDistrictList(districtRes?.data || []);
      })
      .catch(() => {
        setIndicationMessage("Failed to load district data");
      })
      .finally(() => setLoadingDropdowns(false));
  }, [showUpsertClusterLeadModal]);

  useEffect(() => {
    if (!showUpsertClusterLeadModal || mode !== "Update" || !selectedRow?.id)
      return;

    const fetchDetail = async () => {
      try {
        const res = await getClusterLeadDetailAPI(selectedRow.id);
        const data = res?.data;

        setFullName(data?.name || "");
        setPhoneNumber(data?.phone || "");
        setDistrict(data?.district || "");
        setIsActive(data?.status == 1);
      } catch (error) {
        setIndicationMessage("Failed to load Cluster Lead details");
      }
    };

    fetchDetail();
  }, [showUpsertClusterLeadModal, mode, selectedRow]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!fullName || !phoneNumber) {
      setIndicationMessage("All fields are required");
      return;
    }
    try {
      setIsSubmitting(true);
      const payload = {
        name: fullName,
        phone: phoneNumber,
        district_id: district,
        status: isActive ? 1 : 0,
        ...(mode === "Update" && { clusterLeadId: selectedRow?.id }),
      };
      if (mode === "Update") {
        const res = await updateClusterLeadAPI(payload);
        setIndicationMessage(res.responseMessage);
        if (res.status == true) {
          handleCloseUpsertClusterLeadModal();
          fetchClusterLeads();
        }
      } else {
        const res = await addClusterLeadAPI(payload);
        setIndicationMessage(res.responseMessage);
        if (res.status == true) {
          handleCloseUpsertClusterLeadModal();
          fetchClusterLeads();
        }
      }
      if (onSuccess) onSuccess();
    } catch (err) {
      toast.error("Something went wrong");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Modal
      show={showUpsertClusterLeadModal}
      onHide={handleCloseUpsertClusterLeadModal}
      centered
      className="UpsertClusterLeadModal"
    >
      <Modal.Header closeButton>
        <Modal.Title>
          {mode === "Update" ? "Edit Cluster Lead" : "Add Cluster Lead"}
        </Modal.Title>
      </Modal.Header>
      <Modal.Body className="scrollable">
        <Form onSubmit={handleSubmit}>
          <div className="single customInp mt-4">
            <label>Full Name*</label>
            <input
              type="text"
              placeholder="Enter Full Name"
              className="descrInpt w-100 descrInptInn"
              name="fullName"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
            />
          </div>

          <div className="d-flex justify-content-between align-items-center gap-2 mt-4">
            <div className="single customInp w-100">
              <label>Phone Number*</label>
              <input
                type="text"
                placeholder="Enter Phone Number"
                className="descrInpt w-100"
                name="phoneNumber"
                value={phoneNumber}
                onChange={(e) => {
                  const value = e.target.value;
                  // Allow only digits and max 11 characters
                  const regex = /^[0-9]{0,11}$/;
                  if (regex.test(value)) {
                    setPhoneNumber(value);
                  }
                }}
              />
            </div>
            <div className="single customInp w-100">
              <label>District</label>
              <div className="filter-by-div">
                <Form.Select
                  className="filter"
                  value={district}
                  onChange={(e) => setDistrict(e.target.value)}
                >
                  <option value="" disabled>
                    {loadingDropdowns ? "Loading..." : "Select District"}
                  </option>
                  {districtList?.map((item) => (
                    <option key={item.id} value={item.id}>
                      {item.name}
                    </option>
                  ))}
                </Form.Select>
              </div>
            </div>
          </div>

          <div className="checkboxWrapper mt-4">
            <div className="customTickCheck">
              <label>
                <input
                  type="checkbox"
                  checked={isActive}
                  onChange={(e) => setIsActive(e.target.checked)}
                />
                <span></span>
                <p className="m-0 markActive">Mark as active</p>
              </label>
            </div>
          </div>

          <div className="button-wrapper">
            <button
              type="button"
              className="cancelButton"
              onClick={handleCloseUpsertClusterLeadModal}
            >
              Cancel
            </button>
            <button
              type="button"
              className="saveButton"
              onClick={handleSubmit}
              disabled={isSubmitting}
            >
              {isSubmitting ? "Saving..." : "Save"}
            </button>
          </div>
        </Form>
      </Modal.Body>
    </Modal>
  );
};

export default UpsertClusterLeadModal;
