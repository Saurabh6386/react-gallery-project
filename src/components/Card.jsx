import React from "react";

const Card = (props) => {
  return (
    <div >
      <a href={props.card.url} target="_blank">
        <img
          src={props.card.download_url}
          alt="Error Loading Image"
          className="object-cover h-50 w-50 rounded"
        />
        <p>{props.card.author}</p>
      </a>
    </div>
  );
};

export default Card;
