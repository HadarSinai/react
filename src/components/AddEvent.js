import React,{useState} from "react";
import { InputGroup ,Form} from "react-bootstrap";
function AddEvent({onAddEvent}) {
    const [eventId,setEventId]=useState(0);
    const [eventName,setEventName]=useState('');
    const [eventDate,setEventDate]=useState('');
    const handleSubmit=()=>{
       if(eventId && eventName && eventDate){
        onAddEvent(eventId,eventName,eventDate);
        setEventId(0);
        setEventName('');
        setEventDate('');
       }
       else
        alert('אנא מלא את כל השדות');
    }
    return(
        <div>
            <h2>הוספת אירוע חדש</h2>
            <Form.Control 
          placeholder="הכנס מזהה"
          value={eventId}
            onChange={(e)=>setEventId(e.target.value)}
        //   aria-label="Username"
        //   aria-describedby="basic-addon1"
        />
         <Form.Control as="textarea"
          placeholder="הכנס את שם האירוע"
          value={eventName}
            onChange={(e)=>setEventName(e.target.value)}
        />
         <Form.Control 
          placeholder="הכנס את תאריך האירוע"
            value={eventDate}
            onChange={(e)=>setEventDate(e.target.value)}
        />
          <button onClick={handleSubmit}>הוסף אירוע</button>
       </div>
    );
}
export default AddEvent;