// src/pages/Events.js
import React, { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { EventContext } from "../EventContext";
import { calculateProgress, safeNumber } from "../utils/eventProgress";
import "./Events.css";

function Events() {
  const { events } = useContext(EventContext);
  const navigate = useNavigate();

  // Badge names are definitions only. No contributions, awards, rewards, or
  // verified volunteer rankings are collected by this frontend-only app.
  const badges = [
    { id: 1, title: "EcoWarrior", desc: "25+ events completed", color: "#fef3c7" },
    { id: 2, title: "WaveSaver", desc: "15+ events completed", color: "#dbeafe" },
    { id: 3, title: "GreenGuardian", desc: "10+ events completed", color: "#d1fae5" },
  ];

  const eventList = Array.isArray(events) ? events.filter(Boolean) : [];
  const displayedEvents = [...eventList].reverse();

  return (
    <div className="cleanup-page">
      <h2 className="main-title">Cleanup Events</h2>
      <p className="subtitle">
        Browse local cleanup event details and suggest cleanups. Volunteer
        registration, joining, and coordination are not implemented in this
        local-only demo.
      </p>
      <p className="subtitle">
        Original sample events are marked as samples; event details are not
        verified. Events you suggest are stored only in this browser session.
      </p>

      <h3 className="subheading">Upcoming Events</h3>

      <div className="events-grid">
        {displayedEvents.map((e) => {
          const progress = calculateProgress(e.trashCollected, e.totalTrash);
          const trashCollected = safeNumber(e.trashCollected, 0);
          const totalTrash = safeNumber(e.totalTrash, 0);
          const volunteers = safeNumber(e.volunteers, 0);

          return (
            <div key={e.id} className="event-card">
              <div className="image-container">
                {e.image ? (
                  <img
                    src={e.image}
                    alt={e.name || "Cleanup event"}
                    className="event-image"
                  />
                ) : (
                  <div className="event-image" role="img" aria-label="No event image" />
                )}
                <span className="volunteer-tag">
                  {volunteers.toLocaleString()} Volunteers
                </span>
              </div>

              <div className="event-info">
                <h4 className="event-title">
                  {e.name || "Untitled event"}
                  {e.sample ? " (sample)" : ""}
                </h4>
                <p className="event-details">
                  {e.date || "Date not specified"} • {e.time || "Time not specified"}
                </p>
                <p className="event-location">{e.location || "Location not specified"}</p>

                <div className="progress-container">
                  <p className="progress-label">Trash Collected</p>
                  <div className="progress-bar">
                    <div
                      className="progress-fill"
                      style={{ width: `${progress}%` }}
                    ></div>
                  </div>
                  <p className="progress-stats">
                    {trashCollected}kg / {totalTrash}kg
                  </p>
                </div>

                <button
                  type="button"
                  className="join-btn"
                  onClick={() => navigate(`/event/${e.id}`)}
                >
                  Join Event
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Leaderboard layout retained, but no invented volunteers are shown. */}
      <div className="leaderboard-section">
        <div className="volunteers-card">
          <h3 className="section-title">Top Volunteers</h3>
          <p className="no-experience">
            No verified volunteer rankings are tracked in this local-only demo.
          </p>
        </div>

        <div className="badges-card">
          <h3 className="section-title">Achievement Badges</h3>
          <p className="subtitle">
            Badge definitions only; contributions and awards are not tracked.
          </p>
          <div className="badge-list">
            {badges.map((b) => (
              <div
                key={b.id}
                className="badge-item"
                style={{ backgroundColor: b.color }}
              >
                <strong>{b.title}</strong>
                <p>{b.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Events;
