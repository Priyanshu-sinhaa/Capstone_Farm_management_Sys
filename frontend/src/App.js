import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./App.css";

import Navbar from "./Components/Navbar/navbar";
import Home from "./Components/Home/home";
import About from "./Components/About/about";
import Services from "./Components/Serv/service";
import Contact from "./Components/Contact/contact";
import User from "./Components/User/user";
import Footer from "./Components/Footer/footer";
import MyProfile from "./Components/Myprofile/myprofile";
import MyFarm from "./Components/Myfarm/myfarm";

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/user" element={<User />} />
        <Route path="/myprofile" element={<MyProfile />} />
        <Route path="/myfarm" element={<MyFarm />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}

export default App;
