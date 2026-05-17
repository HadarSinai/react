import { useState } from "react";
export function useEvents() {
  const [events, setEvents] = useState([
    { id: 1, name: "אירוע לדוגמה", date: "2026-05-20" },
    { id: 2, name: "הילולה שמואל הנביא", date: "2026-05-15" },
    { id: 3, name: "שבועות", date: "2026-05-10" },
  ]);

  const addEvent = (id, name, date) => {
    const newEvent = { id, name, date };
    setEvents([...events, newEvent]);
  };
  const deleteEvent = (id) => {
    setEvents(events.filter((event) => event.id !== id));
  };
  const updateEvent = (updatedEvent) => {
    setEvents((currentEvents) =>
      currentEvents.map((item) =>
        String(item.id) === String(updatedEvent.id) ? updatedEvent : item,
      ),
    );
  };
  return { events, addEvent, deleteEvent, updateEvent };
}
