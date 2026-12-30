import React, { useState, useRef, useEffect } from "react";
import "./knowledgeHub.css";

const KnowledgeHub = () => {
  const [articles, setArticles] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [previewArticle, setPreviewArticle] = useState(null);
  const [editingIndex, setEditingIndex] = useState(null);
  const [formData, setFormData] = useState({
    title: "",
    category: "",
    status: "draft",
    content: [{ type: "text", data: "", alt: "" }],
    currentSlide: 0,
  });

  const fileInputRef = useRef(null);
  const textEditorRefs = useRef([]);

  // Input change
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  // Content change for text editor
  const handleContentChange = (index, content) => {
    const newContent = [...formData.content];
    newContent[index] = { ...newContent[index], data: content };
    setFormData({ ...formData, content: newContent });
  };

  // Alt text change
  const handleAltChange = (e, index) => {
    const value = e.target.value;
    const newContent = [...formData.content];
    newContent[index] = { ...newContent[index], alt: value };
    setFormData({ ...formData, content: newContent });
  };

  // Change slide type
  const handleSlideTypeChange = (index, type) => {
    const newContent = [...formData.content];
    // Preserve alt text when changing type
    newContent[index] = { type, data: "", alt: newContent[index].alt || "" };
    setFormData({ ...formData, content: newContent });
  };

  // Add slide
  const addNewSlide = () => {
    setFormData({
      ...formData,
      content: [...formData.content, { type: "text", data: "", alt: "" }],
      currentSlide: formData.content.length,
    });
  };

  // Remove slide
  const removeSlide = (index) => {
    if (formData.content.length <= 1) return;
    const newContent = formData.content.filter((_, i) => i !== index);
    const newCurrentSlide =
      formData.currentSlide >= newContent.length
        ? newContent.length - 1
        : formData.currentSlide;
    setFormData({
      ...formData,
      content: newContent,
      currentSlide: newCurrentSlide,
    });
  };

  // File upload for images
  const handleImageUpload = (e, index) => {
    const file = e.target.files[0];
    if (file && file.type.startsWith("image/")) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const newContent = [...formData.content];
        newContent[index] = {
          ...newContent[index],
          data: event.target.result,
        };
        setFormData({ ...formData, content: newContent });
      };
      reader.readAsDataURL(file);
    }
  };

  // Drag and drop for images
  const handleDrop = (e, index) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (file && file.type.startsWith("image/")) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const newContent = [...formData.content];
        newContent[index] = {
          ...newContent[index],
          data: event.target.result,
        };
        setFormData({ ...formData, content: newContent });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
  };

  // Text formatting functions
  const formatText = (index, command, value = null) => {
    if (!textEditorRefs.current[index]) return;
    const editor = textEditorRefs.current[index];
    editor.focus();

    try {
      const success = document.execCommand(command, false, value);
      if (!success) {
        console.warn(`execCommand for ${command} failed`);
      }
    } catch (e) {
      console.error("Error executing command:", e);
    }

    // Give execCommand time to apply changes then update content state
    setTimeout(() => {
      handleContentChange(index, editor.innerHTML);
    }, 0);
  };

  // Submit (add or update)
  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingIndex !== null) {
      const updatedArticles = [...articles];
      updatedArticles[editingIndex] = { ...formData };
      setArticles(updatedArticles);
      setEditingIndex(null);
    } else {
      const newArticle = {
        id: Date.now(), // Use timestamp for unique ID
        ...formData,
        views: 0,
      };
      setArticles([...articles, newArticle]);
    }
    setFormData({
      title: "",
      category: "",
      content: [{ type: "text", data: "", alt: "" }],
      status: "draft",
      currentSlide: 0,
    });
    setShowForm(false);
  };

  // Edit
  const handleEdit = (index) => {
    if (articles[index].status === "published") {
      alert("You cannot edit a published article.");
      return;
    }
    setFormData(articles[index]);
    setEditingIndex(index);
    setShowForm(true);
  };

  // Delete
  const handleDelete = (index) => {
    if (window.confirm("Are you sure you want to delete this article?")) {
      const updatedArticles = [...articles];
      updatedArticles.splice(index, 1);
      setArticles(updatedArticles);
    }
  };

  // Publish/Unpublish
  const handlePublish = (index) => {
    const updatedArticles = [...articles];
    updatedArticles[index].status =
      updatedArticles[index].status === "published" ? "draft" : "published";
    setArticles(updatedArticles);
  };

  // Validate URL for video
  const isValidUrl = (string) => {
    try {
      new URL(string);
      return true;
    } catch (_) {
      return false;
    }
  };

  // Text Editor Component
  const TextEditor = ({ content, index }) => {
    const [isBold, setIsBold] = useState(false);
    const [isItalic, setIsItalic] = useState(false);
    const [isUnderline, setIsUnderline] = useState(false);

    // Focus editor when it becomes active
    useEffect(() => {
      if (textEditorRefs.current[index] && formData.currentSlide === index) {
        textEditorRefs.current[index].focus();
      }
    }, [formData.currentSlide, index]);

    // Handle input directly in the contenteditable div
    const handleEditorInput = (e) => {
      handleContentChange(index, e.target.innerHTML);
      setIsBold(document.queryCommandState("bold"));
      setIsItalic(document.queryCommandState("italic"));
      setIsUnderline(document.queryCommandState("underline"));
    };

    // Handle paste event to clean up formatting
    const handlePaste = (e) => {
      e.preventDefault();
      const text = (e.clipboardData || window.clipboardData).getData(
        "text/plain"
      );
      document.execCommand("insertText", false, text);
    };

    return (
      <div className="text-editor-container">
        <div className="text-formatting-toolbar">
          <button
            type="button"
            onClick={() => formatText(index, "bold")}
            title="Bold"
            className={`format-btn ${isBold ? "active" : ""}`}
          >
            <strong>B</strong>
          </button>
          <button
            type="button"
            onClick={() => formatText(index, "italic")}
            title="Italic"
            className={`format-btn ${isItalic ? "active" : ""}`}
          >
            <em>I</em>
          </button>
          <button
            type="button"
            onClick={() => formatText(index, "underline")}
            title="Underline"
            className={`format-btn ${isUnderline ? "active" : ""}`}
          >
            <u>U</u>
          </button>

          <div className="toolbar-divider"></div>

          <select
            onChange={(e) => formatText(index, "fontName", e.target.value)}
            title="Font Family"
            className="font-select"
            defaultValue=""
          >
            <option value="">Font</option>
            <option value="Arial">Arial</option>
            <option value="Helvetica">Helvetica</option>
            <option value="Times New Roman">Times New Roman</option>
            <option value="Courier New">Courier New</option>
            <option value="Verdana">Verdana</option>
            <option value="Georgia">Georgia</option>
            <option value="Tahoma">Tahoma</option>
            <option value="Trebuchet MS">Trebuchet MS</option>
            <option value="Impact">Impact</option>
          </select>

          <select
            onChange={(e) => formatText(index, "fontSize", e.target.value)}
            title="Font Size"
            className="font-size-select"
            defaultValue=""
          >
            <option value="">Size</option>
            <option value="1">8px</option>
            <option value="2">10px</option>
            <option value="3">12px</option>
            <option value="4">14px</option>
            <option value="5">18px</option>
            <option value="6">24px</option>
            <option value="7">36px</option>
          </select>
        </div>
        <div
          ref={(el) => (textEditorRefs.current[index] = el)}
          className="text-editor"
          contentEditable
          dangerouslySetInnerHTML={{ __html: content }}
          onInput={handleEditorInput}
          onPaste={handlePaste}
          style={{ minHeight: "200px", border: "1px solid #ccc", padding: "10px" }}
        />
      </div>
    );
  };

  // Slide Editor
  const renderSlideEditor = (slide, index) => (
    <div key={index} className="slide-editor">
      <div className="slide-header">
        <h4>Slide {index + 1}</h4>
        <div className="slide-actions">
          <select
            value={slide.type}
            onChange={(e) => handleSlideTypeChange(index, e.target.value)}
            className="slide-type-selector"
          >
            <option value="text">Text</option>
            <option value="image">Image</option>
            <option value="video">Video</option>
          </select>
          <button
            type="button"
            className="btn btn-danger"
            onClick={() => removeSlide(index)}
            disabled={formData.content.length <= 1}
          >
            Remove Slide
          </button>
        </div>
      </div>

      <div className="slide-content">
        {slide.type === "text" && <TextEditor content={slide.data} index={index} />}

        {slide.type === "image" && (
          <div className="media-input-container">
            <div className="input-group">
              <label>Image Upload</label>
              <div
                className="image-upload-area"
                onDrop={(e) => handleDrop(e, index)}
                onDragOver={handleDragOver}
                onClick={() => fileInputRef.current?.click()}
              >
                {slide.data ? (
                  <img src={slide.data} alt="Preview" className="image-preview" />
                ) : (
                  <div className="upload-placeholder">
                    <p>Click or drag & drop to upload image</p>
                    <small>Supported formats: JPG, PNG, GIF</small>
                  </div>
                )}
              </div>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                style={{ display: "none" }}
                onChange={(e) => handleImageUpload(e, index)}
              />
            </div>
            <div className="input-group">
              <label>Image Description (Alt Text)</label>
              <input
                type="text"
                value={slide.alt}
                onChange={(e) => handleAltChange(e, index)}
                placeholder="Describe the image for accessibility"
                className="alt-input"
              />
            </div>
          </div>
        )}

        {slide.type === "video" && (
          <div className="media-input-container">
            <div className="input-group">
              <label>Video URL</label>
              <input
                type="url"
                value={slide.data}
                onChange={(e) => handleContentChange(index, e.target.value)}
                placeholder="https://youtube.com/embed/..."
                className="url-input"
              />
              <small className="input-hint">
                Use embed URLs (e.g., https://www.youtube.com/embed/VIDEO_ID)
              </small>
            </div>
            <div className="input-group">
              <label>Video Description</label>
              <input
                type="text"
                value={slide.alt}
                onChange={(e) => handleAltChange(e, index)}
                placeholder="Describe this video for context"
                className="alt-input"
              />
            </div>
            {slide.data && isValidUrl(slide.data) && (
              <div className="media-preview">
                <div className="video-wrapper">
                  <iframe
                    src={slide.data}
                    title={slide.alt || "Video preview"}
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  ></iframe>
                </div>
                <p className="preview-label">Video Preview</p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );

  return (
    <div className="page-content">
      <div className="page-header">
        <h2>Knowledge Hub Management</h2>
        <button className="btn btn-primary" onClick={() => setShowForm(!showForm)}>
          {showForm ? "Close Form" : "Add New Article"}
        </button>
      </div>

      {/* Article Form */}
      {showForm && (
        <div className="form-card knowledge-form">
          <h3>{editingIndex !== null ? "Edit Article" : "Create New Article"}</h3>
          <form onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="form-group">
                <label>Article Title</label>
                <input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleInputChange}
                  placeholder="Enter title"
                  required
                />
              </div>
              <div className="form-group">
                <label>Category</label>
                <input
                  type="text"
                  name="category"
                  value={formData.category}
                  onChange={handleInputChange}
                  placeholder="Enter category"
                  required
                />
              </div>
            </div>

            <div className="slides-container">
              <div className="slides-navigation">
                {formData.content.map((_, index) => (
                  <button
                    key={index}
                    type="button"
                    className={`slide-nav-btn ${
                      formData.currentSlide === index ? "active" : ""
                    }`}
                    onClick={() =>
                      setFormData({ ...formData, currentSlide: index })
                    }
                  >
                    Slide {index + 1}
                  </button>
                ))}
                <button
                  type="button"
                  className="add-slide-btn"
                  onClick={addNewSlide}
                >
                  Add Slide
                </button>
              </div>

              <div className="slides-content">
                {renderSlideEditor(
                  formData.content[formData.currentSlide],
                  formData.currentSlide
                )}
              </div>
            </div>

            <div className="form-actions">
              <button type="button" onClick={() => setShowForm(false)}>
                Cancel
              </button>
              <button type="submit" className="btn-primary">
                {editingIndex !== null ? "Update Article" : "Create Article"}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Articles Table */}
      {!previewArticle && (
        <div className="card">
          <div className="card-header">
            <h3>Knowledge Articles</h3>
          </div>
          <div className="card-body">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Title</th>
                  <th>Category</th>
                  <th>Slides</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {articles.map((article, index) => (
                  <tr key={article.id}>
                    <td>{article.title}</td>
                    <td>{article.category}</td>
                    <td>{article.content.length}</td>
                    <td>
                      <span
                        className={`status-badge ${
                          article.status === "published" ? "published" : "draft"
                        }`}
                      >
                        {article.status}
                      </span>
                    </td>
                    <td className="action-buttons">
                      <button
                        className="btn btn-blue"
                        onClick={() => setPreviewArticle(article)}
                      >
                        Preview
                      </button>
                      <button
                        className="btn btn-yellow"
                        onClick={() => handleEdit(index)}
                      >
                        Edit
                      </button>
                      <button
                        className="btn btn-red"
                        onClick={() => handleDelete(index)}
                      >
                        Delete
                      </button>
                      <button
                        className="btn btn-green"
                        onClick={() => handlePublish(index)}
                      >
                        {article.status === "published" ? "Unpublish" : "Publish"}
                      </button>
                    </td>
                  </tr>
                ))}
                {articles.length === 0 && (
                  <tr>
                    <td colSpan="5" style={{ textAlign: "center" }}>
                      No articles yet
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Preview Modal */}
      {previewArticle && (
        <div className="preview-modal">
          <div className="preview-content">
            <div className="preview-header">
              <h3>{previewArticle.title}</h3>
              <button
                className="close-btn"
                onClick={() => setPreviewArticle(null)}
              >
                ×
              </button>
            </div>
            <p className="preview-category">
              <b>Category:</b> {previewArticle.category}
            </p>
            <div className="article-slides">
              {previewArticle.content.map((slide, idx) => (
                <div key={idx} className="article-slide">
                  {slide.type === "text" && (
                    <div
                      className="text-slide"
                      dangerouslySetInnerHTML={{ __html: slide.data }}
                    />
                  )}
                  {slide.type === "image" && (
                    <div className="image-slide">
                      <img src={slide.data} alt={slide.alt || ""} />
                      {slide.alt && <p className="alt-text">{slide.alt}</p>}
                    </div>
                  )}
                  {slide.type === "video" && (
                    <div className="video-slide">
                      <div className="video-wrapper">
                        <iframe
                          src={slide.data}
                          title={slide.alt || "Video content"}
                          frameBorder="0"
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                          allowFullScreen
                        ></iframe>
                      </div>
                      {slide.alt && <p className="alt-text">{slide.alt}</p>}
                    </div>
                  )}
                </div>
              ))}
            </div>
            <button
              className="btn btn-secondary"
              onClick={() => setPreviewArticle(null)}
            >
              Close Preview
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default KnowledgeHub;