import { Form, Modal } from "react-bootstrap";
import { useState, useEffect } from "react";
import "./upsertAapiModal.scss";
import {
  getRehbarListAPI,
  getClusterLeadListAPI,
  getAllDistrict,
  addAapiAPI,
  updateAapiAPI,
  getAapiDetailAPI,
} from "../../../apis/aapis/aapi.api";

const UpsertAapiModal = ({
  showUpsertAapiModal,
  handleCloseUpsertAapiModal,
  mode,
  selectedRow,
  setIndicationMessage,
  fetchAapis,
}) => {
  const [fullName, setFullName] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [district, setDistrict] = useState("");
  const [assignedRehbar, setAssignedRehbar] = useState("");
  const [assignedClusterLead, setAssignedClusterLead] = useState("");
  const [isActive, setIsActive] = useState(true);
  const [rehbarList, setRehbarList] = useState([]);
  const [clusterLeadList, setClusterLeadList] = useState([]);
  const [districtList, setDistrictList] = useState([]);
  const [loadingDropdowns, setLoadingDropdowns] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (showUpsertAapiModal && mode === "Add") {
      setFullName("");
      setPhoneNumber("");
      setDistrict("");
      setAssignedRehbar("");
      setAssignedClusterLead("");
      setIsActive(false);
    }
  }, [showUpsertAapiModal, mode]);

  useEffect(() => {
    if (!showUpsertAapiModal) return;

    setLoadingDropdowns(true);

    Promise.all([getRehbarListAPI(), getClusterLeadListAPI(), getAllDistrict()])
      .then(([rehbarRes, clusterRes, districtRes]) => {
        setRehbarList(rehbarRes?.data || []);
        setClusterLeadList(clusterRes?.data || []);
        setDistrictList(districtRes?.data || []);
      })
      .catch(() => {
        setIndicationMessage("Failed to load dropdown data");
      })
      .finally(() => setLoadingDropdowns(false));
  }, [showUpsertAapiModal]);

  useEffect(() => {
    if (!showUpsertAapiModal || mode !== "Update" || !selectedRow?.id) return;

    const fetchDetail = async () => {
      try {
        const res = await getAapiDetailAPI(selectedRow.id);
        const data = res?.data;

        setFullName(data?.name || "");
        setPhoneNumber(data?.phone || "");
        setDistrict(data?.district || "");
        setAssignedRehbar(data?.assignedRehbar || "");
        setAssignedClusterLead(data?.clusterLead || "");
        setIsActive(data?.status == 1);
      } catch (error) {
        setIndicationMessage("Failed to load Aapi details");
      }
    };

    fetchDetail();
  }, [showUpsertAapiModal, mode, selectedRow]);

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
        assignToRehbar: assignedRehbar,
        assignToClusterLead: assignedClusterLead,
        district_id: district,
        status: isActive ? 1 : 0,
        ...(mode === "Update" && { id: selectedRow?.id }),
      };
      // Uncomment and update API calls as needed
      if (mode === "Update") {
        const res = await updateAapiAPI(payload);
        setIndicationMessage(res.responseMessage);
        if (res.status == true) {
          handleCloseUpsertAapiModal();
          fetchAapis();
        }
      } else {
        const res = await addAapiAPI(payload);
        setIndicationMessage(res.responseMessage);
        if (res.status == true) {
          handleCloseUpsertAapiModal();
          fetchAapis();
        }
      }
    } catch (err) {
      setIndicationMessage("Something went wrong");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Modal
      show={showUpsertAapiModal}
      onHide={handleCloseUpsertAapiModal}
      centered
      className="UpsertAapiModal"
    >
      <Modal.Header closeButton>
        <Modal.Title>
          {mode === "Update" ? "Edit Aapi" : "Add Aapi"}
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
              onChange={(e) => {
                const value = e.target.value;
                if (/^[a-zA-Z\s]*$/.test(value)) {
                  setFullName(value);
                }
              }}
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
                  // sirf digits + max 11
                  if (/^\d{0,11}$/.test(value)) {
                    setPhoneNumber(value);
                  }
                }}
                inputMode="numeric"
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

          <div className="d-flex justify-content-between align-items-center gap-2 mt-4">
            <div className="single customInp w-100">
              <label>Assign to Rehbar*</label>
              <div className="filter-by-div">
                <Form.Select
                  className="filter"
                  value={assignedRehbar}
                  onChange={(e) => setAssignedRehbar(e.target.value)}
                  disabled={loadingDropdowns}
                >
                  <option value="" disabled>
                    {loadingDropdowns ? "Loading..." : "Select Rehbar"}
                  </option>
                  {rehbarList?.map((item) => (
                    <option key={item.id} value={item.id}>
                      {item.name}
                    </option>
                  ))}
                </Form.Select>
              </div>
            </div>
            <div className="single customInp w-100">
              <label>Assign to Cluster Lead*</label>
              <div className="filter-by-div">
                <Form.Select
                  className="filter"
                  value={assignedClusterLead}
                  onChange={(e) => setAssignedClusterLead(e.target.value)}
                  disabled={loadingDropdowns}
                >
                  <option value="" disabled>
                    {loadingDropdowns ? "Loading..." : "Select Cluster Lead"}
                  </option>
                  {clusterLeadList?.map((item) => (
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
              onClick={handleCloseUpsertAapiModal}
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

export default UpsertAapiModal;
