
import React from "react";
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
  const currentPath =
    window.location.pathname.replace(/\/+$/, "") || "/";

  let currentPage = "home";
  let page;

  switch (currentPath) {
    case "/menu":
      currentPage = "menu";
      page = (
        <>
          <MenuPage />
          <Footer />
        </>
      );
      break;

    case "/story":
      currentPage = "story";
      page = (
        <>
          <StoryPage />
          <Footer />
        </>
      );
      break;

    case "/gallery":
      currentPage = "gallery";
      page = (
        <>
          <GalleryPage />
          <Footer />
        </>
      );
      break;

    case "/contact":
      currentPage = "contact";
      page = <ContactPage />;
      break;

    case "/reserve":
      currentPage = "reserve";
      page = <ReservationPage />;
      break;

    default:
      page = (
        <>
          <HomePage />
          <Footer />
        </>
      );
  }

  return (
    <>
      <CursorEffects />

      <Navbar currentPage={currentPage} />

      {page}
    </>
  );
}
