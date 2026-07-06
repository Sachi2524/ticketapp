import React, { useState, useEffect } from "react";
import axios from "axios";
//import "./TicketList.css";

function TicketList() {
    const [tickets, setTickets] = useState([]);

    useEffect(() => {
        fetchTickets();
    }, []);

    const fetchTickets = async () => {
        const res = await axios.get("http://localhost:5000/api/tickets");
        setTickets(res.data);
    };

    const updateStatus = async (id, newStatus) => {
        await axios.put(`http://localhost:5000/api/tickets/${id}`, {
            status: newStatus
        });

        setTickets(prev =>
            prev.map(t =>
                t._id === id ? { ...t, status: newStatus } : t
            )
        );
    };

    const deleteTicket = async (id) => {
        await axios.delete(`http://localhost:5000/api/tickets/${id}`);

        setTickets(prev => prev.filter(t => t._id !== id));
    };

    return (
        <div>
            <h2>Tickets</h2>
            <div/>
            

            {tickets.map(ticket => (
                <div key={ticket._id} className="ticket-card">

                    <div className="ticket-title">
                        {ticket.title}
                    </div>

                    <div className="ticket-desc">
                        {ticket.description}
                    </div>

                    <p>
                        Status:{" "}
                        <span className={`status ${
                            ticket.status === "open"
                                ? "status-open"
                                : ticket.status === "In progress"
                                ? "status-in-progress"
                                : "status-resolved"
                        }`}>
                            {ticket.status}
                        </span>
                    </p>

                    <div className="btn-group">
                        <button onClick={() => updateStatus(ticket._id, "In progress")}>
                            In Progress
                        </button>

                        <button onClick={() => updateStatus(ticket._id, "Resolved")}>
                            Resolved
                        </button>

                        <button onClick={() => deleteTicket(ticket._id)}>
                            Delete
                        </button>
                    </div>

                </div>
            ))}
        </div>
    );
}

export default TicketList;
