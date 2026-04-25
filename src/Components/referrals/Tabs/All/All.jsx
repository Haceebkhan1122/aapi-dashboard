import React, { useState, useEffect, useCallback, useRef } from "react";
import Search from "../../../../assets/images/svg/search-light.svg";
import { DatePicker } from "antd";
import { Row, Col, Form, Table } from "react-bootstrap";
import dayjs from "dayjs";
import "./all.scss";
import calendarIcon from "../../../../assets/images/svg/calendarIcon.svg";
import PaginationFooter from "../../../paginationFooter/PaginationFooter";
import AddReferralsModal from "../../../modals/addReferralsModal/AddReferralsModal";
import SelectPatientReferral from "../../../modals/selectPatientReferral/SelectPatientReferral";
import {
  getAllPatientListingAPI,
  searchPatientAPI,
} from "../../../../apis/referrals/referrals.api";

const All = ({
  currentPage,
  setCurrentPage,
  itemsPerPage,
  setItemsPerPage,
}) => {
  const isFirstLoad = useRef(true);
  const debounceRef = useRef(null);
  const [isLoading, setIsLoading] = useState(false);
  const [searchFilter, setSearchFilter] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [indicationMessage, setIndicationMessage] = useState("");
  const [rehbarFilter, setRehbarFilter] = useState("");
  const [showUpsertAapiModal, setShowUpsertAapiModal] = useState(false);
  const [showPatientSelectModal, setShowPatientSelectModal] = useState(false);
  const [tableData, setTableData] = useState([]);
  const [totalCount, setTotalCount] = useState(0);
  const [searchText, setSearchText] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [selectedPatient, setSelectedPatient] = useState(null);
  const [isExporting, setIsExporting] = useState(false);
  const [referredList, setReferredList] = useState([]);
  const [referredFilter, setReferredFilter] = useState([]);
  const [serviceList, setServiceList] = useState([]);
  const [serviceFilter, setServiceFilter] = useState([]);
  const [clinicList, setClinicList] = useState([]);
  const [clinicFilter, setClinicFilter] = useState([]);
  const handleClinicFilter = (e) => setClinicFilter(e.target.value);
  const handleReferredFilter = (e) => setReferredFilter(e.target.value);
  const handleServiceFilter = (e) => setServiceFilter(e.target.value);

  const { RangePicker } = DatePicker;
  const [dateRange, setDateRange] = useState(null);

  useEffect(() => {
    if (!searchText || searchText.length < 2) return;

    clearTimeout(debounceRef.current);

    debounceRef.current = setTimeout(async () => {
      try {
        const res = await searchPatientAPI(searchText);
        const list = res?.data?.data || res?.data || [];
        setSearchResults(list);
        setShowPatientSelectModal(true);
      } catch (err) {
        setSearchResults([]);
      }
    }, 400);

    return () => clearTimeout(debounceRef.current);
  }, [searchText]);

  /* -------------------- Debounce Search -------------------- */
  useEffect(() => {
    const t = setTimeout(() => {
      setDebouncedSearch(searchFilter.trim());
    }, 400);
    return () => clearTimeout(t);
  }, [searchFilter]);

  /* -------------------- Fetch Listing -------------------- */
  const fetchRehbars = useCallback(async () => {
    setIsLoading(true);
    try {
      const params = {
        page: currentPage + 1,
      };

      if (dateRange?.[0] && dateRange?.[1]) {
        params.start_date = dayjs(dateRange[0]).format("DD-MM-YYYY");
        params.end_date = dayjs(dateRange[1]).format("DD-MM-YYYY");
      }

      if (debouncedSearch) params.search = debouncedSearch;
      if (referredFilter) params.created_by = referredFilter;
      if (clinicFilter) params.clinic_id = clinicFilter;
      if (serviceFilter) params.services = serviceFilter;

      const res = await getAllPatientListingAPI(params);

      const list = res?.data || [];
      const pagination = res?.pagination ?? {};
      const total = pagination.total;
      const perPage = pagination.per_page;
      if (perPage) {
        setItemsPerPage(perPage);
      }

      setReferredList(res?.filters?.users);
      setClinicList(res?.filters?.clinics);
      setServiceList(res?.filters?.services);

      const mappedData = list?.map((item) => ({
        id: item.id,
        clinic_visit: item.clinic_visit_date || "-",
        data_entry: item.entry_date || "-",
        entered_by: item.entry_by || "-",
        household: item.house_hold_id || "-",
        patient_name: item.patient_name || "-",
        phone_no: item.patient_phone || "-",
        reffered_by: item.refferred_by || "-",
        clinic_location: item.clinic_location || "-",
        service_received: item.service || "-",
        raw: item,
      }));

      setTableData(mappedData);
      setTotalCount(total);
    } catch (err) {
      setIndicationMessage(
        err?.response?.data?.message || "Failed to load data",
      );
      setTableData([]);
      setTotalCount(0);
    } finally {
      setIsLoading(false);
    }
  }, [
    dateRange,
    debouncedSearch,
    clinicFilter,
    referredFilter,
    serviceFilter,
    currentPage,
  ]);



  const handleExport = async () => {
  try {
    setIsExporting(true);
    const params = {
      status: "download",
      page: currentPage + 1,
    };

    if (dateRange?.[0] && dateRange?.[1]) {
      params.start_date = dayjs(dateRange[0]).format("DD-MM-YYYY");
      params.end_date = dayjs(dateRange[1]).format("DD-MM-YYYY");
    }

    if (debouncedSearch) params.search = debouncedSearch;
    if (referredFilter) params.created_by = referredFilter;
    if (clinicFilter) params.clinic_id = clinicFilter;
    if (serviceFilter) params.services = serviceFilter;

    const res = await getAllPatientListingAPI(params);

    // CSV / file download
    const blob = new Blob([res], { type: "text/csv" });
    const url = window.URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = "referrals.csv";
    document.body.appendChild(a);
    a.click();
    a.remove();

    window.URL.revokeObjectURL(url);
  } catch (error) {
    console.error("Export failed", error);
    setIndicationMessage("Export failed");
  } finally {
     setIsExporting(false);
  }
};

  /* -------------------- Trigger Fetch -------------------- */
  useEffect(() => {
    if (isFirstLoad.current) {
      isFirstLoad.current = false;
      return;
    }
    setCurrentPage(0); // reset to page 1 only when filters change
  }, [debouncedSearch, rehbarFilter, dateRange]);

  useEffect(() => {
    fetchRehbars();
  }, [fetchRehbars]);

  /* -------------------- Pagination -------------------- */
  const pageCount = Math.max(1, Math.ceil(totalCount / itemsPerPage));

  const handlePrev = () => {
    if (currentPage > 0) setCurrentPage((p) => p - 1);
  };

  const handleNext = () => {
    if (currentPage < pageCount - 1) setCurrentPage((p) => p + 1);
  };

  const startIndex = totalCount === 0 ? 0 : currentPage * itemsPerPage + 1;
  const endIndex =
    totalCount === 0
      ? 0
      : Math.min((currentPage + 1) * itemsPerPage, totalCount);

  // For "Add" button
  const handleShowAapiAdd = () => {
    setShowUpsertAapiModal(true);
  };

  const handleCloseUpsertAapiModal = () => {
    setShowUpsertAapiModal(false);
  };

  const handleClosePatientSelectModal = () => {
    setShowPatientSelectModal(false);
  };

  useEffect(() => {
    let timeOut = setTimeout(() => {
      setIndicationMessage("");
    }, 2000);
    return () => clearTimeout(timeOut);
  }, [indicationMessage]);

  const handleSelectPatientReferred = (patient) => {
    setSelectedPatient(patient);
    setShowUpsertAapiModal(true);
    setShowPatientSelectModal(false);
  };

  return (
    <>
          {indicationMessage !== "" && (
            <div className="showPoup">{indicationMessage}</div>
          )}
          <div className="AapisComp">
            <div className="box-white">
              <div className="top_wrap">
                <Col lg={10}>
                  <Row className="gap-2 gx-0 align-items-center justify-content-between">
                    <Col
                      className="d-flex align-items-center gap-2"
                      style={{ position: "relative" }}
                    >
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
                      <Col lg={4}>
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
                            value={referredFilter}
                            onChange={handleReferredFilter}
                            className="filter"
                          >
                            <option value="">Entered By</option>
                            {referredList?.map((item) => (
                              <option key={item.id} value={item.id}>
                                {item.name}
                              </option>
                            ))}
                          </Form.Select>
                        </div>
                      </Col>
                      <Col lg={2}>
                        <div className="filter-by-div">
                          <Form.Select
                            value={clinicFilter}
                            onChange={handleClinicFilter}
                            className="filter"
                          >
                            <option value="">Clinics</option>
                            {clinicList?.map((item) => (
                              <option key={item.id} value={item.id}>
                                {item.name}
                              </option>
                            ))}
                          </Form.Select>
                        </div>
                      </Col>
                      <Col lg={2}>
                        <div className="filter-by-div">
                          <Form.Select
                            value={serviceFilter}
                            onChange={handleServiceFilter}
                            className="filter"
                          >
                            <option value="">All Service Type</option>
                            {serviceList?.map((item) => (
                              <option key={item.id} value={item.id}>
                                {item.name}
                              </option>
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

              <div className="tableWrapper">
                {isLoading ? (
                  <div className="text-center p-4">Loading...</div>
                ) : (
                  <Table responsive>
                    <thead>
                      <tr>
                        <th>Clinic Visit</th>
                        <th>Data Entry</th>
                        <th>Entered By</th>
                        <th>Household ID</th>
                        <th>Patient Name</th>
                        <th>Phone No.</th>
                        <th>Referred By</th>
                        <th>Clinic Location</th>
                        <th>Services Received</th>
                      </tr>
                    </thead>
                    <tbody className="customTbody">
                      {tableData.length ? (
                        tableData?.map((row) => (
                          <tr key={row?.id}>
                            <td>{row?.clinic_visit}</td>
                            <td>{row?.data_entry}</td>
                            <td>{row?.entered_by}</td>
                            <td>{row?.household}</td>
                            <td>{row?.patient_name}</td>
                            <td>{row?.phone_no}</td>
                            <td>{row?.reffered_by}</td>
                            <td>{row?.clinic_location}</td>
                            <td>{row?.service_received}</td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td colSpan={7} className="text-center">
                            No records found.
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </Table>
                )}
              </div>
            </div>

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
                <button
                  className="refreshButton"
                  onClick={() => fetchRehbars()}
                >
                  <span className="refreshIcon" />
                  Referesh List
                </button>
              </div>

              <div>
                <button className="addButton" onClick={handleShowAapiAdd}>
                  Add
                </button>
              </div>
            </div>
          </div>

      <AddReferralsModal
        showUpsertAapiModal={showUpsertAapiModal}
        handleCloseUpsertAapiModal={handleCloseUpsertAapiModal}
        searchText={searchText}
        setSearchText={setSearchText}
        serviceList={serviceList}
        selectedPatient={selectedPatient}
        fetchRehbars={fetchRehbars}
      />
      <SelectPatientReferral
        showPatientSelectModal={showPatientSelectModal}
        handleClosePatientSelectModal={handleClosePatientSelectModal}
        handleSelectPatientReferred={handleSelectPatientReferred}
        searchResults={searchResults}
      />
    </>
  );
};

export default All;
