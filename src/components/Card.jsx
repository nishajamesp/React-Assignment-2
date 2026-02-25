import React from "react";
import { useNavigate } from "react-router-dom";

const Card = ({ user }) => {
  const navigate = useNavigate();
  return (
    <div 
      onClick={() => {
        navigate(`/details/${user.id}`);
      }}
      className="p-2 shadow-xl rounded-md hover:bg-blue-300 cursor-pointer border-1 border-gray-300 border-solid"
    >
      <h1>{user.name}</h1>
      <p>{user.email}</p>
    </div>
  );
};

export default Card;
