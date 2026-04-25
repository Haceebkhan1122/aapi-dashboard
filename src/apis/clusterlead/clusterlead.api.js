// src/apis/clusterlead/clusterlead.api.js
import { API } from "../../services/httpService";

// ===== POST API =====
export const addClusterLeadAPI = (payload) => {
  return API.post("/admin/clusterlead/addClusterLead", payload);
};

// ===== PUT API =====
export const updateClusterLeadAPI = (payload) => {
  return API.put(`/admin/clusterlead/updateClusterLead`, payload);
};

// ===== GET ALL (listing with filters & pagination) =====
export const getAllClusterLeadAPI = (params = {}) => {
  return API.get("/admin/clusterlead/getAllClusterLead", { params });
};

// ===== GET DETAIL (single ClusterLead) =====
export const getClusterLeadDetailAPI = (ClusterLeadId) => {
  return API.get("/admin/clusterlead/getClusterLeadData", {
    params: { clusterLeadId: ClusterLeadId },
  });
};

// ===== GET DETAIL (alternative endpoint) =====
export const getClusterLeadViewDetailAPI = (clusterLeadId) => {
  return API.get("/admin/clusterlead/getClusterLeadDetails", {
    params: { clusterLeadId: clusterLeadId },
  });
};
