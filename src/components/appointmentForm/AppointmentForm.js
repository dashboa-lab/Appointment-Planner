import React from "react";
import { ContactPicker } from "../contactPicker/ContactPicker";

const getTodayString = () => {
  const [month, day, year] = new Date().toLocaleDateString("en-US").split("/");
  return `${year}-${month.padStart(2, "0")}-${day.padStart(2, "0")}`;
};
const today = new Date().toISOString().split("T")[0];

export const AppointmentForm = ({
  contacts,
  title,
  setTitle,
  contact,
  setContact,
  date,
  setDate,
  time,
  setTime,
  handleSubmit,
}) => {
  const handlechange = function (e) {
    setContact(e.target.value);
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        value={title}
        onChange={(e) => {
          setTitle(e.target.value);
        }}
        required
      />
      <input
        type="date"
        value={date}
        onChange={(e) => {
          setDate(getTodayString(e.target.value));
        }}
        min={today}
        required
      />
      <input
        type="time"
        value={time}
        onChange={(e) => {
          setTime(e.target.value);
        }}
        required
      />
      <ContactPicker
        contacts={contacts}
        handlechange={handlechange}
        value={contact}
        required
      />
      <button type="submit" className="submit">
        submit
      </button>
    </form>
  );
};
