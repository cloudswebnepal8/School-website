function NavBar() {
  return (
    <div className=" flex flex-row justify-between px-20  ">
      <div className="text-[28px] mb:text-[8px]">
        <h1>Banner Of Excellence Schools</h1>
      </div>
      <div className="flex flex-row gap-4 text-[19px] pt-[5px] ">
        <a href="#home">Home</a>
        <a href="#about">About</a>
        <a href="#programs">Program</a>
        <a href="#gallery">Gallery</a>
        <a href="#contact">Contact</a>
      </div>
    </div>
  );
}
export default NavBar;
{
  /*React components must return one parent element.*/
}
