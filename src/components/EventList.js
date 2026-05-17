import { useState } from "react";
import { Col, Container, Row } from "react-bootstrap";
import { useEvents } from "../hooks/useEvents";
import AddEvent from "./AddEvent";
import UpdateEvent from "./UpdateEvent";
function EventList() {
  const { events, addEvent, deleteEvent, updateEvent } = useEvents();
  const [eventToUpdate, setEventToUpdate] = useState(null);

  return (
    <div>
      <Container>
        <span>אירועים קרובים:</span>
        <Col>
          {events.map((event) => (
            <Row key={event.id}>
              {event.name} - {event.date}
              <button onClick={() => deleteEvent(event.id)}>מחק</button>
              <button onClick={() => setEventToUpdate(event)}>עדכן</button>
            </Row>
          ))}
        </Col>
        <AddEvent onAddEvent={addEvent} />
        {eventToUpdate && (
          <UpdateEvent
            event={eventToUpdate}
            onUpdateEvent={(Updated) => {
              updateEvent(Updated);
              setEventToUpdate(null);
            }}
            onCancal={() => setEventToUpdate(null)}
          />
        )}
      </Container>
    </div>
  );
}
export default EventList;
