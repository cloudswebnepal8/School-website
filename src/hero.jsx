function Hero() {
  return (
    <section
      id="home"
      className="bg-gray-100  pt-30 pb-30 text-center item-center flex flex-col"
    >
      <div className="max-w-6xl mx-auto max-auto pt-10 px-6 flex flex-col items-center text-center gap-4">
        <p className="text-pink-500 ">Early Childhood Excellence</p>
        <h1 className="text-[62px] md:text-5xl md:font-bold font-semibold max-w-2xl ">
          Building strong foundations for the future
        </h1>
        <p className="text-lg text-gray-700">
          Replenishing A Culture Of Excellence For A Brighter Future{" "}
        </p>
        <div className="   flex flex-col sm:flex-row gap-4 justify-center px-6">
          {/*flex-col -appear vertically on small screens, horizontally on larger screens */}
          <a
            href="/Contact"
            className="bg-pink-500 text-white px-4 py-2 rounded shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
          >
            Enroll your child
          </a>
          {/*<a> navigates to another page or section */}
          {/*button performs an action such as submitting a form  */}
          <a
            href="/Programs"
            className="bg-blue-500 text-white px-4 py-2 rounded  hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
          >
            Learn more
          </a>
        </div>
      </div>
    </section>
  );
}
export default Hero;
