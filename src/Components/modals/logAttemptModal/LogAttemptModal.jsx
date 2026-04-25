import { Col, Form, Modal } from "react-bootstrap";
import { useState } from "react";
import "./logAttemptModal.scss";

const LogAttemptModal = ({
  show,
  hide,
  setAttemptType,
  attemptType,
  logReferrals,
}) => {


  return (
    <Modal show={show} onHide={hide} centered className="logAttemptModal">
      <Modal.Header closeButton className="titleUcModal">
        <Modal.Title>Log Attempt</Modal.Title>
      </Modal.Header>

      <Modal.Body className="scrollable disrtictModal">
        <Form
          onSubmit={(e) => {
            e.preventDefault();
            logReferrals();
          }}
        >
          <div className="top_wrap">
            <div className="filter-by-div">
              <Form.Select
                className="filter"
                value={attemptType}
                onChange={(e) => setAttemptType(e.target.value)}
              >
                <option value="">Select Attempt</option>
                <option value="busy">Number Busy</option>
                <option value="not_answered">Not Answered</option>
                <option value="switched_off">Switched Off</option>
              </Form.Select>
            </div>
          </div>

          <div className="button-wrapper">
            <button type="button" className="cancelButton" onClick={hide}>
              Cancel
            </button>

            <button type="submit" className="saveButton">
              Save
            </button>
          </div>
        </Form>
      </Modal.Body>
    </Modal>
  );
};

export default LogAttemptModal;
