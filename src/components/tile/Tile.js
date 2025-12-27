import React from "react";

export const Tile = ({ name, discription, type }) => {
  return (
    <div className="tile-container">
      <p className="tile tile-title">{name}</p>
      {type === "contact" ? (
        <>
          <p className="tile">{discription.email}</p>
          <p className="tile">{discription.phone}</p>
        </>
      ) : (
        <>
          <p className="tile">{discription.contact}</p>
          <p className="tile">{discription.date}</p>
          <p className="tile">{discription.time}</p>
        </>
      )}
    </div>
  );
};
