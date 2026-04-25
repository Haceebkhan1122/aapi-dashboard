import { Col, Form, Modal } from "react-bootstrap";
import { useState, useEffect } from "react";
import { toast } from "react-toastify";
import "./DeleteMohalla.scss";
import API from "../../../services/httpService";
import Swal from "sweetalert2";

const DeleteMohalla = ({
  mohallaDelete,
  handleMohallaDelete,
  setFromCLinic,
  fromCLinic,
  selectedRow,
  ucData,
  getAllUcs,
  getAllClinics,
}) => {
  const deleteUcEntry = async () => {
    try {
      const res = await API.delete("/admin/uc/updateUc", {
        data: { ucId: ucData?.id },
      });
      if (res?.status) {
        handleMohallaDelete();
        getAllUcs(1, true);
      } else if (!res?.status) {
        handleMohallaDelete();
        Swal.fire({
          title: "Error!",
          text: res?.responseMessage,
          icon: "error",
          showCloseButton: true,
          showConfirmButton: false,
        });
      }
    } catch (error) {
      console.log(error);
    }
  };

  const deleteClinicFn = async () => {
    try {
      if (selectedRow?.id) {
        const response = await API.delete("/admin/clinic/updateClinic", {
          params: {
            clinicId: selectedRow?.id,
          },
        });
        if (response?.status) {
          setFromCLinic(false);
          getAllClinics();
          setTimeout(() => {
            handleMohallaDelete();
          }, 1000);
        } else {
          setTimeout(() => {
            handleMohallaDelete();
          }, 1000);
        }
      }
    } catch (error) {
      console.log("error in catching", error);
    }
  };

  return (
    <Modal
      show={mohallaDelete}
      onHide={handleMohallaDelete}
      centered
      className="deleteMohallaModal"
    >
      <Modal.Header closeButton className="titleUcModal">
        <Modal.Title>Delete {fromCLinic ? "Clinic" : "UC"}</Modal.Title>
      </Modal.Header>
      <Modal.Body className="scrollable disrtictModal">
        <div className="MohallaText">
          <p>
            are your sure you want to delete this {fromCLinic ? "Clinic" : "UC"}
            ?
          </p>
        </div>
        <div className="borderButton">
          <hr />
        </div>
        <div className="button-wrapper">
          <button
            type="button"
            className="cancelButton"
            onClick={
              fromCLinic || fromCLinic === true ? deleteClinicFn : deleteUcEntry
            }
          >
            YES
          </button>
          <button
            onClick={handleMohallaDelete}
            type="submit"
            className="saveButton"
          >
            NO
          </button>
        </div>
      </Modal.Body>
    </Modal>
  );
};

export default DeleteMohalla;
