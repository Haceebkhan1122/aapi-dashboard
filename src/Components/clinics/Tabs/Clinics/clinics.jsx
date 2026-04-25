import React, { useState, useMemo, useEffect } from "react";
import Search from "../../../../assets/images/svg/search-light.svg";
import { Row, Col, Form, Table } from "react-bootstrap";
import "./clinic.scss";
import UpsertAddClinicModal from "../../../modals/upsertClinicModal/UpsertClinicModal";
import PaginationFooter from "../../../paginationFooter/PaginationFooter";
import API from "../../../../services/httpService";
import { toast } from "react-toastify";
import { useSearchParams } from "react-router-dom";
import DeleteMohalla from "../../../modals/deleteMohalla/DeleteMohalla";
import ViewClinicModal from "../../../viewClinicModal/ViewClinicModal";

const Clinics = ({
  searchParams,
  setSearchParams,
  currentPage,
  setCurrentPage,
}) => {
  const [isLoading, setIsLoading] = useState(false);
  const [searchFilter, setSearchFilter] = useState("");
  const [allUCs, setAllUCs] = useState([]);
  const [selectedDistrict, setSelectedDistrict] = useState(null);
  const [selectedUC, setSelectedUC] = useState(null);
  const [showUpsertClinicModal, setShowUpsertClinicModal] = useState(false);
  const [modalMode, setModalMode] = useState("Add");
  const [selectedRow, setSelectedRow] = useState(null);
  const [tableData, setTableData] = useState([]);
  const [allDistricts, setAllDistricts] = useState([]);
  const [mohallaDelete, setMohallaDelete] = useState(false);
  const [pagination, setPagination] = useState({
    current_page: 1,
    last_page: 1,
    per_page: 50,
    total: 0,
  });

  useEffect(() => {
    if (!searchParams.get("page")) {
      setSearchParams({ page: "1" }, { replace: true });
    }
  }, []);

  useEffect(() => {
    const p = Number(searchParams.get("page")) || 1;
    if (p !== currentPage) {
      setCurrentPage(p);
    }
  }, [searchParams]);

  useEffect(() => {
    setSearchParams({ page: String(currentPage) }, { replace: true });
  }, [currentPage]);

  const handleShowClinicAdd = () => {
    setModalMode("Add");
    setSelectedRow(null);
    setShowUpsertClinicModal(true);
  };

  const handleShowClinicEdit = (department) => {
    console.log("department ===>>>>", department);
    setModalMode("Update");
    setSelectedRow(department);
    setShowUpsertClinicModal(true);
  };


  const handleShowClinicView = (department) => {
    setSelectedRow(department);
    setShowViewClinic(true);
  };

  const [fromCLinic, setFromCLinic] = useState(false);

  const handleDeleteClinic = async (department) => {
    setSelectedRow(department);
    setMohallaDelete(true);
    setFromCLinic(true)
  };


  const [showViewClinic, setShowViewClinic] = useState(false);
  

  const handleCloseView = () => {
    setShowViewClinic(false);
    setSelectedRow(null);
  };

  const getAllDistricts = async () => {
    try {
      const response = await API.get("/admin/district/getAllDistricts");
      if (response?.status) {
        setAllDistricts(response?.data);
      } else {
        setAllDistricts([]);
      }
    } catch (error) {
      setAllDistricts([]);
      console.log("error", error);
    }
  };

  useEffect(() => {
    getAllDistricts();
  }, []);

  const getAllUCs = async (val) => {
    try {
      const response = await API.get(`/admin/uc/getAllUcs?districtId=${val}`);
      if (response?.status) {
        setAllUCs(response?.data);
      } else {
        setAllUCs([]);
      }
    } catch (error) {
      setAllUCs([]);
      console.log("error", error);
    }
  };

const handleDistrict = (e) => {
  const { value } = e.target;

  setSelectedDistrict(value || null);
  setSelectedUC(null);      // reset UC when district changes

  if (value) {
    getAllUCs(value);
  } else {
    setAllUCs([]);          // clear UC dropdown
  }
};
  
  const handleCloseUpsertClinicModal = () => {
    setShowUpsertClinicModal(false);
    setSelectedRow(null);
  };


  const startIndex =
    pagination?.total > 0
      ? (pagination?.current_page - 1) * pagination?.per_page + 1
      : 0;
  const endIndex = Math.min(
    pagination?.current_page * pagination?.per_page,
    pagination?.total,
  );

  const handlePrev = () => {
    if (currentPage > 1) setCurrentPage((p) => p - 1);
  };

  const handleNext = () => {
    if (currentPage < pagination.last_page) {
      setCurrentPage((p) => p + 1);
    }
  };

 const handleUC = (e) => {
  const { value } = e.target;
  setSelectedUC(value || null);
};


  const getAllClinics = async () => {
    setIsLoading(true);
    try {
      const response = await API.get("/admin/clinic/getAllClinics", {
        params: {
          searchQuery: searchFilter || "",
          districtId: selectedDistrict,
          ucId: selectedUC,
          page: currentPage,
        },
      });
      if (response?.status) {
        setTableData(response?.data);
        setPagination(response?.pagination);
      } else {
        toast.error(response?.responseMessage || "Something went wrong");
      }
    } catch (err) {
      toast.error("Something went wrong");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    getAllClinics();
  }, [searchFilter, selectedDistrict, selectedUC, currentPage]);

  const handleMohallaDelete = () => {
    setMohallaDelete(false);
  };

  return (
    <>
      {isLoading && "Loading..."}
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
                        type="text"
                        placeholder="Search by Clinic, UC, City, Mohalla"
                        onChange={(e) => setSearchFilter(e.target.value)}
                      />
                    </div>
                  </Col>
                  <Col lg={2}>
                    <div className="filter-by-div">
                      <Form.Select
                        defaultValue={selectedRow?.districtId || ""}
                        className="filter clinicsModal"
                        value={selectedDistrict}
                        name="districtId"
                        onChange={handleDistrict}
                      >
                        <option value="">Select District</option>
                        {allDistricts?.length > 0 &&
                          allDistricts?.map((item) => {
                            return (
                              <>
                                <option key={item.id} value={item?.id}> {item?.name} </option>
                              </>
                            );
                          })}
                      </Form.Select>
                    </div>
                  </Col>
                  <Col lg={2}>
                    <div className="filter-by-div">
                      <Form.Select
                        defaultValue={selectedRow?.ucId || ""}
                        className="filter clinicsModal"
                        value={selectedUC}
                        name="ucId"
                        onChange={handleUC}
                      >
                        <option value="">Select UC</option>
                        {allUCs?.length > 0 &&
                          allUCs?.map((item) => {
                            return (
                              <>
                                <option value={item?.id}> {item?.name} </option>
                              </>
                            );
                          })}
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
                  <th>Clinic Name</th>
                  <th>District</th>
                  <th>UC</th>
                  <th>Mohalla</th>
                  <th>GPS</th>
                  <th>Address</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody className="customTbody">
                {tableData?.length ? (
                  tableData?.map((row) => (
                    <tr key={row.id}>
                      <td>{row.id}</td>
                      <td>{row.clinicName}</td>
                      <td>{row.district}</td>
                      <td>{row.uc}</td>
                      <td>{row.mohalla}</td>
                      <td>{row.gps}</td>
                      <td>{row.address}</td>
                      <td>
                        <div className="iconsWrapTable">
                          <button
                            className="editIcon"
                            onClick={() => handleShowClinicEdit(row)}
                          />
                          <button className="eyeIcon" onClick={() => handleShowClinicView(row)} />
                          <span className={"deleteIcon"} onClick={() => handleDeleteClinic(row)}></span>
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
              total={pagination?.total}
              onPrev={handlePrev}
              onNext={handleNext}
              disablePrev={pagination?.current_page === 1}
              disableNext={pagination?.current_page === pagination?.last_page}
            />
            <button className="refreshButton" onClick={getAllClinics}>
              <span className="refreshIcon" />
              Refresh List
            </button>
          </div>

          <div>
            <button className="addButton" onClick={handleShowClinicAdd}>
              Add
            </button>
          </div>
        </div>
      </div>
      <UpsertAddClinicModal
        showUpsertClinicModal={showUpsertClinicModal}
        handleCloseUpsertClinicModal={handleCloseUpsertClinicModal}
        mode={modalMode} // "add" or "edit"
        selectedRow={selectedRow} // null for add, department object for edit
        getAllClinics={getAllClinics}
      />
      <ViewClinicModal
        showUpsertClinicModal={showViewClinic}
        handleCloseUpsertClinicModal={handleCloseView}
        mode={modalMode} // "add" or "edit"
        selectedRow={selectedRow} 
        getAllClinics={getAllClinics}
      />
      <DeleteMohalla
        mohallaDelete={mohallaDelete}
        selectedRow={selectedRow}
        fromCLinic={fromCLinic}
        getAllUcs={getAllUCs}
        setFromCLinic={setFromCLinic}
        handleMohallaDelete={handleMohallaDelete}
        getAllClinics={getAllClinics}
      />
    </>
  );
};  

export default Clinics;
