import React, { useState } from "react";
import { InputGroup, Form } from "react-bootstrap";
import { useContext } from "react";
import { UserContext } from "../context/UserContext";

function UpdateEvent({ event,onUpdateEvent,onCancal }) {
  const [eventName, setEventName] = useState("");
  const [eventDate, setEventDate] = useState("");
  const {user,login,logout}=useContext(UserContext);
 
  const handleSubmit = () => {

    onUpdateEvent({id: event.id, name: eventName|| event.name, date: eventDate|| event.date });
      setEventName("");
      setEventDate("");
    
  };

  return (
    <div>
      <h2> עדכן אירוע</h2>
<span>{user.name} </span>  
<span>{user.isLoggedIn ? "Logged In" : "Logged Out"}</span> 
     <Form.Control
        as="textarea"
        placeholder={event.name}
        value={eventName}
        onChange={(e) => setEventName(e.target.value)}
      />
      <Form.Control
        placeholder={event.date}
        value={eventDate}
        onChange={(e) => setEventDate(e.target.value)}
      />
      <button onClick={handleSubmit}>עדכן אירוע</button>
    <button onClick={onCancal}>ביטול</button>
    <div>
      {user.isLoggedIn ? (
        <button onClick={logout}>התנתק</button>
      ):(
        <button onClick={()=>login("הדר")}>התחבר</button>
      )
      }
    </div>
    </div>

    
  );
}
export default UpdateEvent;
