import React, { useContext, useMemo } from "react";
import { Card, Row, Col, Tag, Progress } from "antd";
import { TrophyFilled, FireFilled, ThunderboltFilled } from "@ant-design/icons";
import { ThemeContext } from "../context/ThemeContext";
import "../styles/achievements.css";

const Achievements = () => {
  const { theme } = useContext(ThemeContext);

  // Basit örnek kurallar
  const stats = { streakDays: 5, totalKm: 120, totalWorkouts: 42, waterDays: 6 };
  const badges = useMemo(() => ([
    { id: "b1", icon: <TrophyFilled />, title: "Haftalık Seri", desc: "Art arda 5 gün aktif!", earned: stats.streakDays >= 5 },
    { id: "b2", icon: <FireFilled />, title: "100KM Kulübü", desc: "Toplam 100km koşu", earned: stats.totalKm >= 100 },
    { id: "b3", icon: <ThunderboltFilled />, title: "40+ Antrenman", desc: "40 egzersiz tamamlandı", earned: stats.totalWorkouts >= 40 },
  ]), [stats]);

  const goals = [
    { label: "Bu hafta su hedefi", val: stats.waterDays, total: 7 },
    { label: "Bu ay antrenman", val: 12, total: 16 },
    { label: "Kilo hedefi", val: 62, total: 60 }, // 60 hedefe doğru
  ];

  return (
    <div className={`ach-page ${theme}`}>
      <Row gutter={[20, 20]}>
        {badges.map((b) => (
          <Col xs={24} md={12} lg={8} key={b.id}>
            <Card className={`ach-card ${b.earned ? "earned" : ""}`}>
              <div className="ach-icon">{b.icon}</div>
              <div className="ach-title">{b.title}</div>
              <div className="ach-desc">{b.desc}</div>
              <Tag color={b.earned ? "green" : "default"}>{b.earned ? "Kazanıldı" : "Kilidi Açılmadı"}</Tag>
            </Card>
          </Col>
        ))}
      </Row>

      <Card className="ach-card" style={{ marginTop: 20 }} title="Hedefler">
        {goals.map((g, i) => (
          <div className="goal-row" key={i}>
            <div className="goal-label">{g.label}</div>
            <Progress percent={Math.min(100, Math.round((g.val / g.total) * 100))} />
          </div>
        ))}
      </Card>
    </div>
  );
};

export default Achievements;
