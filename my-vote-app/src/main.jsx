import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Outlet, Route, Routes } from 'react-router-dom';
import App from './App.jsx';
import './index.css';
import Register from './pages/Register.jsx';
import Vote from './pages/Vote.jsx';
import Login from './pages/Login.jsx';
import AdminDash from './pages/AdminDash.jsx';
import AllUsers from './pages/AllUsers.jsx';
import AddCandidate from './pages/AddCandidate.jsx';
import AllCandidates from './pages/AllCandidates.jsx';
import Votes from './pages/Votes.jsx';
import Result from './pages/Result.jsx';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
      <Route path="/" element={<App />} />      
      <Route path="/vote" element={<Vote />} />
      <Route path="/login" element={<Login />} />
      <Route path="/results" element={<Result/>} />
     <Route path="/adminDash" element={<AdminDash />}>
      <Route path="register" element={<Register />} />
      <Route path="all-users" element={<AllUsers />} />
      <Route path="add-candidate" element={<AddCandidate />} />
      <Route path="all-candidates" element={<AllCandidates />} />
      <Route path='all-Votes' element={<Votes />} />
      </Route>    
</Routes>
    </BrowserRouter>
          <Outlet/>
  </React.StrictMode>
);
