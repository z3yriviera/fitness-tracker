import React, { useContext, useState } from "react";
import { Card, Row, Col, Form, InputNumber, Button, Table, message } from "antd";
import { LineChart, Line, CartesianGrid, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
import { ThemeContext } from "../context/ThemeContext";
import "../styles/bodymetrics.css";

const BodyMetrics = () => {
  const { theme } = useContext(ThemeContext);
  const [form] = Form.useForm();
  const [rows, setRows] = useState([
    { key: "1", date: "2025-09-15", weight: 63.5, waist: 70, hip: 92 },
    { key: "2", date: "2025-10-01", weight: 62.9, waist: 69, hip: 91 },
  ]);

  const add = (v) => {
    if (!v.date) { message.warning("Tarih gerekli"); return; }
    const newRow = { key: Date.now().toString(), date: v.date, weight: v.weight || 0, waist: v.waist || 0, hip: v.hip || 0 };
    setRows([newRow, ...rows]); form.resetFields(); message.success("Ölçüm eklendi 📏");
  };

  const columns = [
    { title: "Tarih", dataIndex: "date" },
    { title: "Kilo (kg)", dataIndex: "weight" },
    { title: "Bel (cm)", dataIndex: "waist" },
    { title: "Kalça (cm)", dataIndex: "hip" },
  ];

  return (
    <div className={`bm-page ${theme}`}>
      <Row gutter={[20, 20]}>
        <Col xs={24} lg={10}>
          <Card className="bm-card" title="Ölçüm Ekle">
            <Form form={form} layout="vertical" onFinish={add}>
              <Form.Item label="Tarih (YYYY-MM-DD)" name="date" rules={[{ required: true }]}><InputNumber stringMode style={{ width: "100%" }} placeholder="2025-10-22" /></Form.Item>
              <Row gutter={8}>
                <Col span={8}><Form.Item label="Kilo (kg)" name="weight"><InputNumber min={0} style={{ width: "100%" }} /></Form.Item></Col>
                <Col span={8}><Form.Item label="Bel (cm)" name="waist"><InputNumber min={0} style={{ width: "100%" }} /></Form.Item></Col>
                <Col span={8}><Form.Item label="Kalça (cm)" name="hip"><InputNumber min={0} style={{ width: "100%" }} /></Form.Item></Col>
              </Row>
              <Button type="primary" htmlType="submit" className="save-btn">Ekle</Button>
            </Form>
          </Card>
          <Card className="bm-card" title="Geçmiş">
            <Table columns={columns} dataSource={rows} pagination={{ pageSize: 5 }} size="small" />
          </Card>
        </Col>
        <Col xs={24} lg={14}>
          <Card className="bm-card" title="Kilo Grafiği">
            <ResponsiveContainer width="100%" height={320}>
              <LineChart data={[...rows].reverse()}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" /><YAxis domain={["dataMin - 2", "dataMax + 2"]} /><Tooltip />
                <Line type="monotone" dataKey="weight" stroke="#ff80ab" strokeWidth={3} dot={{ r: 5 }} />
              </LineChart>
            </ResponsiveContainer>
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default BodyMetrics;
