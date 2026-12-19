import Footer from "./Footer";

function Gallery() {
  return (
    <section id="Gallery">
      <h1 className=" p-8 bg-white rounded-xl pt-18 text-[58px] font-bold text-center item-center">
        Our Gallery
      </h1>
      <div className="max-w-5xl mx-auto grid grid-cols-3 gap-6  pb-20">
        <div className="h-48 bg-gray-200 rounded-xl"></div>
        <div className="h-48 bg-gray-200 rounded-xl"></div>
        <div className="h-48 bg-gray-200 rounded-xl"></div>

        <div className="h-48 bg-gray-200 rounded-xl"></div>
        <div className="h-48 bg-gray-200 rounded-xl"></div>
        <div className="h-48 bg-gray-200 rounded-xl"></div>

        <div className="h-48 bg-gray-200 rounded-xl"></div>
        <div className="h-48 bg-gray-200 rounded-xl"></div>
        <div className="h-48 bg-gray-200 rounded-xl"></div>
      </div>
      <Footer />
    </section>
  );
}
export default Gallery;
