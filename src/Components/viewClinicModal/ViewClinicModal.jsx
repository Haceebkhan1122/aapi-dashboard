import { Form, Modal } from "react-bootstrap";
import { useState, useEffect } from "react";
import { toast } from "react-toastify";
import "./viewClinicModal.scss";
import API from "../../services/httpService";

const ViewClinicModal = ({
  showUpsertClinicModal,
  handleCloseUpsertClinicModal,
  mode,
  selectedRow,
  getAllClinics
}) => {
  const [allDistricts, setAllDistricts] = useState([]);
  const [allUCs, setAllUCs] = useState([]);
  const [allMohallas, setAllMohallas] = useState([]);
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
  });

  console.log("selectedRow", selectedRow);

  useEffect(() => {
    getAllDistricts();
  }, []);

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        clinicId: selectedRow?.id,
        ...clinicData,
        lat: clinicData.latitude,
        long: clinicData.longitude,
      };

      const response = await API.put("/admin/clinic/updateClinic", payload);
      if (response?.status) {
        toast.success("Clinic updated successfully");
        getAllClinics();
        handleCloseModal();
      } else {
        toast.error(response?.message || "Failed to update clinic");
      }
    } catch (error) {
      toast.error("Something went wrong");
    } 
  };

  const getAllDistricts = async () => {
    try {
      const response = await API.get("/admin/district/getAllDistricts");
      setAllDistricts(response?.status ? response.data : []);
    } catch (error) { console.log(error); }
  };

  const getAllUCs = async (val) => {
    try {
      const response = await API.get(`/admin/uc/getAllUcs?districtId=${val}`);
      setAllUCs(response?.status ? response.data : []);
    } catch (error) { console.log(error); }
  };

  const getAllMohallas = async (val) => {
    try {
      const response = await API.get(`/admin/mohalla/getAllMohallas?ucId=${val}`);
      setAllMohallas(response?.status ? response.data : []);
    } catch (error) { console.log(error); }
  };

  const handleDistrictChange = (e) => {
    const districtId = e.target.value;
    setClinicData({ ...clinicData, district_id: districtId, uc_id: "", mohalla_id: "" });
    clearError("district_id");
    getAllUCs(districtId);
  };

  const handleUCChange = (e) => {
    const ucId = e.target.value;
    setClinicData({ ...clinicData, uc_id: ucId, mohalla_id: "" });
    clearError("uc_id");
    getAllMohallas(ucId);
  };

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
    if (selectedRow?.id) {
      const fetchSingle = async () => {
        const res = await API.get(`/admin/clinic/updateClinic?clinicId=${selectedRow.id}`);
        if (res?.status) setEditItem(res.data);
      }
      fetchSingle();
    }
  }, [selectedRow]);

  useEffect(() => {
    if (editItem.district_id) {
      getAllUCs(editItem.district_id);
      if (editItem.uc_id) getAllMohallas(editItem.uc_id);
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
    setClinicData({ district_id: "", uc_id: "", mohalla_id: "", name: "", address: "", latitude: "", longitude: "", is_family_planning: 0 });
    setErrors({});
    setAllUCs([]);
    setAllMohallas([]);
    handleCloseUpsertClinicModal();
  };

  return (
    <Modal show={showUpsertClinicModal} onHide={handleCloseModal} centered className="UpsertClinicModal">
      <Modal.Header closeButton>
        <Modal.Title>{mode === "Update" ? "Edit Clinic" : "View Clinic"}</Modal.Title>
      </Modal.Header>

      <Modal.Body className="scrollable clinicsModal">
        {isLoading ? "Loading..." : (
          <Form onSubmit={handleUpdate}>
            <div className="d-flex gap-2 mt-4 clinicsModal">
              {/* District */}
              <div className="single customInp w-100 clinicsModal">
                <label>District *</label>
                <div className="filter-by-div clinicsModal">
                  <Form.Select className="filter clinicsModal" value={clinicData.district_id} onChange={handleDistrictChange}>
                    <option value="">Select District</option>
                    {allDistricts?.map((item) => (
                      <option key={item.id} value={item.id}>{item.name}</option>
                    ))}
                  </Form.Select>
                </div>
                {errors.district_id && <small className="text-danger">{errors.district_id}</small>}
              </div>
              {/* UC */}
              <div className="single customInp w-100 clinicsModal">
                <label>UC *</label>
                <div className="filter-by-div clinicsModal">
                  <Form.Select className="filter clinicsModal" value={clinicData.uc_id} onChange={handleUCChange}>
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
              {/* Mohalla */}
              <div className="single customInp w-100 clinicsModal">
                <label>Mohalla *</label>
                <div className="filter-by-div clinicsModal">
                  <Form.Select className="filter clinicsModal" value={clinicData.mohalla_id} onChange={(e) => { setClinicData({ ...clinicData, mohalla_id: e.target.value }); clearError("mohalla_id"); }}>
                    <option value="">Select Mohalla</option>
                    {allMohallas?.map((item) => (
                      <option key={item.id} value={item.id}>{item.name}</option>
                    ))}
                  </Form.Select>
                </div>
                {errors.mohalla_id && <small className="text-danger">{errors.mohalla_id}</small>}
              </div>
              {/* GPS */}
              <div className="single customInp w-100 clinicsModal">
                <label>GPS *</label>
                <div className="d-flex gap-2 clinicsModal">
                  <input type="text" placeholder="Lat" className="descrInpt w-50 clinicsModal" value={clinicData.latitude} onChange={(e) => setClinicData({ ...clinicData, latitude: e.target.value })} />
                  <input type="text" placeholder="Long" className="descrInpt w-50 clinicsModal" value={clinicData.longitude} onChange={(e) => setClinicData({ ...clinicData, longitude: e.target.value })} />
                </div>
              </div>
            </div>

            {/* Clinic Name */}
            <div className="single customInp mt-4 clinicsModal">
              <label>Clinic Name *</label>
              <input type="text" placeholder="Abbas Clinic" className="descrInpt w-100 clinicsModal" value={clinicData.name} onChange={(e) => { setClinicData({ ...clinicData, name: e.target.value }); clearError("name"); }} />
              {errors.name && <small className="text-danger">{errors.name}</small>}
            </div>

            {/* Address */}
            <div className="single customInp mt-4 clinicsModal">
              <label>Address *</label>
              <input type="text" placeholder="Enter Address" className="descrInpt w-100 clinicsModal" value={clinicData.address} onChange={(e) => { setClinicData({ ...clinicData, address: e.target.value }); clearError("address"); }} />
              {errors.address && <small className="text-danger">{errors.address}</small>}
            </div>

            {/* Checkbox */}
            {/* <div className="checkboxGrid clinicsModal mt-4">
              <label className="checkboxItem clinicsModal">
                <input type="checkbox" checked={clinicData.is_family_planning === 1} onChange={(e) => setClinicData({ ...clinicData, is_family_planning: e.target.checked ? 1 : 0 })} />
                <span></span>
                <p className="m-0 label-text">Family Planning</p>
              </label>
            </div> */}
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
              <button type="button" className="cancelButton clinicsModal" onClick={handleCloseModal}>CANCEL</button>
              <button type="submit" className="saveButton clinicsModal">SAVE</button>
            </div>
          </Form>
        )}
      </Modal.Body>
    </Modal>
  );
};

export default ViewClinicModal;