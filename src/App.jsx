import React from "react";
import { Routes, Route } from "react-router-dom";

import Header from "./pages/Header";
import About from "./pages/About";
import Courses from "./pages/Courses";
import Events from "./pages/Events";
import Blog from "./pages/Blog";
import Blog1 from "./pages/Blog1";
import Blog2 from "./pages/Blog2";
import Blog3 from "./pages/Blog3";
import Blog4 from "./pages/Blog4";
import Blog5 from "./pages/Blog5";
import Blog6 from "./pages/Blog6";
import Blog7 from "./pages/Blog7";
import Blog8 from "./pages/Blog8";
import Contacts from "./pages/Contacts";
import Subscribe from "./pages/Subscribe";
import Footer from "./pages/Footer";

function App() {
  return (
    <>
      <Header />

      <Routes>
        <Route path="/" element={<About />} />
        <Route path="/courses" element={<Courses />} />
        <Route path="/events" element={<Events />} />
        <Route path="/blog" element={<Blog />} />

        <Route path="/blog1" element={<Blog1 />} />
        <Route path="/blog2" element={<Blog2 />} />
        <Route path="/blog3" element={<Blog3 />} />
        <Route path="/blog4" element={<Blog4 />} />
        <Route path="/blog5" element={<Blog5 />} />
        <Route path="/blog6" element={<Blog6 />} />
        <Route path="/blog7" element={<Blog7 />} />
        <Route path="/blog8" element={<Blog8 />} />

        <Route path="/contacts" element={<Contacts />} />
      </Routes>
<Subscribe />
      <Footer />
    </>
  );
}

export default App;