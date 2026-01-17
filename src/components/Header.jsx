import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import { 
  FaShoppingCart, FaUser, FaBars, FaTimes, 
  FaBoxOpen, FaHeart, FaCog, FaSignOutAlt, FaHome 
} from "react-icons/fa";
import { AiOutlineSearch } from "react-icons/ai";

const Header = () => {
  const [search, setSearch] = useState("");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleSearch = (e) => {
    e.preventDefault();
    if (search.trim()) {
      console.log("Searching:", search);
      setSearch("");
      setSidebarOpen(false);
    }
  };

  const closeSidebar = () => setSidebarOpen(false);

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20 gap-4">
          
          {/* Mobile Hamburger */}
          <button
            className="md:hidden text-2xl text-gray-600 hover:text-blue-600 transition"
            onClick={() => setSidebarOpen(true)}
          >
            <FaBars />
          </button>

          {/* Logo */}
          <NavLink to="/" className="text-xl sm:text-2xl font-bold text-blue-600 flex-shrink-0">
            BuyNest
          </NavLink>

          {/* Desktop Search */}
          <form onSubmit={handleSearch} className="hidden md:flex flex-grow max-w-2xl">
            <div className="flex w-full items-center bg-gray-50 border border-gray-300 rounded-full overflow-hidden focus-within:ring-2 focus-within:ring-blue-500/20 focus-within:border-blue-500 transition-all">
              <div className="pl-4 text-gray-400">
                <AiOutlineSearch className="text-xl" />
              </div>
              <input
                type="text"
                value={search}
                placeholder="Search products..."
                onChange={(e) => setSearch(e.target.value)}
                className="w-full bg-transparent px-3 py-2.5 text-sm outline-none"
              />
              <button type="submit" className="bg-blue-600 text-white px-6 py-2.5 font-semibold hover:bg-blue-700 transition-colors">
                Search
              </button>
            </div>
          </form>

          <nav className="flex items-center gap-2 sm:gap-6">
            <NavLink to="/login" className="hidden sm:flex items-center gap-2 text-gray-700 hover:text-blue-600">
              <FaUser className="text-xl" />
              <span className="hidden lg:block font-medium">Account</span>
            </NavLink>

            <NavLink to="/cart" className="relative flex items-center gap-2 text-gray-700 hover:text-blue-600">
              <div className="relative">
                <FaShoppingCart className="text-xl" />
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                  2
                </span>
              </div>
              <span className="hidden lg:block font-medium">Cart</span>
            </NavLink>
          </nav>
        </div>

        {/* Mobile Search Row */}
        <div className="md:hidden pb-3">
          <form onSubmit={handleSearch} className="flex items-center bg-gray-100 rounded-full overflow-hidden px-1 border border-gray-200">
            <AiOutlineSearch className="ml-3 text-gray-400" />
            <input
              type="text"
              value={search}
              placeholder="Search products..."
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-transparent pl-2 pr-4 py-2 text-sm outline-none"
            />
          </form>
        </div>
      </div>
      <div
        className={`fixed inset-y-0 left-0 w-[300px] bg-white shadow-2xl z-[60] transform transition-transform duration-300 ease-in-out ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        
        <div className="bg-blue-600 p-6 text-white">
          <div className="flex justify-between items-start mb-4">
            <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center border border-white/30">
              <FaUser className="text-xl" />
            </div>
            <button onClick={closeSidebar} className="text-white text-2xl hover:rotate-90 transition-transform">
              <FaTimes />
            </button>
          </div>
          <div className="space-y-1">
            <h2 className="text-lg font-bold">Hello, Sign In</h2>
            <p className="text-xs text-blue-100 flex items-center gap-1">
              Your Account & Orders <FaBoxOpen className="inline" />
            </p>
          </div>
        </div>
        <div className="flex flex-col h-full overflow-y-auto pb-20">

          <div className="p-4 border-b border-gray-100">
            <SidebarLink icon={<FaHome />} label="Home" to="/" onClick={closeSidebar} />
            <SidebarLink icon={<FaBoxOpen />} label="My Orders" to="/orders" onClick={closeSidebar} />
            <SidebarLink icon={<FaHeart />} label="Wishlist" to="/wishlist" onClick={closeSidebar} />
          </div>

          {/* Section 2: Account Settings */}
          <div className="p-4 border-b border-gray-100">
            <h3 className="text-[11px] font-bold text-gray-400 uppercase tracking-widest px-3 mb-2">Account Settings</h3>
            <SidebarLink icon={<FaUser />} label="Profile Details" to="/profile" onClick={closeSidebar} />
            <SidebarLink icon={<FaCog />} label="Settings" to="/settings" onClick={closeSidebar} />
          </div>

          {/* Section 3: Auth */}
          <div className="p-4">
            <button 
              onClick={closeSidebar}
              className="w-full flex items-center gap-4 px-3 py-3 text-red-600 font-bold hover:bg-red-50 rounded-lg transition"
            >
              <FaSignOutAlt /> Logout
            </button>
          </div>
        </div>
      </div>
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50"
          onClick={closeSidebar}
        ></div>
      )}
    </header>
  );
};

const SidebarLink = ({ icon, label, to, onClick }) => (
  <NavLink
    to={to}
    onClick={onClick}
    className={({ isActive }) =>
      `flex items-center gap-4 px-3 py-3 rounded-lg transition ${
        isActive ? "bg-blue-50 text-blue-600" : "text-gray-700 hover:bg-gray-50"
      }`
    }
  >
    <span className="text-lg">{icon}</span>
    <span className="font-medium text-sm">{label}</span>
  </NavLink>
);

export default Header;