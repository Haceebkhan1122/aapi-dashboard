import React, { useEffect, useState } from "react";
import "./follow.scss";
import { Accordion, Col, Form, Row } from "react-bootstrap";
import WraperLayout from "../wraperLayout/WraperLayout";
import API from "../../services/httpService";

const Followup = ({
  setShowForm,
  setTabState,
  formDetails,
  formData,
  setFormData,
  fetchList,
}) => {
  const formBack = () => {
    setTabState(true);
    setShowForm(false);
  };

  const handleChange = (key, value) => {
    setFormData((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  const [activeKey, setActiveKey] = useState("0");

  const toggleAccordion = (key) => {
    setActiveKey((prev) => (prev === key ? null : key));
  };

  const buildClinicReferralPayload = (data) => {
    return {
      form_id: formDetails.id,
      patient_name: formDetails.name,

      visited_clinic: Boolean(data.visited_clinic),
      tried_visiting_clinic: Boolean(data.tried_visiting_clinic),
      health_education_provided: Boolean(data.health_education_provided),

      financial_barriers: data.financial_barriers || null,
      access_distance_barriers: data.access_distance_barriers || null,
      health_perception_barriers: data.health_perception_barriers || null,
      quality_trust_barriers: data.quality_trust_barriers || null,
      social_cultural_barriers: data.social_cultural_barriers || null,
      information_knowledge_barriers:
        data.information_knowledge_barriers || null,
      system_facility_barriers: data.system_facility_barriers || null,
      other_barriers: data.other_barriers || null,

      primary_barrier: data.primary_barrier || null,

      alternative_actions: formData.alternative_actions.map((action) =>
        action === "other_action"
          ? formData.other_action_text || "Other"
          : action,
      ),

      visit_support_needed: formData.visit_support_needed.map((item) =>
        item === "other_help" ? formData.other_help_text || "Other" : item,
      ),

      condition: data.condition || null,
      clinic_visit_date: data.clinic_visit_date || null,
      visit_confidence: data.visit_confidence || null,
      preferred_contact_time: data.preferred_contact_time || null,

      overall_satisfaction:
        typeof data.overall_satisfaction === "number"
          ? data.overall_satisfaction
          : null,

      visit_ratings:
        data.visit_ratings && Object.keys(data.visit_ratings).length > 0
          ? data.visit_ratings
          : null,

      medicine_received: data.medicine_received || null,

      visit_likes: data.visit_likes || null,
      visit_improvements: data.visit_improvements || null,
      recommend_clinic: data.recommend_clinic || null,
      interaction_rating: data.interaction_rating || null,
      program_feedback: data.program_feedback || null,
    };
  };

  const submitForm = async () => {
    try {
      const payload = buildClinicReferralPayload(formData);

      const res = await API.post(
        "/admin/followups/clinic-referrals-form",
        payload,
      );
      if (res?.status == true) {
        setTabState(true);
        setShowForm(false);
        fetchList();
      }
    } catch (err) {
      console.error(err);
    }
  };

  const normalizeFollowupData = (data) => ({
    form_id: data.form_id ?? "4",
    patient_name: data.patient_name ?? "",

    // booleans
    visited_clinic:
      typeof data.visited_clinic === "boolean" ? data.visited_clinic : null,

    tried_visiting_clinic:
      typeof data.tried_visiting_clinic === "boolean"
        ? data.tried_visiting_clinic
        : null,

    health_education_provided:
      typeof data.health_education_provided === "boolean"
        ? data.health_education_provided
        : null,

    financial_barriers: data.financial_barriers ?? "",
    access_distance_barriers: data.access_distance_barriers ?? "",
    health_perception_barriers: data.health_perception_barriers ?? "",
    quality_trust_barriers: data.quality_trust_barriers ?? "",
    social_cultural_barriers: data.social_cultural_barriers ?? "",
    information_knowledge_barriers: data.information_knowledge_barriers ?? "",
    system_facility_barriers: data.system_facility_barriers ?? "",
    other_barriers: data.other_barriers ?? "",

    primary_barrier: data.primary_barrier ?? "",

    alternative_actions: Array.isArray(data.alternative_actions)
      ? data.alternative_actions
      : [],

    visit_support_needed: Array.isArray(data.visit_support_needed)
      ? data.visit_support_needed
      : [],

    other_action_text: data.alternative_other_reason ?? "",
    other_help_text: data.other_help_text ?? "",

    condition: data.condition ?? "",
    clinic_visit_date: data.clinic_visit_date ?? "",
    clinic_visit_date_type: data.form_date ?? "",

    visit_confidence: data.visit_confidence ?? "",
    preferred_contact_time: data.preferred_contact_time ?? "",

    overall_satisfaction:
      typeof data.overall_satisfaction === "number"
        ? data.overall_satisfaction
        : null,

    visit_ratings:
      data.visit_ratings && typeof data.visit_ratings === "object"
        ? data.visit_ratings
        : {},

    medicine_received: data.medicine_received ?? "",

    visit_likes: data.visit_likes ?? "",
    visit_improvements: data.visit_improvements ?? "",
    recommend_clinic: data.recommend_clinic ?? "",
    interaction_rating: data.interaction_rating ?? "",
    program_feedback: data.program_feedback ?? "",
  });

  useEffect(() => {
    if (formDetails?.is_form === 1 && formDetails?.form) {
      setFormData(normalizeFollowupData(formDetails.form));
    }
  }, [formDetails]);


  return (
    <>
      <WraperLayout className="settings">
        <div className="followWraper">
          <div className="titleWraperHead">
            <div className="titleHead">
              <span className="backArrow" onClick={formBack}>
                {" "}
              </span>
              <h2> Form </h2>
              <h5 className="iccc">
                {" "}
                ID: {formDetails?.id}/{formDetails?.houseHoldNumber}/
                {formDetails?.name}{" "}
              </h5>
            </div>
            <div className="date">{formDetails?.referredOn}</div>
          </div>
          <div className="accordionWraper">
            <Accordion activeKey={activeKey}>
              <Accordion.Item eventKey="0" onClick={() => toggleAccordion("0")}>
                <Accordion.Header onClick={(e) => e.preventDefault()}>
                  <div className="d-flex align-items-center tw-justify-between tw-pr-9 w-100">
                    <span className="clinicicon"></span>
                    <div className="iconsNdHeading">
                      <h4 className="cll">Clinic Visit</h4>
                      <span
                        className={`accordionArrowChev ${
                          activeKey === "0" ? "open" : ""
                        }`}
                      />
                    </div>
                  </div>
                </Accordion.Header>
                <Accordion.Body onClick={(e) => e.stopPropagation()}>
                  <h5 className="titleAccordSub">
                    Have you visited the Clinic for your Condition?
                  </h5>
                  <Row>
                    <Col lg={3}>
                      <div className="d-flex gap-5">
                        <div className="single customRadioo">
                          <div className="wrapeInp">
                            <input
                              type="radio"
                              id="visited_yes"
                              name="visited_clinic"
                              checked={formData.visited_clinic === true}
                              onChange={() =>
                                handleChange("visited_clinic", true)
                              }
                            />
                            <span></span>
                          </div>
                          <label htmlFor="visited_yes">Yes</label>
                        </div>
                        <div className="single customRadioo">
                          <div className="wrapeInp">
                            <input
                              type="radio"
                              id="visited_no"
                              name="visited_clinic"
                              checked={formData.visited_clinic === false}
                              onChange={() =>
                                handleChange("visited_clinic", false)
                              }
                            />
                            <span></span>
                          </div>
                          <label htmlFor="visited_no">No</label>
                        </div>
                      </div>
                    </Col>
                  </Row>
                </Accordion.Body>
              </Accordion.Item>
              <Accordion.Item eventKey="1" onClick={() => toggleAccordion("1")}>
                <Accordion.Header onClick={(e) => e.preventDefault()}>
                  <div className="iconsNdHeading">
                    <div className="d-flex align-items-center tw-justify-between tw-pr-9 w-100">
                      <h4>
                        What are the MAIN reasons you have not visited the
                        clinic?
                      </h4>
                    </div>
                    <span
                      className={`accordionArrowChev ${
                        activeKey === "1" ? "open" : ""
                      }`}
                    />
                  </div>
                </Accordion.Header>
                <Accordion.Body onClick={(e) => e.stopPropagation()}>
                  <Col lg={12}>
                    <Row>
                      {/* Financial Barriers */}
                      <Col lg={3}>
                        <div className="single_field customSelect">
                          <label htmlFor="">Financial Barriers</label>
                          <Form.Select
                            value={formData.financial_barriers || ""}
                            onChange={(e) =>
                              handleChange("financial_barriers", e.target.value)
                            }
                          >
                            <option value="">Select</option>
                            <option value="Cost of consultation">
                              Cost of consultation
                            </option>
                            <option value="Cost of medicines">
                              Cost of medicines
                            </option>
                            <option value="Cost of tests">Cost of tests</option>
                            <option value="Transport cost">
                              Transport cost
                            </option>
                            <option value="Lost income">Lost income</option>
                          </Form.Select>
                        </div>
                      </Col>

                      {/* Access/Distance Barriers */}
                      <Col lg={3}>
                        <div className="single_field customSelect">
                          <label htmlFor="">Access/Distance Barriers</label>
                          <Form.Select
                            value={formData.access_distance_barriers || ""}
                            onChange={(e) =>
                              handleChange(
                                "access_distance_barriers",
                                e.target.value,
                              )
                            }
                          >
                            <option value="">Select</option>
                            <option value="Clinic too far">
                              Clinic too far
                            </option>
                            <option value="No transport available">
                              No transport available
                            </option>
                            <option value="Long waiting time">
                              Long waiting time
                            </option>
                            <option value="Inconvenient timings">
                              Inconvenient timings
                            </option>
                          </Form.Select>
                        </div>
                      </Col>

                      {/* Health Perception Barriers */}
                      <Col lg={3}>
                        <div className="single_field customSelect">
                          <label htmlFor="">Health Perception Barriers</label>
                          <Form.Select
                            value={formData.health_perception_barriers || ""}
                            onChange={(e) =>
                              handleChange(
                                "health_perception_barriers",
                                e.target.value,
                              )
                            }
                          >
                            <option value="">Select</option>
                            <option value="Feeling better now">
                              Feeling better now
                            </option>
                            <option value="Don't think it's serious">
                              Don't think it's serious
                            </option>
                            <option value="Afraid of diagnosis">
                              Afraid of diagnosis
                            </option>
                            <option value="Waiting to see if improves">
                              Waiting to see if improves
                            </option>
                          </Form.Select>
                        </div>
                      </Col>

                      {/* Quality/Trust Barriers */}
                      <Col lg={3}>
                        <div className="single_field customSelect">
                          <label htmlFor="">Quality/Trust Barriers</label>
                          <Form.Select
                            value={formData.quality_trust_barriers || ""}
                            onChange={(e) =>
                              handleChange(
                                "quality_trust_barriers",
                                e.target.value,
                              )
                            }
                          >
                            <option value="">Select</option>
                            <option value="Don't trust doctors">
                              Don't trust doctors
                            </option>
                            <option value="Had bad experience before">
                              Had bad experience before
                            </option>
                            <option value="Prefer traditional healers">
                              Prefer traditional healers
                            </option>
                            <option value="Heard negative reviews">
                              Heard negative reviews
                            </option>
                          </Form.Select>
                        </div>
                      </Col>

                      {/* Social/Cultural Barriers */}
                      <Col lg={3}>
                        <div className="single_field customSelect">
                          <label htmlFor="">Social/Cultural Barriers</label>
                          <Form.Select
                            value={formData.social_cultural_barriers || ""}
                            onChange={(e) =>
                              handleChange(
                                "social_cultural_barriers",
                                e.target.value,
                              )
                            }
                          >
                            <option value="">Select</option>
                            <option value="Family doesn't allow">
                              Family doesn't allow
                            </option>
                            <option value="No one to accompany">
                              No one to accompany
                            </option>
                            <option value="Cultural restrictions">
                              Cultural restrictions
                            </option>
                            <option value="Gender concerns">
                              Gender concerns
                            </option>
                          </Form.Select>
                        </div>
                      </Col>

                      {/* Information/Knowledge Barriers */}
                      <Col lg={3}>
                        <div className="single_field customSelect">
                          <label htmlFor="">
                            Information/Knowledge Barriers
                          </label>
                          <Form.Select
                            value={
                              formData.information_knowledge_barriers || ""
                            }
                            onChange={(e) =>
                              handleChange(
                                "information_knowledge_barriers",
                                e.target.value,
                              )
                            }
                          >
                            <option value="">Select</option>
                            <option value="Forgot appointment">
                              Forgot appointment
                            </option>
                            <option value="Don't know where to go">
                              Don't know where to go
                            </option>
                            <option value="Don't understand condition">
                              Don't understand condition
                            </option>
                            <option value="Lost referral slip">
                              Lost referral slip
                            </option>
                          </Form.Select>
                        </div>
                      </Col>

                      {/* System/Facility Barriers */}
                      <Col lg={3}>
                        <div className="single_field customSelect">
                          <label htmlFor="">System/Facility Barriers</label>
                          <Form.Select
                            value={formData.system_facility_barriers || ""}
                            onChange={(e) =>
                              handleChange(
                                "system_facility_barriers",
                                e.target.value,
                              )
                            }
                          >
                            <option value="">Select</option>
                            <option value="Clinic was closed">
                              Clinic was closed
                            </option>
                            <option value="Doctor unavailable">
                              Doctor unavailable
                            </option>
                            <option value="No appointment slots">
                              No appointment slots
                            </option>
                            <option value="Long registration process">
                              Long registration process
                            </option>
                          </Form.Select>
                        </div>
                      </Col>

                      {/* Other Barriers */}
                      <Col lg={3}>
                        <div className="single_field">
                          <label htmlFor="otherBarriers">Other Barriers</label>
                          <Form.Control
                            type="text"
                            id="otherBarriers"
                            placeholder="Specify other barrier"
                            value={formData.other_barriers || ""}
                            onChange={(e) =>
                              handleChange("other_barriers", e.target.value)
                            }
                            className="tw-bg-[#F1F8FE] otherBarriers tw-border-none"
                          />
                        </div>
                      </Col>
                    </Row>
                  </Col>
                </Accordion.Body>
              </Accordion.Item>

              <Accordion.Item eventKey="2" onClick={() => toggleAccordion("2")}>
                <Accordion.Header onClick={(e) => e.preventDefault()}>
                  <div className="iconsNdHeading">
                    <div className="d-flex align-items-center tw-justify-between tw-pr-9 w-100">
                      <h4>
                        Which of these barriers is the MOST IMPORTANT reason
                        preventing you from visiting?
                      </h4>
                    </div>
                    <span
                      className={`accordionArrowChev ${
                        activeKey === "2" ? "open" : ""
                      }`}
                    />
                  </div>
                </Accordion.Header>
                <Accordion.Body onClick={(e) => e.stopPropagation()}>
                  <Col lg={12}>
                    <Row>
                      {/* Primary Barrier */}
                      <Col lg={3}>
                        <div className="single_field customSelect">
                          <label htmlFor="">Reason</label>
                          <Form.Select
                            value={formData.primary_barrier || ""}
                            onChange={(e) =>
                              handleChange("primary_barrier", e.target.value)
                            }
                          >
                            <option value="">Select</option>
                            <option value="Financial Barriers">
                              Financial Barriers
                            </option>
                            <option value="Access/Distance Barriers">
                              Access/Distance Barriers
                            </option>
                            <option value="Health Perception Barriers">
                              Health Perception Barriers
                            </option>
                            <option value="Quality/Trust Barriers">
                              Quality/Trust Barriers
                            </option>
                            <option value="Social/Cultural Barriers">
                              Social/Cultural Barriers
                            </option>
                            <option value="Information/Knowledge Barriers">
                              Information/Knowledge Barriers
                            </option>
                            <option value="System/Facility Barriers">
                              System/Facility Barriers
                            </option>
                            <option value={formData.other_barriers || ""}>
                              {formData.other_barriers || "Other"}
                            </option>
                          </Form.Select>
                        </div>
                      </Col>

                      {/* Tried Visiting Clinic */}
                      <Col lg={3} className="my-auto">
                        <Row className="single_field">
                          <h5 className="titleAccordSubLabel">
                            Have you tried visiting the Clinic for your
                            Condition?
                          </h5>
                          <Col lg={3}>
                            <div className="single customRadioo">
                              <div className="wrapeInp">
                                <input
                                  type="radio"
                                  id="tried_visited_yes"
                                  name="tried_visiting_clinic"
                                  checked={
                                    formData.tried_visiting_clinic === true
                                  }
                                  onChange={() =>
                                    handleChange("tried_visiting_clinic", true)
                                  }
                                />
                                <span></span>
                              </div>
                              <label htmlFor="tried_visited_yes">Yes</label>
                            </div>
                          </Col>
                          <Col lg={3}>
                            <div className="single customRadioo">
                              <div className="wrapeInp">
                                <input
                                  type="radio"
                                  id="tried_visited_no"
                                  name="tried_visiting_clinic"
                                  checked={
                                    formData.tried_visiting_clinic === false
                                  }
                                  onChange={() =>
                                    handleChange("tried_visiting_clinic", false)
                                  }
                                />
                                <span></span>
                              </div>
                              <label htmlFor="tried_visited_no">No</label>
                            </div>
                          </Col>
                        </Row>
                      </Col>
                    </Row>
                  </Col>
                </Accordion.Body>
              </Accordion.Item>

              <Accordion.Item eventKey="3" onClick={() => toggleAccordion("3")}>
                <Accordion.Header onClick={(e) => e.preventDefault()}>
                  <div className="iconsNdHeading">
                    <div className="d-flex align-items-center tw-justify-between tw-pr-9 w-100">
                      <h4>
                        WHAT HAVE YOU DONE INSTEAD OF VISITING THE CLINIC FOR
                        YOUR CONDITION?
                      </h4>
                    </div>
                    <span
                      className={`accordionArrowChev ${
                        activeKey === "3" ? "open" : ""
                      }`}
                    />
                  </div>
                </Accordion.Header>
                <Accordion.Body onClick={(e) => e.stopPropagation()}>
                  <Col lg={12}>
                    <Row className="gy-3">
                      {[
                        {
                          id: "nothing",
                          label: "Nothing – waiting to see if it gets better",
                        },
                        { id: "remedies", label: "Using home remedies" },
                        {
                          id: "pharmacy",
                          label:
                            "Taking medicine from pharmacy without prescription",
                        },
                        {
                          id: "leftover",
                          label: "Using leftover medicine from before",
                        },
                        {
                          id: "visiting_diff",
                          label: "Visiting a different clinic/hospital",
                        },
                        {
                          id: "hakeem",
                          label:
                            "Consulting traditional healer (hakeem/homeopath)",
                        },
                        { id: "spiritual", label: "Spiritual healer/prayer" },
                        {
                          id: "family_advice",
                          label: "Asked advice from family/neighbors",
                        },
                        {
                          id: "private_doc",
                          label: "Private doctor consultation",
                        },
                        { id: "other_action", label: "Other" },
                      ].map((item) => (
                        <Col lg={3} key={item.id}>
                          <div className="singleTick customTickCheck">
                            <label htmlFor={item.id}>
                              <input
                                type="checkbox"
                                id={item.id}
                                name="doneInstead"
                                checked={formData.alternative_actions.includes(
                                  item.id,
                                )}
                                onChange={(e) => {
                                  const updated = [
                                    ...formData.alternative_actions,
                                  ];
                                  if (e.target.checked) {
                                    updated.push(item.id);
                                  } else {
                                    const index = updated.indexOf(item.id);
                                    if (index > -1) updated.splice(index, 1);
                                  }
                                  handleChange("alternative_actions", updated);
                                }}
                              />
                              <span></span>
                              <p>{item.label}</p>
                            </label>
                          </div>
                        </Col>
                      ))}

                      {/* Other Action Text */}
                      <Col lg={6}>
                        <div className="single_field">
                          <Form.Control
                            type="text"
                            placeholder="Specify reason"
                            className="tw-bg-[#F1F8FE] tw-border-none"
                            value={formData.other_action_text}
                            onChange={(e) =>
                              handleChange("other_action_text", e.target.value)
                            }
                            onFocus={() => {
                              if (
                                !formData.alternative_actions.includes(
                                  "other_action",
                                )
                              ) {
                                handleChange("alternative_actions", [
                                  ...formData.alternative_actions,
                                  "other_action",
                                ]);
                              }
                            }}
                          />
                        </div>
                      </Col>
                    </Row>
                  </Col>
                </Accordion.Body>
              </Accordion.Item>

              <Accordion.Item eventKey="4" onClick={() => toggleAccordion("4")}>
                <Accordion.Header onClick={(e) => e.preventDefault()}>
                  <div className="iconsNdHeading">
                    <div className="d-flex align-items-center tw-justify-between tw-pr-9 w-100">
                      <h4>WHAT WOULD HELP YOU VISIT THE CLINIC?</h4>
                    </div>
                    <span
                      className={`accordionArrowChev ${
                        activeKey === "4" ? "open" : ""
                      }`}
                    />
                  </div>
                </Accordion.Header>
                <Accordion.Body onClick={(e) => e.stopPropagation()}>
                  <Col lg={12}>
                    <Row className="gy-3">
                      {[
                        { id: "transp", label: "Need transportation help" },
                        { id: "finance", label: "Need financial assistance" },
                        { id: "someone", label: "Need someone to go with me" },
                        { id: "family_perm", label: "Need family permission" },
                        {
                          id: "closer",
                          label: "Need different clinic (closer)",
                        },
                        { id: "timing", label: "Need different clinic timing" },
                        {
                          id: "info",
                          label: "Need more information about my condition",
                        },
                        {
                          id: "reassurance",
                          label: "Need reassurance about quality",
                        },
                        {
                          id: "appointment",
                          label: "Need appointment scheduling",
                        },
                        { id: "other_help", label: "Other" },
                      ].map((item) => (
                        <Col lg={3} key={item.id}>
                          <div className="singleTick customTickCheck">
                            <label htmlFor={item.id}>
                              <input
                                type="checkbox"
                                id={item.id}
                                name="visitHelp"
                                checked={formData.visit_support_needed.includes(
                                  item.id,
                                )}
                                onChange={(e) => {
                                  const newArray = e.target.checked
                                    ? [
                                        ...formData.visit_support_needed,
                                        item.id,
                                      ]
                                    : formData.visit_support_needed.filter(
                                        (i) => i !== item.id,
                                      );
                                  handleChange(
                                    "visit_support_needed",
                                    newArray,
                                  );
                                }}
                              />
                              <span></span>
                              {item.label}
                            </label>
                          </div>
                        </Col>
                      ))}

                      {/* Other help text input */}
                      <Col lg={6}>
                        <div className="single_field">
                          <Form.Control
                            type="text"
                            placeholder="Specify reason"
                            className="tw-bg-[#F1F8FE] tw-border-none"
                            value={formData.other_help_text}
                            onChange={(e) =>
                              handleChange("other_help_text", e.target.value)
                            }
                            onFocus={() => {
                              if (
                                !formData.visit_support_needed.includes(
                                  "other_help",
                                )
                              ) {
                                handleChange("visit_support_needed", [
                                  ...formData.visit_support_needed,
                                  "other_help",
                                ]);
                              }
                            }}
                          />
                        </div>
                      </Col>
                    </Row>
                  </Col>
                </Accordion.Body>
              </Accordion.Item>

              <Accordion.Item eventKey="5" onClick={() => toggleAccordion("5")}>
                <Accordion.Header onClick={(e) => e.preventDefault()}>
                  <div className="iconsNdHeading">
                    <div className="d-flex align-items-center tw-justify-between tw-pr-9 w-100">
                      <h4>
                        CALLER PROVIDES TARGETED HEALTH EDUCATION BASED ON
                        CONDITION
                      </h4>
                    </div>
                    <span
                      className={`accordionArrowChev ${
                        activeKey === "5" ? "open" : ""
                      }`}
                    />
                  </div>
                </Accordion.Header>
                <Accordion.Body onClick={(e) => e.stopPropagation()}>
                  <Col lg={12}>
                    <Row>
                      <Col lg={4}>
                        <h5 className="titleAccordSubLabel">
                          Health education based on condition
                        </h5>
                        <div className="d-flex gap-3">
                          <div className="single customRadioo">
                            <div className="wrapeInp">
                              <input
                                type="radio"
                                id="edu_yes"
                                name="healthEdu"
                                checked={
                                  formData.health_education_provided === true
                                }
                                onChange={() =>
                                  handleChange(
                                    "health_education_provided",
                                    true,
                                  )
                                }
                              />
                              <span></span>
                            </div>
                            <label htmlFor="edu_yes">YES</label>
                          </div>

                          <div className="single customRadioo">
                            <div className="wrapeInp">
                              <input
                                type="radio"
                                id="edu_no"
                                name="healthEdu"
                                checked={
                                  formData.health_education_provided === false
                                }
                                onChange={() =>
                                  handleChange(
                                    "health_education_provided",
                                    false,
                                  )
                                }
                              />
                              <span></span>
                            </div>
                            <label htmlFor="edu_no">NO</label>
                          </div>
                        </div>
                      </Col>
                      <Col lg={4}>
                        <div className="single_field customSelect">
                          <label>Condition</label>
                          <Form.Select
                            className="tw-bg-[#F1F8FE] tw-border-none"
                            value={formData.condition || ""}
                            onChange={(e) =>
                              handleChange("condition", e.target.value)
                            }
                          >
                            <option value="">Select Condition</option>
                            <option value="Hypertension">Hypertension</option>
                            <option value="Diabetes">Diabetes</option>
                            <option value="Malnutrition">Malnutrition</option>
                            <option value="Pregnancy">Pregnancy</option>
                            <option value="Family Planning">
                              Family Planning
                            </option>
                            <option value="Immunization">Immunization</option>
                          </Form.Select>
                        </div>
                      </Col>
                    </Row>
                  </Col>
                </Accordion.Body>
              </Accordion.Item>

              <Accordion.Item eventKey="6" onClick={() => toggleAccordion("6")}>
                <Accordion.Header onClick={(e) => e.preventDefault()}>
                  <div className="iconsNdHeading">
                    <div className="d-flex align-items-center tw-justify-between tw-pr-9 w-100">
                      <h4>WHEN CAN YOU REALISTICALLY VISIT THE CLINIC?</h4>
                    </div>
                    <span
                      className={`accordionArrowChev ${
                        activeKey === "6" ? "open" : ""
                      }`}
                    />
                  </div>
                </Accordion.Header>
                <Accordion.Body onClick={(e) => e.stopPropagation()}>
                  <Col lg={12}>
                    <Row className="gy-3">
                      {/* Clinic Visit Date Radio Group */}
                      <Col lg={4}>
                        <label className="titleAccordSubLabel">
                          Clinic visit date
                        </label>
                        <div className="d-flex gap-4 mt-2">
                          <div className="single customRadioo">
                            <div className="wrapeInp">
                              <input
                                type="radio"
                                id="date_spec"
                                name="visitDateType"
                                checked={
                                  formData.clinic_visit_date_type === "specific"
                                }
                                onChange={() =>
                                  handleChange(
                                    "clinic_visit_date_type",
                                    "specific",
                                  )
                                }
                              />
                              <span></span>
                            </div>
                            <label htmlFor="date_spec">SPECIFIC DATE</label>
                          </div>
                          <div className="single customRadioo">
                            <div className="wrapeInp">
                              <input
                                type="radio"
                                id="date_unsure"
                                name="visitDateType"
                                checked={
                                  formData.clinic_visit_date_type === "unsure"
                                }
                                onChange={() =>
                                  handleChange(
                                    "clinic_visit_date_type",
                                    "unsure",
                                  )
                                }
                              />
                              <span></span>
                            </div>
                            <label htmlFor="date_unsure">NOT SURE</label>
                          </div>
                        </div>
                      </Col>

                      {/* Confidence Select */}
                      <Col lg={3}>
                        <div className="single_field customSelect">
                          <label>Confidence</label>
                          <Form.Select
                            value={formData.visit_confidence || ""}
                            onChange={(e) =>
                              handleChange("visit_confidence", e.target.value)
                            }
                            className="tw-bg-[#F1F8FE] tw-border-none"
                          >
                            <option value="">Select</option>
                            <option value="Very confident">
                              Very confident
                            </option>
                            <option value="Somewhat confident">
                              Somewhat confident
                            </option>
                            <option value="Not sure">Not sure</option>
                            <option value="Not confident">Not confident</option>
                          </Form.Select>
                        </div>
                      </Col>

                      {/* Preferred Contact Time Select */}
                      <Col lg={3}>
                        <div className="single_field customSelect">
                          <label>Preferred contact time:</label>
                          <Form.Select
                            value={formData.preferred_contact_time || ""}
                            onChange={(e) =>
                              handleChange(
                                "preferred_contact_time",
                                e.target.value,
                              )
                            }
                            className="tw-bg-[#F1F8FE] tw-border-none"
                          >
                            <option value="">Select</option>
                            <option value="Morning">
                              Morning (8 AM - 12 PM)
                            </option>
                            <option value="Afternoon">
                              Afternoon (12 PM - 4 PM)
                            </option>
                            <option value="Evening">
                              Evening (4 PM - 7 PM)
                            </option>
                            <option value="Anytime">Anytime</option>
                          </Form.Select>
                        </div>
                      </Col>
                    </Row>
                  </Col>
                </Accordion.Body>
              </Accordion.Item>

              <Accordion.Item eventKey="7" onClick={() => toggleAccordion("7")}>
                <Accordion.Header onClick={(e) => e.preventDefault()}>
                  <div className="iconsNdHeading">
                    <div className="d-flex align-items-center tw-justify-between tw-pr-9 w-100">
                      <h4>OVERALL, HOW SATISFIED WERE YOU WITH YOUR VISIT</h4>
                    </div>
                    <span
                      className={`accordionArrowChev ${
                        activeKey === "7" ? "open" : ""
                      }`}
                    />
                  </div>
                </Accordion.Header>
                <Accordion.Body onClick={(e) => e.stopPropagation()}>
                  <Col lg={12}>
                    <Row>
                      <Col lg={12}>
                        <label className="titleAccordSubLabel">Scale</label>
                        <div className="d-flex gap-5 mt-3">
                          {["1", "2", "3", "4", "5"].map((num) => (
                            <div className="single customRadioo" key={num}>
                              <div className="wrapeInp">
                                <input
                                  type="radio"
                                  id={`scale_${num}`}
                                  name="overall_satisfaction"
                                  value={num}
                                  checked={
                                    formData.overall_satisfaction ===
                                    Number(num)
                                  }
                                  onChange={() =>
                                    handleChange(
                                      "overall_satisfaction",
                                      Number(num),
                                    )
                                  }
                                />
                                <span></span>
                              </div>
                              <label htmlFor={`scale_${num}`}>{num}</label>
                            </div>
                          ))}
                        </div>
                      </Col>
                    </Row>
                  </Col>
                </Accordion.Body>
              </Accordion.Item>

              <Accordion.Item eventKey="8" onClick={() => toggleAccordion("8")}>
                <Accordion.Header onClick={(e) => e.preventDefault()}>
                  <div className="iconsNdHeading">
                    <div className="d-flex align-items-center tw-justify-between tw-pr-9 w-100">
                      <h4>PLEASE RATE THE FOLLOWING ASPECTS OF YOUR VISIT</h4>
                    </div>
                    <span
                      className={`accordionArrowChev ${
                        activeKey === "8" ? "open" : ""
                      }`}
                    />
                  </div>
                </Accordion.Header>
                <Accordion.Body onClick={(e) => e.stopPropagation()}>
                  <Col lg={12}>
                    <Row className="gy-5">
                      {[
                        {
                          label: "Ease of finding the clinic",
                          name: "easeFinding",
                        },
                        {
                          label: "Waiting time before seeing provider",
                          name: "waitingTime",
                        },
                        { label: "Clinic cleanliness", name: "cleanliness" },
                        {
                          label: "Staff friendliness and respect",
                          name: "staffRespect",
                        },
                        {
                          label: "Provider listened to your concerns",
                          name: "providerListen",
                        },
                        {
                          label: "Provider explained your condition clearly",
                          name: "providerExplain",
                        },
                        {
                          label: "Time spent with provider",
                          name: "timeSpent",
                        },
                        {
                          label: "Privacy during consultation",
                          name: "privacy",
                        },
                        {
                          label: "Physical examination thoroughness",
                          name: "physicalExam",
                        },
                        {
                          label: "Quality of diagnosis/treatment",
                          name: "qualityTreatment",
                        },
                        {
                          label: "Medicine availability",
                          name: "medicineAvailability",
                        },
                        {
                          label: "Follow-up instructions clarity",
                          name: "followUpClarity",
                        },
                      ].map((aspect, idx) => (
                        <Col lg={3} md={6} key={idx} className="mb-2">
                          <h5 className="titleAccordSubLabel tw-mb-4">
                            {aspect.label}
                          </h5>
                          <div className="d-flex align-items-center wraper-ra">
                            {["1", "2", "3", "4", "5"].map((num) => (
                              <div
                                className="single customRadioo d-flex flex-column align-items-center"
                                key={num}
                                style={{ minWidth: "35px" }}
                              >
                                <div className="wrapeInp">
                                  <input
                                    type="radio"
                                    id={`${aspect.name}_${num}`}
                                    name={aspect.name}
                                    value={num}
                                    checked={
                                      formData.visit_ratings[aspect.name] ===
                                      Number(num)
                                    }
                                    onChange={() =>
                                      handleChange("visit_ratings", {
                                        ...formData.visit_ratings,
                                        [aspect.name]: Number(num),
                                      })
                                    }
                                  />
                                  <span></span>
                                </div>
                                <label
                                  htmlFor={`${aspect.name}_${num}`}
                                  className="mt-2 tw-text-[12px] tw-font-medium"
                                  style={{ marginLeft: 0, paddingLeft: 0 }}
                                >
                                  {num}
                                </label>
                              </div>
                            ))}
                          </div>
                        </Col>
                      ))}
                    </Row>
                  </Col>
                </Accordion.Body>
              </Accordion.Item>

              <Accordion.Item eventKey="9" onClick={() => toggleAccordion("9")}>
                <Accordion.Header onClick={(e) => e.preventDefault()}>
                  <div className="iconsNdHeading">
                    <div className="d-flex align-items-center tw-justify-between tw-pr-9 w-100">
                      <h4>DID YOU GET ALL THE MEDICINES PRESCRIBED?</h4>
                    </div>
                    <span
                      className={`accordionArrowChev ${
                        activeKey === "9" ? "open" : ""
                      }`}
                    />
                  </div>
                </Accordion.Header>
                <Accordion.Body onClick={(e) => e.stopPropagation()}>
                  <Col lg={12}>
                    <h5 className="titleAccordSubLabel tw-mb-3">
                      Have you tried to visit the clinic at all?
                    </h5>
                    <div className="allSom">
                      {[
                        { label: "ALL", value: "all" },
                        { label: "SOME", value: "some" },
                        { label: "NONE", value: "none" },
                      ].map(({ label, value }) => (
                        <div
                          className="single customRadioo d-flex align-items-center"
                          key={value}
                        >
                          <div className="wrapeInp">
                            <input
                              type="radio"
                              id={`med_${value}`}
                              name="medPrescribed"
                              value={value}
                              checked={formData.medicine_received === value}
                              onChange={() =>
                                handleChange("medicine_received", value)
                              }
                            />
                            <span></span>
                          </div>
                          <label htmlFor={`med_${value}`} className="tw-ml-2">
                            {label}
                          </label>
                        </div>
                      ))}
                    </div>
                  </Col>
                </Accordion.Body>
              </Accordion.Item>

              {/* What did you like most */}
              <Accordion.Item
                eventKey="10"
                onClick={() => toggleAccordion("10")}
              >
                <Accordion.Header onClick={(e) => e.preventDefault()}>
                  <div className="iconsNdHeading">
                    <div className="d-flex align-items-center tw-justify-between tw-pr-9 w-100">
                      <h4>WHAT DID YOU LIKE MOST ABOUT YOUR CLINIC VISIT?</h4>
                    </div>
                    <span
                      className={`accordionArrowChev ${
                        activeKey === "10" ? "open" : ""
                      }`}
                    />
                  </div>
                </Accordion.Header>
                <Accordion.Body onClick={(e) => e.stopPropagation()}>
                  <Col lg={12}>
                    <div className="single_field">
                      <Form.Control
                        as="textarea"
                        rows={2}
                        placeholder="Enter here"
                        className="tw-bg-[#F1F8FE] tw-border-none tw-rounded-xl tw-p-3"
                        value={formData.visit_likes || ""}
                        onChange={(e) =>
                          handleChange("visit_likes", e.target.value)
                        }
                      />
                    </div>
                  </Col>
                </Accordion.Body>
              </Accordion.Item>

              {/* What could be improved */}
              <Accordion.Item
                eventKey="11"
                onClick={() => toggleAccordion("11")}
              >
                <Accordion.Header>
                  <div className="iconsNdHeading">
                    <div
                      className="d-flex align-items-center tw-justify-between tw-pr-9 w-100"
                      onClick={(e) => e.preventDefault()}
                    >
                      <h4>WHAT COULD BE IMPROVED?</h4>
                    </div>
                    <span
                      className={`accordionArrowChev ${
                        activeKey === "11" ? "open" : ""
                      }`}
                    />
                  </div>
                </Accordion.Header>
                <Accordion.Body onClick={(e) => e.stopPropagation()}>
                  <Col lg={12}>
                    <div className="single_field">
                      <Form.Control
                        as="textarea"
                        rows={2}
                        placeholder="Enter here"
                        className="tw-bg-[#F1F8FE] tw-border-none tw-rounded-xl tw-p-3"
                        value={formData.visit_improvements || ""}
                        onChange={(e) =>
                          handleChange("visit_improvements", e.target.value)
                        }
                      />
                    </div>
                  </Col>
                </Accordion.Body>
              </Accordion.Item>

              <Accordion.Item
                eventKey="12"
                onClick={() => toggleAccordion("12")}
              >
                <Accordion.Header>
                  <div className="iconsNdHeading">
                    <div
                      className="d-flex align-items-center tw-justify-between tw-pr-9 w-100"
                      onClick={(e) => e.preventDefault()}
                    >
                      <h4>HOW WOULD YOU RECOMMEND/RATE</h4>
                    </div>
                    <span
                      className={`accordionArrowChev ${
                        activeKey === "12" ? "open" : ""
                      }`}
                    />
                  </div>
                </Accordion.Header>
                <Accordion.Body onClick={(e) => e.stopPropagation()}>
                  <Col lg={12}>
                    <Row className="gy-4">
                      {/* Recommend Clinic */}
                      <Col lg={4}>
                        <div className="single_field customSelect">
                          <label>this clinic to family/friends?</label>
                          <Form.Select
                            className="tw-bg-[#F1F8FE] tw-border-none"
                            value={formData.recommend_clinic || ""}
                            onChange={(e) =>
                              handleChange("recommend_clinic", e.target.value)
                            }
                          >
                            <option value="">Select</option>
                            <option value="Would definitely recommend">
                              Would definitely recommend
                            </option>
                            <option value="Might recommend">
                              Might recommend
                            </option>
                            <option value="Would not recommend">
                              Would not recommend
                            </option>
                          </Form.Select>
                        </div>
                      </Col>

                      {/* Interaction Rating */}
                      <Col lg={4}>
                        <div className="single_field customSelect">
                          <label>Rate your interaction with AAPI/RAHBAR?</label>
                          <Form.Select
                            className="tw-bg-[#F1F8FE] tw-border-none"
                            value={formData.interaction_rating || ""}
                            onChange={(e) =>
                              handleChange("interaction_rating", e.target.value)
                            }
                          >
                            <option value="">Select</option>
                            <option value="Very Poor">Very Poor</option>
                            <option value="Poor">Poor</option>
                            <option value="Average">Average</option>
                            <option value="Good">Good</option>
                            <option value="Excellent">Excellent</option>
                          </Form.Select>
                        </div>
                      </Col>

                      {/* Program Feedback */}
                      <Col lg={4}>
                        <div className="single_field">
                          <label className="titleAccordSubLabel">
                            Feedback about the Aapi/Rahbar?
                          </label>
                          <Form.Control
                            type="text"
                            placeholder="Enter here"
                            className="tw-bg-[#F1F8FE] tw-border-none tw-h-[45px]"
                            value={formData.program_feedback || ""}
                            onChange={(e) =>
                              handleChange("program_feedback", e.target.value)
                            }
                          />
                        </div>
                      </Col>
                    </Row>
                  </Col>
                </Accordion.Body>
              </Accordion.Item>
            </Accordion>
            <div>
              <hr style={{ border: "1px solid #E2EAF0" }} />
            </div>
            <div className="mt-4 twoButtons">
              <button
                onClick={() => setFormData(initialFormData)}
                className="mt-4 CancelBtn"
              >
                Cancel
              </button>
              <button onClick={submitForm} className="mt-4 submitBtn">
                Submit
              </button>
            </div>
          </div>
        </div>
      </WraperLayout>
    </>
  );
};

export default Followup;
