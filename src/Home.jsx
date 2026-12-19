import Hero from "./hero.jsx";
import Program from "./program.jsx";
import ThirdPart from "./ThirdPart.jsx";
import Footer from "./Footer.jsx";

function Home() {
  return (
    <div>
      <Hero />
      <Program />
      <ThirdPart />
      <Footer />
    </div>
  );
}

export default Home;
{
  /* div nlekheko reason le crash bhako thiyo 
  A Fragment (<>...</>) allows React to return multiple components without creating an extra HTML element. */
}
