import React, { useState, useEffect } from "react";
import { Progress, Tooltip } from "antd";
import {
  FireOutlined,
  ThunderboltOutlined,
  AimOutlined,
  CoffeeOutlined,
} from "@ant-design/icons";
import { useSpring, animated } from "@react-spring/web";
import "../styles/statusbar.css";

const StatusBar = () => {
  const [water, setWater] = useState(4); // bardak
  const [goalWater] = useState(8);
  const [calories, setCalories] = useState(1300);
  const [goalCalories] = useState(2000);
  const [steps, setSteps] = useState(6700);
  const [goalSteps] = useState(10000);

  useEffect(() => {
    const interval = setInterval(() => {
      setWater((prev) => (prev < goalWater ? prev + 1 : prev));
      setSteps((prev) => (prev < goalSteps ? prev + 500 : prev));
      setCalories((prev) => (prev < goalCalories ? prev + 50 : prev));
    }, 5000);
    return () => clearInterval(interval);
  }, [goalWater, goalSteps, goalCalories]);

  // animasyonlu sayılar
  const animatedWater = useSpring({ number: water, from: { number: 0 }, config: { duration: 800 } });
  const animatedCalories = useSpring({ number: calories, from: { number: 0 }, config: { duration: 800 } });
  const animatedSteps = useSpring({ number: steps, from: { number: 0 }, config: { duration: 800 } });

  const waterPercent = (water / goalWater) * 100;
  const caloriePercent = (calories / goalCalories) * 100;
  const stepPercent = (steps / goalSteps) * 100;

  return (
    <div className="statusbar animated-statusbar">
      <Tooltip title={`${water}/${goalWater} Bardak Su`}>
        <div className="status-item">
          <CoffeeOutlined style={{ color: "#64b5f6" }} />
          <div className="status-text">
            <animated.span>{animatedWater.number.to((n) => n.toFixed(0))}</animated.span>
            <span>/{goalWater}</span>
          </div>
          <Progress percent={Math.min(waterPercent, 100)} size="small" strokeColor="#64b5f6" showInfo={false} />
        </div>
      </Tooltip>

      <Tooltip title={`${calories}/${goalCalories} Kalori`}>
        <div className="status-item">
          <FireOutlined style={{ color: "#ff80ab" }} />
          <div className="status-text">
            <animated.span>{animatedCalories.number.to((n) => n.toFixed(0))}</animated.span>
            <span>/{goalCalories}</span>
          </div>
          <Progress percent={Math.min(caloriePercent, 100)} size="small" strokeColor="#ff80ab" showInfo={false} />
        </div>
      </Tooltip>

      <Tooltip title={`${steps}/${goalSteps} Adım`}>
        <div className="status-item">
          <AimOutlined style={{ color: "#81c784" }} />
          <div className="status-text">
            <animated.span>{animatedSteps.number.to((n) => n.toFixed(0))}</animated.span>
            <span>/{goalSteps}</span>
          </div>
          <Progress percent={Math.min(stepPercent, 100)} size="small" strokeColor="#81c784" showInfo={false} />
        </div>
      </Tooltip>

      <Tooltip title="Enerji Seviyesi">
        <div className="status-item">
          <ThunderboltOutlined style={{ color: "#ffc107" }} />
          <Progress percent={70} size="small" strokeColor="#ffc107" showInfo={false} />
        </div>
      </Tooltip>
    </div>
  );
};

export default StatusBar;
