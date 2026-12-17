
import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import "./App.css";

import Navbar from "./components/Navbar";
import Footer from "./components/footer";
import CursorEffects from "./components/CursorEffects";

import HomePage from "./pages/home";
import MenuPage from "./pages/menu";
import StoryPage from "./pages/ourStory";
import GalleryPage from "./pages/Gallery";
import ContactPage from "./pages/Contact";
import ReservationPage from "./pages/Reservation";

export default function App() {
  return (
    <BrowserRouter>
      <CursorEffects />

      <Navbar />

      <Routes>
        <Route
          path="/"
          element={
            <>
              <HomePage />
              <Footer />
            </>
          }
        />

        <Route
          path="/menu"
          element={
            <>
              <MenuPage />
              <Footer />
            </>
          }
        />

        <Route
          path="/story"
          element={
            <>
              <StoryPage />
              <Footer />
            </>
          }
        />

        <Route
          path="/gallery"
          element={
            <>
              <GalleryPage />
              <Footer />
            </>
          }
        />

        <Route path="/contact" element={<ContactPage />} />

        <Route path="/reserve" element={<ReservationPage />} />

        <Route
          path="*"
          element={
            <>
              <HomePage />
              <Footer />
            </>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}
