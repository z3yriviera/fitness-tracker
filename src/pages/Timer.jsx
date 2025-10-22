import React, { useContext, useEffect, useRef, useState } from "react";
import { Card, Button, InputNumber, Space, message } from "antd";
import { PlayCircleOutlined, PauseCircleOutlined, RedoOutlined } from "@ant-design/icons";
import { ThemeContext } from "../context/ThemeContext";
import "../styles/timer.css";

const Timer = () => {
  const { theme } = useContext(ThemeContext);
  const [seconds, setSeconds] = useState(60);
  const [left, setLeft] = useState(60);
  const [running, setRunning] = useState(false);
  const intervalRef = useRef(null);

  useEffect(() => { setLeft(seconds); }, [seconds]);

  useEffect(() => {
    if (!running) return;
    intervalRef.current = setInterval(() => {
      setLeft((l) => {
        if (l <= 1) {
          clearInterval(intervalRef.current);
          setRunning(false);
          message.success("Süre tamamlandı! ⏱️");
          return 0;
        }
        return l - 1;
      });
    }, 1000);
    return () => clearInterval(intervalRef.current);
  }, [running]);

  const reset = () => { clearInterval(intervalRef.current); setRunning(false); setLeft(seconds); };

  const mm = String(Math.floor(left / 60)).padStart(2, "0");
  const ss = String(left % 60).padStart(2, "0");

  return (
    <div className={`timer-page ${theme}`}>
      <Card className="timer-card" title="Egzersiz Zamanlayıcısı">
        <div className="time">{mm}:{ss}</div>
        <div className="controls">
          <Space>
            <Button icon={<PlayCircleOutlined />} type="primary" onClick={() => setRunning(true)} disabled={running}>Başlat</Button>
            <Button icon={<PauseCircleOutlined />} onClick={() => setRunning(false)} disabled={!running}>Durdur</Button>
            <Button icon={<RedoOutlined />} onClick={reset}>Sıfırla</Button>
          </Space>
        </div>
        <div className="input-sec">
          <span>Süre (sn): </span>
          <InputNumber min={5} max={3600} value={seconds} onChange={(v) => setSeconds(v || 60)} />
        </div>
      </Card>
    </div>
  );
};

export default Timer;
