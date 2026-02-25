import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <div className='h-[60px] bg-blue-300 flex justify-between item-center px-3'>
      <div className="brand">UserApp</div>
      <div className='flex gap-4'>
        <Link to={'/'}>Home</Link>
        <Link to={'/details'}>User Details</Link>
      </div>
    </div>
  );
};

export default Navbar