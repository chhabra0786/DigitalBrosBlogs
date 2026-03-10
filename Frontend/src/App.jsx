import { BrowserRouter, Routes, Route } from "react-router-dom";
import React from "react";
import Banner from "../components/Banner";
import Card from "../components/Card";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import Subscribe from "../pages/Subscribe";
import Blogs from "../pages/Blogs";
import BlogDetail from "../pages/BlogDetail";
import AdminUpload from "../pages/AdminUpload";

function App() {
  return (
    <BrowserRouter>

      {/* Fixed Navbar */}
      <Navbar />

      <Routes>

        {/* Home: Banner + Cards */}
        <Route
          path="/"
          element={
            <>
              <Banner />
              <Card />
            </>
          }
        />

        <Route path="/subscribe" element={<Subscribe />} />

        <Route path="/blogs" element={<Blogs />} />

        {/* Individual blog article page */}
        <Route path="/blog/:id" element={<BlogDetail />} />

        {/* Admin panel to publish new blogs */}
        <Route path="/admin" element={<AdminUpload />} />

      </Routes>

      <Footer />

    </BrowserRouter>
  );
}

export default App;