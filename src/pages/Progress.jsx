import React, { useContext } from "react";
import { Card, Row, Col } from "antd";
import { LineChart, Line, CartesianGrid, XAxis, YAxis, Tooltip, ResponsiveContainer, AreaChart, Area, BarChart, Bar } from "recharts";
import { ThemeContext } from "../context/ThemeContext";
import "../styles/progress.css";

const Progress = () => {
  const { theme } = useContext(ThemeContext);
  const weight = [{ m: "May", kg: 64.5 },{ m: "Haz", kg: 63.9 },{ m: "Tem", kg: 63.2 },{ m: "Ağu", kg: 62.8 },{ m: "Eyl", kg: 62.3 }];
  const bodyfat = [{ m: "May", bf: 24 },{ m: "Haz", bf: 22.8 },{ m: "Tem", bf: 22.1 },{ m: "Ağu", bf: 21.4 },{ m: "Eyl", bf: 20.9 }];
  const whr = [{ m: "May", ratio: 0.78 },{ m: "Haz", ratio: 0.77 },{ m: "Tem", ratio: 0.76 },{ m: "Ağu", ratio: 0.75 },{ m: "Eyl", ratio: 0.74 }];
  const c = theme === "light" ? "#ff80ab" : "#ffb6c1";

  return (
    <div className={`progress-page ${theme}`}>
      <Row gutter={[20, 20]}>
        <Col xs={24} lg={12}>
          <Card className="progress-card" title="Aylık Kilo (kg)">
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={weight}><CartesianGrid strokeDasharray="3 3" /><XAxis dataKey="m" /><YAxis domain={["dataMin - 1", "dataMax + 1"]} /><Tooltip /><Line type="monotone" dataKey="kg" stroke={c} strokeWidth={3} dot={{ r: 5 }} /></LineChart>
            </ResponsiveContainer>
          </Card>
        </Col>
        <Col xs={24} lg={12}>
          <Card className="progress-card" title="Vücut Yağ Oranı (%)">
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={bodyfat}>
                <defs><linearGradient id="bf" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={c} stopOpacity={0.4} /><stop offset="100%" stopColor={c} stopOpacity={0.05} /></linearGradient></defs>
                <CartesianGrid strokeDasharray="3 3" /><XAxis dataKey="m" /><YAxis /><Tooltip />
                <Area type="monotone" dataKey="bf" stroke={c} fill="url(#bf)" />
              </AreaChart>
            </ResponsiveContainer>
          </Card>
        </Col>
        <Col xs={24}>
          <Card className="progress-card" title="Bel / Kalça Oranı (WHR)">
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={whr}><CartesianGrid strokeDasharray="3 3" /><XAxis dataKey="m" /><YAxis domain={[0.6, 0.9]} /><Tooltip /><Bar dataKey="ratio" fill={c} radius={[8,8,0,0]} /></BarChart>
            </ResponsiveContainer>
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default Progress;
