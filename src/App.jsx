import Hero from "./hero.jsx"; //This imports the Hero component from the hero.jsx file so it can be used in this file.
import ProgramCard from "./ProgramCard.jsx";
import handleClick from "./handleClick.jsx";
import Program from "./program.jsx"; //This imports the Program component from the program.jsx file so it can be used in this file.
import ThirdPart from "./ThirdPart.jsx";
import Footer from "./Footer.jsx";
import NavBar from "./NavBar.jsx";
import Programs from "./programs.jsx";
import { BrowserRouter, Routes, Route } from "react-router-dom";

function App() {
  return (
    <div>
      <NavBar />
      <Hero />
      <Program />
      <ThirdPart />
      <Footer />
    </div>
  );
}

export default App; //This makes the App component available to other JavaScript files so they can import and use it.
{
  /* every file needs to import in the app.jsx 
  Code	Purpose
BrowserRouter:	Enables routing in your application.
Routes:	Holds all your route definitions.
Route	Connects a URL to a component. */
}
