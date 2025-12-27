import React, { useState, useEffect } from "react";

import { ContactForm } from "../../components/contactForm/ContactForm";
import { TileList } from "../../components/tileList/TileList";

export const ContactsPage = ({ contactList, addContact }) => {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [dup, setDub] = useState();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!dup) {
      addContact(name, phone, email);
    } else {
      alert("Cannot be added because it already exists.");
    }
  };

  useEffect(() => {
    const result = contactList.some((item) => item.name === name);
    setDub(result);
  }, [name, contactList]);

  return (
    <div>
      <h2>ContactForm</h2>
      <section>
        <ContactForm
          name={name}
          setName={setName}
          phone={phone}
          setPhone={setPhone}
          email={email}
          setEmail={setEmail}
          handleSubmit={handleSubmit}
        />
      </section>
      <hr />
      <h2>Contacts</h2>
      <section>
        <TileList list={contactList} type="contact" />
      </section>
    </div>
  );
};
