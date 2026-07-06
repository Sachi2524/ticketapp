import { useState } from "react";
import axios from "axios";
//import "./TicketForm.css";

function TicketForm() {
    const [form, setForm] = useState({
        title: "",
        description: "",
        priority: "medium",
        createdby: ""
    });

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        await axios.post("http://localhost:5000/api/tickets", form);

        alert("Ticket Created Successfully");

        setForm({
            title: "",
            description: "",
            priority: "medium",
            createdby: ""
        });
    };

    return (
        <div className="form-container">
            <h2>Create Ticket</h2>

            <form onSubmit={handleSubmit}>
                <input
                    name="title"
                    value={form.title}
                    onChange={handleChange}
                    placeholder="Title"
                />

                <input
                    name="description"
                    value={form.description}
                    onChange={handleChange}
                    placeholder="Description"
                />

                <select
                    name="priority"
                    value={form.priority}
                    onChange={handleChange}
                >
                    <option value="high">High</option>
                    <option value="medium">Medium</option>
                    <option value="low">Low</option>
                </select>

                <input
                    name="createdby"
                    value={form.createdby}
                    onChange={handleChange}
                    placeholder="Created By"
                />

                <button type="submit">Create Ticket</button>
            </form>
        </div>
    );
}

export default TicketForm;