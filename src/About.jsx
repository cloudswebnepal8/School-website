import Footer from "./Footer";

function About() {
  return (
    <section>
      <div className=" white-200 p-10 ">
        <h1 className="p-8 bg-white rounded-xl pt-18 text-[58px] font-bold text-center item-center">
          About Us
        </h1>
        <div className=" text-left pl-10 md:pl-40">
          <h2 className=" font-bold text-[20px] ">Mission</h2>
          <p className=" ">
            Replenishing a culture of excellence for a brighter future through
            quality early childhood education.
          </p>

          <br></br>

          <h2 className=" font-bold text-[20px] "> Vision</h2>
          <p className=" ">
            To be a leading institution recognized for excellence and impact.
          </p>
          <br></br>

          <h2 className=" font-bold text-[20px] "> Core Values </h2>

          <div className="flex ">
            <h3 className="font-semibold ">Excellence :</h3>{" "}
            <p>High standards always</p>
          </div>
          <div className="flex ">
            <h3 className="font-semibold ">Care :</h3>{" "}
            <p>Safe abd nurturing enviroment</p>
          </div>
          <div className="flex ">
            <h3 className="font-semibold ">Growth :</h3>{" "}
            <p> Supporting every child</p>
          </div>
        </div>
      </div>

      <Footer />
    </section>
  );
}
export default About;
{
  /*- href="#about" → tells the browser where to go.
- id="about" → identifies the destination. */
}
