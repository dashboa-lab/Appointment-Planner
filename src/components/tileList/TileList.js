import React from "react";
import { Tile } from "../tile/Tile";

export const TileList = ({ list, type }) => {
  return (
    <div>
      {list.map(({ name, ...rest }, index) => {
        return <Tile name={name} type={type} key={index} discription={rest} />;
      })}
    </div>
  );
};
