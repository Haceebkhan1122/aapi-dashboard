import React, { useState, useMemo, useEffect } from "react";
import { DatePicker } from "antd";
import { Row, Col, Form, Table } from "react-bootstrap";
import dayjs from "dayjs";
import "./all.scss";
import PaginationFooter from "../../paginationFooter/PaginationFooter";
import Search from "../../../assets/images/svg/search-light.svg";
import Followup from '../../followup/Followup';
import calendarIcon from "../../../assets/images/svg/calendarIcon.svg";

const filterOptions = [
  { label: "Status", value: "status" },
  { label: "Code", value: "code" },
  { label: "Name", value: "name" },
  { label: "Price", value: "price" },
  { label: "Report Type", value: "reportType" },
  { label: "Department", value: "department" },
  { label: "Outsourced Lab", value: "outsourcedLab" },
];

const ManualTab = ({
  setEditPriceForm,
  setAddLabTestTemplate,
  setEditLabTestTemplate,
  setAddNewListTemplate,
  setShowForm,
  clinics,
  setClinicId,
  clinicId,
  services,
  setServiceType,
  serviceType,
  entered,
  setEnteredBy,
  enteredBy,
  searchQuery,
  handleSearch,
  setStartDate,
  setEndDate,      
}) => {
  const [isLoading, setIsLoading] = useState(false);
  const [searchFilter, setSearchFilter] = useState("");
  const [reportType, setReportType] = useState("");
  const [status, setStatus] = useState("");
  const { RangePicker } = DatePicker;

  const itemsPerPage = 5;
  const [currentPage, setCurrentPage] = useState(0);


  // Dummy data for table rows (replace with your API data)
  const tableData = [
    {
      id: 1,
      code: "1004",
      name: "ACE (Angiotensin Converting Enzyme)",
      reportType: "In-house",
      department: "Microbiology",
      price: "5000",
      outsourcedLab: "Aga Khan",
      status: "pending",
    },
    {
      id: 2,
      code: "1005",
      name: "CBC (Complete Blood Count)",
      reportType: "Partially Outsourced",
      department: "Hematology",
      price: "800",
      outsourcedLab: "Local Lab",
      status: "completed",
    },
    {
      id: 3,
      code: "1006",
      name: "Lipid Profile",
      reportType: "In-house",
      department: "Biochemistry",
      price: "1200",
      outsourcedLab: "",
      status: "pending",
    },
    // add more rows to test pagination
    { id: 4, code: "1007", name: "Glucose", reportType: "In-house", department: "Biochemistry", price: "300", outsourcedLab: "", status: "completed" },
    { id: 5, code: "1008", name: "Urea", reportType: "In-house", department: "Biochemistry", price: "200", outsourcedLab: "", status: "pending" },
    { id: 6, code: "1009", name: "Creatinine", reportType: "In-house", department: "Biochemistry", price: "250", outsourcedLab: "", status: "completed" },
    { id: 7, code: "1010", name: "TSH", reportType: "Partially Outsourced", department: "Endocrinology", price: "900", outsourcedLab: "Aga Khan", status: "pending" },
    { id: 8, code: "1011", name: "HbA1c", reportType: "In-house", department: "Biochemistry", price: "700", outsourcedLab: "", status: "completed" },
  ];

  const filteredData = useMemo(() => {
    const q = searchFilter?.trim().toLowerCase();
    return tableData.filter((d) => {
      const matchesSearch =
        !q ||
        (d.name && d.name.toLowerCase().includes(q)) ||
        (d.code && d.code.toLowerCase().includes(q)) ||
        (d.department && d.department.toLowerCase().includes(q));

      const matchesReport =
        !reportType ||
        (d.reportType && d.reportType.toLowerCase() === reportType.toLowerCase());

      const matchesStatus = !status || (d.status && d.status === status);

      return matchesSearch && matchesReport && matchesStatus;
    });
  }, [tableData, searchFilter, reportType, status]);

  // ----- Pagination logic -----
  const pageCount = Math.max(1, Math.ceil(filteredData.length / itemsPerPage));

  // Reset page to 0 when search/filters change (expected UX)
  useEffect(() => {
    setCurrentPage(0);
  }, [searchFilter, reportType, status]);

  // Clamp current page when filteredData shrinks
  useEffect(() => {
    if (currentPage > pageCount - 1) {
      setCurrentPage(Math.max(0, pageCount - 1));
    }
  }, [pageCount, currentPage]);

  // slice to show only current page rows (this replaces rows, not append)
  const paginatedData = filteredData.slice(
    currentPage * itemsPerPage,
    currentPage * itemsPerPage + itemsPerPage
  );

  const startIndex = filteredData.length === 0 ? 0 : currentPage * itemsPerPage + 1;
  const endIndex = filteredData.length === 0 ? 0 : Math.min((currentPage + 1) * itemsPerPage, filteredData.length);

  const handlePrev = () => {
    if (currentPage > 0) setCurrentPage((p) => p - 1);
  };
  const handleNext = () => {
    if (currentPage < pageCount - 1) setCurrentPage((p) => p + 1);
  };



  return (
    <>
      {isLoading ? (
        <span> loading ... </span>
      ) : (
        <div className="AllTabFollowUpComp">
          <div className="box-white">
            <div className="top_wrap">
              <Col lg={12}>
                <Row className="gap-2 gx-0 align-items-center justify-content-between">
                  <Col
                    className="d-flex align-items-center gap-2"
                    style={{ position: "relative" }}
                  >
                    <Col lg={2}>
                      <div className="wraper_date">
                         <RangePicker
                          allowClear
                          suffixIcon={<img src={calendarIcon} alt="" />}
                          placeholder={["Start date", "End date"]}
                          format={() => "Date range"}
                          onChange={(dates) => {
                            if (!dates) {
                              setStartDate(null);
                              setEndDate(null);
                              return;
                            }

                            const [start, end] = dates;

                            setStartDate(
                              start ? start.format("DD-MM-YYYY") : null,
                            );
                            setEndDate(end ? end.format("DD-MM-YYYY") : null);
                          }}
                        />
                      </div>
                    </Col>
                    <Col lg={3}>
                      <div className="search__bar">
                        {/* <img src={Search} alt="" /> */}
                        <span className="search_iconn"></span>
                        <input
                          value={searchQuery}
                          onChange={handleSearch}
                          type="text"
                            placeholder="Search by name, phone number or order id"
                        />
                      </div>
                    </Col>
                     <Col lg={2}>
                      <div className="filter-by-div">
                        <Form.Select
                          value={enteredBy}
                          onChange={(e) => setEnteredBy(e.target.value)}
                          className="filter"
                        >
                          <option value="">Entered By </option>

                          {entered?.map((entry) => (
                            <option key={entry?.id} value={entry?.id}>
                              {entry?.name}
                            </option>
                          ))}
                        </Form.Select>
                      </div>
                    </Col>
                    <Col lg={2}>
                      <div className="filter-by-div">
                        <Form.Select
                          value={clinicId}
                          onChange={(e) => setClinicId(e.target.value)}
                          className="filter"
                        >
                          <option value="">Clinic</option>

                          {clinics?.map((clinic) => (
                            <option key={clinic?.id} value={clinic?.id}>
                              {clinic?.name}
                            </option>
                          ))}
                        </Form.Select>
                      </div>
                    </Col>
                       <Col lg={2}>
                      <div className="filter-by-div">
                        <Form.Select
                          value={serviceType}
                          onChange={(e) => setServiceType(e.target.value)}
                          className="filter"
                        >
                          <option value="">All Service Type</option>

                           {services?.map((service) => (
                            <option key={service?.slug} value={service?.slig}>
                              {service?.name}
                            </option>
                          ))}
                        </Form.Select>
                      </div>
                    </Col>
                  </Col>
                </Row>
              </Col>
            </div>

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
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody className="customTbody">
                  {paginatedData.length ? (
                    paginatedData.map((row) => (
                      <tr key={row.id}>
                        <td>{row.id}</td>
                        <td className="tw-text-[#6c757d]">{row.householdNo}</td>
                        <td className="tw-text-[#6c757d]">{row.patientName}</td>
                        <td className="tw-text-[#6c757d]">{row.contactNo}</td>
                        <td className="tw-text-[#6c757d]">{row.referralCondition}</td>
                        <td className="tw-text-[#6c757d]">{row.referredBy}</td>
                        <td className="tw-text-[#6c757d]">{row.referredOn}</td>
                        <td className="tw-text-[#6c757d]">{row.referralTime}</td>
                        <td className="tw-text-[#6c757d]">{row.log || "-"}</td>
                        <td className="tw-text-[#6c757d]">{row.reason || "-"}</td>
                        <td>
                          <span className={`status_badge  badge_manual `}>
                            Manual Call
                          </span>
                        </td>
                        {/* <td>
                          <div className="d-flex gap-2 align-items-center">
                            {row.status === 'Manual Call' && (
                              <>
                                <button className="btn_table_action log_btn">Log</button>
                                <button className="btn_table_action form_btn">Form</button>
                              </>
                            )}
                          </div>
                        </td> */}
                        <td>
                          <div className="d-flex gap-2 align-items-center">
                                <button className="btn_table_action log_btn">Log</button>
                                {/* <button className="btn_table_action form_btn" onClick= {() => setShowForm(true)}> Form </button> */}
                          </div>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={12} className="text-center">No records found.</td>
                    </tr>
                  )}
                </tbody>
              </Table>
            </div>
          </div>

          <div className="bottomBarBtnsAllTabFollowUp">
            <div className="d-flex align-items-center">
              <PaginationFooter
                start={startIndex}
                end={endIndex}
                total={filteredData.length}
                onPrev={handlePrev}
                onNext={handleNext}
                disablePrev={currentPage === 0}
                disableNext={currentPage >= pageCount - 1}
              />
              <button className="refreshBtn"> <span className="rotIcin"></span>  Refresh List </button>
              </div>
          </div>
        </div>
      )}
    </>
  );
};

export default ManualTab;
