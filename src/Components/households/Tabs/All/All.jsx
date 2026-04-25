import React, { useState } from "react";
import Search from "../../../../assets/images/svg/search-light.svg";
import { DatePicker } from "antd";
import { Row, Col, Form, Table } from "react-bootstrap";
import "./All.scss";
import calendarIcon from "../../../../assets/images/svg/calendarIcon.svg";
import ReportDetailsModal from "../../../modals/houseHoldReportDetailsModal/ReportDetailsModal";
import PaginationFooter from "../../../paginationFooter/PaginationFooter";

const All = ({
  tableData,
  isLoading,
  isExporting,
  fetchHouseholds,
  handleExport,
  currentPage,
  setCurrentPage,
  itemsPerPage,
  familyProfileOpen,
  setFamilyProfileOpen,
  onOpenPatient,
  searchFilter, 
  setSearchFilter,
  rehbarFilter,
  setRehbarFilter,
  rehbarData,
  dateRange, 
  setDateRange,
  totalCount,
}) => {
  const { RangePicker } = DatePicker;
  // const [dateRange, setDateRange] = useState(null);
  // const [searchFilter, setSearchFilter] = useState("");
  // const [rehbarFilter, setRehbarFilter] = useState("");
  const [showReportDetails, setShowReportDetails] = useState(false);
  const [selectedRow, setSelectedRow] = useState(null);

  // const totalCount = tableData?.length ? tableData.length * itemsPerPage : 0;
  const pageCount = Math.max(1, Math.ceil(totalCount / itemsPerPage));

  const startIndex = totalCount === 0 ? 0 : currentPage * itemsPerPage + 1;
  const endIndex = totalCount === 0 ? 0 : Math.min((currentPage + 1) * itemsPerPage, totalCount);

  const handlePrev = () => {
    if (currentPage > 0) setCurrentPage((p) => p - 1);
  };
  const handleNext = () => {
    if (currentPage < pageCount - 1) setCurrentPage((p) => p + 1);
  };

  const handleCloseReportDetails = () => {
    setShowReportDetails(false);
    setSelectedRow(null);
  };
  const handleShowReportDetails = (row) => {
    setShowReportDetails(true);
    setSelectedRow(row);
  };

  return (
    <>
      <div className="AapisComp">
        <div className="box-white">
          {/* Top Filters */}
          <div className="top_wrap">
            <Col lg={10}>
              <Row className="gap-2 gx-0 align-items-center justify-content-between">
                <Col className="d-flex align-items-center gap-2" style={{ position: "relative" }}>
                  <Col lg={3}>
                    <div className="wraper_date">
                      <RangePicker
                        value={dateRange}
                        format="YYYY-MM-DD"
                        onChange={(dates) => setDateRange(dates)}
                        allowClear
                        inputReadOnly
                        suffixIcon={<img src={calendarIcon} alt="" />}
                        placeholder={["Date Range", "Date Range"]}
                      />
                    </div>
                  </Col>
                  <Col lg={5}>
                    <div className="search__bar">
                      <img src={Search} alt="" />
                      <input
                        value={searchFilter}
                        onChange={(e) => setSearchFilter(e.target.value)}
                        type="text"
                        placeholder="Search by name, phone number or assigned rehbar"
                      />
                    </div>
                  </Col>
                  <Col lg={2}>
                    <div className="filter-by-div">
                      <Form.Select
                        value={rehbarFilter}
                        onChange={(e) => setRehbarFilter(e.target.value)}
                        className="filter"
                        placeholder="Assigned to"
                      >
                        <option value="">Select</option>
                         {rehbarData?.map((item) => (
                        <option key={item.id} value={item.id}>{item.name}</option>
                      ))}
                      </Form.Select>
                    </div>
                  </Col>
                </Col>
              </Row>
            </Col> 
            <Col lg={1}>
              <div className="downloadCsvButton">
                    <button onClick={handleExport} disabled={isExporting}>{isExporting ? "Downloading..." : "Download CSV"}</button>
              </div>
            </Col>
          </div>

          {/* Table */}
          <div className="tableWrapper">
            {isLoading ? (
              <div className="text-center p-4">Loading...</div>
            ) : (
              <Table responsive>
                <thead>
                  <tr>
                    <th>ID#</th>
                    <th>Household Name</th>
                    <th>No. of Members</th>
                    <th>Contact No.</th>
                    <th>District</th>
                    <th>GPS</th>
                    <th>Address</th>
                    <th>Assigned To</th>
                    <th>Status</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody className="customTbody">
                  {tableData.length ? (
                    tableData?.map((row) => (
                      <tr key={row.id}>
                        <td>{row.code}</td>
                        <td>{row.houseHoldName}</td>
                        <td>{row.membersNumber}</td>
                        <td>{row.contactNo}</td>
                        <td>{row.city}</td>
                        <td>{row.gps}</td>
                        <td>{row.address}</td>
                        <td>{row.assignedTo}</td>
                        <td>
                          <span
                            className="statusBadge"
                            style={{
                              color: row?.raw?.status_code,
                              backgroundColor: row?.raw?.status_code_bg,
                            }}
                          >
                            {row.status}
                          </span>
                        </td>
                        <td>
                          <div className="iconsWrapTable">
                            <button className="eyeIcon" onClick={() => handleShowReportDetails(row)} />
                          </div>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={10} className="text-center">
                        No records found.
                      </td>
                    </tr>
                  )}
                </tbody>
              </Table>
            )}
          </div>
        </div>

        {/* Pagination & Refresh */}
        <div className="bottomBarBtnsAapis">
          <div className="d-flex justify-content-center align-items-center">
            <PaginationFooter
              start={startIndex}
              end={endIndex}
              total={totalCount}
              onPrev={handlePrev}
              onNext={handleNext}
              disablePrev={currentPage === 0}
              disableNext={currentPage >= pageCount - 1}
            />
            <button className="refreshButton" onClick={fetchHouseholds}>
              <span className="refreshIcon" />
              Refresh List
            </button>
          </div>
        </div>
      </div>

      <ReportDetailsModal
        show={showReportDetails}
        onHide={handleCloseReportDetails}
        selectedRow={selectedRow}
        familyProfileOpen={familyProfileOpen}
        setFamilyProfileOpen={setFamilyProfileOpen}
        onOpenPatient={onOpenPatient}
      />
    </>
  );
};

export default All;
