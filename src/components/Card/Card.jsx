import React from "react";

const Card = ({ data }) => {
  console.log(data, "cardprops");
  return (
    <div
>
      <p>{data?.name}</p>
      <img
        src={data?.image}
        alt=""
        style={{ height: "50px" }}
      />
      <br />
      <span>{data?.species}</span>
    </div>
  );
};

export default Card;
