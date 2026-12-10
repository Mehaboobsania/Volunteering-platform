import React, { useEffect, useRef, useState } from "react";
import "./ShareExperience.css";

const emptyExperience = () => ({ name: "", story: "", media: [] });

function ShareExperience() {
  const [experience, setExperience] = useState(emptyExperience);
  const [allExperiences, setAllExperiences] = useState([]);
  const objectUrlsRef = useRef(new Set());
  const idRef = useRef(0);

  const nextId = (prefix) => {
    idRef.current += 1;
    return `${prefix}-${idRef.current}`;
  };

  // Object URLs are local previews only. Revoking on unmount is safe because
  // this component no longer renders any shared experiences or pending media.
  useEffect(() => {
    const objectUrls = objectUrlsRef.current;
    return () => {
      if (typeof URL !== "undefined" && typeof URL.revokeObjectURL === "function") {
        objectUrls.forEach((url) => URL.revokeObjectURL(url));
      }
      objectUrls.clear();
    };
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setExperience((prev) => ({ ...prev, [name]: value }));
  };

  const handleMediaUpload = (e) => {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;

    try {
      const mediaFiles = files.map((file) => {
        const url = URL.createObjectURL(file);
        objectUrlsRef.current.add(url);

        return {
          id: nextId("media"),
          url,
          type: file.type?.startsWith("video") ? "video" : "image",
        };
      });

      setExperience((prev) => ({
        ...prev,
        media: [...prev.media, ...mediaFiles],
      }));
    } catch {
      alert("One or more files could not be previewed. Please try again.");
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const form = e.currentTarget;

    if (!experience.name.trim() || !experience.story.trim()) {
      alert("Please enter your name and share a story.");
      return;
    }

    const sharedExperience = {
      id: nextId("experience"),
      name: experience.name.trim(),
      story: experience.story.trim(),
      media: [...experience.media],
    };

    setAllExperiences((prev) => [sharedExperience, ...prev]);
    setExperience(emptyExperience());
    form.reset();
    alert("Experience shared! It is saved only in this page session.");
  };

  return (
    <div className="share-page">
      <div className="share-card">
        <h2 className="page-title">Share Your Cleanup Experience</h2>
        <p className="page-subtitle">
          Inspire others by sharing your cleanup stories, photos, and videos.
          This is local-only: entries and media last only while this page remains
          mounted and nothing is uploaded or saved.
        </p>

        <form onSubmit={handleSubmit} className="share-form">
          <input
            name="name"
            value={experience.name}
            placeholder="Your Name"
            onChange={handleChange}
            required
          />

          <textarea
            name="story"
            value={experience.story}
            placeholder="Share your story..."
            onChange={handleChange}
            required
          ></textarea>

          <div className="upload-section">
            <label htmlFor="media" className="upload-label">
              Upload Photos or Videos
            </label>
            <input
              id="media"
              type="file"
              accept="image/*,video/*"
              multiple
              onChange={handleMediaUpload}
            />
          </div>

          <button type="submit" className="submit-btn">
            Share Experience
          </button>
        </form>
      </div>

      {/* Display shared experiences in this session only. */}
      <div className="experience-gallery">
        {allExperiences.length > 0 ? (
          allExperiences.map((exp) => (
            <div key={exp.id} className="experience-card">
              <h4>{exp.name}</h4>
              <p>{exp.story}</p>

              <div className="media-gallery">
                {exp.media.map((media) =>
                  media.type === "video" ? (
                    <video key={media.id} src={media.url} controls />
                  ) : (
                    <img key={media.id} src={media.url} alt="Uploaded" />
                  )
                )}
              </div>
            </div>
          ))
        ) : (
          <p className="no-experience">No experiences shared yet. Be the first!</p>
        )}
      </div>
    </div>
  );
}

export default ShareExperience;
