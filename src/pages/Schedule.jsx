import React, { useState } from "react";
import { Calendar, Modal, Form, Input, Button, Select, List, Typography } from "antd";
import { PlusOutlined, CalendarOutlined } from "@ant-design/icons";
import dayjs from "dayjs";
import "../styles/schedule.css";

const { Text } = Typography;

const Schedule = () => {
  const [selectedDate, setSelectedDate] = useState(dayjs());
  const [modalVisible, setModalVisible] = useState(false);
  const [form] = Form.useForm();
  const [events, setEvents] = useState({}); // { '2025-10-22': [ { type: 'Egzersiz', name: 'Koşu' } ] }

  const onSelect = (date) => {
    setSelectedDate(date);
  };

  const handleAddEvent = (values) => {
    const dateKey = selectedDate.format("YYYY-MM-DD");
    const newEvents = { ...events };
    if (!newEvents[dateKey]) newEvents[dateKey] = [];
    newEvents[dateKey].push(values);
    setEvents(newEvents);
    form.resetFields();
    setModalVisible(false);
  };

  const dateCellRender = (value) => {
    const dateKey = value.format("YYYY-MM-DD");
    const dailyEvents = events[dateKey] || [];
    return (
      <ul className="schedule-list">
        {dailyEvents.map((item, index) => (
          <li key={index}>
            <Text className={`event-tag ${item.type.toLowerCase()}`}>
              {item.type === "Egzersiz" ? "💪" : "🍽️"} {item.name}
            </Text>
          </li>
        ))}
      </ul>
    );
  };

  return (
    <div className="schedule-container">
      <div className="schedule-header">
        <h2>
          <CalendarOutlined /> Takvimim
        </h2>
        <Button
          type="primary"
          icon={<PlusOutlined />}
          onClick={() => setModalVisible(true)}
        >
          Etkinlik Ekle
        </Button>
      </div>

      <Calendar
        fullscreen={true}
        value={selectedDate}
        onSelect={onSelect}
        dateCellRender={dateCellRender}
      />

      <Modal
        title={`${selectedDate.format("DD MMMM YYYY")} için yeni etkinlik`}
        open={modalVisible}
        onCancel={() => setModalVisible(false)}
        footer={null}
      >
        <Form layout="vertical" form={form} onFinish={handleAddEvent}>
          <Form.Item
            label="Etkinlik Türü"
            name="type"
            rules={[{ required: true, message: "Lütfen etkinlik türünü seçin" }]}
          >
            <Select placeholder="Bir tür seçin">
              <Select.Option value="Egzersiz">Egzersiz</Select.Option>
              <Select.Option value="Beslenme">Beslenme</Select.Option>
            </Select>
          </Form.Item>
          <Form.Item
            label="Etkinlik Adı"
            name="name"
            rules={[{ required: true, message: "Lütfen etkinlik adını girin" }]}
          >
            <Input placeholder="Örnek: 5km koşu, protein shake..." />
          </Form.Item>
          <Form.Item>
            <Button type="primary" htmlType="submit" block>
              Kaydet
            </Button>
          </Form.Item>
        </Form>
      </Modal>

      <div className="daily-list">
        <h3>📅 {selectedDate.format("DD MMMM YYYY")} - Günlük Etkinlikler</h3>
        <List
          bordered
          dataSource={events[selectedDate.format("YYYY-MM-DD")] || []}
          locale={{ emptyText: "Henüz etkinlik eklenmedi" }}
          renderItem={(item) => (
            <List.Item>
              <Text className={`event-tag ${item.type.toLowerCase()}`}>
                {item.type === "Egzersiz" ? "💪" : "🍽️"} {item.name}
              </Text>
            </List.Item>
          )}
        />
      </div>
    </div>
  );
};

export default Schedule;
