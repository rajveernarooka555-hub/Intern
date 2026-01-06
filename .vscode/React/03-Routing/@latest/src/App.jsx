import React from 'react';
import { BrowserRouter, Link, Routes, Route } from 'react-router-dom';

const App = () => {
  return (
    <BrowserRouter>
     <nav>
      <Link to="/">Home Page</Link>
      <Link to="/about">About Page</Link>
      <Link to="/contactus">Contact Page</Link>
     </nav>

     <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/contactus" element={<ContactUs />} />
     </Routes>
     </BrowserRouter>
  );
};

export default App;

function Home() {
  return <h1>Home</h1>;
}

function About() {
  return <h1>About</h1>;
}

function ContactUs() {
  return <h1>ContactUs</h1>;
}
