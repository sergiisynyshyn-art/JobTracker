import { Link, useLocation } from "react-router-dom";
import { useState } from "react";

interface NavItem {
  label: string;
  path: string;
  icon: string;
}

const navItems: NavItem[] = [
  { label: "Dashboard", path: "/", icon: "📊" },
  { label: "Mis trabajos", path: "/jobs", icon: "💼" },
  { label: "Añadir trabajo", path: "/add-job", icon: "➕" },
  { label: "Configuración", path: "/settings", icon: "⚙️" },
];

export default function Sidebar() {
  const location = useLocation();
  const [isExpanded, setIsExpanded] = useState(true);

  const isActive = (path: string) => location.pathname === path;

  return (
    <div
      className={`${
        isExpanded ? "w-64" : "w-20"
      } bg-white border-r border-neutral-200 shadow-soft transition-all duration-300 ease-in-out flex flex-col`}
    >
      {/* Botón Toggle */}
      <div className="p-4 flex justify-end">
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="p-2 rounded-lg hover:bg-primary-50 transition-colors duration-200 text-primary-600"
        >
          {isExpanded ? "←" : "→"}
        </button>
      </div>

      {/* Navigation Items */}
      <nav className="flex-1 px-3 space-y-2">
        {navItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-300 group ${
              isActive(item.path)
                ? "bg-primary-500 text-white shadow-soft"
                : "text-neutral-600 hover:bg-primary-50 hover:text-primary-600"
            }`}
          >
            <span className="text-xl">{item.icon}</span>
            {isExpanded && (
              <span className="font-medium whitespace-nowrap">{item.label}</span>
            )}
          </Link>
        ))}
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-neutral-200">
        {isExpanded && (
          <p className="text-xs text-neutral-500 text-center">
            JobTracker v1.0
          </p>
        )}
      </div>
    </div>
  );
}
