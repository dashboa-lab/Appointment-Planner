import React from "react";

export const ContactForm = ({
  name,
  setName,
  phone,
  setPhone,
  email,
  setEmail,
  handleSubmit,
}) => {
  return (
    <>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          className="formInput"
          id="name"
          value={name}
          onChange={(e) => {
            setName(e.target.value);
          }}
          placeholder="Type your name here"
          required
        />
        <input
          type="tel"
          name="phone"
          className="formInput"
          id="phone"
          value={phone}
          onChange={(e) => {
            setPhone(e.target.value);
          }}
          placeholder="Type your phone number (xxx-xxxx-xxxx)"
          pattern="\d{3}-\d{4}-\d{4}"
          required
        />
        <input
          type="email"
          name="email"
          className="formInput"
          id="email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
          }}
          placeholder="Type your email here"
          required
        />
        <button type="submit" className="submit">
          Submit
        </button>
      </form>
    </>
  );
};
