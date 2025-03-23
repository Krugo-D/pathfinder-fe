import {
  ChartPieIcon,
  ChatBubbleLeftRightIcon,
  Cog6ToothIcon,
  HomeIcon,
  KeyIcon,
  UserIcon,
} from "@heroicons/react/24/outline";
import { Link, useLocation } from "react-router-dom";

const Sidebar = () => {
  const location = useLocation();

  const navigation = [
    { name: "Dashboard", href: "/dashboard", icon: HomeIcon },
    { name: "API Keys", href: "/api-keys", icon: KeyIcon },
    { name: "Usage Stats", href: "/usage", icon: ChartPieIcon },
    { name: "Chat", href: "/chat", icon: ChatBubbleLeftRightIcon },
    { name: "Profile", href: "/profile", icon: UserIcon },
    { name: "Settings", href: "/settings", icon: Cog6ToothIcon },
  ];

  return (
    <div className="h-full flex flex-col bg-gray-800 text-white w-64 fixed inset-y-0 left-0">
      <div className="flex items-center h-16 px-4 bg-gray-900">
        <Link to="/dashboard" className="text-xl font-bold text-white">
          Pathfinder
        </Link>
      </div>
      <div className="flex-1 flex flex-col overflow-y-auto">
        <nav className="flex-1 px-2 py-4 space-y-1">
          {navigation.map((item) => {
            const isActive = location.pathname === item.href;

            return (
              <Link
                key={item.name}
                to={item.href}
                className={`
                  group flex items-center px-2 py-2 text-sm font-medium rounded-md
                  ${
                    isActive
                      ? "bg-gray-900 text-white"
                      : "text-gray-300 hover:bg-gray-700 hover:text-white"
                  }
                `}>
                <item.icon
                  className={`
                    mr-3 h-6 w-6 
                    ${
                      isActive
                        ? "text-white"
                        : "text-gray-400 group-hover:text-gray-300"
                    }
                  `}
                  aria-hidden="true"
                />
                {item.name}
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="p-4 bg-gray-700">
        <div className="flex items-center">
          <div className="text-sm">
            <p className="font-medium text-white">Current Plan</p>
            <p className="text-gray-300">Pro Tier</p>
          </div>
          <Link
            to="/billing"
            className="ml-auto text-xs text-gray-300 hover:text-white underline">
            Manage
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
