
import { API } from "../../services/httpService";

// ===== GET ALL (listing with filters & pagination) =====
export const getAllHouseHoldAPI = (params = {}) => {
  return API.get("/admin/household/list", { params });
};

export const exportHouseHoldAPI = (params = {}) => {
  return API.get("/admin/household/export", { params });
};

export const getHouseHoldDetailsAPI = (familyId, memberId) => {
  return API.get(`/admin/household/details/${familyId}/${memberId}`);
};