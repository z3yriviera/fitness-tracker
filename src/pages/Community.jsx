import React, { useState, useContext } from "react";
import { Card, Row, Col, Button, Modal, Form, Input, Upload, message } from "antd";
import { PlusOutlined, UploadOutlined, LikeOutlined, MessageOutlined } from "@ant-design/icons";
import { ThemeContext } from "../context/ThemeContext";
import "../styles/community.css";

const { TextArea } = Input;

const Community = () => {
  const { theme } = useContext(ThemeContext);
  const [posts, setPosts] = useState([
    { id: "1", author: "Zeynep", text: "Bugün 6km koştum! 🏃‍♀️", image: "", likes: 5, comments: 2, date: "2025-10-20" },
    { id: "2", author: "Ali", text: "Yeni PR: Squat 90kg 💪", image: "", likes: 8, comments: 1, date: "2025-10-19" },
  ]);
  const [open, setOpen] = useState(false);
  const [img64, setImg64] = useState(null);
  const [form] = Form.useForm();

  const onUpload = (info) => {
    if (info.file.originFileObj) {
      const reader = new FileReader();
      reader.onload = () => setImg64(reader.result);
      reader.readAsDataURL(info.file.originFileObj);
    }
    return false;
  };

  const submit = (v) => {
    if (!v.text || v.text.trim().length === 0) { message.warning("Bir şeyler yaz!"); return; }
    const p = { id: Date.now().toString(), author: "Sen", text: v.text.trim(), image: img64 || "", likes: 0, comments: 0, date: new Date().toISOString().slice(0,10) };
    setPosts([p, ...posts]); setOpen(false); setImg64(null); form.resetFields(); message.success("Paylaşıldı 🎉");
  };

  const like = (id) => setPosts((arr) => arr.map(x => x.id === id ? { ...x, likes: x.likes + 1 } : x));
  const comment = (id) => setPosts((arr) => arr.map(x => x.id === id ? { ...x, comments: x.comments + 1 } : x));

  return (
    <div className={`community-page ${theme}`}>
      <div className="community-header">
        <h2>Community</h2>
        <Button type="primary" icon={<PlusOutlined />} onClick={() => setOpen(true)}>Paylaş</Button>
      </div>

      <Row gutter={[20, 20]}>
        {posts.map((p) => (
          <Col xs={24} md={12} lg={8} key={p.id}>
            <Card className="post-card" title={`${p.author} • ${p.date}`}>
              <p className="post-text">{p.text}</p>
              {p.image ? <img src={p.image} alt="post" className="post-img" /> : null}
              <div className="post-actions">
                <Button size="small" icon={<LikeOutlined />} onClick={() => like(p.id)}>{p.likes}</Button>
                <Button size="small" icon={<MessageOutlined />} onClick={() => comment(p.id)}>{p.comments}</Button>
              </div>
            </Card>
          </Col>
        ))}
      </Row>

      <Modal title="Yeni Gönderi" open={open} destroyOnClose onCancel={() => { setOpen(false); setImg64(null); }} footer={null}>
        <Form layout="vertical" form={form} onFinish={submit}>
          <Form.Item name="text" label="Metin"><TextArea rows={4} maxLength={300} placeholder="Bugün neler yaptın?" /></Form.Item>
          <Form.Item label="Görsel (opsiyonel)">
            <Upload showUploadList={false} beforeUpload={() => false} onChange={onUpload}>
              <Button icon={<UploadOutlined />}>Görsel Yükle</Button>
            </Upload>
            {img64 && <img src={img64} alt="preview" className="post-preview" />}
          </Form.Item>
          <Button type="primary" htmlType="submit" className="save-btn">Paylaş</Button>
        </Form>
      </Modal>
    </div>
  );
};

export default Community;
