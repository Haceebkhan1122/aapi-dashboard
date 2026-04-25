// PaginationFooter.jsx
import React from "react";
import "./paginationFooter.scss";

const PrevIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M15 18l-6-6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const NextIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M9 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const PaginationFooter = ({
  start = 1,
  end = 1,
  total = 1,
  onPrev = () => {},
  onNext = () => {},
  disablePrev = false,
  disableNext = false,
}) => {
  return (
    <div className="pagination-footer">
      <div className="pf-left">
        <span className="pf-range">{start}-{end} of {total}</span>
      </div>

      <div className="pf-center">
        <button
          className={`pf-page-btn ${disablePrev ? "disabled" : ""}`}
          onClick={onPrev}
          aria-label="previous"
          disabled={disablePrev}
        >
          <PrevIcon />
        </button>

        <button
          className={`pf-page-btn ${disableNext ? "disabled" : ""}`}
          onClick={onNext}
          aria-label="next"
          disabled={disableNext}
        >
          <NextIcon />
        </button>
      </div>
    </div>
  );
};

export default PaginationFooter;
