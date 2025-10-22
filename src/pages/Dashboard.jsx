import React, { useContext } from "react";
import { Card, Row, Col, Statistic, Tag } from "antd";
import {
  LineChart, Line, CartesianGrid, XAxis, YAxis, Tooltip, ResponsiveContainer,
  AreaChart, Area
} from "recharts";
import { ThemeContext } from "../context/ThemeContext";
import "../styles/dashboard.css";

const Dashboard = () => {
  const { theme } = useContext(ThemeContext);
  const kpi = [
    { title: "Adım", value: "8.742", sub: "+%10", positive: true },
    { title: "Kalori (kcal)", value: 540, sub: "+%7", positive: true },
    { title: "Su (L)", value: 2.1, sub: "-%5", positive: false },
    { title: "Uyku (saat)", value: 7.3, sub: "+%3", positive: true },
  ];
  const activity = [
    { d: "Pzt", val: 7200 },{ d: "Sal", val: 8400 },{ d: "Çar", val: 6000 },
    { d: "Per", val: 9200 },{ d: "Cum", val: 11000 },{ d: "Cmt", val: 9800 },{ d: "Paz", val: 7000 },
  ];
  const water = [
    { d: "Pzt", val: 1.8 },{ d: "Sal", val: 2.0 },{ d: "Çar", val: 1.7 },
    { d: "Per", val: 2.2 },{ d: "Cum", val: 2.5 },{ d: "Cmt", val: 2.3 },{ d: "Paz", val: 2.1 },
  ];
  const c = theme === "light" ? "#ff80ab" : "#ffb6c1";

  return (
    <div className={`dashboard-page ${theme}`}>
      <h2 className="dashboard-title">Günlük Özet</h2>
      <Row gutter={[20, 20]}>
        {kpi.map((k, i) => (
          <Col xs={24} sm={12} lg={6} key={i}>
            <Card className="kpi-card" bordered={false}>
              <Statistic title={k.title} value={k.value} />
              <Tag color={k.positive ? "green" : "red"} className="kpi-sub">{k.sub}</Tag>
            </Card>
          </Col>
        ))}
      </Row>

      <Row gutter={[20, 20]} style={{ marginTop: 8 }}>
        <Col xs={24} lg={16}>
          <Card className="chart-card" title="Günlük Adım Grafiği">
            <ResponsiveContainer width="100%" height={320}>
              <AreaChart data={activity}>
                <defs>
                  <linearGradient id="actGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor={c} stopOpacity={0.4} />
                    <stop offset="100%" stopColor={c} stopOpacity={0.05} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="d" /><YAxis /><Tooltip />
                <Area type="monotone" dataKey="val" stroke={c} fill="url(#actGrad)" />
              </AreaChart>
            </ResponsiveContainer>
          </Card>
        </Col>
        <Col xs={24} lg={8}>
          <Card className="chart-card" title="Su Tüketimi (L)">
            <ResponsiveContainer width="100%" height={320}>
              <LineChart data={water}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="d" /><YAxis domain={[0, 3]} /><Tooltip />
                <Line type="monotone" dataKey="val" stroke={c} strokeWidth={3} dot={{ r: 5 }} />
              </LineChart>
            </ResponsiveContainer>
          </Card>
        </Col>
      </Row>

      <Row gutter={[20, 20]} style={{ marginTop: 8 }}>
        <Col xs={24} sm={12} lg={8}><Card className="mini-card"><div className="mini-title">Egzersiz Süresi</div><div className="mini-value">52 dk</div></Card></Col>
        <Col xs={24} sm={12} lg={8}><Card className="mini-card"><div className="mini-title">Ortalama Nabız</div><div className="mini-value">82 bpm</div></Card></Col>
        <Col xs={24} sm={12} lg={8}><Card className="mini-card"><div className="mini-title">Aktif Kalma</div><div className="mini-value">9 saat</div></Card></Col>
      </Row>
    </div>
  );
};

export default Dashboard;
