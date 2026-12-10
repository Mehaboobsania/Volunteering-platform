import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Events from "./pages/Events";
import SuggestEvent from "./pages/SuggestEvent";
import ShareExperience from "./pages/ShareExperience";
import EventDetails from "./pages/EventDetails";
import Chatbot from "./components/Chatbot";
import { EventProvider } from "./EventContext";
import { AuthProvider } from "./AuthContext";
import ProtectedRoute from "./ProtectedRoute";
import "./App.css";

function App() {
  return (
    <Router>
      <AuthProvider>
        <EventProvider>
          <Navbar />
          <div className="main-content">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />

              {/* Protected Routes */}
              <Route
                path="/events"
                element={
                  <ProtectedRoute>
                    <Events />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/suggest-event"
                element={
                  <ProtectedRoute>
                    <SuggestEvent />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/share-experience"
                element={
                  <ProtectedRoute>
                    <ShareExperience />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/event/:id"
                element={
                  <ProtectedRoute>
                    <EventDetails />
                  </ProtectedRoute>
                }
              />
            </Routes>
          </div>
          <Chatbot />
        </EventProvider>
      </AuthProvider>
    </Router>
  );
}

export default App;
