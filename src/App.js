import React from "react";
import { BrowserRouter } from "react-router-dom";
import { Layout } from "antd";
import HeaderBar from "./components/HeaderBar";
import AppRoutes from "./routes";
import { AuthProvider } from "./context/AuthContext";
import { ThemeProvider } from "./context/ThemeContext";
import "./App.css";
import StatusBar from "./components/StatusBar";

const { Content } = Layout;

function App() {
  return (
    <AuthProvider>
      <ThemeProvider>
        <BrowserRouter>
          <Layout style={{ minHeight: "100vh"}}>
            <HeaderBar />
            <StatusBar /> {/* 👈 yeni eklenen bileşen */}
            <Content style={{ background: "var(--bg-color)"}}>
              <AppRoutes />
            </Content>
          </Layout>
        </BrowserRouter>
      </ThemeProvider>
    </AuthProvider>
  );
}

export default App;