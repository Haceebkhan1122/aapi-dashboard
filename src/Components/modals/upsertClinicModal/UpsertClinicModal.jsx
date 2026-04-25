import { Form, Modal } from "react-bootstrap";
import { useState, useEffect } from "react";
import { toast } from "react-toastify";
import "./UpsertClinicModal.scss";
import API from "../../../services/httpService";

const UpsertClinicModal = ({
  showUpsertClinicModal,
  handleCloseUpsertClinicModal,
  mode,
  selectedRow,
  getAllClinics
}) => {
  const [allDistricts, setAllDistricts] = useState([]);
  const [allUCs, setAllUCs] = useState([]);
  const [allMohallas, setAllMohallas] = useState([]);
  const [family, setFamily] = useState(0)
  const [immun, setImmun] = useState(0)
  const [hyper, setHyper] = useState(0)
  const [diabeties, setDiabeties] = useState(0)
  const [isLoading, setisLoading] = useState(false);
  const [editItem, setEditItem] = useState({});
  const [errors, setErrors] = useState({});
  const [clinicData, setClinicData] = useState({
    district_id: "",
    uc_id: "",
    mohalla_id: "",
    name: "",
    address: "",
    latitude: "",
    longitude: "",
    is_family_planning: 0,
    is_hypertension: 0,
    is_diabetes: 0,
    is_immunization: 0,
  });

  useEffect(() => {
    getAllDistricts();
  }, []);

    const handleSubmit = async (e) => {
      e.preventDefault();
      let newErrors = {};
      if (!clinicData.district_id) newErrors.district_id = "District is required";
      if (!clinicData.uc_id) newErrors.uc_id = "UC is required";
      if (!clinicData.mohalla_id) newErrors.mohalla_id = "Mohalla is required";
      if (!clinicData.name) newErrors.name = "Clinic Name is required";
      if (!clinicData.address) newErrors.address = "Address is required";
      if (!clinicData.latitude) newErrors.latitude = "latitude is required";
      if (!clinicData.longitude) newErrors.longitude = "longitude is required";

      setErrors(newErrors);

      if (Object.keys(newErrors).length > 0) {
        return;
      }

      const formData = new FormData(e.target);
      formData.set(
        "is_family_planning",
        clinicData.is_family_planning ? 1 : 0
      );

      formData.set(
        "is_immunization",
        clinicData.is_immunization ? 1 : 0
      );

      formData.set(
        "is_hypertension",
        clinicData.is_hypertension ? 1 : 0
      );

      formData.set(
        "is_diabetes",
        clinicData.is_diabetes ? 1 : 0
      );
      try {
        const response = await API.post("/admin/clinic/addClinic", formData);
        if (response?.status) {
          getAllClinics();
          setTimeout(() => {
            // handleCloseUpsertClinicModal();
            handleCloseModal()
          }, 2000);
        } else {
          toast.error(response?.responseMessage);
        }
      } catch (err) {
        toast.error("Something went wrong");
      } finally {
        setisLoading(false);
      }
    };

    const handleUpdate = async (e) => {
      e.preventDefault();

      const isAnyServiceSelected =
        clinicData.is_family_planning ||
        clinicData.is_immunization ||
        clinicData.is_hypertension ||
        clinicData.is_diabetes;

      if (!isAnyServiceSelected) {
        toast.error("Please select at least one service (e.g., Family Planning, Diabetes, etc.)");
        return; 
      }

      try {
        setisLoading(true);
        const payload = {
          clinicId: selectedRow?.id,
          name: clinicData.name,
          districtId: clinicData.district_id,
          ucId: clinicData.uc_id,
          mohallaId: clinicData.mohalla_id,
          lat: clinicData.latitude,
          long: clinicData.longitude,
          address: clinicData.address,
          is_family_planning: clinicData.is_family_planning,
          is_immunization: clinicData.is_immunization,
          is_hypertension: clinicData.is_hypertension,
          is_diabetes: clinicData.is_diabetes,  
        };

        const response = await API.put("/admin/clinic/updateClinic", payload);

        if (response?.status) {
          toast.success("Clinic updated successfully");
          setClinicData({});
          getAllClinics();
          handleCloseUpsertClinicModal();
        } else {
          toast.error(response?.message || "Failed to update clinic");
        }

      } catch (error) {
        console.log(error);
        toast.error("Something went wrong");
      } finally {
        setisLoading(false);
      }
    };


  const getAllDistricts = async () => {
    try {
      const response = await API.get("/admin/district/getAllDistricts");
      if (response?.status) {
        setAllDistricts(response?.data);
      } else {
        setAllDistricts([]);
      }
    } catch (error) {
      setAllDistricts([]);
      console.log("error", error);
    }
  }

  const getAllUCs = async (val) => {
    try {
      const response = await API.get(`/admin/uc/getAllUcs?districtId=${val}`);
      if (response?.status) { 
        setAllUCs(response?.data);
      } else {
        setAllUCs([]);
      }
    } catch (error) {
      setAllUCs([]);
      console.log("error", error);
    }
  }

  const getAllMohallas = async (val) => {
    try {
      const response = await API.get(`/admin/mohalla/getAllMohallas?ucId=${val}`);
      if (response?.status) {
        setAllMohallas(response?.data);
      } else {
        setAllMohallas([]);
      }
    } catch (error) {
      setAllMohallas([]);
      console.log("error", error);
    }
  }

  const handleDistrictChange = (e) => {
    const districtId = e.target.value;
    setClinicData({ ...clinicData, district_id: districtId, uc_id: "", mohalla_id: "" });
    clearError("district_id"); 
    getAllUCs(districtId);
  };

  const handleUCChange = (e) => {
    const ucId = e.target.value;
    setClinicData({ ...clinicData, uc_id: ucId, mohalla_id: "" }); 
    clearError("uc_id"); // Error hatao
    getAllMohallas(ucId); 
  };


  const handleCheck = (e, type) => {
    const { value, checked } = e.target;
    if (type == 1) checked ? setFamily(1) : setFamily(0)
    if (type == 2) checked ? setImmun(1) : setImmun(0)
    if (type == 3) checked ? setHyper(1) : setHyper(0)
    if (type == 4) checked ? setDiabeties(1) : setDiabeties(0)
  }

  const getSingleClinic = async (val) => {
    try {
      const response = await API.get(`/admin/clinic/updateClinic?clinicId=${selectedRow?.id}`);
      if (response?.status) {
        setEditItem(response?.data);
      } else {
        setEditItem([]);
      }
    } catch (error) {
      setEditItem([]);
      console.log("error", error);
    }
  }

  useEffect(() => {
    if (selectedRow?.id && mode === "Update") {
      getSingleClinic();
    }
  }, [selectedRow]);

  const clearError = (fieldName) => {
    if (errors[fieldName]) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[fieldName];
        return newErrors;
      });
    }
  };

  useEffect(() => {
    if (editItem) {
      if (editItem.district_id) {
        getAllUCs(editItem.district_id);
      }
      if (editItem.uc_id) {
        getAllMohallas(editItem.uc_id);
      }
      setClinicData({
        district_id: editItem.district_id || "",
        uc_id: editItem.uc_id || "",
        mohalla_id: editItem.mohalla_id || "",
        name: editItem.name || "",
        address: editItem.address || "",
        latitude: editItem.latitude || "",
        longitude: editItem.longitude || "",
        is_family_planning: editItem.is_family_planning,
        is_hypertension: editItem.is_hypertension,
        is_diabetes: editItem.is_diabetes,
        is_immunization: editItem.is_immunization,
      });
    }
  }, [editItem]);


  const handleCloseModal = () => {
    handleCloseUpsertClinicModal();
    setClinicData({
      district_id: "",
      uc_id: "",
      mohalla_id: "",
      name: "",
      address: "",
      latitude: "",
      longitude: "",
      is_family_planning: 0,
      is_hypertension: 0,
      is_diabetes: 0,
      is_immunization: 0,
    });
    setErrors({})
    setAllUCs([]);
    setAllMohallas([]);
  };

  return (
    <>
      {isLoading ? "Loading..."
        :
        <Modal
          show={showUpsertClinicModal}
          onHide={handleCloseModal} 
          centered
          className="UpsertClinicModal"
        >
          <Modal.Header closeButton>
            <Modal.Title>{mode === "Update" ? "Edit Clinic" : "Add Clinic"}</Modal.Title>
          </Modal.Header>

          <Modal.Body className="scrollable clinicsModal">
            <Form onSubmit={mode === "Update" ? (e) => handleUpdate(e, clinicData) : (e) => handleSubmit(e, clinicData)}>
              <div className="d-flex gap-2 mt-4 clinicsModal">
                <div className="single customInp w-100 clinicsModal">
                  <label>District *</label>
                  <div className="filter-by-div clinicsModal">
                    <Form.Select
                      className="filter clinicsModal"
                      name="districtId"
                      value={clinicData.district_id}
                      onChange={handleDistrictChange}
                    >
                      <option value="">Select District</option>
                      {allDistricts?.map((item) => (
                        <option key={item.id} value={item.id}>{item.name}</option>
                      ))}
                    </Form.Select>
                  </div>
                    {errors.district_id && <small className="text-danger">{errors.district_id}</small>}
                </div>
                <div className="single customInp w-100 clinicsModal">
                  <label>UC *</label> 
                  <div className="filter-by-div clinicsModal">
                    <Form.Select
                      className="filter clinicsModal"
                      name="ucId"
                      value={clinicData.uc_id}
                      onChange={handleUCChange}
                    >
                      <option value="">Select UC</option>
                      {allUCs?.map((item) => (
                        <option key={item.id} value={item.id}>{item.name}</option>
                      ))}
                    </Form.Select>
                  </div>
                    {errors.uc_id && <small className="text-danger">{errors.uc_id}</small>}
                </div>
              </div>
              <div className="d-flex gap-2 mt-4 clinicsModal">
                <div className="single customInp w-100 clinicsModal">
                  <label>Mohalla *</label>
                  <div className="filter-by-div clinicsModal">
                    <Form.Select
                      className="filter clinicsModal"
                      name="mohallaId"
                      value={clinicData.mohalla_id}
                      onChange={(e) => {
                        setClinicData({ ...clinicData, mohalla_id: e.target.value });
                        clearError("mohalla_id");
                      }}
                    >
                      <option value="">Select Mohalla</option>
                      {allMohallas?.map((item) => (
                        <option key={item.id} value={item.id}>{item.name}</option>
                      ))}
                    </Form.Select>
                  </div>
                    {errors.mohalla_id && <small className="text-danger">{errors.mohalla_id}</small>}
                </div>
                <div className="single customInp w-100 clinicsModal">
                  <label>GPS</label>
                  <div className="d-flex gap-2 clinicsModal">
                    <div className="d-block">
                      <input
                      type="text"
                      placeholder="Lat"
                      className="descrInpt w-100 clinicsModal"
                      name="lat"
                      value={clinicData.latitude}
                      onChange={(e) => setClinicData({ ...clinicData, latitude: e.target.value })}
                    />
                    {errors.latitude && <small className="text-danger">{errors.latitude}</small>}
                    </div>
                    
                    <div className="d-block">
                      <input
                      type="text"
                      placeholder="Long"
                      className="descrInpt w-100 clinicsModal"
                      name="long"
                      value={clinicData.longitude}
                      onChange={(e) => setClinicData({ ...clinicData, longitude: e.target.value })}
                    />
                    {errors.longitude && <small className="text-danger">{errors.longitude}</small>}
                    </div>
                  </div>
                </div>
              </div>
              <div className="single customInp mt-4 clinicsModal">
                <label>Clinic Name *</label>
                <input
                  type="text"
                  placeholder="Enter Clinic Name"
                  className="descrInpt w-100 clinicsModal"
                  name="name"
                  value={clinicData.name}
                  onChange={(e) => {
                    setClinicData({ ...clinicData, name: e.target.value });
                    clearError("name");
                  }}
                />
                {errors.name && <small className="text-danger">{errors.name}</small>}
              </div>
              <div className="single customInp mt-4 clinicsModal">
                <label>Address *</label>
                <input
                  type="text"
                  placeholder="Enter Address"
                  className="descrInpt w-100 clinicsModal"
                  name="address"
                  maxLength={500}
                  value={clinicData.address}
                  onChange={(e) => {
                    setClinicData({ ...clinicData, address: e.target.value });
                    clearError("address");
                  }}
                />
                {errors.address && <small className="text-danger">{errors.address}</small>}
              </div>
              <div className="checkboxGrid clinicsModal mt-4">
                <label className="checkboxItem clinicsModal">
                  <input
                    type="checkbox"
                    checked={clinicData.is_family_planning === 1}
                    onChange={(e) =>
                      setClinicData({
                        ...clinicData,
                        is_family_planning: e.target.checked ? 1 : 0,
                      })
                    }
                  />
                  <span></span>
                  <p className="m-0 label-text">Family Planning</p>
                </label>

                <label className="checkboxItem clinicsModal">
                  <input
                    type="checkbox"
                    checked={clinicData.is_hypertension === 1}
                    onChange={(e) =>
                      setClinicData({
                        ...clinicData,
                        is_hypertension: e.target.checked ? 1 : 0,
                      })
                    }
                  />
                  <span></span>
                  <p className="m-0 label-text">Hypertension</p>
                </label>

                <label className="checkboxItem clinicsModal">
                  <input
                    type="checkbox"
                    checked={clinicData.is_diabetes === 1}
                    onChange={(e) =>
                      setClinicData({
                        ...clinicData,
                        is_diabetes: e.target.checked ? 1 : 0,
                      })
                    }
                  />
                  <span></span>
                  <p className="m-0 label-text">Diabetes</p>
                </label>

                <label className="checkboxItem clinicsModal">

                  <input
                    type="checkbox"
                    checked={clinicData.is_immunization === 1}
                    onChange={(e) =>
                      setClinicData({
                        ...clinicData,
                        is_immunization: e.target.checked ? 1 : 0,
                      })
                    }
                  />
                  <span></span>
                  <p className="m-0 label-text">Immunization</p>
                </label>
              </div>
              <div className="button-wrapper clinicsModal">
                <button
                  type="button"
                  className="cancelButton clinicsModal"
                  onClick={handleCloseUpsertClinicModal}
                >
                  Cancel
                </button>
                <button type="submit" className="saveButton clinicsModal">
                  {mode === "Update" ? "Update" : "Save"}
                </button>
              </div>
            </Form>
          </Modal.Body>
        </Modal>
      }
    </>
  );
};

export default UpsertClinicModal;
