import {
  Boxes,
  FileText,
  LayoutDashboard,
  LineChart,
  Mail,
  Package,
  Settings,
  Shield,
  ShoppingBag,
  Tags,
  UserPlus,
  Users,
} from "lucide-react";
import { useState } from "react";
import logo from "../assets/logo.png";

const Sidebar = ({ onCloseDrawer }) => {
  const [links, setLinks] = useState([
    { name: "Dashboard", icon: LayoutDashboard, active: true },
    { name: "Analitics", icon: LineChart, active: false },
    { name: "Reports", icon: FileText, active: false },
    {
      name: "Users",
      icon: Users,
      active: false,
      open: true,
      Children: [
        { name: "All Users", icon: Users },
        { name: "Add New", icon: UserPlus },
        { name: "Roles & Permissions", icon: Shield },
      ],
    },
    {
      name: "Products",
      icon: ShoppingBag,
      active: false,
      open: false,
      Children: [
        { name: "All Products", icon: Package },
        { name: "Categories", icon: Tags },
        { name: "Inventory", icon: Boxes },
      ],
    },
    { name: "Messages", icon: Mail, active: false, badge: 3 },
    { name: "Settings", icon: Settings, active: false },
  ]);
  const handleClick = (index) => {
    setLinks((prev) =>
      prev.map((link, i) => {
        if (i === index) {
          if (link.children) {
            return { ...link, open: !link.open };
          }
          return { ...link, active: true };
        }
        return link.children
          ? { ...link, active: false }
          : { ...link, active: false };
      }),
    );
  };
  return (
    <aside className="fixed left-4 top-4 h-[calc(100%-2rem)] bg-gray-900 overflow-hidden rounded-xl shadow-2xl w-72 z-20 lg:mt-0 mt-14">
      <div className="h-16 flex items-center px-6 border-b border-white/10">
        <div className="flex items-center gap-3">
          <img
            src={logo}
            alt="Logo"
            className="w-10 h-10 object-contain rounded-lg"
          />
          <h1 className="text-xl font-bold text-white">Percentage</h1>
        </div>
      </div>
      <nav className="p-4 h-[calc(100%-8rem)] overflow-y-auto">
        <ul className="space-y-1">
          {links.map((link, index) => (
            <li key={index}>
              <button
                onClick={() => handleClick(index)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 group ${
                  link.active
                    ? `bg-[#ece883]/20 text-[#ece883] border-1-2 border-[#ece883]`
                    : `text-gray-300 hover:bg-white/10`
                }`}
              >
                <span className="bg-[#ece883] text-gray-900 text-xs px-2 py-0.5 rounded-full font-semibold">
                  {link.name}
                </span>
              </button>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
};

export default Sidebar;
