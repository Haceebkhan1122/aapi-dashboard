import React, { useState } from "react";
import WraperLayout from "../wraperLayout/WraperLayout";
import { Tabs } from "antd";
// import Loader from "../loader/Loader";
import "./aapisandrahbar.scss";
import Aapis from "./Tabs/Aapis/Aapis";
import Rehbars from "./Tabs/Rehbars/Rehbars";
import ClusterLead from "./Tabs/ClusterLead/ClusterLead";

const AapisAndRehbars = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [addLabTestTemplate, setAddLabTestTemplate] = useState(false);
  const [editLabTestTemplate, setEditLabTestTemplate] = useState(false);
  const [addNewListTemplate, setAddNewListTemplate] = useState(false);
  const [editPriceForm, setEditPriceForm] = useState(false);
  const [key, setKey] = useState("1");

  const items = [
    {
      key: "1",
      label: "Aapis",
      children: (
        <>
          <Aapis />
        </>
      ),
    },
    {
      key: "2",
      label: "Rehbars",
      children: (
        <>
          <Rehbars />
        </>
      ),
    },
    {
      key: "3",
      label: "Cluster Leads",
      children: (
        <>
          <ClusterLead />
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
