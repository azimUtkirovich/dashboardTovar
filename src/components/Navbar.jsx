import { Menu, Search } from "lucide-react";
import { useState } from "react";

const Navbar = ({ isDark, onToggleDrawer, onToggleTheme }) => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-20 bg-white/80 dark:bg-backgroundDark/80 backdrop-blur-lg">
      <div className="px-4 sm:px-6 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              onClick={onToggleDrawer}
              className="lg:hidden p-2 rounded-lg dark:hover:bg-white/10 transition-colors"
            >
              <Menu className="w-5 h-5 text-gray-700 dark:text-gray-300" />
            </button>
            <div className="hidden sm:block">
              <h2 className="text-3xl font-semibold text-gray-800 dark:text-white">
                Dashboard Товары
              </h2>
              <p className="text-lg text-gray-500 dark:text-gray-400">
                Реестр Приход/Расход
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <div className="hidden md:flex items-center bg-gray-100 dark:bg-white/10 rounded-lg px-3 py-2 min-w-64">
              <Search className="w-4 h-4 text-gray-500 dark:text-gray-400" />
              <input
                type="text"
                placeholder="Search..."
                className="ml-2 bg-transparent outline-none text-sm text-gray-700 dark:text-gray-300 placeholder:text-gray-400 w-full"
              />
            </div>
            <button className="md:hidden p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-white/10 transition-colors">
              <Search />
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
