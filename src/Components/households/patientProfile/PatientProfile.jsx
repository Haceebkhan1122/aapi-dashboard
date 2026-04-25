import React from "react";
import { Container, Row, Col, Accordion } from "react-bootstrap";
import "./patientProfile.scss";

const DetailRow = ({ label, value }) => (
  <div className="detail-row">
    <div className="detail-label">{label}</div>
    <div className="detail-value">{value ?? "-"}</div>
  </div>
);

const prettify = (key = "") =>
  String(key)
    .replace(/_/g, " ")
    .replace(/\b\w/g, (c) => c.toUpperCase());

const safeParseStringArray = (str) => {
  if (typeof str !== "string") return str;
  try {
    const parsed = JSON.parse(str);
    if (Array.isArray(parsed)) return parsed;
    return str;
  } catch {
    const cleaned = str.replace(/^\[+|]+$/g, "").replace(/^"+|"+$/g, "");
    if (cleaned.includes('","') || cleaned.includes('", "')) {
      return cleaned.split(/","|",\s*"/).map((s) => s.replace(/^"+|"+$/g, ""));
    }
    return str;
  }
};

const formatValue = (val) => {
  if (val === null || val === undefined || val === "") return "-";

  if (Array.isArray(val)) {
    const parsed = val
      .map((v) => {
        if (typeof v === "string") {
          const maybe = safeParseStringArray(v);
          return Array.isArray(maybe) ? maybe.join(", ") : maybe;
        }
        if (typeof v === "object") {
          return Object.entries(v)
            .map(([k, vv]) => `${prettify(k)}: ${formatValue(vv)}`)
            .join(", ");
        }
        return String(v);
      })
      .filter((x) => x && x !== "-");
    return parsed.length ? parsed.join(", ") : "-";
  }

  if (typeof val === "object") {
    const entries = Object.entries(val).map(
      ([k, v]) => `${prettify(k)}: ${formatValue(v)}`
    );
    return entries.length ? entries.join(" • ") : "-";
  }

  if (typeof val === "string") {
    const maybe = safeParseStringArray(val);
    if (Array.isArray(maybe)) return maybe.join(", ");
    return val || "-";
  }

  return String(val);
};

const PatientProfile = ({ patient }) => {
  if (!patient) return null;

  const sections =
    Array.isArray(patient) && patient.length && patient[0]?.title
      ? patient
      : Object.entries(patient).map(([key, val]) => {
          if (Array.isArray(val) && val.length && typeof val[0] === "object") {
            const headers = Array.from(
              val.reduce((acc, item) => {
                Object.keys(item || {}).forEach((k) => acc.add(k));
                return acc;
              }, new Set())
            );
            const rows = val.map((row) =>
              headers.map((h) => (row && row[h] !== undefined ? row[h] : null))
            );
            return {
              title: prettify(key),
              isTable: true,
              tableHeaders: headers,
              tableRows: rows,
            };
          }

          if (val && typeof val === "object") {
            const fields = Object.entries(val).map(([k, v]) => ({
              label: prettify(k),
              value: formatValue(v),
            }));
            return { title: prettify(key), fields };
          }

          return {
            title: prettify(key),
            fields: [{ label: prettify(key), value: formatValue(val) }],
          };
        });

  return (
    <section className="patient-wrapper">
      <div className="patient-card">
        <Accordion defaultActiveKey="0" flush>
          {sections.map((section, index) => {
            const isFamilySection = section.title === "Family Detail";

            const familyName =
              isFamilySection &&
              section.fields?.find(
                (f) => f.label?.toLowerCase() === "full name"
              )?.value;

               const Code =
              isFamilySection &&
              section.fields?.find(
                (f) => f.label?.toLowerCase() === "code"
              )?.value;

            return (
              <Accordion.Item eventKey={String(index)} key={index}>
                <Accordion.Header>
                  <div className="section-header">
                    {isFamilySection
                      ? <div className="conditionalFamilyName"> 
                          <h5 className="titlename">
                              {familyName || "Family Detail"}
                          </h5>
                         <p className="code"><strong>ID#:</strong> {Code}</p>
                        </div> 
                      : <p>{section.title}</p>}
                     
                  </div>
                </Accordion.Header>
                       {/* <Col lg={3}>
                              <div key={i} className="family-item">
                                <strong>{field.label}:</strong>
                                <span>{formatValue(field.value)}</span>
                              </div>
                                </Col>  */}
                <Accordion.Body>
                  <Row>
                    <Col lg={12}>
                      {isFamilySection ? (
                        <div className="family-section-wrapper mt-4 mb-4 row">
                          {section.fields?.length ? (
                            section.fields.map((field, i) => (
                                 <Col lg={3}>
                                  <div className="columnsFamily">
                                  <h3>{field.label}: </h3>
                                <h5> {formatValue(field.value)}</h5>
                                  </div>
                                </Col>       
                            ))
                          ) : (
                            <div className="text-center">
                              No family data
                            </div>
                          )}
                        </div>
                      ) : (
                        <>
                          {section.isTable ? (
                            <div className="details-grid table-responsive">
                              <table className="patient-table">
                                <thead>
                                  <tr>
                                    {section.tableHeaders.map((h, i) => (
                                      <th key={i}>{prettify(h)}</th>
                                    ))}
                                  </tr>
                                </thead>
                                <tbody>
                                  {section.tableRows.length ? (
                                    section.tableRows.map((r, ri) => (
                                      <tr key={ri}>
                                        {r.map((cell, ci) => (
                                          <td key={ci}>
                                            {formatValue(cell)}
                                          </td>
                                        ))}
                                      </tr>
                                    ))
                                  ) : (
                                    <tr>
                                      <td
                                        colSpan={section.tableHeaders.length}
                                        className="text-center"
                                      >
                                        No records
                                      </td>
                                    </tr>
                                  )}
                                </tbody>
                              </table>
                            </div>
                          ) : (
                            <div className="details-grid">
                              {section.fields?.map((field, i) => (
                                <DetailRow
                                  key={i}
                                  label={field.label}
                                  value={field.value}
                                />
                              ))}
                            </div>
                          )}
                        </>
                      )}
                    </Col>
                  </Row>
                </Accordion.Body>
              </Accordion.Item>
            );
          })}
        </Accordion>
      </div>
    </section>
  );
};

export default PatientProfile;
