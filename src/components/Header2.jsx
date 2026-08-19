import { useState } from "react";
import {
  FaBars,
  FaTimes,
  FaChevronDown,
  FaUserCircle,
  FaSignOutAlt,
} from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";

export default function Header() {
  const [mobileMenu, setMobileMenu] = useState(false);
  const [aboutOpen, setAboutOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [segmentsOpen, setSegmentsOpen] = useState(false);
  const [profileMenu, setProfileMenu] = useState(false);

  const navigate = useNavigate();

  // ==================================================
  // LOGIN CHECK
  // ==================================================

  const userId = localStorage.getItem("userId");
  const isLoggedIn = Boolean(userId);

  // ==================================================
  // CLOSE ALL MENUS
  // ==================================================

  const closeMenus = () => {
    setMobileMenu(false);
    setAboutOpen(false);
    setServicesOpen(false);
    setSegmentsOpen(false);
    setProfileMenu(false);
  };

  // ==================================================
  // LOGOUT
  // ==================================================

  const handleLogout = () => {
    localStorage.removeItem("userId");
    closeMenus();
    navigate("/");
  };

  // ==================================================
  // SERVICES
  // ==================================================

  const services = [
    "Labours",
    "Security Guards",
    "Industrial Security",
    "Placement Service",
    "Gunman",
    "Ex Servicemen",
    "Events Security Guards",
    "Bouncers",
    "Peons",
  ];

  // ==================================================
  // SEGMENTS
  // ==================================================

  const segments = [
    "Hotel Guests And Employees",
    "Retail Security Guards",
    "Office Building Security",
    "Mall Security",
    "Bank Security",
    "School Security",
    "Hospital Security",
    "Residential Security",
    "Apartment Security",
    "Warehouse Security",
    "Commercial Security",
    "Executive Security",
    "Special Events Security",
    "Patrol",
    "Armed Security",
    "Telecom Security",
  ];

  return (
    <header className="sticky top-0 z-50 border-b bg-white shadow-md">
      {/* ==================================================
          MAIN HEADER
      ================================================== */}

      <div className="mx-auto max-w-[1300px] px-4">
        <nav className="flex min-h-[80px] items-center justify-between">

          {/* ==================================================
              LOGO
          ================================================== */}

          <Link
            to="/"
            onClick={closeMenus}
            className="flex items-center"
          >
            <img
              src="/assets/logobharat.png"
              alt="Bharat Security & Manpower Services"
              className="h-20 w-auto object-contain"
            />
          </Link>

          {/* ==================================================
              DESKTOP MENU
          ================================================== */}

          <div className="hidden items-center gap-1 lg:flex">

            {/* HOME */}

            <Link
              to="/"
              onClick={closeMenus}
              className="px-4 py-2 font-semibold text-red-600 transition hover:text-red-700"
            >
              Home
            </Link>

            {/* ==================================================
                ABOUT US
            ================================================== */}

            <div className="group relative">
              <button
                type="button"
                className="flex items-center gap-2 px-4 py-2 font-semibold text-gray-800 transition hover:text-red-600"
              >
                About Us
                <FaChevronDown className="text-xs" />
              </button>

              <div className="invisible absolute left-0 top-full min-w-[250px] rounded-lg border bg-white opacity-0 shadow-xl transition-all duration-300 group-hover:visible group-hover:opacity-100">
                <Link
                  to="/company-profile"
                  onClick={closeMenus}
                  className="block px-5 py-3 transition hover:bg-red-50 hover:text-red-600"
                >
                  Company Profile
                </Link>

                <Link
                  to="/company-profile#mission-vision"
                  onClick={closeMenus}
                  className="block px-5 py-3 transition hover:bg-red-50 hover:text-red-600"
                >
                  Mission & Vision
                </Link>

                <Link
                  to="/company-profile#whyus"
                  onClick={closeMenus}
                  className="block px-5 py-3 transition hover:bg-red-50 hover:text-red-600"
                >
                  Why Us
                </Link>
              </div>
            </div>

            {/* ==================================================
                SERVICES
            ================================================== */}

            <div className="group relative">
              <button
                type="button"
                className="flex items-center gap-2 px-4 py-2 font-semibold text-gray-800 transition hover:text-red-600"
              >
                Services
                <FaChevronDown className="text-xs" />
              </button>

              <div className="invisible absolute left-0 top-full max-h-[500px] min-w-[280px] overflow-y-auto rounded-lg border bg-white opacity-0 shadow-xl transition-all duration-300 group-hover:visible group-hover:opacity-100">
                {services.map((item) => (
                  <Link
                    key={item}
                    to={`/${item.toLowerCase().replace(/\s+/g, "-")}`}
                    onClick={closeMenus}
                    className="block px-5 py-3 transition hover:bg-red-50 hover:text-red-600"
                  >
                    {item}
                  </Link>
                ))}
              </div>
            </div>

            {/* ==================================================
                SEGMENTS
            ================================================== */}

            <div className="group relative">
              <button
                type="button"
                className="flex items-center gap-2 px-4 py-2 font-semibold text-gray-800 transition hover:text-red-600"
              >
                Segments
                <FaChevronDown className="text-xs" />
              </button>

              <div className="invisible absolute left-0 top-full max-h-[550px] min-w-[320px] overflow-y-auto rounded-lg border bg-white opacity-0 shadow-xl transition-all duration-300 group-hover:visible group-hover:opacity-100">
                {segments.map((item) => (
                  <Link
                    key={item}
                    to={`/${item.toLowerCase().replace(/\s+/g, "-")}`}
                    onClick={closeMenus}
                    className="block px-5 py-3 transition hover:bg-red-50 hover:text-red-600"
                  >
                    {item}
                  </Link>
                ))}
              </div>
            </div>

            {/* TRAINING CENTER */}

            <Link
              to="/training-center"
              onClick={closeMenus}
              className="px-4 py-2 font-semibold text-gray-800 transition hover:text-red-600"
            >
              Training Center
            </Link>

            {/* GALLERY */}

            <Link
              to="/gallery"
              onClick={closeMenus}
              className="px-4 py-2 font-semibold text-gray-800 transition hover:text-red-600"
            >
              Gallery
            </Link>

            {/* ESTEEM CLIENTS */}

            <Link
              to="/apply-vacancy"
              onClick={closeMenus}
              className="px-4 py-2 font-semibold text-gray-800 transition hover:text-red-600"
            >
              Apply
            </Link>
             <Link
              to="/contact"
              onClick={closeMenus}
              className="px-4 py-2 font-semibold text-gray-800 transition hover:text-red-600"
            >
              Contact Us
            </Link>

            {/* ==================================================
                LOGIN / REGISTER
                SIMPLE LINK - NO BUTTON
            ================================================== */}

            {!isLoggedIn && (
              <Link
                to="/login"
                onClick={closeMenus}
                className="flex items-center gap-2 px-4 py-2 font-semibold text-gray-800 transition hover:text-red-600"
              >
                <FaUserCircle className="text-base" />
                Login / Register
              </Link>
            )}

            {/* ==================================================
                PROFILE
            ================================================== */}

            {isLoggedIn && (
              <div
                className="group relative"
                onMouseLeave={() => setProfileMenu(false)}
              >
                <button
                  type="button"
                  onClick={() => setProfileMenu(!profileMenu)}
                  className="flex items-center gap-2 px-4 py-2 font-semibold text-gray-800 transition hover:text-red-600"
                >
                  <FaUserCircle className="text-lg" />

                  <span>Profile</span>

                  <FaChevronDown
                    className={`text-xs transition-transform ${
                      profileMenu ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {/* PROFILE DROPDOWN */}

                {profileMenu && (
                  <div className="absolute right-0 top-full z-50 w-64 overflow-hidden rounded-lg border border-gray-200 bg-white shadow-xl">

                    {/* MY PROFILE */}

                    <Link
                      to="/profile"
                      state={{ userId }}
                      onClick={closeMenus}
                      className="flex items-center gap-3 border-b border-gray-100 px-4 py-3 text-sm font-semibold text-gray-700 transition hover:bg-red-50 hover:text-red-600"
                    >
                      <FaUserCircle className="text-red-600" />
                      My Profile
                    </Link>

                    {/* VIEW DOCUMENTS */}

                    <Link
                      to="/user-Profile"
                      state={{ userId }}
                      onClick={closeMenus}
                      className="flex items-center gap-3 border-b border-gray-100 px-4 py-3 text-sm font-semibold text-gray-700 transition hover:bg-red-50 hover:text-red-600"
                    >
                      <span className="text-red-600">🎓</span>
                      View Documents
                    </Link>

                    {/* DOWNLOAD APPLICATION */}

                    <Link
                      to="/download-application"
                      state={{ userId }}
                      onClick={closeMenus}
                      className="flex items-center justify-between border-b border-gray-100 px-4 py-3 text-sm font-semibold text-gray-700 transition hover:bg-red-50 hover:text-red-600"
                    >
                      <span>📄 Download / Print Application</span>
                      <span>→</span>
                    </Link>

                    {/* LOGOUT */}

                    <button
                      type="button"
                      onClick={handleLogout}
                      className="flex w-full items-center gap-3 px-4 py-3 text-left text-sm font-semibold text-red-600 transition hover:bg-red-50"
                    >
                      <FaSignOutAlt />
                      Logout
                    </button>
                  </div>
                )}
              </div>
            )}

            {/* ==================================================
                CONTACT
                SIMPLE LINK - NO BUTTON
            ================================================== */}

           
          </div>

          {/* ==================================================
              MOBILE BUTTON
          ================================================== */}

          <button
            type="button"
            onClick={() => {
              setMobileMenu(!mobileMenu);
              setAboutOpen(false);
              setServicesOpen(false);
              setSegmentsOpen(false);
              setProfileMenu(false);
            }}
            className="text-2xl text-gray-700 lg:hidden"
            aria-label="Toggle menu"
          >
            {mobileMenu ? <FaTimes /> : <FaBars />}
          </button>
        </nav>
      </div>

      {/* ==================================================
          MOBILE MENU
      ================================================== */}

      {mobileMenu && (
        <div className="border-t bg-white shadow-lg lg:hidden">
          <div className="space-y-2 px-4 py-3">

            {/* HOME */}

            <Link
              to="/"
              onClick={closeMenus}
              className="block border-b py-3 font-semibold text-red-600"
            >
              Home
            </Link>

            {/* ==================================================
                ABOUT
            ================================================== */}

            <div>
              <button
                type="button"
                onClick={() => setAboutOpen(!aboutOpen)}
                className="flex w-full items-center justify-between border-b py-3 font-semibold"
              >
                About Us

                <FaChevronDown
                  className={`transition-transform ${
                    aboutOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {aboutOpen && (
                <div className="rounded-b-lg bg-gray-50 pl-4">
                  <Link
                    to="/company-profile"
                    onClick={closeMenus}
                    className="block border-b py-3 text-sm hover:text-red-600"
                  >
                    Company Profile
                  </Link>

                  <Link
                    to="/company-profile#mission-vision"
                    onClick={closeMenus}
                    className="block border-b py-3 text-sm hover:text-red-600"
                  >
                    Mission & Vision
                  </Link>

                  <Link
                    to="/company-profile#whyus"
                    onClick={closeMenus}
                    className="block py-3 text-sm hover:text-red-600"
                  >
                    Why Us
                  </Link>
                </div>
              )}
            </div>

            {/* ==================================================
                SERVICES
            ================================================== */}

            <div>
              <button
                type="button"
                onClick={() => setServicesOpen(!servicesOpen)}
                className="flex w-full items-center justify-between border-b py-3 font-semibold"
              >
                Services

                <FaChevronDown
                  className={`transition-transform ${
                    servicesOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {servicesOpen && (
                <div className="max-h-72 overflow-y-auto rounded-b-lg bg-gray-50 pl-4">
                  {services.map((item) => (
                    <Link
                      key={item}
                      to={`/${item.toLowerCase().replace(/\s+/g, "-")}`}
                      onClick={closeMenus}
                      className="block border-b py-3 text-sm hover:text-red-600"
                    >
                      {item}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* ==================================================
                SEGMENTS
            ================================================== */}

            <div>
              <button
                type="button"
                onClick={() => setSegmentsOpen(!segmentsOpen)}
                className="flex w-full items-center justify-between border-b py-3 font-semibold"
              >
                Segments

                <FaChevronDown
                  className={`transition-transform ${
                    segmentsOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {segmentsOpen && (
                <div className="max-h-72 overflow-y-auto rounded-b-lg bg-gray-50 pl-4">
                  {segments.map((item) => (
                    <Link
                      key={item}
                      to={`/${item.toLowerCase().replace(/\s+/g, "-")}`}
                      onClick={closeMenus}
                      className="block border-b py-3 text-sm hover:text-red-600"
                    >
                      {item}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* TRAINING CENTER */}

            <Link
              to="/training-center"
              onClick={closeMenus}
              className="block border-b py-3 font-semibold text-gray-800 hover:text-red-600"
            >
              Training Center
            </Link>

            {/* GALLERY */}

            <Link
              to="/gallery"
              onClick={closeMenus}
              className="block border-b py-3 font-semibold text-gray-800 hover:text-red-600"
            >
              Gallery
            </Link>

            {/* ESTEEM CLIENTS */}

            <Link
              to="/esteem-clients"
              onClick={closeMenus}
              className="block border-b py-3 font-semibold text-gray-800 hover:text-red-600"
            >
              Esteem Clients
            </Link>
            

            {/* ==================================================
                MOBILE LOGIN / REGISTER
                SIMPLE LINK - NO BUTTON
            ================================================== */}

            {!isLoggedIn && (
              <Link
                to="/login"
                onClick={closeMenus}
                className="flex items-center gap-2 border-b py-3 font-semibold text-gray-800 hover:text-red-600"
              >
                <FaUserCircle />
                Login / Register
              </Link>
            )}

            {/* ==================================================
                MOBILE PROFILE
            ================================================== */}

            {isLoggedIn && (
              <div className="border-t border-gray-200">
                <button
                  type="button"
                  onClick={() => setProfileMenu(!profileMenu)}
                  className="flex w-full items-center justify-between py-4 font-semibold"
                >
                  <span className="flex items-center gap-2">
                    <FaUserCircle />
                    Profile
                  </span>

                  <FaChevronDown
                    className={`transition-transform ${
                      profileMenu ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {profileMenu && (
                  <div className="rounded-lg bg-gray-50">

                    {/* MY PROFILE */}

                    <Link
                      to="/profile"
                      state={{ userId }}
                      onClick={closeMenus}
                      className="flex items-center gap-3 border-t border-gray-200 px-5 py-3 text-sm font-semibold text-gray-700 hover:bg-red-50 hover:text-red-600"
                    >
                      <FaUserCircle className="text-red-600" />
                      My Profile
                    </Link>

                    {/* VIEW DOCUMENTS */}

                    <Link
                      to="/user-Profile"
                      state={{ userId }}
                      onClick={closeMenus}
                      className="flex items-center gap-3 border-t border-gray-200 px-5 py-3 text-sm font-semibold text-gray-700 hover:bg-red-50 hover:text-red-600"
                    >
                      <span className="text-red-600">🎓</span>
                      View Documents
                    </Link>

                    {/* DOWNLOAD */}

                    <Link
                      to="/download-application"
                      state={{ userId }}
                      onClick={closeMenus}
                      className="flex items-center justify-between border-t border-gray-200 px-5 py-3 text-sm font-semibold text-gray-700 hover:bg-red-50 hover:text-red-600"
                    >
                      <span>📄 Download / Print Application</span>
                      <span>→</span>
                    </Link>

                    {/* LOGOUT */}

                    <button
                      type="button"
                      onClick={handleLogout}
                      className="flex w-full items-center gap-3 border-t border-gray-200 px-5 py-3 text-left text-sm font-semibold text-red-600 hover:bg-red-50"
                    >
                      <FaSignOutAlt />
                      Logout
                    </button>
                  </div>
                )}
              </div>
            )}

            {/* ==================================================
                MOBILE CONTACT
                SIMPLE LINK - NO BUTTON
            ================================================== */}

          
          </div>
        </div>
      )}
    </header>
  );
}