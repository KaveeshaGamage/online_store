import React, { useState, useRef, useEffect } from 'react';
import './events.css';

const Events = () => {
  const [events, setEvents] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [previewEvent, setPreviewEvent] = useState(null);
  const [editingEventId, setEditingEventId] = useState(null);

  const [formData, setFormData] = useState({
    title: '',
    date: '',
    status: 'draft',
    attendees: 0,
    content: [{ type: 'text', data: '', alt: '', link: '' }],
    currentSlide: 0
  });

  const fileInputRef = useRef(null);
  const textEditorRefs = useRef([]);

  // Input changes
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

  // Link change
  const handleLinkChange = (e, index) => {
    const value = e.target.value;
    const newContent = [...formData.content];
    newContent[index] = { ...newContent[index], link: value };
    setFormData({ ...formData, content: newContent });
  };

  const handleSlideTypeChange = (index, type) => {
    const newContent = [...formData.content];
    newContent[index] = { type, data: '', alt: '', link: '' };
    setFormData({ ...formData, content: newContent });
  };

  const addNewSlide = () => setFormData({
    ...formData,
    content: [...formData.content, { type: 'text', data: '', alt: '', link: '' }],
    currentSlide: formData.content.length
  });

  const removeSlide = (index) => {
    if (formData.content.length <= 1) return;
    const newContent = formData.content.filter((_, i) => i !== index);
    const newCurrentSlide = formData.currentSlide >= newContent.length ? newContent.length - 1 : formData.currentSlide;
    setFormData({ ...formData, content: newContent, currentSlide: newCurrentSlide });
  };

  // File upload for images
  const handleImageUpload = (e, index) => {
    const file = e.target.files[0];
    if (file && file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const newContent = [...formData.content];
        newContent[index] = { 
          ...newContent[index], 
          data: event.target.result 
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
    if (file && file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const newContent = [...formData.content];
        newContent[index] = { 
          ...newContent[index], 
          data: event.target.result 
        };
        setFormData({ ...formData, content: newContent });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleDragOver = (e) => e.preventDefault();

  // Validate URL for video and register link
  const isValidUrl = (string) => {
    try {
      new URL(string);
      return true;
    } catch (_) {
      return false;
    }
  };

  // Text formatting functions
  const formatText = (index, command, value = null) => {
    if (!textEditorRefs.current[index]) return;
    
    const editor = textEditorRefs.current[index];
    editor.focus();
    
    // Save current selection
    const selection = window.getSelection();
    const range = selection.rangeCount > 0 ? selection.getRangeAt(0) : null;
    
    if (!range || range.collapsed) {
      // No text selected, apply to the entire content
      let newContent = formData.content[index].data;
      
      switch(command) {
        case 'bold':
          newContent = `<strong>${newContent}</strong>`;
          break;
        case 'italic':
          newContent = `<em>${newContent}</em>`;
          break;
        case 'underline':
          newContent = `<u>${newContent}</u>`;
          break;
        case 'fontName':
          newContent = `<span style="font-family: ${value}">${newContent}</span>`;
          break;
        case 'fontSize':
          const sizes = {1: '8px', 2: '10px', 3: '12px', 4: '14px', 5: '18px', 6: '24px', 7: '36px'};
          newContent = `<span style="font-size: ${sizes[value]}">${newContent}</span>`;
          break;
        default:
          break;
      }
      
      handleContentChange(index, newContent);
      return;
    }
    
    // Apply formatting to selected text
    const selectedText = range.toString();
    let formattedText = selectedText;
    
    switch(command) {
      case 'bold':
        formattedText = `<strong>${selectedText}</strong>`;
        break;
      case 'italic':
        formattedText = `<em>${selectedText}</em>`;
        break;
      case 'underline':
        formattedText = `<u>${selectedText}</u>`;
        break;
      case 'fontName':
        formattedText = `<span style="font-family: ${value}">${selectedText}</span>`;
        break;
      case 'fontSize':
        const sizes = {1: '8px', 2: '10px', 3: '12px', 4: '14px', 5: '18px', 6: '24px', 7: '36px'};
        formattedText = `<span style="font-size: ${sizes[value]}">${selectedText}</span>`;
        break;
      default:
        break;
    }
    
    // Create a temporary div to manipulate the HTML
    const tempDiv = document.createElement('div');
    tempDiv.innerHTML = formData.content[index].data;
    
    // Replace the selected text with formatted text
    const textContent = tempDiv.textContent || tempDiv.innerText;
    const startIndex = textContent.indexOf(selectedText);
    
    if (startIndex !== -1) {
      const before = tempDiv.innerHTML.substring(0, startIndex);
      const after = tempDiv.innerHTML.substring(startIndex + selectedText.length);
      
      const newContent = before + formattedText + after;
      handleContentChange(index, newContent);
    }
  };

  // Submit event
  const handleSubmit = (e) => {
    e.preventDefault();

    const eventObj = {
      id: editingEventId ? editingEventId : events.length + 1,
      title: formData.title,
      date: formData.date,
      status: formData.status,
      attendees: formData.attendees,
      content: formData.content
    };

    if (editingEventId) {
      setEvents(events.map(ev => ev.id === editingEventId ? eventObj : ev));
    } else {
      setEvents([...events, eventObj]);
    }

    setFormData({
      title: '',
      date: '',
      status: 'draft',
      attendees: 0,
      content: [{ type: 'text', data: '', alt: '', link: '' }],
      currentSlide: 0
    });
    setShowForm(false);
    setEditingEventId(null);
  };

  // Event actions
  const deleteEvent = (id) => setEvents(events.filter(e => e.id !== id));

  const toggleStatus = (id) => setEvents(events.map(e => e.id === id ? { ...e, status: e.status === 'published' ? 'draft' : 'published' } : e));

  const editEvent = (event) => {
    if (event.status === 'published') return alert("Published events can't be edited!");
    setEditingEventId(event.id);
    setFormData({
      title: event.title,
      date: event.date,
      status: event.status,
      attendees: event.attendees,
      content: event.content,
      currentSlide: 0
    });
    setShowForm(true);
  };

  // Text Editor Component
  const TextEditor = ({ content, index }) => {
    // Focus editor when it becomes active
    useEffect(() => {
      if (textEditorRefs.current[index] && formData.currentSlide === index) {
        textEditorRefs.current[index].focus();
      }
    }, [formData.currentSlide, index]);

    // Handle input directly in the contenteditable div
    const handleEditorInput = (e) => {
      handleContentChange(index, e.target.innerHTML);
    };

    // Handle paste event to clean up formatting
    const handlePaste = (e) => {
      e.preventDefault();
      const text = (e.clipboardData || window.clipboardData).getData('text/plain');
      document.execCommand('insertText', false, text);
    };

    return (
      <div className="text-editor-container">
        <div className="text-formatting-toolbar">
          <button 
            type="button" 
            onClick={() => formatText(index, 'bold')} 
            title="Bold"
            className="format-btn"
          >
            <strong>B</strong>
          </button>
          <button 
            type="button" 
            onClick={() => formatText(index, 'italic')} 
            title="Italic"
            className="format-btn"
          >
            <em>I</em>
          </button>
          <button 
            type="button" 
            onClick={() => formatText(index, 'underline')} 
            title="Underline"
            className="format-btn"
          >
            <u>U</u>
          </button>
          
          <div className="toolbar-divider"></div>
          
          <select 
            onChange={(e) => formatText(index, 'fontName', e.target.value)}
            title="Font Family"
            className="font-select"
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
            onChange={(e) => formatText(index, 'fontSize', e.target.value)}
            title="Font Size"
            className="font-size-select"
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
          ref={el => textEditorRefs.current[index] = el}
          className="text-editor"
          contentEditable
          dangerouslySetInnerHTML={{ __html: content }}
          onInput={handleEditorInput}
          onPaste={handlePaste}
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
            <option value="register">Register Link</option>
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
        {slide.type === "text" && (
          <div className="text-editor-container">
            <TextEditor content={slide.data} index={index} />
            <div className="input-group">
              <label>Link (Registration/Details)</label>
              <input
                type="url"
                value={slide.link}
                onChange={(e) => handleLinkChange(e, index)}
                placeholder="https://example.com/register"
                className="url-input"
              />
            </div>
          </div>
        )}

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
            <div className="input-group">
              <label>Link (Registration/Details)</label>
              <input
                type="url"
                value={slide.link}
                onChange={(e) => handleLinkChange(e, index)}
                placeholder="https://example.com/register"
                className="url-input"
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
            <div className="input-group">
              <label>Link (Registration/Details)</label>
              <input
                type="url"
                value={slide.link}
                onChange={(e) => handleLinkChange(e, index)}
                placeholder="https://example.com/register"
                className="url-input"
              />
            </div>
          </div>
        )}

        {slide.type === "register" && (
          <div className="register-input-container">
            <div className="input-group">
              <label>Registration Link URL</label>
              <input
                type="url"
                value={slide.link}
                onChange={(e) => handleLinkChange(e, index)}
                placeholder="https://example.com/register"
                className="url-input"
                required
              />
            </div>
            <div className="input-group">
              <label>Button Text</label>
              <input
                type="text"
                value={slide.data}
                onChange={(e) => handleContentChange(index, e.target.value)}
                placeholder="Register Now"
                className="url-input"
              />
            </div>
            <div className="input-group">
              <label>Description (Optional)</label>
              <textarea
                value={slide.alt}
                onChange={(e) => handleAltChange(e, index)}
                placeholder="Add a description for the registration link"
                className="alt-input"
                rows="3"
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );

  return (
    <div className="page-content">
      <div className="page-header">
        <h2>Event Management</h2>
        <button
          className="btn btn-primary"
          onClick={() => setShowForm(!showForm)}
        >
          Add New Event
        </button>
      </div>

      {/* Event Form */}
      {showForm && (
        <div className="form-card knowledge-form">
          <h3>{editingEventId ? "Edit Event" : "Create New Event"}</h3>
          <form onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="form-group">
                <label>Event Title</label>
                <input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleInputChange}
                  placeholder="Enter event title"
                  required
                />
              </div>
              <div className="form-group">
                <label>Date</label>
                <input
                  type="date"
                  name="date"
                  value={formData.date}
                  onChange={handleInputChange}
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label>Attendees</label>
              <input
                type="number"
                name="attendees"
                value={formData.attendees}
                onChange={handleInputChange}
                min="0"
                placeholder="Enter number of attendees"
              />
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
              <button type="submit">
                {editingEventId ? "Update Event" : "Create Event"}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Events Table */}
      {!previewEvent && (
        <div className="card">
          <div className="card-header">
            <h3>All Events</h3>
          </div>
          <div className="card-body">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Title</th>
                  <th>Date</th>
                  <th>Attendees</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {events.length === 0 ? (
                  <tr>
                    <td colSpan="5" style={{ textAlign: 'center' }}>
                      No events yet
                    </td>
                  </tr>
                ) : events.map(event => (
                  <tr key={event.id}>
                    <td>{event.title}</td>
                    <td>{event.date}</td>
                    <td>{event.attendees}</td>
                    <td>
                      <span className={`status-badge ${event.status}`}>
                        {event.status}
                      </span>
                    </td>
                    <td className="action-buttons">
                      <button
                        className="btn btn-blue"
                        onClick={() => setPreviewEvent(event)}
                      >
                        Preview
                      </button>
                      <button
                        className="btn btn-yellow"
                        onClick={() => editEvent(event)}
                      >
                        Edit
                      </button>
                      <button
                        className="btn btn-green"
                        onClick={() => toggleStatus(event.id)}
                      >
                        {event.status === 'published' ? 'Unpublish' : 'Publish'}
                      </button>
                      <button
                        className="btn btn-red"
                        onClick={() => deleteEvent(event.id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Preview Modal */}
      {previewEvent && (
        <div className="preview-modal">
          <div className="preview-content">
            <div className="preview-header">
              <h3>{previewEvent.title}</h3>
              <button
                className="close-btn"
                onClick={() => setPreviewEvent(null)}
              >
                ×
              </button>
            </div>
            <p className="preview-info">
              <b>Date:</b> {previewEvent.date}
            </p>
            <p className="preview-info">
              <b>Attendees:</b> {previewEvent.attendees}
            </p>
            <p className="preview-info">
              <b>Status:</b> {previewEvent.status}
            </p>
            <div className="event-slides">
              {previewEvent.content.map((slide, idx) => (
                <div key={idx} className="event-slide">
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
                      {slide.link && (
                        <p>
                          <a href={slide.link} target="_blank" rel="noreferrer" className="event-link">
                            Register / Details
                          </a>
                        </p>
                      )}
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
                      {slide.link && (
                        <p>
                          <a href={slide.link} target="_blank" rel="noreferrer" className="event-link">
                            Register / Details
                          </a>
                        </p>
                      )}
                    </div>
                  )}
                  {slide.type === "register" && (
                    <div className="register-slide">
                      <h4>Registration</h4>
                      {slide.alt && <p className="register-description">{slide.alt}</p>}
                      <a 
                        href={slide.link} 
                        target="_blank" 
                        rel="noreferrer" 
                        className="register-button"
                      >
                        {slide.data || "Register Now"}
                      </a>
                    </div>
                  )}
                </div>
              ))}
            </div>
            <button
              className="btn btn-secondary"
              onClick={() => setPreviewEvent(null)}
            >
              Close Preview
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Events;