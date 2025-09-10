import { NavLink } from "react-router";
import profile from "../assets/fabio.png";

const SideMenu = () => {
  return (
    <aside className="w-full md:max-w-md md:h-screen p-6 flex-1">
      <div className="flex flex-col md:flex-row items-center space-x-2 mt-10">
        <img
          className="w-28 bg-cover bg-no-repeat bg-center rounded-sm"
          src={profile}
          alt="photo"
        />
        <div className="flex flex-col justify-center">
          <h2 className="text-4xl mt-2 font-semibold">Fabio Yasuo</h2>
          <p className="text-lg font-thin mt-1 rounded-sm py-2 text-center">
            Full Stack Developer
          </p>
        </div>
      </div>
      <nav className="mt-10">
        <ul className="text-center text-xl space-y-4">
          <li className="w-full cursor-pointer transition duration-300 hover:bg-gray-200">
            <NavLink
              to={"/home"}
              activeClassName="active"
              className="capitalize w-full block py-3">
              <i className="fa-solid fa-laptop-code mr-4"></i>projects
            </NavLink>
          </li>
          <li className="w-full cursor-pointer transition duration-300 hover:bg-gray-200">
            <NavLink
              to={"/about"}
              activeClassName="active"
              className="capitalize w-full block py-3">
              <i className="fa-solid fa-user mr-4"></i>about
            </NavLink>
          </li>
          <li className="w-full cursor-pointer transition duration-300 hover:bg-gray-200">
            <NavLink
              to={"/resume"}
              activeClassName="active"
              className="capitalize w-full block py-3">
              <i className="fa-solid fa-id-card mr-4"></i>resume
            </NavLink>
          </li>
          <li className="w-full cursor-pointer transition duration-300 hover:bg-gray-200">
            <NavLink
              to={"/skills"}
              activeClassName="active"
              className="capitalize w-full block py-3">
              <i className="fa-solid fa-screwdriver-wrench mr-4"></i>skills
            </NavLink>
          </li>
          <li className="w-full cursor-pointer transition duration-300 hover:bg-gray-200">
            <NavLink
              to={"/contact"}
              activeClassName="active"
              className="capitalize w-full block py-3">
              <i className="fa-solid fa-envelope mr-4"></i>contact
            </NavLink>
          </li>
        </ul>
      </nav>
    </aside>
  );
};

export default SideMenu;
