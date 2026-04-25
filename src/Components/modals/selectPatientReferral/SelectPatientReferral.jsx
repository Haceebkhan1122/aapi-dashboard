import { Form, Modal } from "react-bootstrap";
import { useState, useEffect } from "react";
import "./selectPatientReferral.scss";
import { Row, Col, Table } from "react-bootstrap";

const SelectPatientReferral = ({
  showPatientSelectModal,
  handleClosePatientSelectModal,
  handleSelectPatientReferred,
  searchResults
}) => {

  return (
    <Modal
      show={showPatientSelectModal}
      onHide={handleClosePatientSelectModal}
      centered
      className="UpsertAapiModal"
      size="lg"
    >
      <Modal.Header closeButton>
        <Modal.Title>
          Patient Information
        </Modal.Title>
      </Modal.Header>
      <Modal.Body className="scrollable">
        <p className="choose_text">Choose the item related to your complaint</p>
        <div className="tableWrapper rounded">
          <Table hover responsive>
            <thead>
              <tr>
                <th>ID No.</th>
                <th>Name</th>
                <th>Number</th>
                <th>Referred for</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody className="customTbody">
              {searchResults?.length ? (
                searchResults?.map((row) => (
                  <tr key={row?.id}>
                    <td style={{ color: 'black' }}>{row?.id}</td>
                    <td>{row?.name || "-"}</td>
                    <td>{row?.number}</td>
                    <td>{row?.refferred_for || "-"}</td>
                    <td><button className="btn btn-primary selectPatient" onClick={() => handleSelectPatientReferred(row)}>Select</button></td>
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
        </div>
      </Modal.Body>
    </Modal>
  );
};

export default SelectPatientReferral;
