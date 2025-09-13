import { NavLink } from "react-router";

import {
  FaLaptopCode,
  FaUser,
  FaIdCard,
  FaBolt,
  FaEnvelope,
} from "react-icons/fa";

import profile from "../assets/fabio.png";

const SideMenu = () => {
  return (
    <aside className="mx-auto max-w-lg w-full md:max-w-xs md:h-screen p-4 mt-10 flex-1 ">
      <div className="flex flex-col items-center md:flex-row gap-2">
        <img
          className="w-24 object-cover object-center rounded-sm"
          src={profile}
          alt="photo"
        />
        <div className="flex flex-col justify-center">
          <h2 className="text-2xl mt-2 font-semibold">Fabio Yasuo</h2>
          <p className="text-lg font-thin mt-1 rounded-sm py-2 text-center">
            Full Stack Developer
          </p>
        </div>
      </div>
      <nav className="mt-10">
        <ul className="text-center text-lg capitalize space-y-4">
          <li className="w-full cursor-pointer transition duration-300 hover:bg-gray-200">
            <NavLink
              to={"/"}
              end
              className={({ isActive }) =>
                isActive ? "active" : "w-full block py-3"
              }>
              <FaLaptopCode
                size={20}
                className="inline-block mr-4"
              />
              projects
            </NavLink>
          </li>
          <li className="w-full cursor-pointer transition duration-300 hover:bg-gray-200">
            <NavLink
              to={"/about"}
              className={({ isActive }) =>
                isActive ? "active" : "w-full block py-3"
              }>
              <FaUser
                size={20}
                className="inline-block mr-4"
              />
              about
            </NavLink>
          </li>
          <li className="w-full cursor-pointer transition duration-300 hover:bg-gray-200">
            <NavLink
              to={"/resume"}
              className={({ isActive }) =>
                isActive ? "active" : "w-full block py-3"
              }>
              <FaIdCard
                size={20}
                className="inline-block mr-4"
              />
              resume
            </NavLink>
          </li>
          <li className="w-full cursor-pointer transition duration-300 hover:bg-gray-200">
            <NavLink
              to={"/skills"}
              className={({ isActive }) =>
                isActive ? "active" : "w-full block py-3"
              }>
              <FaBolt
                size={20}
                className="inline-block mr-4"
              />
              skills
            </NavLink>
          </li>
          <li className="w-full cursor-pointer transition duration-300 hover:bg-gray-200">
            <NavLink
              to={"/contact"}
              className={({ isActive }) =>
                isActive ? "active" : "w-full block py-3"
              }>
              <FaEnvelope
                size={20}
                className="inline-block mr-4"
              />
              contact
            </NavLink>
          </li>
        </ul>
      </nav>
    </aside>
  );
};

export default SideMenu;
