import React, { useState, useMemo, useEffect } from "react";
import Search from "../../../../assets/images/svg/search-light.svg";
import { DatePicker } from "antd";
import { Row, Col, Form, Table } from "react-bootstrap";
import dayjs from "dayjs";
import "./uc.scss";
import UpsertAddClinicModal from "../../../modals/upsertClinicModal/UpsertClinicModal";
import PaginationFooter from "../../../paginationFooter/PaginationFooter";
import AddUc from "../../../modals/addUc/AddUc";
import AddMohalla from "../../../modals/addMohalla/addMohalla";
import AddDistrictModal from "../../../modals/addDistrictModal/addDictrictModal";
import DeleteMohalla from "../../../modals/deleteMohalla/DeleteMohalla";
import { API } from "../../../../services/httpService";
import EditUc from "../../../modals/editUc/EditUc";

const Uc = ({ searchParams, setSearchParams, currentPage, setCurrentPage }) => {
  const [isLoading, setIsLoading] = useState(false);
  const [isDate, setIsDate] = useState(dayjs().format("YYYY-MM-DD"));
  const [searchFilter, setSearchFilter] = useState("");
  const [status, setStatus] = useState("");
  const [showUpsertClinicModal, setShowUpsertClinicModal] = useState(false);
  const [modalMode, setModalMode] = useState("Add");
  const [selectedRow, setSelectedRow] = useState(null);
  const [showUcPop, setShowUcPop] = useState(false);
  const [mohallaPop, setMohallaPop] = useState(false);
  const [districtPop, setDistrictPop] = useState(false);
  const [mohallaDelete, setMohallaDelete] = useState(false);
  const [editUc, setEditUc] = useState(false);
  const [ucData, setUcData] = useState(false);
  const [editMohallaEntry, setEditMohallaEntry] = useState(false);
  const [districtListings, setDistrictListings] = useState([]);
  const [cleanUcs, setCleanUcs] = useState([]);
  const [selectedDistrict, setSelectedDistrict] = useState("");

  // Paginated Data//
  const [rows, setRows] = useState([]);
  const [lastPage, setLastPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [itemsPerPage, setItemsPerPage] = useState(0);

  useEffect(() => {
    if (!searchParams.get("page")) {
      setSearchParams({ page: "1" }, { replace: true });
    }
  }, []);

  useEffect(() => {
    const p = Number(searchParams.get("page")) || 1;
    if (p !== currentPage) setCurrentPage(p);
  }, [searchParams]);

  useEffect(() => {
    setSearchParams({ page: String(currentPage) }, { replace: true });
  }, [currentPage]);

  const handleCloseMohallaEntry = () => {
    setEditMohallaEntry(false);
  };

  const handleEditUcModal = (row) => {
    setUcData(row);
    setEditUc(true);
  };

  const handleCloseEditUc = () => {
    setEditUc(false);
  };

  const handleUcModal = () => {
    setShowUcPop(true);
  };

  const handleCloseUc = () => {
    setShowUcPop(false);
  };

  const handleMohallaModal = () => {
    setMohallaPop(true);
  };

  const handleCloseMohalla = () => {
    setMohallaPop(false);
  };

  const handleDistrictModal = () => {
    setDistrictPop(true);
  };

  const handleDistrictMohalla = () => {
    setDistrictPop(false);
  };

  const handleShowMohallaDelete = (row) => {
    setUcData(row);
    setMohallaDelete(true);
  };

  const handleMohallaDelete = () => {
    setMohallaDelete(false);
  };

  // For "Edit" icon
  const handleShowClinicEdit = (department) => {
    setModalMode("Update");
    setSelectedRow(department);
    setShowUpsertClinicModal(true);
  };

  const handleCloseUpsertClinicModal = () => {
    setShowUpsertClinicModal(false);
    setSelectedRow(null);
  };


  const handleSearch = (e) => setSearchFilter(e.target.value);

  const handleReportType = (e) => {
    setSelectedDistrict(e.target.value);
  };

  const handleDateChange = (date) => {
    if (!date) {
      setIsDate(null);
      return;
    }
    setIsDate(dayjs(date).format("YYYY-MM-DD"));
  };

  const getDistrictDetails = async () => {
    try {
      const response = await API.get("/admin/district/getAllDistricts");
      if (response?.status) {
        setDistrictListings(response?.data);
      }
    } catch (error) {
      console.log(error);
    }
  };

  const getAllUcs = async (page = 1, clean = false) => {
    try {
      setIsLoading(true);

      const params = clean
        ? undefined
        : {
            page,
            searchQuery: searchFilter || undefined,
            districtId: selectedDistrict || undefined,
          };

      const response = await API.get(`/admin/uc/getAllUcsList`, { params });

      if (clean) {
        setCleanUcs(response?.data);
      } else {
        setRows(response?.data);
        setCurrentPage(response?.pagination.current_page);
        setLastPage(response?.pagination.last_page);
        setTotal(response?.pagination.total);
        setItemsPerPage(response?.pagination.per_page);
      }
    } catch (error) {
      console.log(error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    getDistrictDetails();
  }, []);

  useEffect(() => {
    getAllUcs();
  }, [currentPage, searchFilter, selectedDistrict]);

  useEffect(() => {
    getAllUcs(currentPage, true);
  }, []);

  const handlePrev = () => {
    if (currentPage > 1) setCurrentPage((p) => p - 1);
  };

  const handleNext = () => {
    if (currentPage < lastPage) setCurrentPage((p) => p + 1);
  };

  const DeleteMohallaFunc = async (e, id) => {
    e.preventDefault();
    try {
      const response = await API.delete(`/admin/mohalla/updateMohalla`, {
        params: { mohallaId: id },
      });
      if (response?.status) {
        setEditUc();
        getAllUcs();
      }
    } catch (error) {
      console.log(error);
    }
  };

  const startIndex = total === 0 ? 0 : (currentPage - 1) * itemsPerPage + 1;

  const endIndex = Math.min(currentPage * itemsPerPage, total);

  return (
    <>
      <div className="AapisComp">
        <div className="box-white">
          <div className="top_wrap justify-content-start">
            <Col lg={12}>
              <Row className="gap-2 gx-0 align-items-start">
                <Col
                  className="d-flex align-items-center gap-2"
                  style={{ position: "relative" }}
                >
                  <Col lg={3}>
                    <div className="search__bar">
                      <img src={Search} alt="" />
                      <input
                        value={searchFilter}
                        onChange={handleSearch}
                        type="text"
                        placeholder="Search by Clinic, UC, City, Mohalla"
                      />
                    </div>
                  </Col>
                  <Col lg={2}>
                    <div className="filter-by-div">
                      <Form.Select
                        className="filter"
                        value={selectedDistrict}
                        onChange={handleReportType}
                      >
                        <option value="">District</option>
                        {districtListings?.map((district) => (
                          <option key={district.id} value={district.id}>
                            {district.name}
                          </option>
                        ))}
                      </Form.Select>
                    </div>
                  </Col>
                  {/* <Col lg={2}>
                    <div className="filter-by-div">
                      <Form.Select
                        value={status}
                        onChange={handleStatus}
                        className="filter"
                      >
                        <option value="">UC</option>
                        <option value="pending">Pending</option>
                        <option value="completed">Completed</option>
                      </Form.Select>
                    </div>
                  </Col> */}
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
                  <th>UC</th>
                  <th>District</th>
                  <th>Mohalla</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody className="customTbody">
                {rows?.length ? (
                  rows?.map((row) => (
                    <tr key={row.id}>
                      <td>{row.id}</td>
                      <td>{row.name}</td>
                      <td>{row.district}</td>
                      <td>{row.mohalla}</td>
                      <td>
                        <div className="iconsWrapTable">
                          <button
                            className="editIcon"
                            onClick={() => handleEditUcModal(row)}
                          />
                          {/* <button className="eyeIcon" /> */}
                          <button
                            onClick={() => handleShowMohallaDelete(row)}
                            className="deleteIcon"
                          />
                        </div>
                      </td>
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
              total={total}
              onPrev={handlePrev}
              onNext={handleNext}
              disablePrev={currentPage === 1}
              disableNext={currentPage === lastPage}
            />

            <button className="refreshButton" onClick={() => {
    setSearchFilter("");
    setSelectedDistrict("");
    getAllUcs(1);
  }}>
              <span className="refreshIcon" />
              Referesh List
            </button>
          </div>

          <div className="d-flex justify-space-between">
            <div className="p-1">
              <button className="addUcMohalla" onClick={handleDistrictModal}>
                Add District
              </button>
            </div>
            <div className="p-1">
              <button className="addUcMohalla" onClick={handleUcModal}>
                Add UC
              </button>
            </div>
            <div className="p-1">
              <button className="addButton" onClick={handleMohallaModal}>
                Add Mohalla
              </button>
            </div>
          </div>
        </div>
      </div>
      <UpsertAddClinicModal
        showUpsertClinicModal={showUpsertClinicModal}
        handleCloseUpsertClinicModal={handleCloseUpsertClinicModal}
        mode={modalMode} // "add" or "edit"
        selectedRow={selectedRow} // null for add, department object for edit
      />
      <AddUc
        districtListings={districtListings}
        showUcPop={showUcPop}
        handleCloseUc={handleCloseUc}
      />
      <AddMohalla
        cleanUcs={cleanUcs}
        getAllUcs={getAllUcs}
        mohallaPop={mohallaPop}
        handleCloseMohalla={handleCloseMohalla}
      />
      <AddDistrictModal
        districtPop={districtPop}
        handleDistrictMohalla={handleDistrictMohalla}
        getDistrictDetails={getDistrictDetails}
      />
      <DeleteMohalla
        mohallaDelete={mohallaDelete}
        handleMohallaDelete={handleMohallaDelete}
        ucData={ucData}
        getAllUcs={getAllUcs}
      />
      <EditUc
        handleCloseEditUc={handleCloseEditUc}
        ucData={ucData}
        districtListings={districtListings}
        editUc={editUc}
        handleCloseMohallaEntry={handleCloseMohallaEntry}
        editMohallaEntry={editMohallaEntry}
        setEditUc={setEditUc}
        setEditMohallaEntry={setEditMohallaEntry}
        getAllUcs={getAllUcs}
        DeleteMohallaFunc={DeleteMohallaFunc}
      />
    </>
  );
};

export default Uc;
