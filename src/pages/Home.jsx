import React from 'react';
import { useEffect } from 'react';
import Card from '../components/Card';

const Home = ({getUsers, users}) => {

  useEffect(() =>{
    getUsers();
  },[]);

  return (
    <div className='grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3'>
      {
        users.map((user) =>{
          return <Card key={user.id} user={user} />;
        })
      }
    </div>
  )
}

export default Home