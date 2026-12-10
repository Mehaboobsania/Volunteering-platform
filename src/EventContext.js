import React, { createContext, useState } from "react";
import { nextEventId } from "./utils/eventIds";

export const EventContext = createContext();

export const DEFAULT_EVENT_FIELDS = {
  name: "",
  date: "",
  time: "",
  location: "",
  description: "",
  image: "",
  volunteers: 0,
  trashCollected: 0,
  totalTrash: 0,
};

// These events are illustrative local sample data, not verified listings.
const sampleEvents = [
  {
    id: 1,
    name: "Dadar beach Cleanup",
    date: "2025-10-25",
    time: "9:00 AM - 12:00 PM",
    location: "Mumbai",
    description: "Sample beach-cleanup event included with the original demo.",
    volunteers: 100,
    trashCollected: 50,
    totalTrash: 500,
    image:
      "https://images.hindustantimes.com/rf/image_size_640x362/HT/p2/2016/06/21/Pictures/assignment-name-in-brief_207a5218-37a9-11e6-8c9c-cf7838564d36.JPG",
    sample: true,
  },
  {
    id: 2,
    name: "Kapra Lake Cleanup",
    date: "2025-10-28",
    time: "8:00 AM - 11:00 AM",
    location: "Sainikpuri,secundrabad",
    description: "Sample lake-cleanup event included with the original demo.",
    volunteers: 60,
    trashCollected: 50,
    totalTrash: 400,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRe1aCq7vySpx52eGoR7SX4ngiP0WqEFGzyOfLnOke-HowVw06rRrR-eCE&s",
    sample: true,
  },
  {
    id: 3,
    name: "Musi River cleanup",
    date: "2025-11-02",
    time: "10:00 AM - 2:00 PM",
    location: "Nagole,Hyderabad",
    description: "Sample river-cleanup event included with the original demo.",
    volunteers: 500,
    trashCollected: 50,
    totalTrash: 300,
    image:
      "https://www.hindustantimes.com/ht-img/img/2024/01/15/550x309/The-officials-have-been-asked-to-study-the-designs_1705320077000.jpg",
    sample: true,
  },
];

export const EventProvider = ({ children }) => {
  const [events, setEvents] = useState(sampleEvents);

  // Function to add new suggested events. IDs are allocated against current
  // contents (not `events.length`) so gaps, duplicates, and quick additions
  // cannot create a collision. Caller-supplied ids are intentionally replaced.
  const addEvent = (newEvent = {}) => {
    setEvents((prev) => {
      const existingEvents = Array.isArray(prev) ? prev : [];
      const eventImage =
        newEvent.image ||
        (Array.isArray(newEvent.images) ? newEvent.images[0] : "") ||
        "";

      return [
        ...existingEvents,
        {
          ...DEFAULT_EVENT_FIELDS,
          ...newEvent,
          name: newEvent.name || DEFAULT_EVENT_FIELDS.name,
          date: newEvent.date || DEFAULT_EVENT_FIELDS.date,
          time: newEvent.time || DEFAULT_EVENT_FIELDS.time,
          location: newEvent.location || DEFAULT_EVENT_FIELDS.location,
          description: newEvent.description || DEFAULT_EVENT_FIELDS.description,
          image: eventImage,
          volunteers: newEvent.volunteers ?? DEFAULT_EVENT_FIELDS.volunteers,
          trashCollected:
            newEvent.trashCollected ?? DEFAULT_EVENT_FIELDS.trashCollected,
          totalTrash: newEvent.totalTrash ?? DEFAULT_EVENT_FIELDS.totalTrash,
          id: nextEventId(existingEvents),
        },
      ];
    });
  };

  return (
    <EventContext.Provider value={{ events, addEvent }}>
      {children}
    </EventContext.Provider>
  );
};
