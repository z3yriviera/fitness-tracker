import React, { useState, useContext } from "react";
import { Card, Form, Input, Button, Upload, message, Select, Row, Col } from "antd";
import { UploadOutlined } from "@ant-design/icons";
import { ThemeContext } from "../context/ThemeContext";
import "../styles/profile.css";
const { Option } = Select;

const Profile = () => {
  const { theme, setTheme } = useContext(ThemeContext);
  const [form] = Form.useForm();
  const [profileImg, setProfileImg] = useState("/images/profile/default-avatar.jpg");
  const [user, setUser] = useState({ name: "Zeynep Yılmaz", email: "zeynep@example.com", password: "123456" });

  const handleUpload = (info) => {
    if (info.file.originFileObj) {
      const reader = new FileReader();
      reader.onload = () => setProfileImg(reader.result);
      reader.readAsDataURL(info.file.originFileObj);
    }
  };
  const onFinish = (values) => {
    if (values.newPassword && values.newPassword !== values.confirmPassword) { message.error("Yeni şifreler eşleşmiyor!"); return; }
    setUser({ ...user, name: values.name, email: values.email });
    if (values.newPassword) setUser((prev) => ({ ...prev, password: values.newPassword }));
    message.success("Profil güncellendi 🎉"); form.resetFields(["newPassword", "confirmPassword"]);
  };
  const handleThemeChange = (val) => { setTheme(val); message.success(`Tema: ${val === "light" ? "Açık" : "Koyu"}`); };

  return (
    <div className={`profile-page ${theme}`}>
      <Card className="profile-card">
        <h2>Profil</h2>
        <div className="profile-top">
          <img src={profileImg} alt="avatar" className="profile-img" />
          <Upload showUploadList={false} beforeUpload={() => false} onChange={handleUpload}>
            <Button icon={<UploadOutlined />}>Fotoğraf Değiştir</Button>
          </Upload>
        </div>
        <Form layout="vertical" form={form} onFinish={onFinish} className="profile-form">
          <Row gutter={16}>
            <Col xs={24} md={12}><Form.Item label="Ad Soyad" name="name" initialValue={user.name} rules={[{ required: true }]}><Input /></Form.Item></Col>
            <Col xs={24} md={12}><Form.Item label="E-posta" name="email" initialValue={user.email} rules={[{ required: true }, { type: "email" }]}><Input /></Form.Item></Col>
          </Row>
          <Row gutter={16}>
            <Col xs={24} md={12}><Form.Item label="Yeni Şifre" name="newPassword" rules={[{ min: 6 }]}><Input.Password placeholder="Opsiyonel" /></Form.Item></Col>
            <Col xs={24} md={12}><Form.Item label="Yeni Şifre (Tekrar)" name="confirmPassword"><Input.Password placeholder="Tekrar" /></Form.Item></Col>
          </Row>
          <Form.Item label="Tema">
            <Select value={theme} style={{ width: 220 }} onChange={handleThemeChange}>
              <Option value="light">🌸 Açık (Pembe)</Option>
              <Option value="dark">🌑 Koyu (Dark)</Option>
            </Select>
          </Form.Item>
          <Button type="primary" htmlType="submit" className="save-btn">Kaydet</Button>
        </Form>
      </Card>
    </div>
  );
};

export default Profile;
