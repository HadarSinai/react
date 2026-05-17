import React from "react";
import EventList from "./EventList";
import { Routes, Route } from "react-router-dom";
import { useParams } from "react-router-dom";

function Home() {
const {name}=useParams();
    return(
        
            <h1>welcome to{name} our event management </h1>
          
    )
}
export default Home;