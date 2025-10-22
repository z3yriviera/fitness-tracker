import React, { useContext, useState } from "react";
import { Card, Row, Col, Form, InputNumber, Button } from "antd";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";
import { ThemeContext } from "../context/ThemeContext";
import "../styles/nutrition.css";

const Nutrition = () => {
  const { theme } = useContext(ThemeContext);
  const [form] = Form.useForm();
  const [macros, setMacros] = useState({ protein: 90, carb: 220, fat: 60 });

  const COLORS = theme === "light" ? ["#ff80ab", "#ffb6c1", "#ffa6c9"] : ["#ffb6c1", "#ff99bb", "#ff80ab"];
  const submit = (v) => setMacros({ protein: v.protein || 0, carb: v.carb || 0, fat: v.fat || 0 });
  const data = [
    { name: "Protein", value: macros.protein },
    { name: "Karbonhidrat", value: macros.carb },
    { name: "Yağ", value: macros.fat },
  ];

  return (
    <div className={`nutrition-page ${theme}`}>
      <Row gutter={[20, 20]}>
        <Col xs={24} lg={12}>
          <Card className="nutrition-card" title="Makro Dağılımı">
            <ResponsiveContainer width="100%" height={320}>
              <PieChart>
                <Pie data={data} dataKey="value" nameKey="name" outerRadius={110} label>
                  {data.map((entry, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </Card>
        </Col>
        <Col xs={24} lg={12}>
          <Card className="nutrition-card" title="Günlük Makro Girişi">
            <Form form={form} layout="vertical" onFinish={submit} initialValues={macros}>
              <Form.Item label="Protein (g)" name="protein"><InputNumber min={0} style={{ width: "100%" }} /></Form.Item>
              <Form.Item label="Karbonhidrat (g)" name="carb"><InputNumber min={0} style={{ width: "100%" }} /></Form.Item>
              <Form.Item label="Yağ (g)" name="fat"><InputNumber min={0} style={{ width: "100%" }} /></Form.Item>
              <Button type="primary" htmlType="submit" className="save-btn">Kaydet</Button>
            </Form>
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default Nutrition;
