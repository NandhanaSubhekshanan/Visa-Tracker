import React, { useState } from "react";
import "./App.css";

function App() {
  const baseCost = 3000;

  const countries = [
    { id: 1, name: "Thailand" },
    { id: 2, name: "Dubai" },
    { id: 3, name: "USA" },
    { id: 4, name: "Japan" },
    { id: 5, name: "Russia" },
  ];

  const [formData, setFormData] = useState({
    passengerId: "",
    name: "",
    filingDate: "",
    country: "",
  });

  const [visaCost, setVisaCost] = useState(null);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.country) {
      setVisaCost("Please select a country");
      return;
    }
    const selected = countries.find(
      (c) => c.id === parseInt(formData.country)
    );
    const cost = baseCost + 4 * selected.id;
    setVisaCost(
      `Passenger: ${formData.name} | Country: ${selected.name} | Visa Cost: Rs. ${cost}`
    );
  };

  return (
    <div className="container">
      <h1>Visa Fee Tracker</h1>
      <form onSubmit={handleSubmit}>
        <label>Passenger ID:</label>
        <input
          type="text"
          name="passengerId"
          value={formData.passengerId}
          onChange={handleChange}
          required
        />

        <label>Name:</label>
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          required
        />

        <label>Filing Date:</label>
        <input
          type="date"
          name="filingDate"
          value={formData.filingDate}
          onChange={handleChange}
          required
        />

        <label>Select Country:</label>
        <select
          name="country"
          value={formData.country}
          onChange={handleChange}
          required
        >
          <option value="">-- Choose --</option>
          {countries.map((c) => (
            <option key={c.id} value={c.id}>
              {c.id}. {c.name}
            </option>
          ))}
        </select>

        <button type="submit">Calculate Fee</button>
      </form>

      {visaCost && <div className="result">{visaCost}</div>}
    </div>
  );
}

export default App;
