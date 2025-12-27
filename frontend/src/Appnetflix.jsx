import React from 'react'
import Home from './Home'
import Contact from './Contact'
import About from './About'
import Favourites from './Favourites'
import Cart from './Cart'
import Login from './Login'
import AddMovie from './AddMovie'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import Signup from "./Signup";


const ProtectedRoute = ({ children }) => {
  const role = localStorage.getItem("role");
  return role ? children : <Navigate to="/" />;
};

const Appnetflix = () => {
  return (
    <BrowserRouter>
      <Routes>

         
        <Route path="/" element={<Login />} />

        <Route path="/signup" element={<Signup />} />

        
        <Route path="/home" element={
          <ProtectedRoute>
            <Home />
          </ProtectedRoute>
        } />

        <Route path="/contact" element={
          <ProtectedRoute>
            <Contact />
          </ProtectedRoute>
        } />

        <Route path="/about" element={
          <ProtectedRoute>
            <About />
          </ProtectedRoute>
        } />

        <Route path="/favourites" element={
          <ProtectedRoute>
            <Favourites />
          </ProtectedRoute>
        } />

        <Route path="/cart" element={
          <ProtectedRoute>
            <Cart />
          </ProtectedRoute>
        } />

        <Route path="/addmovie" element={
          <ProtectedRoute>
            <AddMovie />
          </ProtectedRoute>
        } />

      </Routes>
    </BrowserRouter>
  );
};

export default Appnetflix;

