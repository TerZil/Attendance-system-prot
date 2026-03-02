import { ClipboardList } from "lucide-react";
import { Link, useLocation } from "react-router";

export function Header() {
  const location = useLocation();
  
  return (
    <header className="sticky top-0 z-50 w-full border-b border-green-200 bg-gradient-to-r from-green-600 via-green-500 to-green-600 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-4 md:py-5">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <Link to="/" className="flex items-center gap-3 hover:opacity-90 transition-opacity">
            <div className="size-10 md:size-12 bg-white rounded-lg flex items-center justify-center shadow-md">
              <ClipboardList className="size-6 md:size-7 text-green-600" />
            </div>
            <div>
              <h1 className="text-2xl md:text-3xl text-white">
                Wonderzyme
              </h1>
              <p className="text-green-100 text-sm md:text-base">
                Attendance Management
              </p>
            </div>
          </Link>
          
          <div className="flex items-center gap-4">
            {/* Navigation */}
            <nav className="flex gap-2">
              <Link
                to="/"
                className={`px-4 py-2 rounded-lg text-sm md:text-base transition-all ${
                  location.pathname === "/"
                    ? "bg-white text-green-700 font-medium shadow-md"
                    : "bg-white/20 text-white hover:bg-white/30"
                }`}
              >
                Entry
              </Link>
              <Link
                to="/records"
                className={`px-4 py-2 rounded-lg text-sm md:text-base transition-all ${
                  location.pathname === "/records"
                    ? "bg-white text-green-700 font-medium shadow-md"
                    : "bg-white/20 text-white hover:bg-white/30"
                }`}
              >
                Records
              </Link>
              <Link
                to="/summary"
                className={`px-4 py-2 rounded-lg text-sm md:text-base transition-all ${
                  location.pathname === "/summary"
                    ? "bg-white text-green-700 font-medium shadow-md"
                    : "bg-white/20 text-white hover:bg-white/30"
                }`}
              >
                Summary
              </Link>
            </nav>
            
            {/* Date Display */}
            <div className="hidden lg:flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-lg">
              <div className="size-2 bg-yellow-300 rounded-full animate-pulse"></div>
              <span className="text-white text-sm">
                {new Date().toLocaleDateString("en-US", {
                  weekday: "long",
                  month: "short",
                  day: "numeric",
                  year: "numeric",
                })}
              </span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}