import React, { useContext } from "react";
import { Form, Input, Button, Card, message } from "antd";
import { LockOutlined, UserOutlined, MailOutlined } from "@ant-design/icons";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import "../styles/auth.css";

const Register = () => {
    const { register } = useContext(AuthContext);
    const navigate = useNavigate();

    const onFinish = (values) => {
        const {name, email, password, confirm} = values;
        if ( password !== confirm ) {message.error("Şifreler eşleşmiyor!"); return;}
        register(name, email, password);
        message.success("Kayıt başarılı! 🎉 Giriş yapabilirsiniz.");
        navigate("/login");
    };

    return (
            <div className="auth-container">
            <Card className="auth-card">
                <h1 className="auth-title">🏋️‍♀️ Fitness Tracker</h1>
                <Form name="register" onFinish={onFinish} layout="vertical">
                <Form.Item name="name" label="Ad Soyad" rules={[{ required: true }]}><Input prefix={<UserOutlined />} placeholder="Zeynep Yılmaz" /></Form.Item>
                <Form.Item name="email" label="E-posta" rules={[{ required: true }, { type: "email" }]}><Input prefix={<MailOutlined />} placeholder="ornek@mail.com" /></Form.Item>
                <Form.Item name="password" label="Şifre" rules={[{ required: true }]}><Input.Password prefix={<LockOutlined />} placeholder="••••••" /></Form.Item>
                <Form.Item
                    name="confirm"
                    label="Şifre Doğrulama"
                    dependencies={["password"]}
                    rules={[
                    { required: true },
                    ({ getFieldValue }) => ({
                        validator(_, value) {
                        if (!value || getFieldValue("password") === value) return Promise.resolve();
                        return Promise.reject("Şifreler eşleşmiyor!");
                        },
                    }),
                    ]}
                >
                    <Input.Password prefix={<LockOutlined />} placeholder="••••••" />
                </Form.Item>
                <Button type="primary" htmlType="submit" block className="auth-btn">Kayıt Ol</Button>
                <p className="auth-switch">Zaten hesabın var mı? <a onClick={() => navigate("/login")}>Giriş Yap</a></p>
                </Form>
            </Card>
            </div>
    );
};

export default Register;