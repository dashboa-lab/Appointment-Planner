import React from "react";

export const ContactPicker = ({ contacts, handlechange, value }) => {
  return (
    <select value={value} onChange={handlechange}>
      <option value="">No Contact Selected</option>
      {contacts.map((item, index) => {
        return <option key={index}>{item.name}</option>;
      })}
    </select>
  );
};
