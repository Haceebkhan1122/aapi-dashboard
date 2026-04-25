import React, { useState, useEffect, useCallback } from "react";
import WraperLayout from "../wraperLayout/WraperLayout";
import { Tabs } from "antd";
import "./houseHolds.scss";
import All from "./Tabs/All/All";
import Completed from "./Tabs/Completed/Completed";
import FollowUp from "./Tabs/Followup/FollowUp";
import Pending from "./Tabs/Pending/Pending";
import NotInterested from "./Tabs/NotInterested/NotInterested";
import { useSearchParams } from "react-router-dom";
import PatientProfile from "./patientProfile/PatientProfile";
import { getHouseHoldDetailsAPI, getAllHouseHoldAPI, exportHouseHoldAPI } from "../../apis/households/households.api";
import dayjs from "dayjs";

const HouseHolds = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [isExporting, setIsExporting] = useState(false);
  const [key, setKey] = useState("1"); // active tab key
  const [searchParams, setSearchParams] = useSearchParams();
  const urlPage = Number(searchParams.get("page")) || 1;
  const [currentPage, setCurrentPage] = useState(urlPage - 1);
  const [itemsPerPage, setItemsPerPage] = useState(0);
  const [familyProfileOpen, setFamilyProfileOpen] = useState(false);
  const [patient, setPatient] = useState(null);
  const [tableData, setTableData] = useState([]);
  const [totalCount, setTotalCount] = useState(0);
  const [searchFilter, setSearchFilter] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [rehbarFilter, setRehbarFilter] = useState("");
  const [rehbarData, setRehbarData] = useState([]);
  const [dateRange, setDateRange] = useState(null);

  const tabKeyToStatus = {
    "1": "all",
    "2": "pending",
    "3": "completed",
    "4": "followups",
    "5": "not interested",
  };

    /* -------------------- Debounce Search -------------------- */
    useEffect(() => {
      const t = setTimeout(() => {
        setDebouncedSearch(searchFilter.trim());
      }, 400);
      return () => clearTimeout(t);
    }, [searchFilter]);


  // Open patient profile
  const openPatientProfile = async (memberId, familyId) => {
    try {
      setIsLoading(true);
      const { data } = await getHouseHoldDetailsAPI(familyId, memberId);
      setPatient(data);
      setFamilyProfileOpen(true);
    } catch (error) {
      console.error("openPatientProfile error:", error);
    } finally {
      setIsLoading(false);
    }
  };

  // Fetch households for active tab
  const fetchHouseholds = useCallback(async () => {
    setIsLoading(true);
    try {
      const status = tabKeyToStatus[key];
      const params = { page: currentPage + 1 };

      if (status && status !== "all") params.status = status;

      if (dateRange?.[0] && dateRange?.[1]) {
        params.start_date = dayjs(dateRange[0]).format("DD-MM-YYYY");
        params.end_date = dayjs(dateRange[1]).format("DD-MM-YYYY");
      }

      if (debouncedSearch) params.searchQuery = debouncedSearch;
      if (rehbarFilter) params.rehbar = rehbarFilter;

      const res = await getAllHouseHoldAPI(params);

      const list = res?.data || [];
      const pagination = res?.pagination ?? {};
      const total = pagination.total;
      const perPage = pagination.per_page;

      if (perPage) setItemsPerPage(perPage);

      const mappedData = list.map((item) => ({
        id: item.id,
        code: item.code,
        houseHoldName: item.household_head || "-",
        membersNumber: item.members_count,
        contactNo: item.phone || "-",
        city: item.district || "-",
        gps: item.gps || "-",
        address: item.address || "-",
        assignedTo: item.assign_to || "-",
        status: item.status,
        raw: item,
      }));
      setRehbarData(res?.assigned_to)
      setTableData(mappedData);
      setTotalCount(total);
    } catch (err) {
      console.error(err);
      setTableData([]);
      setTotalCount(0);
    } finally {
      setIsLoading(false);
    }
  }, [key, currentPage, dateRange, debouncedSearch, rehbarFilter]);

  // Export function (generic for all tabs)
  const handleExport = async () => {
    try {
      setIsExporting(true);
      const status = tabKeyToStatus[key];
      const params = { page: currentPage + 1 };
      if (status && status !== "all") params.status = status;

      if (dateRange?.[0] && dateRange?.[1]) {
        params.start_date = dayjs(dateRange[0]).format("DD-MM-YYYY");
        params.end_date = dayjs(dateRange[1]).format("DD-MM-YYYY");
      }

      if (debouncedSearch) params.searchQuery = debouncedSearch;
      if (rehbarFilter) params["assign_to[]"] = rehbarFilter;

      const res = await exportHouseHoldAPI(params);

      const blob = new Blob([res], { type: "text/csv" });
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `households_${status}.csv`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error("Export failed", error);
    } finally {
      setIsExporting(false);
    }
  };

  // Sync URL page
  useEffect(() => {
    if (!searchParams.get("page")) {
      setSearchParams({ page: String(currentPage + 1) }, { replace: true });
    }
  }, []);

  useEffect(() => {
    const urlP = Number(searchParams.get("page")) || 1;
    if (currentPage !== urlP - 1) setCurrentPage(urlP - 1);
  }, [searchParams]);

  useEffect(() => {
    const desired = currentPage + 1;
    const urlP = Number(searchParams.get("page")) || 1;
    if (urlP !== desired) setSearchParams({ page: String(desired) }, { replace: true });
  }, [currentPage]);

  // Refetch on tab change or filters
  useEffect(() => {
    fetchHouseholds();
  }, [key, currentPage, fetchHouseholds]);

  // Tab change
  const onchange = (activeKey) => {
    setKey(activeKey);
    setCurrentPage(0);

    setSearchFilter("");
    setDebouncedSearch("");
    setRehbarFilter("");
    setDateRange(null);
  };

  const items = [
    { key: "1", label: "All", children: <All tableData={tableData} isLoading={isLoading} fetchHouseholds={fetchHouseholds} handleExport={handleExport} currentPage={currentPage} setCurrentPage={setCurrentPage} itemsPerPage={itemsPerPage} onOpenPatient={openPatientProfile} searchFilter={searchFilter} setSearchFilter={setSearchFilter} rehbarFilter={rehbarFilter} setRehbarFilter={setRehbarFilter} rehbarData={rehbarData} dateRange={dateRange} setDateRange={setDateRange} totalCount={totalCount}  /> },
    { key: "2", label: "Pending", children: <Pending tableData={tableData} isLoading={isLoading} fetchHouseholds={fetchHouseholds} handleExport={handleExport} currentPage={currentPage} setCurrentPage={setCurrentPage} itemsPerPage={itemsPerPage} onOpenPatient={openPatientProfile} searchFilter={searchFilter} setSearchFilter={setSearchFilter} rehbarFilter={rehbarFilter} setRehbarFilter={setRehbarFilter} rehbarData={rehbarData} dateRange={dateRange} setDateRange={setDateRange} totalCount={totalCount} /> },
    { key: "3", label: "Completed", children: <Completed tableData={tableData} isLoading={isLoading} fetchHouseholds={fetchHouseholds} handleExport={handleExport} currentPage={currentPage} setCurrentPage={setCurrentPage} itemsPerPage={itemsPerPage}  onOpenPatient={openPatientProfile} searchFilter={searchFilter} setSearchFilter={setSearchFilter} rehbarFilter={rehbarFilter} setRehbarFilter={setRehbarFilter} rehbarData={rehbarData} dateRange={dateRange} setDateRange={setDateRange} totalCount={totalCount} /> },
    { key: "4", label: "Followup", children: <FollowUp tableData={tableData} isLoading={isLoading} fetchHouseholds={fetchHouseholds} handleExport={handleExport} currentPage={currentPage} setCurrentPage={setCurrentPage} itemsPerPage={itemsPerPage}  onOpenPatient={openPatientProfile} searchFilter={searchFilter} setSearchFilter={setSearchFilter} rehbarFilter={rehbarFilter} setRehbarFilter={setRehbarFilter} rehbarData={rehbarData} dateRange={dateRange} setDateRange={setDateRange} totalCount={totalCount} /> },
    { key: "5", label: "Not Interested", children: <NotInterested tableData={tableData} isLoading={isLoading} fetchHouseholds={fetchHouseholds} handleExport={handleExport} currentPage={currentPage} setCurrentPage={setCurrentPage} itemsPerPage={itemsPerPage} onOpenPatient={openPatientProfile} searchFilter={searchFilter} setSearchFilter={setSearchFilter} rehbarFilter={rehbarFilter} setRehbarFilter={setRehbarFilter} rehbarData={rehbarData} dateRange={dateRange} setDateRange={setDateRange} totalCount={totalCount} /> },
  ];

  return (
    <WraperLayout className="settings">
      <div className="setting-wrap">
        {familyProfileOpen ? (
          <PatientProfile patient={patient} onClose={() => setFamilyProfileOpen(false)} />
        ) : (
          <Tabs activeKey={key} items={items} onChange={onchange} />
        )}
      </div>
    </WraperLayout>
  );
};

export default HouseHolds;
