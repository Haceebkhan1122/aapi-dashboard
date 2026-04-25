import { Modal } from "react-bootstrap";
import "./reportDetailsModal.scss";

const ReportDetailsModal = ({
  show,
  onHide,
  selectedRow,
  setFamilyProfileOpen,
  onOpenPatient,
}) => {
  const details = selectedRow?.raw;
  const tableData = details?.details;

  const handleOpenPatient = (memberId, familyId) => {
    if (typeof onOpenPatient === "function") {
      onOpenPatient(memberId, familyId);
    } else {
      setFamilyProfileOpen(true);
    }
  };
  return (
    <Modal
      show={show}
      onHide={onHide}
      centered
      dialogClassName="reportDetailsModal"
    >
      {/* Header */}
      <Modal.Header closeButton>
        <Modal.Title>
          {details?.household_head || "-"} / {details?.code || "-"}
        </Modal.Title>
      </Modal.Header>

      {/* Body */}
      <Modal.Body className="scrollable">
        {/* Top Info */}
        <div className="rdm__info">
          <div className="rdm__info-col">
            <div className="rdm__info-item">
              <span className="label">Head of Household:</span>
              <span className="value">{details?.household_head || "-"}</span>
            </div>

            <div className="rdm__info-item">
              <span className="label">Status:</span>
              <span className="value">{details?.status || "-"}</span>
            </div>

            <div className="rdm__info-item">
              <span className="label">Contact Phone:</span>
              <span className="value">{details?.phone || "-"}</span>
            </div>
          </div>
        </div>

        <div className="rdm__info">
          <div className="rdm__info-col">
            <div className="rdm__info-item">
              <span className="label">Total Family Members:</span>
              <span className="value">{details?.members_count}</span>
            </div>

            <div className="rdm__info-item">
              <span className="label">Location:</span>
              <span className="value">{details?.address}</span>
            </div>

            <div className="rdm__info-item">
              <span className="label">Date Registered:</span>
              <span className="value">{details?.registered_date}</span>
            </div>
          </div>
        </div>

        <div className="rdm__info">
          <div className="rdm__info-col">
            <div className="rdm__info-item">
              <span className="label">Assigned Aapi/Rahber:</span>
              <span className="value">{details?.assign_to}</span>
            </div>
          </div>
        </div>

        {/* Table Card */}
        <div className="rdm__card">
          <div className="rdm__card-title">Family Member</div>

          <table className="rdm__table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Age</th>
                <th>Gender</th>
                <th>Relationship</th>
                <th>Status</th>
                <th>Active Referrals</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {tableData?.length ? (
                tableData?.map((a, idx) => (
                  <tr key={idx}>
                    <td>{a?.name || "-"}</td>
                    <td>{a?.age || "-"}</td>
                    <td>{a?.gender || "-"}</td>
                    <td>{a?.relationship || "-"}</td>
                    <td>{a?.status || "-"}</td>
                    <td>{a?.active_referral || "-"}</td>
                    <td>
                      <button
                        className={`statusBadge`}
                       onClick={() => a?.action == "View Screening" && handleOpenPatient(a?.family_id, a?.id)}
                        style={{
                          color: a?.text_color,
                          backgroundColor: a?.bg_color,
                        }}
                      >
                        {a.action || "-"}
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={7} className="text-center">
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
