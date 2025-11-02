import React from "react";
import { Link, NavLink } from "react-router";
import icon from "../../assets/logo.png"
import github from "../../assets/github.png"
const Navbar = () => {

   const links =<>
   <NavLink to='/'><li className="m-2">Home</li></NavLink>
   <NavLink to='/apps'><li className="m-2">Apps</li></NavLink>
   <NavLink to='/installation'><li className="m-2">Installation</li></NavLink>
    </>

  return (
    <div>
      <div className="navbar bg-base-100 shadow-sm">
        <div className="navbar-start">
          <div className="dropdown">
            <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                {" "}
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h8m-8 6h16"
                />{" "}
              </svg>
            </div>
            <ul
              tabIndex="-1"
              className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
            >
              {links}
            </ul>
          </div>
          <Link to={'/'} className="flex items-center ">
          <img src={icon} className="h-[30px] w-[30px] mr-[-10px]"/>
          <a className="btn btn-ghost text-xl  text-[#ac8cf1]">HERO.IO</a>
          </Link>
        </div>
        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal px-1">
            {links}
          </ul>
        </div>
        <div className="navbar-end">
          
          <Link to={"https://github.com/utsho0002"} className="btn bg-[#7039e7] text-white"><img src={github} alt="" />Contribute</Link>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
