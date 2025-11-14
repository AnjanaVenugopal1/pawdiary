
import { Link, useLocation } from "react-router-dom";
import { FaPaw } from "react-icons/fa";

function Navbar() {
  const { pathname } = useLocation();

  const linkStyle = (path) =>
    `px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
      pathname === path
        ? "bg-pink-700 text-white shadow-md" 
        : "bg-pink-100 text-accent hover:bg-accent hover:text-white" 
    }`;

  return (
    <nav className="flex justify-between items-center px-6 py-4 bg-white shadow-md sticky top-0 z-50">
      <div className="flex items-center gap-2 text-pink-700 font-semibold text-xl">
        <FaPaw className="text-2xl" />
        <h2>PawDiary</h2>
      </div>

      <div className="flex gap-3">
        <Link to="/" className={linkStyle("/")}>
          Home
        </Link>
        <Link to="/add" className={linkStyle("/add")}>
          Add Pet
        </Link>
        <Link to="/diet" className={linkStyle("/diet")}>
         Diet Chart
        </Link>
       

      </div>
    </nav>
  );
}

export default Navbar;
