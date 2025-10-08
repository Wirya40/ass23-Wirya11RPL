"use client";
import React, { useState } from "react";
import { Button, Modal, Tabs, Collapse, message } from "antd";

export default function QuizAdvanced() {
  const [isModalVisible, setIsModalVisible] = useState(false);

  const showModal = () => {
    setIsModalVisible(true);
  };

  const handleClose = () => {
    setIsModalVisible(false);
    message.success("Modal closed successfully!");
  };

 
  const tabItems = [
    {
      key: "1",
      label: "Details",
      children: <p>This is the details section inside the Modal.</p>,
    },
    {
      key: "2",
      label: "More Info",
      children: <p>Here you can find additional information about the topic.</p>,
    },
  ];

 
  const collapseItems = [
    {
      key: "1",
      label: "Panel 1",
      children: <p>This is the content of Panel 1.</p>,
    },
    {
      key: "2",
      label: "Panel 2",
      children: <p>This is the content of Panel 2.</p>,
    },
  ];

  return (
    <div style={{ padding: 24 }}>
      <h1>ANT DESIGN ASSIGMENT WIRYA
  
      </h1>

     
      <Button type="primary" onClick={showModal}>
        Show Info
      </Button>

     
      <Modal
        title="Information Modal"
        open={isModalVisible}
        onOk={handleClose}
        onCancel={handleClose}
        okText="Close"
      >
        <Tabs defaultActiveKey="1" items={tabItems} />
      </Modal>

     
      <div style={{ marginTop: 24 }}>
        <Collapse accordion items={collapseItems} />
      </div>
    </div>
  );
}
