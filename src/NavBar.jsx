import { Link } from "react-router-dom";

function NavBar() {
  return (
    <div className=" flex flex-row justify-between px-20 item-center ">
      <div className="text-[18px] font-bold md:text-[25px] ">
        <h1>Banner Of Excellence Schools</h1>
      </div>
      <div className="flex flex-row gap-6 text-[14px] pt-[5px] md:text-[19px] md:gap-6 font-semibold ">
        <Link to="/">Home</Link>
        <Link to="/About">About</Link>
        <Link to="/Programs">Program</Link>
        <Link to="/Gallery">Gallery</Link>
        <Link to="/Contact">Contact</Link>
      </div>
    </div>
  );
}
export default NavBar;
{
  /*React components must return one parent element.*/
}
