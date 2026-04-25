import React, { useState, useEffect, useCallback, useRef } from "react";
import Search from "../../../../assets/images/svg/search-light.svg";
import { DatePicker } from "antd";
import { Row, Col, Form, Table } from "react-bootstrap";
import dayjs from "dayjs";
import "./clusterLead.scss";
import calendarIcon from "../../../../assets/images/svg/calendarIcon.svg";
import UpsertClusterLeadModal from "../../../modals/upsertClusterLeadModal/UpsertClusterLeadModal";
import ReportDetailsModal from "../../../modals/clusterReportDetailsModal/ReportDetailsModal";
import PaginationFooter from "../../../paginationFooter/PaginationFooter";
import { getAllClusterLeadAPI } from "../../../../apis/clusterlead/clusterlead.api";
import {
  getAllDistrict,
  getRehbarListAPI,
} from "../../../../apis/aapis/aapi.api";

const ClusterLead = ({
  currentPage,
  setCurrentPage,
  itemsPerPage, 
  setItemsPerPage,
}) => {
  const isFirstLoad = useRef(true);
  const [isLoading, setIsLoading] = useState(false);
  const [searchFilter, setSearchFilter] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [rehbarFilter, setRehbarFilter] = useState("");
  const [showUpsertClusterLeadModal, setShowUpsertClusterLeadModal] = useState(false);
  const [indicationMessage, setIndicationMessage] = useState("");
  const [modalMode, setModalMode] = useState("Add"); 
  const [selectedRow, setSelectedRow] = useState(null);
  const [tableData, setTableData] = useState([]);
  const [totalCount, setTotalCount] = useState(0);
  const [rehbarList, setRehbarList] = useState([]);
  const [loadingDropdowns, setLoadingDropdowns] = useState(false);
  const [showReportDetails, setShowReportDetails] = useState(false);

  const handleRehbarFilter = (e) => setRehbarFilter(e.target.value);
  const { RangePicker } = DatePicker;
  const [dateRange, setDateRange] = useState(null);

  useEffect(() => {
      setLoadingDropdowns(true);
  
      const getAllDistricts = async () => {
        try {
          const response = await getAllDistrict();
          if (response?.status) {
            setLoadingDropdowns(false)
            setRehbarList(response?.data);
          }
          else {
            setLoadingDropdowns(false)
          }
        } catch (error) {
          setLoadingDropdowns(false)
          setRehbarList([]);
        }
      }
      getAllDistricts();
    }, []);
  /* -------------------- Debounce Search -------------------- */
    useEffect(() => {
      const t = setTimeout(() => {
        setDebouncedSearch(searchFilter.trim());
      }, 400);
      return () => clearTimeout(t);
    }, [searchFilter]);
  
    /* -------------------- Fetch Listing -------------------- */
    const fetchClusterLeads = useCallback(async () => {
      setIsLoading(true);
      try {
        const params = {
          page: currentPage + 1,
        };
  
        if (dateRange?.[0] && dateRange?.[1]) {
          params.start_date = dayjs(dateRange[0]).format("DD-MM-YYYY");
          params.end_date = dayjs(dateRange[1]).format("DD-MM-YYYY");
        }
  
        if (debouncedSearch) params.searchQuery = debouncedSearch;
        if (rehbarFilter) params.district_id = rehbarFilter;
  
        const res = await getAllClusterLeadAPI(params);
  
        const list = res?.data || [];
        const pagination = res?.pagination ?? {};
        const total = pagination.total;
        const perPage = pagination.per_page;
        if (perPage) {
          setItemsPerPage(perPage);
        }
  
        const mappedData = list?.map((item) => ({
          id: item.id,
          dateAdded: item.added_on || "-",
          name: item.name || "-",
          contactNo: item.phone || "-",
          district: item.district || "-",
          assignedRehbars: item.assignedRehbarsCount || "-",
          assignedAapis: item.assignedAppisCount || "-",
          status: item.status,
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
    }, [dateRange, debouncedSearch, rehbarFilter, currentPage]);
  
    /* -------------------- Trigger Fetch -------------------- */
    useEffect(() => {
      if (isFirstLoad.current) {
        isFirstLoad.current = false;
        return;
      }
      setCurrentPage(0); // reset to page 1 only when filters change
    }, [debouncedSearch, rehbarFilter, dateRange]);
  
    useEffect(() => {
      fetchClusterLeads();
    }, [fetchClusterLeads]);
  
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
  const handleShowClusterLeadAdd = () => {
    setModalMode("Add");
    setSelectedRow(null);
    setShowUpsertClusterLeadModal(true);
  };

  // For "Edit" icon
  const handleShowClusterLeadEdit = (department) => {
    setModalMode("Update");
    setSelectedRow(department);
    setShowUpsertClusterLeadModal(true);
  };

  const handleCloseUpsertClusterLeadModal = () => {
    setShowUpsertClusterLeadModal(false);
    setSelectedRow(null);
  };

 const handleCloseReportDetails = () => {
    setShowReportDetails(false);
    setSelectedRow(null);
  };
  const handleShowReportDetails = (row) => {
    setShowReportDetails(true);
    setSelectedRow(row);
  };

    useEffect(() => {
      let timeOut = setTimeout(() => {
        setIndicationMessage("");
      }, 2000);
      return () => clearTimeout(timeOut);
    }, [indicationMessage]);
  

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
                          onChange={handleRehbarFilter}
                          className="filter"
                        >
                          <option value="">
                          {loadingDropdowns ? "Loading..." : "District"}
                            </option>
                            {rehbarList?.map((item) => (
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
            </div>

            <div className="tableWrapper">
               {isLoading ? (
                  <div className="text-center p-4">Loading...</div>
                ) : (
              <Table responsive>
                <thead>
                  <tr>
                    <th>ID#</th>
                    <th>Date Added</th>
                    <th>Name</th>
                    <th>Contact No.</th>
                    <th>District</th>
                    <th>Assigned Rehbars</th>
                    <th>Assigned Aapis</th>
                    <th>Status</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody className="customTbody">
                   {tableData.length ? (
                        tableData?.map((row) => (
                      <tr key={row.id}>
                        <td>{row.id}</td>
                        <td>{row.dateAdded}</td>
                        <td>{row.name}</td>
                        <td>{row.contactNo}</td>
                        <td>{row.district}</td>
                        <td>{row.assignedRehbars}</td>
                        <td>{row.assignedAapis}</td>
                        <td>
                          {" "}
                          <span
                            className={`statusBadge ${
                              row.status === "Active" ? "active" : "inactive"
                            }`}
                          >
                            {row.status}
                          </span>
                        </td>
                        <td>
                          <div className="iconsWrapTable">
                            <span className="viewIcon" onClick={() => handleShowReportDetails(row)} />
                            <button
                              className="editIcon"
                              onClick={() => handleShowClusterLeadEdit(row)}
                            />
                          </div>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={8} className="text-center">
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
              <button className="refreshButton" onClick={() => fetchClusterLeads()}>
                <span className="refreshIcon" />
                Referesh List
              </button>
            </div>

            <div>
              <button className="addButton" onClick={handleShowClusterLeadAdd}>Add</button>
            </div>
          </div>
        </div>

      <UpsertClusterLeadModal
        showUpsertClusterLeadModal={showUpsertClusterLeadModal}
        handleCloseUpsertClusterLeadModal={handleCloseUpsertClusterLeadModal}
        mode={modalMode} // "add" or "edit"
        selectedRow={selectedRow}
        setIndicationMessage={setIndicationMessage}
        fetchClusterLeads={fetchClusterLeads}
      />

      <ReportDetailsModal 
       show={showReportDetails}
       onHide={handleCloseReportDetails}
       selectedRow={selectedRow}
      />
    </>
  );
};

export default ClusterLead;
