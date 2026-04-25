import React, { useEffect, useState, useRef } from "react";
import WraperLayout from "../wraperLayout/WraperLayout";
import { Tabs } from "antd";
import Followup from "../followup/Followup";
import AllTabFollowUp from "./tabsFollowup/All";
import API from "../../services/httpService";
import "./followUpTable.scss";

const FollowUpTable = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [tabState, setTabState] = useState(true);
  const [clinics, setClinics] = useState([]);
  const [clinicId, setClinicId] = useState("");
  const [services, setServices] = useState([]);
  const [serviceType, setServiceType] = useState("");
  const [entered, setEntered] = useState([]);
  const [enteredBy, setEnteredBy] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);
  const [formDetails, setFormDetails] = useState(null);
  const [tabStatus, setTabStatus] = useState([]);
  const [activeSlug, setActiveSlug] = useState("all");
  const [tabData, setTabData] = useState([]);
  const [pagination, setPagination] = useState({});

  const [addLabTestTemplate, setAddLabTestTemplate] = useState(false);
  const [editLabTestTemplate, setEditLabTestTemplate] = useState(false);
  const [addNewListTemplate, setAddNewListTemplate] = useState(false);
  const [editPriceForm, setEditPriceForm] = useState(false);

  const [formData, setFormData] = useState({
    form_id: "4",
    patient_name: "Muhammad Akbar",
    visited_clinic: null,
    financial_barriers: "",
    access_distance_barriers: "",
    health_perception_barriers: "",
    quality_trust_barriers: "",
    social_cultural_barriers: "",
    information_knowledge_barriers: "",
    system_facility_barriers: "",
    other_barriers: "",
    clinic_visit_date_type: "",
    primary_barrier: "",
    tried_visiting_clinic: null,
    alternative_actions: [],
    visit_support_needed: [],
    other_action_text: "",
    other_help_text: "",
    health_education_provided: null,
    condition: "",
    clinic_visit_date: "",
    visit_confidence: "",
    preferred_contact_time: "",
    overall_satisfaction: null,
    visit_ratings: {},
    medicine_received: "",
    visit_likes: "",
    visit_improvements: "",
    recommend_clinic: "",
    interaction_rating: "",
    program_feedback: "",
  });

  // Debounce + latest request tracking
  const searchTimeout = useRef(null);
  const latestRequestRef = useRef(0);

  // --- Fetch List ---
  const fetchList = async (status = "all", page = 1, searchValue = searchQuery) => {
    const requestId = ++latestRequestRef.current;
    setIsLoading(true);
    setTabData([]);

    try {
      const params = { status, page };
      if (clinicId) params.clinic_id = clinicId;
      if (serviceType) params.service_type = serviceType;
      if (enteredBy) params.referred_by = enteredBy;
      if (searchValue) params.searchQuery = searchValue;
      if (startDate) params.start_date = startDate;
      if (endDate) params.end_date = endDate;

      const response = await API.get("/admin/followups/list", { params });

      // Only update if this is the latest request
      if (requestId === latestRequestRef.current) {
        if (response?.status) {
          setClinics(response?.filters?.clinics || []);
          setServices(response?.filters?.services || []);
          setEntered(response?.filters?.users || []);
          setTabStatus(response?.filters?.statuses || []);
          setTabData(response?.data || []);
          setPagination(response?.pagination || {});
        } else {
          setTabData([]);
          setPagination({});
        }
      }
    } catch (error) {
      if (requestId === latestRequestRef.current) {
        setTabData([]);
        setPagination({});
      }
    } finally {
      if (requestId === latestRequestRef.current) setIsLoading(false);
    }
  };

  // --- Initial fetch ---
  useEffect(() => {
    fetchList();
  }, []);

  // --- Filters except search ---
  useEffect(() => {
    fetchList(activeSlug);
  }, [clinicId, serviceType, enteredBy, startDate, endDate, activeSlug]);

  // --- Debounced search handler ---
  const handleSearch = (e) => {
    const value = e.target.value;
    setSearchQuery(value);
    setTabData([]); // clear table immediately

    if (searchTimeout.current) clearTimeout(searchTimeout.current);

    searchTimeout.current = setTimeout(() => {
      fetchList(activeSlug, 1, value); // pass latest value directly
    }, 400);
  };

  // --- Tab / Page ---
  const onChangeTab = (key) => {
    setActiveSlug(key);
    fetchList(key);
  };

  const onPageChange = (page) => {
    fetchList(activeSlug, page);
  };

  // --- Form handling ---
  const formHandle = (row) => {
    setShowForm(true);
    setTabState(false);
    setFormDetails(row);
  };

  const getFilledForm = async (id) => {
    try {
      await API.get(`/admin/followups/clinic-referrals-form/${id}`);
    } catch (error) {
      console.error("Error fetching filled form", error);
    }
  };

  useEffect(() => {
    if (formDetails?.is_form === 1 && formDetails?.id) {
      getFilledForm(formDetails.id);
    }
  }, [formDetails]);

  // --- Tabs items ---
  const items = tabStatus.map((tab) => ({
    key: tab.slug,
    label: tab.name,
    children: (
      <AllTabFollowUp
        data={tabData}
        pagination={pagination}
        onPageChange={onPageChange}
        setEditPriceForm={setEditPriceForm}
        editPriceForm={editPriceForm}
        addLabTestTemplate={addLabTestTemplate}
        editLabTestTemplate={editLabTestTemplate}
        setAddLabTestTemplate={setAddLabTestTemplate}
        setEditLabTestTemplate={setEditLabTestTemplate}
        addNewListTemplate={addNewListTemplate}
        setAddNewListTemplate={setAddNewListTemplate}
        clinics={clinics}
        setClinicId={setClinicId}
        clinicId={clinicId}
        services={services}
        setServiceType={setServiceType}
        serviceType={serviceType}
        entered={entered}
        setEnteredBy={setEnteredBy}
        enteredBy={enteredBy}
        handleSearch={handleSearch}
        searchQuery={searchQuery}
        setStartDate={setStartDate}
        setShowForm={setShowForm}
        formHandle={formHandle}
        setEndDate={setEndDate}
        activeSlug={activeSlug}
        isLoading={isLoading}
        setIsLoading={setIsLoading}
        fetchList={fetchList}
      />
    ),
  }));

  return (
    <>
      {tabState && (
        <WraperLayout className="settings">
          <div className="setting-wrap">
            <Tabs activeKey={activeSlug} items={items} onChange={onChangeTab} />
          </div>
        </WraperLayout>
      )}
      {showForm && (
        <Followup
          formData={formData}
          fetchList={fetchList}
          setFormData={setFormData}
          formDetails={formDetails}
          setTabState={setTabState}
          setShowForm={setShowForm}
        />
      )}
    </>
  );
};

export default FollowUpTable;
