import React, { useState } from "react";
import Link from "./Link";
import { Menu, X } from "lucide-react";
const navigationData = [
  {
    id: 101,
    name: "Home",
    path: "/",
  },
  {
    id: 102,
    name: "About Us",
    path: "/about",
  },
  {
    id: 103,
    name: "Products",
    path: "/products",
  },
  {
    id: 104,
    name: "Services",
    path: "/services",
  },
  {
    id: 105,
    name: "Contact",
    path: "/contact",
  },
];
const Navbar = () => {
  const [open, setOpen] = useState(false);
  const links = navigationData.map((route) => <Link route={route}></Link>);
  return (
    <nav className="flex justify-between items-center p-4 bg-gray-200">
      <span className="flex items-center gap-2" onClick={() => setOpen(!open)}>
        {open ? (
          <X className="md:hidden"></X>
        ) : (
          <Menu className="md:hidden"></Menu>
        )}
        <h3>My navbar</h3>
        <ul
          className={`md:hidden ${
            open ? "top-30" : "-top-60"
          } duration-400 absolute`}
        >
          {links}
        </ul>
      </span>
      <ul className="md:flex hidden gap-4">{links}</ul>
      <button>Nav</button>
    </nav>
  );
};

export default Navbar;
