import React from "react";
import Card from "./Card";

const Cards = ({ user, handleRemove, index }) => {
  return (
    <div className="  w-full h-60 max-h-60 p-2 flex overflow-auto justify-center flex-wrap gap-2">
      {user.map((items, index) => {
        return (
          <Card
            handleRemove={handleRemove}
            data={items}
            key={index}
            index={index}
            user={user}
          />
        );
      })}
    </div>
  );
};

export default Cards;
