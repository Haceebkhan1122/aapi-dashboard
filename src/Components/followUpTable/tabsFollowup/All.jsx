import React, { useState } from "react";
import { DatePicker } from "antd";
import { Row, Col, Form, Table } from "react-bootstrap";
import "./all.scss";
import PaginationFooter from "../../paginationFooter/PaginationFooter";
import calendarIcon from "../../../assets/images/svg/calendarIcon.svg";
import LogAttemptModal from "../../modals/logAttemptModal/LogAttemptModal";
import API from "../../../services/httpService";

const AllTabFollowUp = ({
  data = [],
  pagination = {},
  setShowForm,
  clinics = [],
  setClinicId,
  clinicId = "",
  services = [],
  setServiceType,
  serviceType = "",
  entered = [],
  setEnteredBy,
  enteredBy = "",
  searchQuery = "",
  handleSearch,
  setStartDate,
  setEndDate,
  onPageChange,
  formHandle,
  isLoading,
  setIsLoading,
  fetchList,
}) => {
  const { RangePicker } = DatePicker;
  const [showLogModal, setShowLogModal] = useState(false);
  const [referralId, setReferralId] = useState(null);
  const [attemptType, setAttemptType] = useState("");

  const openLogAttemp = (row) => {
    setAttemptType("")
    setReferralId(row?.id)
    setShowLogModal(true)
  }

  const logReferrals = async () => {
    const payload = {
      clinic_referral_id: referralId,
      log_reason: attemptType,
      remarks: 'Final',
    }
    try {
      const resp = await API.post(`/admin/followups/clinic-referrals-logs`,payload)
      if(resp?.status){
        fetchList('manualcall')
        setShowLogModal(false)
      }
    } catch (error) {
        console.log(error)
    }
  }

   return (
    <>
    <div className="AllTabFollowUpComp">
      <div className="box-white">
        {/* Filters */}
        <div className="top_wrap">
          <Col lg={12}>
            <Row className="gap-2 gx-0 align-items-center justify-content-between">
              <Col className="d-flex align-items-center gap-2">
                {/* Date Range */}
                <Col lg={2}>
                  <div className="wraper_date">
                    <RangePicker
                      allowClear
                      suffixIcon={<img src={calendarIcon} alt="calendar" />}
                      placeholder={["Start date", "End date"]}
                      format={() => "Date range"}
                      onChange={(dates) => {
                        if (!dates) {
                          setStartDate(null);
                          setEndDate(null);
                          return;
                        }
                        const [start, end] = dates;
                        setStartDate(start?.format("DD-MM-YYYY") || null);
                        setEndDate(end?.format("DD-MM-YYYY") || null);
                      }}
                    />
                  </div>
                </Col>

                {/* Search */}
                <Col lg={3}>
                  <div className="search__bar">
                    <span className="search_iconn" />
                    <input
                      value={searchQuery}
                      onChange={handleSearch}
                      placeholder="Search by name, phone number or order id"
                    />
                  </div>
                </Col>

                {/* Entered By */}
                <Col lg={2}>
                <div className="filter-by-div">
                  <Form.Select
                    value={enteredBy[0] || ""}
                    onChange={(e) =>
                      setEnteredBy(e.target.value ? [e.target.value] : [])
                    }
                    className="filter"
                  >
                    <option value="">Entered By</option>
                    {entered.map((u) => (
                      <option key={u.id} value={u.id}>
                        {u.name}
                      </option>
                    ))}
                  </Form.Select>
                  </div>
                </Col>

                {/* Clinic */}
                <Col lg={2}>
                <div className="filter-by-div">
                  <Form.Select
                    value={clinicId}
                    onChange={(e) => setClinicId(e.target.value)}
                    className="filter"
                  >
                    <option value="">Clinic</option>
                    {clinics.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name}
                      </option>
                    ))}
                  </Form.Select>
                  </div>
                </Col>

                {/* Service Type */}
                <Col lg={2}>
                <div className="filter-by-div">
                  <Form.Select
                    value={serviceType}
                    onChange={(e) => setServiceType(e.target.value)}
                    className="filter"
                  >
                    <option value="">All Service Type</option>
                    {services.map((s) => (
                      <option key={s.slug} value={s.slug}>
                        {s.name}
                      </option>
                    ))}
                  </Form.Select>
                  </div>
                </Col>
              </Col>
            </Row>
          </Col>
        </div>

        {/* Table */}
        <div className="tableWrapper">
          <Table responsive>
            <thead>
              <tr>
                <th>ID#</th>
                <th>Household #</th>
                <th>Patient Name</th>
                <th>Contact No.</th>
                <th>Referral Condition</th>
                <th>Referred By</th>
                <th>Referred On</th>
                <th>Referral Time</th>
                <th>Log</th>
                <th>Reason</th>
                <th>Status</th>
                {/* {!data?.actionBtn == false ? ( */}
                  <th>Action</th>
                {/* ) : null} */}
              </tr>
            </thead>

            <tbody className="customTbody">
              {isLoading ? (
                <tr>
                  <td colSpan={12} className="text-center">
                    Loading…
                  </td>
                </tr>
              ) : data.length ? (
                data.map((row) => (
                  <tr key={row.id}>
                    <td>{row.id}</td>
                    <td>{row.houseHoldNumber}</td>
                    <td>{row.name || "-"}</td>
                    <td>{row.phone || "-"}</td>
                    <td>{row.referralCondition || "-"}</td>
                    <td>{row.referredBy || "-"}</td>
                    <td>{row.referredOn || "-"}</td>
                    <td>{row.referralTime || "-"}</td>
                    <td>{row.log || "-"}</td>
                    <td>{row.reason || "-"}</td>
                    <td>
                      <span
                        className="status_badge"
                        style={{
                          background: row.statusBgColor,
                          color: row.statusColor,
                        }}
                      >
                        {row.statusTitle}
                      </span>
                    </td>
                    {row?.actionBtn == false ? <td></td> : (
                   <td>
                      <div className="d-flex gap-2 align-items-center">
                        <button className="btn_table_action log_btn" onClick={() => openLogAttemp(row)}>
                          Log
                        </button>
                        <button
                          className="btn_table_action form_btn"
                          onClick={() => formHandle(row)}
                        >
                          Form
                        </button>
                        </div>
                      </td>
                    )}
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={12} className="text-center">
                    No records found.
                  </td>
                </tr>
              )}
            </tbody>
          </Table>
        </div>
      </div>

      {/* Pagination */}
      <div className="bottomBarBtnsAllTabFollowUp">
        <PaginationFooter
          start={(pagination.current_page - 1) * pagination.per_page + 1}
          end={Math.min(
            pagination.current_page * pagination.per_page,
            pagination.total
          )}
          total={pagination.total}
          onPrev={() => onPageChange(pagination.current_page - 1)}
          onNext={() => onPageChange(pagination.current_page + 1)}
          disablePrev={pagination.current_page === 1}
          disableNext={pagination.current_page === pagination.last_page}
        />
      </div>

    </div>
      <LogAttemptModal
        show={showLogModal}
        hide={() => setShowLogModal(false)}
        setReferralId={setReferralId}
        attemptType={attemptType}
        setAttemptType={setAttemptType}
        logReferrals={logReferrals}
      />
    </>
  );
};

export default AllTabFollowUp;
