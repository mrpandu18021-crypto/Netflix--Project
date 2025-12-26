import React from 'react'
import Navbar from './Navbar'
import './Contact.css'


const Contact = () => {
  return (
    <>
    <Navbar/>
      <div className="contact-container">
  <div className="contact-box">
    <h1>Contact Us</h1>
    <input type="text" placeholder="Enter your name" />
    <input type="email" placeholder="Enter your email" />
    <textarea cols="30" rows="5" placeholder="Enter your message"></textarea>
    <button>Submit</button>
  </div>
</div>
    </>
  )
}

export default Contact
