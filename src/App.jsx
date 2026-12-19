import NavBar from "./NavBar.jsx";
import Home from "./Home.jsx";
import Programs from "./programs.jsx";
import Contact from "./Contact.jsx";
import About from "./About.jsx";
import Gallery from "./Gallery.jsx";
import { BrowserRouter, Routes, Route } from "react-router-dom";

function App() {
  return (
    <BrowserRouter>
      <div>
        <NavBar />
        <div class="flex-1 border-t border-slate-300"></div>

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/Programs" element={<Programs />} />
          <Route path="/Contact" element={<Contact />} />
          <Route path="/About" element={<About />} />
          <Route path="/Gallery" element={<Gallery />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App; //This makes the App component available to other JavaScript files so they can import and use it.
{
  /* every file needs to import in the app.jsx 
  Code	Purpose
BrowserRouter:	Wraps your entire app and listens to changes in the browser's URL..
Routes:	Holds all your route definitions.
Route	Connects a URL to a component. */
}
