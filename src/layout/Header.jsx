import { NavLink } from "react-router";
import { CiSearch } from "react-icons/ci";
const Header = () => {
  return (
    <div className="flex flex-wrap justify-between items-center gap-y-3 py-4 px-4 sm:py-5 sm:px-7 bg-[#0F1117]">
      <div className="order-1 flex items-center gap-2">
        <div className="w-1.5 h-7 rounded-2xl bg-[#F5C518]"></div>
        <p className="font-semibold text-lg sm:text-xl text-white">Movie Explorer</p>
      </div>
      <div className="order-3 sm:order-2 w-full sm:w-auto flex items-center justify-center gap-6 text-sm sm:text-base text-[#A0A6B5]">
        <NavLink
          to={"/"}
          className={({ isActive }) =>
            isActive ? "text-[#F5C518]" : "text-[#A0A6B5]"
          }
        >
          Home
        </NavLink>
        <NavLink
          to={"/movies"}
          className={({ isActive }) =>
            isActive ? "text-[#F5C518]" : "text-[#A0A6B5]"
          }
        >
          Movies
        </NavLink>
        <NavLink
          to={"/favourites"}
          className={({ isActive }) =>
            isActive ? "text-[#F5C518]" : "text-[#A0A6B5]"
          }
        >
          Favourites
        </NavLink>
      </div>
      <div className="order-2 sm:order-3">
        <CiSearch color="white" size={25} />
      </div>
    </div>
  );
};

export default Header;
