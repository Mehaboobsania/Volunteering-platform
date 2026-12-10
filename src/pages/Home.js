import React from "react";
import { useNavigate } from "react-router-dom";
import {
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaLinkedinIn,
  FaEnvelope,
} from "react-icons/fa";

import river from "../assets/river1.jpg";
import lake from "../assets/river.jpg";
import cleanup from "../assets/ocean.jpg";
import ocean from "../assets/cleanriver.jpg";

function Home() {
  const navigate = useNavigate();

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-text">
          <h1>Unite for a Cleaner Ocean</h1>
          <p>
            Join hands with volunteers near your rivers, lakes, and oceans to
            keep our environment clean. Suggest cleanup drives, share your
            experiences, and inspire others.
          </p>
          <button
            type="button"
            className="report-btn"
            onClick={() => navigate("/suggest-event")}
            title="Suggest a cleanup event; no pollution-reporting backend is implemented"
          >
            Report Pollution
          </button>
        </div>
        <div className="hero-image">
          <img src={ocean} alt="Clean water" />
        </div>
      </section>

      {/* How It Works Section */}
      <section className="how-it-works">
        <h2>How It Works</h2>
        <div className="work-cards">
          <div className="work-card">
            <img src={river} alt="Report pollution" />
            <h3>Report Pollution</h3>
            <p>
              Spot pollution? Use Suggest Event to propose a cleanup with photos
              and location details. A separate pollution-reporting backend is
              not implemented.
            </p>
          </div>

          <div className="work-card">
            <img src={lake} alt="Join events" />
            <h3>Join Events</h3>
            <p>
              Browse local cleanup event details. Volunteer registration,
              joining, and coordination are not implemented in this local demo.
            </p>
          </div>

          <div className="work-card">
            <img src={cleanup} alt="Share experience" />
            <h3>Share Experience</h3>
            <p>
              Share your cleanup stories, photos, and videos in a local session,
              inspire others, and spread accurate awareness. Nothing is saved
              or uploaded.
            </p>
          </div>
        </div>
      </section>

      {/* Mission / implemented-feature Section; no invented statistics. */}
      <section className="mission-section">
        <h2>Our Mission</h2>
        <p>
          CleanOcean is dedicated to protecting our oceans and marine life
          through community-driven action. This frontend-only demonstration
          lets people browse sample and session-local cleanup events, suggest
          events, share experiences, and ask a small local chatbot about what
          is actually implemented.
        </p>

        <div className="stats-cards">
          <div className="card blue">
            <h3>Events</h3>
            <p>Browse sample and session-suggested cleanup events</p>
          </div>
          <div className="card blue">
            <h3>Suggest</h3>
            <p>Add a local event suggestion with images</p>
          </div>
          <div className="card blue">
            <h3>Share</h3>
            <p>Share stories, photos, and videos in-session</p>
          </div>
          <div className="card red">
            <h3>Local</h3>
            <p>Frontend-only; no backend or external uploads</p>
          </div>
        </div>
      </section>

      {/* Footer Section */}
      <footer className="footer">
        <div className="footer-container">
          {/* Left Section */}
          <div className="footer-section">
            <h2 className="footer-logo">CleanOcean</h2>
            <p>
              Unite for a cleaner ocean. Learn, suggest accurate cleanup
              actions, and share honest experiences.
            </p>
          </div>

          {/* Middle Section */}
          <div className="footer-section">
            <h3>Contact Us</h3>
            <p>
              <FaEnvelope className="footer-icon" /> Contact details are not
              published for this local demonstration.
            </p>
          </div>

          {/* Right Section */}
          <div className="footer-section">
            <h3>Follow Us</h3>
            <div className="social-icons">
              <span
                title="Facebook placeholder; no external link"
                aria-label="Facebook placeholder; no external link"
              >
                <FaFacebookF />
              </span>
              <span
                title="Twitter placeholder; no external link"
                aria-label="Twitter placeholder; no external link"
              >
                <FaTwitter />
              </span>
              <span
                title="Instagram placeholder; no external link"
                aria-label="Instagram placeholder; no external link"
              >
                <FaInstagram />
              </span>
              <span
                title="LinkedIn placeholder; no external link"
                aria-label="LinkedIn placeholder; no external link"
              >
                <FaLinkedinIn />
              </span>
            </div>
            <p className="copyright">
              Original project attribution: Mizbanausheen / Mizba Nausheen.
              No separate license file was included in the original repository.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default Home;
