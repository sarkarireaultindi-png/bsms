import {
  FaShieldAlt,
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaArrowRight,
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaYoutube,
} from "react-icons/fa";

import { Link } from "react-router-dom";

export default function Footer() {
  // =========================================================
  // SERVICES
  // =========================================================

  const services = [
  {
    name: "Security Guard",
    link: "/security-guards",
  },
  {
    name: "Security Supervisor",
    link: "/security-supervisor",
  },
  {
    name: "Field Officer",
    link: "/field-officer",
  },
];

  // =========================================================
  // SECURITY SEGMENTS
  // =========================================================

  const segments = [
    {
      name: "Hotel Guests & Employees",
      link: "/hotel-guests-and-employees",
    },
    {
      name: "Retail Security Guards",
      link: "/retail-security-guards",
    },
    {
      name: "Office Building Security",
      link: "/office-building-security",
    },
    {
      name: "Mall Security",
      link: "/mall-security",
    },
    {
      name: "Bank Security",
      link: "/bank-security",
    },
    {
      name: "School Security",
      link: "/school-security",
    },
    {
      name: "Hospital Security",
      link: "/hospital-security",
    },
    {
      name: "Residential Security",
      link: "/residential-security",
    },
  ];

  // =========================================================
  // QUICK LINKS
  // =========================================================

  const quickLinks = [
    ["Home", "/"],
    ["Company Profile", "/company-profile"],
    ["Mission & Vision", "/company-profile#mission-vision"],
    ["Why Us", "/company-profile#whyus"],
    ["Training Center", "/training-center"],
    ["Gallery", "/gallery"],
    ["Esteem Clients", "/esteem-clients"],
    ["Contact Us", "/contact"],
  ];

  return (
    <footer className="bg-[#111827] text-white">

      {/* =========================================================
          TOP CTA
      ========================================================= */}

      <div className="border-b border-white/10 bg-red-600">
        <div className="mx-auto flex max-w-[1300px] flex-col gap-6 px-4 py-8 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">

          <div>
            <h2 className="text-2xl font-extrabold sm:text-3xl">
              Need Professional Security Services?
            </h2>

            <p className="mt-2 text-sm text-red-100 sm:text-base">
              Get reliable security and manpower solutions for your
              organization across India.
            </p>
          </div>

          <Link
            to="/contact"
            className="inline-flex w-fit items-center gap-2 rounded-lg bg-white px-6 py-3 font-bold text-red-600 shadow-md transition hover:bg-gray-100"
          >
            Contact Us
            <FaArrowRight className="text-sm" />
          </Link>

        </div>
      </div>

      {/* =========================================================
          MAIN FOOTER
      ========================================================= */}

      <div className="mx-auto max-w-[1300px] px-4 py-12 sm:px-6 md:py-14 lg:px-8">

        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">

          {/* =====================================================
              COMPANY
          ===================================================== */}

          <div>

            <Link
              to="/"
              className="inline-flex items-center"
            >
              <img
                src="/assets/logobharat.png"
                alt="Bharat Security & Manpower Services"
                className="h-20 w-auto object-contain"
              />
            </Link>

            <p className="mt-5 text-sm leading-7 text-gray-400">
              Bharat Security Services is a professional security and
              manpower service provider offering reliable security,
              industrial protection, placement and personnel solutions
              across India.
            </p>

            {/* ISO */}

            <div className="mt-6 flex items-center gap-3">

              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-red-600 text-white">
                <FaShieldAlt />
              </div>

              <div>
                <p className="text-sm font-bold text-white">
                  ISO Certified
                </p>

                <p className="text-xs text-gray-400">
                  Professional Security Services
                </p>
              </div>

            </div>

          </div>

          {/* =====================================================
              QUICK LINKS
          ===================================================== */}

          <div>

            <h3 className="relative inline-block text-lg font-bold">
              Quick Links

              <span className="absolute -bottom-2 left-0 h-[2px] w-10 bg-red-600"></span>
            </h3>

            <ul className="mt-7 space-y-3">

              {quickLinks.map(([name, link]) => (
                <li key={name}>

                  <Link
                    to={link}
                    className="group flex items-center gap-2 text-sm text-gray-400 transition hover:text-red-500"
                  >
                    <FaArrowRight className="text-[9px] text-red-600 transition group-hover:translate-x-1" />

                    {name}
                  </Link>

                </li>
              ))}

            </ul>

          </div>

          {/* =====================================================
              SERVICES
          ===================================================== */}

          <div>

            <h3 className="relative inline-block text-lg font-bold">
              Our Services

              <span className="absolute -bottom-2 left-0 h-[2px] w-10 bg-red-600"></span>
            </h3>

            <ul className="mt-7 space-y-3">

              {services.map((service) => (
                <li key={service.name}>

                  <Link
                    to={service.link}
                    className="group flex items-center gap-2 text-sm text-gray-400 transition hover:text-red-500"
                  >
                    <FaArrowRight className="text-[9px] text-red-600 transition group-hover:translate-x-1" />

                    {service.name}
                  </Link>

                </li>
              ))}

            </ul>

          </div>

          {/* =====================================================
              CONTACT
          ===================================================== */}

          <div>

            <h3 className="relative inline-block text-lg font-bold">
              Contact Us

              <span className="absolute -bottom-2 left-0 h-[2px] w-10 bg-red-600"></span>
            </h3>

            <div className="mt-7 space-y-5">

              {/* PHONE */}

              <div className="flex gap-4">

                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-red-600/10 text-red-500">
                  <FaPhoneAlt />
                </div>

                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">
                    Phone
                  </p>

                  <a
                    href="tel:+919XXXXXXXXX"
                    className="mt-1 block text-sm font-semibold text-gray-300 transition hover:text-red-500"
                  >
                    +91 XXXXXXXXXX
                  </a>
                </div>

              </div>

              {/* EMAIL */}

              <div className="flex gap-4">

                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-red-600/10 text-red-500">
                  <FaEnvelope />
                </div>

                <div className="min-w-0">
                  <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">
                    Email
                  </p>

                  <a
                    href="mailto:info@bharatsecurityindian.com"
                    className="mt-1 block break-all text-sm font-semibold text-gray-300 transition hover:text-red-500"
                  >
                    info@bharatsecurityindian.com
                  </a>
                </div>

              </div>

              {/* ADDRESS */}

              <div className="flex gap-4">

                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-red-600/10 text-red-500">
                  <FaMapMarkerAlt />
                </div>

                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">
                    Location
                  </p>

                  <p className="mt-1 text-sm leading-6 text-gray-300">
                    India
                  </p>
                </div>

              </div>

            </div>

            {/* =====================================================
                SOCIAL MEDIA
            ===================================================== */}

            <div className="mt-7">

              <p className="mb-3 text-sm font-bold text-white">
                Follow Us
              </p>

              <div className="flex gap-2">

                <a
                  href="#"
                  aria-label="Facebook"
                  className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/10 text-gray-300 transition hover:bg-red-600 hover:text-white"
                >
                  <FaFacebookF />
                </a>

                <a
                  href="#"
                  aria-label="Instagram"
                  className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/10 text-gray-300 transition hover:bg-red-600 hover:text-white"
                >
                  <FaInstagram />
                </a>

                <a
                  href="#"
                  aria-label="LinkedIn"
                  className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/10 text-gray-300 transition hover:bg-red-600 hover:text-white"
                >
                  <FaLinkedinIn />
                </a>

                <a
                  href="#"
                  aria-label="YouTube"
                  className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/10 text-gray-300 transition hover:bg-red-600 hover:text-white"
                >
                  <FaYoutube />
                </a>

              </div>

            </div>

          </div>

        </div>

        {/* =========================================================
            SECURITY SEGMENTS
        ========================================================= */}

        <div className="mt-12 border-t border-white/10 pt-10">

          <h3 className="text-lg font-bold">
            Security Segments
          </h3>

          <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">

            {segments.map((segment) => (

              <Link
                key={segment.name}
                to={segment.link}
                className="text-sm text-gray-400 transition hover:text-red-500"
              >
                {segment.name}
              </Link>

            ))}

          </div>

        </div>

      </div>

      {/* =========================================================
          BOTTOM BAR
      ========================================================= */}

      <div className="border-t border-white/10 bg-[#0b1120]">

        <div className="mx-auto flex max-w-[1300px] flex-col gap-4 px-4 py-5 text-center sm:px-6 md:flex-row md:items-center md:justify-between md:text-left lg:px-8">

          <p className="text-xs text-gray-500 sm:text-sm">
            © {new Date().getFullYear()} Bharat Security & Manpower Services.
            All Rights Reserved.
          </p>

          <div className="flex flex-wrap justify-center gap-4 text-xs sm:gap-5 sm:text-sm md:justify-end">

            <Link
              to="/privacy-policy"
              className="text-gray-500 transition hover:text-red-500"
            >
              Privacy Policy
            </Link>

            <Link
              to="/terms-and-conditions"
              className="text-gray-500 transition hover:text-red-500"
            >
              Terms & Conditions
            </Link>

            <Link
              to="/contact"
              className="text-gray-500 transition hover:text-red-500"
            >
              Contact
            </Link>

          </div>

        </div>

      </div>

    </footer>
  );
}