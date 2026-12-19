import Footer from "./Footer";

function Programs() {
  return (
    <section>
      <div className=" white-200 p-10 ">
        <h1 className="p-8 bg-white rounded-xl pt-18 text-[58px] font-bold text-center item-center">
          Our Programs
        </h1>
        <div className=" text-left pl-10 md:pl-40">
          <h2 className=" font-bold text-[20px] "> Crèche (0–2)</h2>
          <p className=" ">
            Safe care, early stimulation, and nurturing support.
          </p>
          <br></br>
          <h2 className=" font-bold text-[20px] "> Nursery (2–4)</h2>
          <p className=" ">
            Play-based learning, creativity, and social development.
          </p>
          <br></br>
          <h2 className=" font-bold text-[20px] ">Primary (4–12) </h2>
          <p className=" ">
            Core subjects, discipline, and leadership development.
          </p>
        </div>
      </div>

      <Footer />
    </section>
  );
}
export default Programs;
{
  /*- href="#about" → tells the browser where to go.
- id="about" → identifies the destination. */
}
