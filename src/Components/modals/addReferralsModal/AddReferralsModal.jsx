// AddReferralsModal.jsx
import { Form, Modal } from "react-bootstrap";
import { useState, useEffect, useCallback, useRef  } from "react";
import { toast } from "react-toastify";
import { addPatientReferralAPI } from "../../../apis/referrals/referrals.api";
import "./addReferralsModal.scss";

const MultiSelect = ({ name, options = [], value = [], onChange, placeholder = "Select..." }) => {
  const [open, setOpen] = useState(false);
  const wrapperRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(e) {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const toggleOption = (optValue) => {
    const exists = value.includes(optValue);
    const next = exists ? value.filter((v) => v !== optValue) : [...value, optValue];
    onChange && onChange(next);
  };

  const displayText =
    value && value.length
      ? options
          .filter((o) => value.includes(o.name ?? o.value ?? o))
          .map((o) => o.name ?? o.label ?? o)
          .join(", ")
      : placeholder;

  return (
    <div className="custom-multiselect" ref={wrapperRef}>
      <button
        type="button"
        className="multiselect-toggle"
        onClick={() => setOpen((s) => !s)}
        aria-haspopup="listbox"
        aria-expanded={open}
      >
        <span className="multiselect-label">{displayText}</span>
        <span className="caret">{open ? "▲" : "▼"}</span>
      </button>

      {open && (
        <div className="multiselect-dropdown" role="listbox" aria-multiselectable="true">
          <ul className="multiselect-options">
            {options.map((item) => {
              const optValue = item.name ?? item.value ?? item;
              const optLabel = item.name ?? item.label ?? item;
              const isChecked = value.includes(optValue);
              return (
                <li key={item.id ?? optValue} className="multiselect-option">
                  <label>
                    <input
                      type="checkbox"
                      checked={isChecked}
                      onChange={() => toggleOption(optValue)}
                    />
                    <span className="option-label">{optLabel}</span>
                  </label>
                </li>
              );
            })}
            {options.length === 0 && <li className="multiselect-option">No options</li>}
          </ul>
        </div>
      )}
    </div>
  );
};



const AddReferralsModal = ({
  showUpsertAapiModal,
  handleCloseUpsertAapiModal,
  searchText,
  setSearchText,
  serviceList = [],
  selectedPatient = null,
  fetchRehbars,
}) => {
  const [loading, setLoading] = useState(false);
  const [referralForm, setReferralForm] = useState({
    patient_id: "",
    family_id: "",
    clinic_visit_date: "",
    services: [],
    clinic_id: "",
    clinic_refferal_id: "",
    refer_id: "",
    rahbar_id: "",
    notes: "",
  });

  // Prefill from selectedPatient when it changes or when modal opens
  useEffect(() => {
    if (selectedPatient && showUpsertAapiModal) {
      setReferralForm((prev) => ({
        ...prev,
        patient_id: selectedPatient.id ?? prev.patient_id,
        family_id: selectedPatient.family_id ?? prev.family_id,
        clinic_visit_date: selectedPatient.clinic_visit_date ?? prev.clinic_visit_date ?? "",
        clinic_id: selectedPatient.clinic_id ?? prev.clinic_id,
        clinic_refferal_id: selectedPatient.clinic_refferal_id ?? prev.clinic_refferal_id,
        refer_id: selectedPatient.refer_id ?? prev.refer_id,
        rahbar_id:
          selectedPatient.rahbar_id === null || selectedPatient.rahbar_id === undefined
            ? ""
            : String(selectedPatient.rahbar_id),
        notes: prev.notes,
        services:
          typeof selectedPatient.services === "string" && selectedPatient.services.length
            ? selectedPatient.services.split(",").map((s) => s.trim())
            : prev.services,
      }));
      // setSearchText(selectedPatient.id ?? searchText);
    } else if (!showUpsertAapiModal) {
      setReferralForm({
        patient_id: "",
        family_id: "",
        clinic_visit_date: "",
        services: [],
        clinic_id: "",
        clinic_refferal_id: "",
        refer_id: "",
        rahbar_id: "",
        notes: "",
      });
      setSearchText("")
    }
  }, [selectedPatient, showUpsertAapiModal]);

  // Generic change handler supporting multi-select
  const handleChange = useCallback((e) => {
    const { name, value, type, options } = e.target;
    if (type === "select-multiple") {
      const selected = Array.from(options).filter((o) => o.selected).map((o) => o.value);
      setReferralForm((p) => ({ ...p, [name]: selected }));
    } else {
      setReferralForm((p) => ({ ...p, [name]: value }));
    }
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      // normalize payload exactly as required by backend
      const payload = {
        patient_id: referralForm.patient_id,
        family_id: referralForm.family_id,
        clinic_visit_date: referralForm.clinic_visit_date || null,
        services: Array.isArray(referralForm.services) ? referralForm.services.join(",") : referralForm.services,
        clinic_id: referralForm.clinic_id,
        clinic_refferal_id: referralForm.clinic_refferal_id,
        refer_id: referralForm.refer_id,
        rahbar_id: referralForm.rahbar_id === "" ? null : referralForm.rahbar_id,
        notes: referralForm.notes === "" ? null : referralForm.notes,
      };

      const response = await addPatientReferralAPI(payload);

      if (response?.status === true) {
        toast.success(response?.data || "Added Successfully");
        handleCloseUpsertAapiModal();
        fetchRehbars();
      } else {
        // show server returned message if any
        const message = response?.responseMessage ?? "Something went wrong";
        toast.error(message);
      }
    } catch (err) {
      console.error(err);
      toast.error("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  const today = new Date();
const maxDate = today.toISOString().split("T")[0];

const past90Days = new Date();
past90Days.setDate(today.getDate() - 90);
const minDate = past90Days.toISOString().split("T")[0];

  return (
    <Modal
      show={showUpsertAapiModal}
      onHide={handleCloseUpsertAapiModal}
      centered
      className="UpsertAapiModal addReferral"
    >
      <Modal.Header closeButton>
        <Modal.Title>Add Referral</Modal.Title>
      </Modal.Header>

      <Modal.Body className="scrollable">
        <Form onSubmit={handleSubmit}>
          {/* Search bar remains as before (you asked not to change search) */}
          <div className="single customInp w-100 mt-3">
            <label>Patient ID *</label>
            <div className="search__bar w-100">
              <input
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
                type="text"
                placeholder="Search by name, phone number or assigned rehbar"
                className="w-100"
              />
            </div>
          </div>

          <div className="d-flex justify-content-between align-items-center gap-2 mt-4">
            <div className="single customInp w-100">
              <label>
                Referred For: <span style={{ color: "#8799AC" }}>{selectedPatient?.refferred_for ?? "—"}</span>
              </label>
            </div>
          </div>

          <div className="d-flex justify-content-between align-items-center gap-2 mt-4">
            <div className="single customInp w-100">
              <label>Referred By</label>
              <input
                type="text"
                placeholder="Referred By"
                className="descrInpt w-100"
                name="refferred_by"
                readOnly
                value={selectedPatient?.refferred_by ?? "—"}
              />
            </div>

            <div className="single customInp w-100">
              <label>Clinic Location</label>
              <input
                type="text"
                placeholder="Location"
                className="descrInpt w-100"
                name="clinic_location"
                readOnly
                value={selectedPatient?.clinic_location ?? "—"}
              />
            </div>
          </div>

          <div className="d-flex justify-content-between align-items-center gap-2 mt-4">
            <div className="single customInp w-100">
              <label>Clinic visit Date*</label>
              <div className="filter-by-div">
                <Form.Control
                  type="date"
                  name="clinic_visit_date"
                  value={referralForm.clinic_visit_date}
                  onChange={handleChange}
                  min={minDate}
                  max={maxDate}
                />
              </div>
            </div>

            <div className="single customInp w-100">
              <label>Services Received</label>
             <div className="filter-by-div">
                <MultiSelect
                  name="services"
                  options={serviceList}
                  value={referralForm.services}
                  onChange={(selected) => setReferralForm((p) => ({ ...p, services: selected }))}
                  placeholder="Select services"
                />
              </div>
            </div>
          </div>

          <div className="button-wrapper">
            <button
              type="button"
              className="cancelButton"
              onClick={handleCloseUpsertAapiModal}
              disabled={loading}
            >
              Cancel
            </button>
            <button type="submit" className="saveButton" disabled={loading}>
              {loading ? "Saving..." : "Save"}
            </button>
          </div>
        </Form>
      </Modal.Body>
    </Modal>
  );
};

export default AddReferralsModal;
