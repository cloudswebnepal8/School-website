import { useState } from "react";
import { Link } from "react-router-dom";

const links = [
  ["Home", "/"],
  ["About", "/About"],
  ["Program", "/Programs"],
  ["Gallery", "/Gallery"],
  ["Contact", "/Contact"],
];

function NavBar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 lg:px-20">
      <h1 className="flex-1 text-[18px] font-bold md:text-[25px]">
        Banner Of Excellence Schools
      </h1>

      {/* Menu button: only shows on small screens */}
      <button
        type="button"
        className="p-2 text-2xl md:hidden"
        onClick={() => setOpen(!open)}
        aria-label="Toggle menu"
        aria-expanded={open}
      >
        {open ? "✕" : "☰"}
      </button>

      {/* Stacked on phones, in a row from md upwards */}
      <div
        className={`${open ? "flex" : "hidden"} w-full flex-col gap-3 font-semibold md:flex md:w-auto md:flex-row md:gap-6`}
      >
        {links.map(([label, path]) => (
          <Link key={path} to={path} onClick={() => setOpen(false)}>
            {label}
          </Link>
        ))}
      </div>
    </nav>
  );
}

export default NavBar;

{
  /*React components must return one parent element.*/
}
