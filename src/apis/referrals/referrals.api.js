// src/apis/rehbars/rehbar.api.js
import { API } from "../../services/httpService";

// ===== POST API =====
export const addPatientReferralAPI = (payload) => {
  return API.post("/admin/referral/add", payload);
};

// ===== GET ALL (listing with filters & pagination) =====
export const getAllPatientListingAPI = (params = {}) => {
  return API.get("/admin/referral/listing", { params });
};

export const getAllReferralFilters = () => {
  return API.get("/admin/referral/get-referal-filters");
};

// ===== SEARCH PATIENT (for modal) =====
export const searchPatientAPI = (search = "") => {
  return API.get("/admin/referral/search-patient", { params: { search } });
};