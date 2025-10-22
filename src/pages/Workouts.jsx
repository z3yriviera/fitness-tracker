import React, { useContext, useState } from "react";
import { Table, Button, Modal, Form, Input, Select, DatePicker, message } from "antd";
import { PlusOutlined } from "@ant-design/icons";
import { ThemeContext } from "../context/ThemeContext";
import "../styles/workouts.css";

const { Option } = Select;

const Workouts = () => {
  const { theme } = useContext(ThemeContext);
  const [open, setOpen] = useState(false);
  const [form] = Form.useForm();
  const [workouts, setWorkouts] = useState([
    { key: "1", name: "Koşu", duration: "30 dk", intensity: "Orta", date: "2025-10-20", done: "Evet" },
    { key: "2", name: "Yoga", duration: "45 dk", intensity: "Düşük", date: "2025-10-20", done: "Hayır" },
  ]);

  const columns = [
    { title: "Egzersiz", dataIndex: "name" },
    { title: "Süre", dataIndex: "duration" },
    { title: "Zorluk", dataIndex: "intensity" },
    { title: "Tarih", dataIndex: "date" },
    { title: "Tamamlandı", dataIndex: "done" },
    { title: "İşlem", render: (_, r) => <Button danger size="small" onClick={() => remove(r.key)}>Sil</Button> },
  ];

  const add = (v) => {
    const newItem = {
      key: Date.now().toString(),
      name: v.name,
      duration: v.duration,
      intensity: v.intensity,
      date: v.date?.format("YYYY-MM-DD") || "",
      done: v.done ? "Evet" : "Hayır",
    };
    setWorkouts([newItem, ...workouts]);
    setOpen(false); form.resetFields(); message.success("Egzersiz eklendi 💪");
  };

  const remove = (key) => { setWorkouts((w) => w.filter((x) => x.key !== key)); message.success("Silindi"); };

  return (
    <div className={`workouts-page ${theme}`}>
      <div className="workouts-header">
        <h2>Workouts</h2>
        <Button type="primary" icon={<PlusOutlined />} onClick={() => setOpen(true)}>Yeni Egzersiz</Button>
      </div>
      <Table columns={columns} dataSource={workouts} pagination={{ pageSize: 6 }} bordered />
      <Modal title="Yeni Egzersiz" open={open} onCancel={() => setOpen(false)} footer={null}>
        <Form layout="vertical" form={form} onFinish={add}>
          <Form.Item label="Egzersiz Adı" name="name" rules={[{ required: true }]}><Input placeholder="Örn: Koşu, Squat..." /></Form.Item>
          <Form.Item label="Süre" name="duration" rules={[{ required: true }]}><Input placeholder="Örn: 30 dk" /></Form.Item>
          <Form.Item label="Zorluk" name="intensity" rules={[{ required: true }]}>
            <Select placeholder="Seç">
              <Option value="Düşük">Düşük</Option><Option value="Orta">Orta</Option><Option value="Yüksek">Yüksek</Option>
            </Select>
          </Form.Item>
          <Form.Item label="Tarih" name="date"><DatePicker style={{ width: "100%" }} /></Form.Item>
          <Form.Item label="Tamamlandı" name="done"><Select placeholder="Seç"><Option value={true}>Evet</Option><Option value={false}>Hayır</Option></Select></Form.Item>
          <Button type="primary" htmlType="submit" className="save-btn">Kaydet</Button>
        </Form>
      </Modal>
    </div>
  );
};

export default Workouts;
