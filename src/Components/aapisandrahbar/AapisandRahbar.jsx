import React, { useState, useEffect } from "react";
import WraperLayout from "../wraperLayout/WraperLayout";
import { Tabs } from "antd";
// import Loader from "../loader/Loader";
import "./aapisandrahbar.scss";
import Aapis from "./Tabs/Aapis/Aapis";
import Rehbars from "./Tabs/Rehbars/Rehbars";
import ClusterLead from "./Tabs/ClusterLead/ClusterLead";
import { useSearchParams } from "react-router-dom";

const AapisAndRehbars = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [key, setKey] = useState("1");
  const [searchParams, setSearchParams] = useSearchParams();
  const urlPage = Number(searchParams.get("page")) || 1;
  const [currentPage, setCurrentPage] = useState(urlPage - 1);
  const [itemsPerPage, setItemsPerPage] = useState(50);

  // Ensure URL has a page param on first mount
  useEffect(() => {
    if (!searchParams.get("page")) {
      setSearchParams({ page: String(currentPage + 1) }, { replace: true });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); // run once

  // Sync URL -> state (handles browser back/forward & manual URL changes)
  useEffect(() => {
    const urlP = Number(searchParams.get("page")) || 1;
    if (currentPage !== urlP - 1) {
      setCurrentPage(urlP - 1);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams]);

  // Sync state -> URL (use replace to avoid creating extra history entries)
  useEffect(() => {
    const desired = currentPage + 1;
    const urlP = Number(searchParams.get("page")) || 1;
    if (urlP !== desired) {
      setSearchParams({ page: String(desired) }, { replace: true });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentPage]);

  const items = [
    {
      key: "1",
      label: "Aapis",
      children: (
        <>
          <Aapis
            currentPage={currentPage}
            setCurrentPage={setCurrentPage}
            itemsPerPage={itemsPerPage}
            setItemsPerPage={setItemsPerPage}
          />
        </>
      ),
    },
    {
      key: "2",
      label: "Rehbars",
      children: (
        <>
          <Rehbars
            currentPage={currentPage}
            setCurrentPage={setCurrentPage}
            itemsPerPage={itemsPerPage}
            setItemsPerPage={setItemsPerPage}
          />
        </>
      ),
    },
    {
      key: "3",
      label: "Cluster Leads",
      children: (
        <>
          <ClusterLead
            currentPage={currentPage}
            setCurrentPage={setCurrentPage}
            itemsPerPage={itemsPerPage}
            setItemsPerPage={setItemsPerPage}
          />
        </>
      ),
    },
  ];

  const onchange = (activeKey) => {
    setKey(activeKey);
    setCurrentPage(0);
  };

  return (
    <>
      {isLoading ? (
        // <Loader />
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

export default AapisAndRehbars;
