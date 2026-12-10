// src/pages/EventDetails.js
import React, { useContext } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { EventContext } from "../EventContext";
import { safeNumber } from "../utils/eventProgress";
import "./EventDetails.css";

function safeText(value, fallback = "") {
  if (value === null || value === undefined || value === "") {
    return fallback;
  }
  return typeof value === "string" ? value : String(value);
}

function EventDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { events } = useContext(EventContext);

  const eventList = Array.isArray(events) ? events.filter(Boolean) : [];
  const event = eventList.find((item) => String(item.id) === String(id));

  if (!event) {
    return <h2 style={{ textAlign: "center", marginTop: "50px" }}>Event not found</h2>;
  }

  const name = safeText(event.name, "Untitled event");
  const location = safeText(event.location, "Location not specified");
  const image = typeof event.image === "string" ? event.image.trim() : "";
  const volunteers = safeNumber(event.volunteers, 0);
  const trashCollected = safeNumber(event.trashCollected, 0);
  const totalTrash = safeNumber(event.totalTrash, 0);
  const suggestedBy =
    event.suggestedBy && typeof event.suggestedBy === "object"
      ? event.suggestedBy
      : null;

  return (
    <div className="event-details-container">
      <button type="button" className="back-btn" onClick={() => navigate(-1)}>
        Back to Events
      </button>

      <div className="event-banner">
        {image ? (
          <img src={image} alt={name} className="event-banner-img" />
        ) : null}
        <div className="event-banner-overlay">
          <h2>{name}</h2>
          <p>{location}</p>
        </div>
      </div>

      <div className="event-details-content">
        <div className="event-meta">
          <p><strong>Date:</strong> {safeText(event.date, "Not specified")}</p>
          <p><strong>Time:</strong> {safeText(event.time, "Not specified")}</p>
          <p><strong>Volunteers:</strong> {volunteers}</p>
          <p>
            <strong>Trash Collected:</strong> {trashCollected}kg / {totalTrash}kg
          </p>
          {event.sample ? <p>This event is original sample data, not a verified listing.</p> : null}
        </div>

        <div className="event-description">
          <h3>About the Event</h3>
          <p>{safeText(event.description, "No description provided.")}</p>
        </div>

        <div className="suggested-by">
          <h3>Suggested By</h3>
          <div className="user-card">
            {suggestedBy?.profilePic ? (
              <img
                src={suggestedBy.profilePic}
                alt={safeText(suggestedBy.name, "Suggested by")}
                className="user-avatar"
              />
            ) : null}
            <div>
              <p className="user-name">
                {safeText(suggestedBy?.name, "Not recorded")}
              </p>
              <p className="user-email">
                {safeText(suggestedBy?.email, "No contact information shared")}
              </p>
            </div>
          </div>
        </div>

        <button
          type="button"
          className="join-btn-details"
          onClick={() =>
            window.alert(
              "Joining events is not implemented in this local-only demo."
            )
          }
        >
          Join Event
        </button>
        <p className="subtitle">
          Joining, registration, and volunteer coordination are not implemented;
          no volunteer data is sent or shared.
        </p>
      </div>
    </div>
  );
}

export default EventDetails;
