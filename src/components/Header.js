import React from "react";
import EventList from "./EventList";
import { Route,Routes, Link } from "react-router-dom";
import Home from "./Home";
import { useContext } from "react";
import { UserContext } from "../context/UserContext";
import Calculator from "./calculator";

function Header() {
const {user,login,logout}=useContext(UserContext);
    return(
        <header>
            <h1>Event Management</h1>
            <span>{user.name}</span>
            <Link to={'/events'}> Event</Link>
            <Link to={`/${user.name}`}> Home</Link>
            <Link to={'/calculator'}> Calculator</Link>

            <Routes>
                <Route path="/:name" element={<Home />} />
                  <Route path="/events" element={<EventList />} />
                  <Route path="/calculator" element={<Calculator />} />
            </Routes>
        </header>
    )
}
export default Header;