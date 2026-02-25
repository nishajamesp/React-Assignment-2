import { useState } from 'react';
import { Route, Routes } from 'react-router-dom';
import Home from './pages/Home';
import Userdetails from './pages/Userdetails';
import Navbar from './components/Navbar';
import axios from 'axios';
import './App.css';

function App() {
 const [users, setUsers] = useState([])

  const getUsers = async () => {
    const res = await axios.get("https://jsonplaceholder.typicode.com/users");
    console.log(res);
    setUsers(res.data);
  }

  return (
    <div>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home getUsers={getUsers} users={users} />} />
        <Route path="/details/:id" element={<Userdetails />} />
      </Routes>
    </div>
  )
}

export default App
