import React, { useContext, useState } from "react";
import { Card, Row, Col, Form, Input, InputNumber, Button, message } from "antd";
import { ThemeContext } from "../context/ThemeContext";
import "../styles/mealplanner.css";

const MealPlanner = () => {
  const { theme } = useContext(ThemeContext);
  const [form] = Form.useForm();
  const [meals, setMeals] = useState({
    breakfast: [], lunch: [], dinner: []
  });

  const addMeal = (values) => {
    const { type, name, calories, protein, carb, fat } = values;
    if (!type) return;
    const item = { id: Date.now().toString(), name, calories, protein, carb, fat };
    setMeals((m) => ({ ...m, [type]: [item, ...m[type]] }));
    message.success("Öğün eklendi 🥗"); form.resetFields();
  };

  const total = Object.values(meals).flat().reduce((acc, x) => ({
    calories: acc.calories + (x.calories||0),
    protein: acc.protein + (x.protein||0),
    carb: acc.carb + (x.carb||0),
    fat: acc.fat + (x.fat||0),
  }), { calories:0, protein:0, carb:0, fat:0 });

  const Section = ({ title, data }) => (
    <Card className="meal-card" title={title}>
      {data.length === 0 ? <div className="empty">Henüz öğün yok</div> : data.map(x => (
        <div className="meal-row" key={x.id}>
          <div className="meal-name">{x.name}</div>
          <div className="meal-macros">{x.calories} kcal • P:{x.protein} C:{x.carb} F:{x.fat}</div>
        </div>
      ))}
    </Card>
  );

  return (
    <div className={`meal-page ${theme}`}>
      <Row gutter={[20, 20]}>
        <Col xs={24} md={12}>
          <Card className="meal-card" title="Öğün Ekle">
            <Form layout="vertical" form={form} onFinish={addMeal}>
              <Form.Item name="type" label="Tür" rules={[{ required: true, message: "Öğün türünü seç!" }]}>
                <Input placeholder="breakfast | lunch | dinner" />
              </Form.Item>
              <Form.Item name="name" label="Yemek adı" rules={[{ required: true }]}><Input placeholder="Yulaf + Yoğurt" /></Form.Item>
              <Form.Item name="calories" label="Kalori (kcal)"><InputNumber min={0} style={{ width: "100%" }} /></Form.Item>
              <Row gutter={8}>
                <Col span={8}><Form.Item name="protein" label="Protein (g)"><InputNumber min={0} style={{ width: "100%" }} /></Form.Item></Col>
                <Col span={8}><Form.Item name="carb" label="Karbonhidrat (g)"><InputNumber min={0} style={{ width: "100%" }} /></Form.Item></Col>
                <Col span={8}><Form.Item name="fat" label="Yağ (g)"><InputNumber min={0} style={{ width: "100%" }} /></Form.Item></Col>
              </Row>
              <Button type="primary" htmlType="submit" className="save-btn">Ekle</Button>
            </Form>
          </Card>
        </Col>
        <Col xs={24} md={12}>
          <Row gutter={[20, 20]}>
            <Col xs={24}><Section title="Kahvaltı" data={meals.breakfast} /></Col>
            <Col xs={24}><Section title="Öğle" data={meals.lunch} /></Col>
            <Col xs={24}><Section title="Akşam" data={meals.dinner} /></Col>
            <Col xs={24}>
              <Card className="meal-card total-card" title="Toplam">
                {total.calories} kcal • P:{total.protein} C:{total.carb} F:{total.fat}
              </Card>
            </Col>
          </Row>
        </Col>
      </Row>
    </div>
  );
};

export default MealPlanner;
