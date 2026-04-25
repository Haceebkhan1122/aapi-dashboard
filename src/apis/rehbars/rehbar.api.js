// src/apis/rehbars/rehbar.api.js
import { API } from "../../services/httpService";

// ===== POST API =====
export const addRehbarAPI = (payload) => {
  return API.post("/admin/rehbar/addRehbar", payload);
};

// ===== PUT API =====
export const updateRehbarAPI = (payload) => {
  return API.put(`/admin/rehbar/updateRehbar`, payload);
};

// ===== GET ALL (listing with filters & pagination) =====
export const getAllRehbarAPI = (params = {}) => {
  return API.get("/admin/rehbar/getAllRehbar", { params });
};

// ===== GET DETAIL (single rehbar) =====
export const getRehbarDetailAPI = (rehbarId) => {
  return API.get("/admin/rehbar/getRehbarData", {
    params: { rehbar_id: rehbarId },
  });
};

// ===== GET DETAIL (alternative endpoint) =====
export const getRehbarViewDetailAPI = (rehbarId) => {
  return API.get("/admin/rehbar/getRehbarDetail", {
    params: { rehbar_id: rehbarId },
  });
};