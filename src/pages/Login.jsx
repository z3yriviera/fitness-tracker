import React, { useContext, useState } from "react";
import { Form, Input, Button, Checkbox, message, Card } from "antd";
import { LockOutlined, UserOutlined } from "@ant-design/icons";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import "../styles/auth.css";

const Login = () => {
  const { login } = useContext(AuthContext);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const onFinish = (values) => {
    const { email, password, remember } = values;
    setLoading(true);
    setTimeout(() => {
      const success = login(email, password, remember);
      if (success) { message.success("Giriş başarılı! 🎉"); navigate("/dashboard"); }
      else { message.error("E-posta veya şifre hatalı!"); }
      setLoading(false);
    }, 700);
  };

  return (
    <div className="auth-container">
      <Card className="auth-card">
        <h1 className="auth-title">💪 Fitness Tracker</h1>
        <Form name="login" onFinish={onFinish} layout="vertical">
          <Form.Item name="email" label="E-posta" rules={[{ required: true }, { type: "email" }]}>
            <Input prefix={<UserOutlined />} placeholder="ornek@mail.com" />
          </Form.Item>
          <Form.Item name="password" label="Şifre" rules={[{ required: true }]}>
            <Input.Password prefix={<LockOutlined />} placeholder="••••••" />
          </Form.Item>
          <Form.Item name="remember" valuePropName="checked" initialValue={true}>
            <Checkbox>Beni hatırla</Checkbox>
          </Form.Item>
          <Form.Item>
            <Button type="primary" htmlType="submit" block loading={loading} className="auth-btn">Giriş Yap</Button>
          </Form.Item>
          <p className="auth-switch">Hesabın yok mu? <a onClick={() => navigate("/register")}>Kayıt Ol</a></p>
        </Form>
      </Card>
    </div>
  );
};

export default Login;
