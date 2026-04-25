import React, { useState, useEffect } from "react";
import { Modal } from "react-bootstrap";
import "./reportDetailsModal.scss";
import { getClusterLeadViewDetailAPI } from "../../../apis/clusterlead/clusterlead.api";

const ReportDetailsModal = ({ show, onHide, selectedRow }) => {
  const [loading, setLoading] = useState(false);
  const [detail, setDetail] = useState(null);
  const [assignedList, setAssignedList] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!show || !selectedRow?.id) {
      setDetail(null);
      setAssignedList([]);
      setError("");
      return;
    }

    let mounted = true;
    const fetchDetail = async () => {
      setLoading(true);
      setError("");
      try {
        const res = await getClusterLeadViewDetailAPI(selectedRow.id);
        const data = res?.data ?? null;

        if (!mounted) return;
        setDetail(data || null);
        setAssignedList(
          Array.isArray(data?.assignedAppisAndRehbars) ? data.assignedAppisAndRehbars : [],
        );
      } catch (err) {
        console.error("getClusterLeadViewDetailAPI error", err);
        if (mounted)
          setError(err?.response?.data?.message || "Failed to load details");
      } finally {
        if (mounted) setLoading(false);
      }
    };

    fetchDetail();

    return () => {
      mounted = false;
    };
  }, [show, selectedRow]);

  return (
    <Modal
      show={show}
      onHide={onHide}
      centered
      dialogClassName="reportDetailsModal"
    >
      {/* Header */}
      <Modal.Header closeButton>
        <Modal.Title>{detail?.name || "-"}</Modal.Title>
      </Modal.Header>

      {/* Body */}
      <Modal.Body className="scrollable">
        {/* Top Info */}
        <div className="rdm__info">
          <div className="rdm__info-col">
            <div className="rdm__info-item">
              <span className="label">Contact Phone:</span>
              <span className="value">{detail?.phone || "-"}</span>
            </div>

            <div className="rdm__info-item">
              <span className="label">City:</span>
              <span className="value">karachi</span>
            </div>

            <div className="rdm__info-item">
              <span className="label">Assigned Rehbars:</span>
              <span className="value">
                {detail?.assignedRehbarsCount}
              </span>
            </div>
          </div>
        </div>

        <div className="rdm__info">
          <div className="rdm__info-col">
            <div className="rdm__info-item">
              <span className="label">Date Registered:</span>
              <span className="value">{detail?.added_on || "-"}</span>
            </div>
            <div className="rdm__info-item">
              <span className="label">Status:</span>
              <span className="value">{detail?.status || "-"}</span>
            </div>

            <div className="rdm__info-item">
              <span className="label">Assigned Aapis:</span>
              <span className="value">{detail?.assignedAppisCount}</span>
            </div>

          </div>
        </div>

        {/* Table Card */}
        <div className="rdm__card">
          <div className="rdm__card-title">Assigned Aapis & Rehbars</div>

          <table className="rdm__table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Rehbar Name</th>
                <th>Contact</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {loading ? (
                <tr>
                  <td colSpan={4} className="text-center">
                    Loading...
                  </td>
                </tr>
              ) : assignedList?.length ? (
                assignedList?.map((a, idx) => (
                  <tr key={idx}>
                    <td>{a.name || "-"}</td>
                    <td>{a.rehbarName || "-"}</td>
                    <td>{a.phone || "-"}</td>
                    <td>
                      <span
                        className={`statusBadge ${(a.status ?? "") === "Active" ? "active" : "inactive"}`}
                      >
                        {a.status ?? "-"}
                      </span>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={4} className="text-center">
                    No assigned records
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </Modal.Body>
    </Modal>
  );
};

export default ReportDetailsModal;
