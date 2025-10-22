import React, { useContext, useState } from "react";
import { Calendar, Badge, Modal, Form, Input, Button } from "antd";
import dayjs from "dayjs";
import { ThemeContext } from "../context/ThemeContext";
import "../styles/calendar.css";

const PlannerCalendar = () => {
  const { theme } = useContext(ThemeContext);
  const [events, setEvents] = useState([
    { date: dayjs().format("YYYY-MM-DD"), text: "Koşu 30dk" },
    { date: dayjs().add(1, "day").format("YYYY-MM-DD"), text: "Yoga 45dk" },
  ]);
  const [open, setOpen] = useState(false);
  const [date, setDate] = useState(dayjs().format("YYYY-MM-DD"));
  const [form] = Form.useForm();

  const dateCellRender = (value) => {
    const day = value.format("YYYY-MM-DD");
    const dayEvents = events.filter(e => e.date === day);
    return (
      <ul className="events">
        {dayEvents.map((item, idx) => (
          <li key={idx}><Badge status="processing" text={item.text} /></li>
        ))}
      </ul>
    );
  };

  const onSelect = (val) => { setDate(val.format("YYYY-MM-DD")); setOpen(true); };
  const submit = (v) => { setEvents([{ date, text: v.text }, ...events]); setOpen(false); form.resetFields(); };

  return (
    <div className={`calendar-page ${theme}`}>
      <Calendar dateCellRender={dateCellRender} onSelect={onSelect} fullscreen />
      <Modal open={open} title={`${date} için etkinlik`} onCancel={() => setOpen(false)} footer={null}>
        <Form form={form} layout="vertical" onFinish={submit}>
          <Form.Item label="Not / Plan" name="text" rules={[{ required: true }]}><Input placeholder="Örn: Ağırlık antrenmanı" /></Form.Item>
          <Button htmlType="submit" type="primary" block>Kaydet</Button>
        </Form>
      </Modal>
    </div>
  );
};

export default PlannerCalendar;
