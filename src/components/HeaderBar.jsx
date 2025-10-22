import React, { useContext } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, Dropdown, Button, Space } from "antd";
import {
  HomeOutlined,
  BarChartOutlined,
  UserOutlined,
  CalendarOutlined,
  LoginOutlined,
  FormOutlined,
  BgColorsOutlined,
  MoonOutlined,
  SunOutlined,
} from "@ant-design/icons";
import { ThemeContext } from "../context/ThemeContext";
import "../styles/headerbar.css";

const HeaderBar = () => {
  const location = useLocation();
  const { theme, toggleTheme, changePalette } = useContext(ThemeContext);

  // Sayfa menüleri
  const menuItems = [
    { key: "/", label: "Ana Sayfa", icon: <HomeOutlined /> },
    { key: "/dashboard", label: "Dashboard", icon: <BarChartOutlined /> },
    { key: "/schedule", label: "Takvim", icon: <CalendarOutlined /> },
    { key: "/nutrition", label: "Beslenme", icon: <FormOutlined /> },
    { key: "/progress", label: "İlerleme", icon: <BarChartOutlined /> },
    { key: "/profile", label: "Profilim", icon: <UserOutlined /> },
    { key: "/blog", label: "Blog", icon: <FormOutlined /> },
  ];

  // Giriş & kayıt dropdown
  const authMenu = {
    items: [
      {
        key: "login",
        label: (
          <Link to="/login">
            <LoginOutlined /> Giriş Yap
          </Link>
        ),
      },
      {
        key: "register",
        label: (
          <Link to="/register">
            <FormOutlined /> Kayıt Ol
          </Link>
        ),
      },
    ],
  };

  // Tema paleti menüsü
  const paletteMenu = {
    items: [
      {
        key: "pink",
        label: <span onClick={() => changePalette("pink")}>🌸 Pembe</span>,
      },
      {
        key: "purple",
        label: <span onClick={() => changePalette("purple")}>💜 Mor</span>,
      },
      {
        key: "blue",
        label: <span onClick={() => changePalette("blue")}>💙 Mavi</span>,
      },
      {
        key: "green",
        label: <span onClick={() => changePalette("green")}>💚 Yeşil</span>,
      },
    ],
  };

  return (
    <header className="headerbar">
      <div className="logo">
        <Link to="/">💪 Fitness Tracker</Link>
      </div>

      <nav className="navbar">
        <ul>
          {menuItems.map((item) => (
            <li
              key={item.key}
              className={
                location.pathname === item.key ? "active-nav-item" : ""
              }
            >
              <Link to={item.key}>
                {item.icon} {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <div className="header-right">
        <Space>
          {/* Tema renk seçici */}
          <Dropdown menu={paletteMenu} placement="bottomRight" arrow>
            <Button type="text" icon={<BgColorsOutlined />} />
          </Dropdown>

          {/* Dark / Light mode toggle */}
          <Button
            type="text"
            icon={theme === "dark" ? <SunOutlined /> : <MoonOutlined />}
            onClick={toggleTheme}
          />

          {/* Giriş / Kayıt dropdown */}
          <Dropdown menu={authMenu} placement="bottomRight" arrow>
            <Button type="text" icon={<UserOutlined />} />
          </Dropdown>
        </Space>
      </div>
    </header>
  );
};

export default HeaderBar;
