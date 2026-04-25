import React, { useState } from "react";
import WraperLayout from "../wraperLayout/WraperLayout";
import { Tabs } from "antd";
import "./clinicsanduc.scss";
import { useSearchParams } from "react-router-dom";
import Clinics from "./Tabs/Clinics/clinics";
import Uc from "./Tabs/Uc/uc";

const ServicesLaboratory = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [searchParams, setSearchParams] = useSearchParams();
  const urlPage = Number(searchParams.get("page")) || 1;
  const [currentPage, setCurrentPage] = useState(urlPage);
  const [key, setKey] = useState("1");

  const items = [
    {
      key: "1",
      label: "Clinics",
      children: (
        <>
          <Clinics searchParams={searchParams} setSearchParams={setSearchParams} currentPage={currentPage} setCurrentPage={setCurrentPage}  />
        </>
      ),
    },
    {
      key: "2",
      label: "UC",
      children: (
        <>
          <Uc searchParams={searchParams} setSearchParams={setSearchParams} currentPage={currentPage} setCurrentPage={setCurrentPage} />
        </>
      ),
    },
  ];

  const onchange = (activeKey) => {
    setKey(activeKey);
  };

  return (
    <>
      {isLoading ? (
        <span>loading...</span>
      ) : (
        <WraperLayout className="settings">
          <div className="setting-wrap">
              <Tabs activeKey={key} items={items} onChange={onchange} />
          </div>
        </WraperLayout>
      )}
    </>
  );
};

export default ServicesLaboratory;
