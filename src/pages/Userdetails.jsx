import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

const Userdetails = () => {
  const { id } = useParams();
  const [currentUser, setCurrentUser] = useState(null);
  
  useEffect(() => {
    getUser();
  }, [id]);
  const getUser = async () => {
    const res = await axios.get(
      `https://jsonplaceholder.typicode.com/users/${id}`,
    );
    console.log(res);
    setCurrentUser(res.data);
  };

  if (!currentUser) {
    return <h2>Loading...</h2>;
  }

  return (
    <div>
      <h1>{currentUser.name}</h1>
      <h2>{currentUser.email}</h2>
      <p>{currentUser.phone}</p>
    </div>
  );
};

export default Userdetails;
