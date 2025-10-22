import React, { useState, useContext } from "react";
import { Card, Row, Col, Button, Modal, Form, Input, Upload, message } from "antd";
import { PlusOutlined, UploadOutlined, HeartOutlined, EyeOutlined } from "@ant-design/icons";
import ReactQuill from "react-quill";
import "react-quill/dist/quill.snow.css";
import { ThemeContext } from "../context/ThemeContext";
import "../styles/blog.css";

const { TextArea } = Input;

const initialPosts = [
  { id: "1", title: "Koşuya Başlarken", cover: "/images/blog/blog1.jpg", excerpt: "Yeni başlayanlar için ipuçları...", content: "<p>Isınma, tempo, nabız...</p>", likes: 12, views: 128, createdAt: "2025-10-10" },
  { id: "2", title: "Su Tüketimi Neden Önemli?", cover: "/images/blog/blog2.jpg", excerpt: "Hidrasyon performansı etkiler.", content: "<p>Günlük hedefler, elektrolitler...</p>", likes: 7, views: 96, createdAt: "2025-10-14" },
];

const Blog = () => {
  const { theme } = useContext(ThemeContext);
  const [posts, setPosts] = useState(initialPosts);
  const [open, setOpen] = useState(false);
  const [form] = Form.useForm();
  const [coverPreview, setCoverPreview] = useState(null);
  const [content, setContent] = useState("");

  const handleLike = (id) => setPosts((p) => p.map((x) => (x.id === id ? { ...x, likes: x.likes + 1 } : x)));
  const handleView = (id) => setPosts((p) => p.map((x) => (x.id === id ? { ...x, views: x.views + 1 } : x)));

  const handleCoverUpload = (info) => {
    if (info.file.originFileObj) {
      const reader = new FileReader();
      reader.onload = () => setCoverPreview(reader.result);
      reader.readAsDataURL(info.file.originFileObj);
    }
    return false;
  };

  const onFinish = (values) => {
    if (!content || content.replace(/<(.|\n)*?>/g, "").trim().length === 0) {
      message.warning("Lütfen içerik giriniz."); return;
    }
    const newPost = {
      id: Date.now().toString(),
      title: values.title,
      cover: coverPreview || "/images/blog/default.jpg",
      excerpt: values.excerpt,
      content,
      likes: 0, views: 0,
      createdAt: new Date().toISOString().slice(0, 10),
    };
    setPosts([newPost, ...posts]); setOpen(false); setCoverPreview(null); setContent(""); form.resetFields(); message.success("Yeni blog yazısı eklendi 🎉");
  };

  return (
    <div className={`blog-page ${theme}`}>
      <div className="blog-header">
        <h2>Blog</h2>
        <Button type="primary" icon={<PlusOutlined />} onClick={() => setOpen(true)}>Yeni Yazı</Button>
      </div>

      <Row gutter={[24, 24]}>
        {posts.map((post) => (
          <Col xs={24} sm={12} md={8} key={post.id}>
            <Card className="blog-card" cover={<img alt={post.title} src={post.cover} className="blog-cover" />}>
              <h3 className="blog-title">{post.title}</h3>
              <p className="blog-excerpt">{post.excerpt}</p>
              <div className="blog-meta">
                <span className="meta-left">{post.createdAt}</span>
                <div className="meta-right">
                  <Button size="small" className="meta-btn" onClick={() => handleView(post.id)} icon={<EyeOutlined />}>{post.views}</Button>
                  <Button size="small" className="meta-btn" onClick={() => handleLike(post.id)} icon={<HeartOutlined />}>{post.likes}</Button>
                </div>
              </div>
            </Card>
          </Col>
        ))}
      </Row>

      <Modal title="Yeni Blog Yazısı" open={open} onCancel={() => { setOpen(false); setCoverPreview(null); }} footer={null} destroyOnClose>
        <Form layout="vertical" form={form} onFinish={onFinish} className="blog-form">
          <Form.Item label="Başlık" name="title" rules={[{ required: true, message: "Başlık gerekli!" }]}><Input placeholder="Örn: Koşuya başlarken" /></Form.Item>
          <Form.Item label="Özet" name="excerpt" rules={[{ required: true, message: "Kısa bir özet gir!" }]}><TextArea rows={3} placeholder="Kısa bir özet yaz..." /></Form.Item>
          <Form.Item label="Kapak Görseli">
            <Upload showUploadList={false} beforeUpload={() => false} onChange={handleCoverUpload}>
              <Button icon={<UploadOutlined />}>Görsel Yükle</Button>
            </Upload>
            {coverPreview && <img src={coverPreview} alt="preview" className="cover-preview" />}
          </Form.Item>
          <Form.Item label="İçerik"><ReactQuill theme="snow" value={content} onChange={setContent} /></Form.Item>
          <Button type="primary" htmlType="submit" className="save-btn">Yayınla</Button>
        </Form>
      </Modal>
    </div>
  );
};

export default Blog;
