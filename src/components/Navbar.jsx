// src/components/Navbar.jsx
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <div className="navbar bg-base-200 p-4">
      <Link to="/" className="btn btn-ghost normal-case text-xl">
        Home
      </Link>
      <Link to="/noncrm" className="btn btn-ghost">
        NonCrm
      </Link>
    </div>
  );
};

export default Navbar;
