import { NavLink } from "react-router-dom";
import { Menu, MenuButton, MenuItems, MenuItem } from "@headlessui/react";

export const Navigation = () => {
  const linkClass =
    "block w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-100";

  return (
      <div className="flex w-full justify-between">
        {/* Logo */}
        <p className="font-bold text-2xl parisienne-regular">happyClean</p>

        {/* Desktop menu */}
        <ul className="hidden sm:flex gap-4 quicksand-font text-md font-medium">
          <li className="hover:underline hover:font-semibold"><NavLink to="/">Hem</NavLink></li>
          <li className="hover:underline hover:font-semibold"><NavLink to="/create-cleaning-routine">Städrutin</NavLink></li>
          <li className="hover:underline hover:font-semibold"><NavLink to="/cleaning-game">Städspelet</NavLink></li>
          <li className="hover:underline hover:font-semibold"><NavLink to="/household-tips">Husmorstips</NavLink></li>
        </ul>

        {/* Mobile hamburger menu */}
        <div className="sm:hidden flex items-center">
          <Menu as="div" className="relative inline-block text-left">
            <MenuButton className="flex items-center justify-center">

              {/* Hamburger icon */}
              <svg
                className="h-6 w-6"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </MenuButton>

            <MenuItems className="
              absolute right-0 mt-2 w-48 origin-top-right
              bg-white border border-gray-200
              rounded-md shadow-lg focus:outline-none
            ">
              <MenuItem>
                {({ active }) => (
                  <NavLink to="/" className={`${linkClass} ${active && "bg-gray-100"}`}>
                    Hem
                  </NavLink>
                )}
              </MenuItem>

              <MenuItem>
                {({ active }) => (
                  <NavLink to="/create-cleaning-routine" className={`${linkClass} ${active && "bg-gray-100"}`}>
                    Städrutin
                  </NavLink>
                )}
              </MenuItem>

              <MenuItem>
                {({ active }) => (
                  <NavLink to="/cleaning-game" className={`${linkClass} ${active && "bg-gray-100"}`}>
                    Städspelet
                  </NavLink>
                )}
              </MenuItem>

              <MenuItem>
                {({ active }) => (
                  <NavLink to="/household-tips" className={`${linkClass} ${active && "bg-gray-100"}`}>
                    Husmorstips
                  </NavLink>
                )}
              </MenuItem>
            </MenuItems>
          </Menu>
        </div>
      </div>
  );
};
