import React from "react";
import { Outlet } from "react-router-dom";
import { Link } from "react-router-dom";

const Features = () => {
  return (
    <div>
      {/* Nav Section Starts */}
      <ul className="nav nav-underline mx-auto w-50 rounded shadow">
        <li className="nav-item mx-4">
          <Link className="nav-link text-dark" aria-current="page" to={'/features/basicversionai'}>
            BasicversionAi
          </Link>
        </li>
        <li className="nav-item">
          <Link className="nav-link text-dark" to={'/features/advancedai'}>
            AdvancedVersionAi
          </Link>
        </li>
        <li className="nav-item">
          <Link className="nav-link text-dark mx-4" to={'/features/permiumai'}>
            PermiumVersionAi
          </Link>
        </li>
      </ul>
      {/* Nav Section End */}
      <Outlet />
    </div>
  );
};

export default Features;
