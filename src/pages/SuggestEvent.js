import React, { useState, useContext } from "react";
import { EventContext } from "../EventContext";
import "./SuggestEvent.css";

const emptyEvent = () => ({
  name: "",
  location: "",
  date: "",
  time: "",
  description: "",
  images: [],
});

/**
 * Read one image/file with FileReader without relying on callback timing.
 */
export function readFileAsDataURL(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onloadend = () => {
      if (typeof reader.result === "string") {
        resolve(reader.result);
      } else {
        reject(new Error("The selected file could not be read."));
      }
    };

    reader.onerror = () => {
      reject(reader.error || new Error("The selected file could not be read."));
    };

    reader.readAsDataURL(file);
  });
}

function SuggestEvent() {
  const { addEvent } = useContext(EventContext);
  const [event, setEvent] = useState(emptyEvent);
  const [uploading, setUploading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setEvent((prev) => ({ ...prev, [name]: value }));
  };

  const handleImageUpload = async (e) => {
    const selectedFiles = Array.from(e.target.files || []);
    const files = selectedFiles.filter(
      (file) => !file.type || file.type.startsWith("image/")
    );

    if (files.length === 0) {
      alert("Please choose at least one image file.");
      return;
    }

    setUploading(true);

    try {
      const uploaded = await Promise.all(files.map(readFileAsDataURL));
      setEvent((prev) => ({ ...prev, images: uploaded }));
    } catch {
      alert("One or more images could not be read. Please try again.");
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const form = e.currentTarget;

    if (!event.name.trim()) {
      alert("Please enter an event name.");
      return;
    }
    if (!event.location.trim()) {
      alert("Please enter an event location.");
      return;
    }
    if (!event.date) {
      alert("Please choose an event date.");
      return;
    }
    if (!event.time.trim()) {
      alert("Please enter an event time.");
      return;
    }
    if (!event.description.trim()) {
      alert("Please describe the issue or your event.");
      return;
    }
    if (!event.images.length) {
      alert("Please upload at least one image of the affected area.");
      return;
    }

    const newEvent = {
      name: event.name.trim(),
      location: event.location.trim(),
      date: event.date,
      time: event.time.trim(),
      description: event.description.trim(),
      images: event.images,
      image: event.images[0],
      // No volunteers, trash, contributions, or other statistics are invented.
      volunteers: 0,
      trashCollected: 0,
      totalTrash: 0,
    };

    addEvent(newEvent);
    alert("Event suggestion submitted successfully! It is saved only in this session.");
    setEvent(emptyEvent());
    form.reset();
  };

  return (
    <div className="suggest-page">
      <div className="suggest-card">
        <h2>Suggest a Cleanup Event</h2>
        <p className="suggest-subtitle">
          Share your event idea and images of affected areas to inspire others
          to join the mission! This suggestion stays only in your current
          browser session; nothing is uploaded.
        </p>

        <form onSubmit={handleSubmit} className="suggest-form">
          <input
            name="name"
            value={event.name}
            placeholder="Event Name"
            onChange={handleChange}
            required
          />
          <input
            name="location"
            value={event.location}
            placeholder="Event Location"
            onChange={handleChange}
            required
          />
          <input
            name="date"
            type="date"
            value={event.date}
            onChange={handleChange}
            required
          />
          <input
            name="time"
            type="text"
            value={event.time}
            placeholder="Time (e.g. 9:00 AM - 12:00 PM)"
            onChange={handleChange}
            required
          />

          <textarea
            name="description"
            value={event.description}
            placeholder="Describe the issue or your thoughts..."
            onChange={handleChange}
            required
          ></textarea>

          <div className="image-upload">
            <label htmlFor="images">Upload Affected Area Images:</label>
            <input
              type="file"
              id="images"
              name="images"
              accept="image/*"
              multiple
              onChange={handleImageUpload}
              required
            />
            {uploading && <p className="uploading-text">Reading images...</p>}
          </div>

          {event.images.length > 0 && (
            <div className="image-preview">
              {event.images.map((url, index) => (
                <img
                  key={`${index}-${url.length}`}
                  src={url}
                  alt={`Uploaded affected area ${index + 1}`}
                />
              ))}
            </div>
          )}

          <button type="submit" className="suggest-btn">
            Submit Suggestion
          </button>
        </form>
      </div>
    </div>
  );
}

export default SuggestEvent;
