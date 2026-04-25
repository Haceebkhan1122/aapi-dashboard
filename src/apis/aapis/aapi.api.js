// src/apis/aapi.api.js
import { API } from "../../services/httpService";

// ===== GET APIs =====
export const getRehbarListAPI = () => {
  return API.get("/admin/rehbar/getRehbarList");
};

export const getClusterLeadListAPI = () => {
  return API.get("/admin/clusterlead/getClusterLeadList");
};

export const getAllDistrict = () => {
  return API.get("/admin/district/getAllDistricts");
};

// ===== POST API =====
export const addAapiAPI = (payload) => {
  return API.post("/admin/appi/addAppi", payload);
};

// ===== PUT API =====
export const updateAapiAPI = (payload) => {
  return API.put(`/admin/appi/updateAppi`, payload);
};

// ===== GET ALL (listing with filters & pagination) =====
export const getAllAapiAPI = (params = {}) => {
  return API.get("/admin/appi/getAllAppi", { params });
};

// ===== GET DETAIL (single appi) =====
export const getAapiDetailAPI = (appiId) => {
  return API.get("/admin/appi/getAppiDetail", {
    params: { appi_id: appiId },
  });
};