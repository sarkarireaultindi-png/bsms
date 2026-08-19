import {
  FaShieldAlt,
  FaUserShield,
  FaIndustry,
  FaBriefcase,
  FaUsers,
  FaCheckCircle,
  FaArrowRight,
  FaPhoneAlt,
  FaBuilding,
  FaMapMarkerAlt,
} from "react-icons/fa";

import { Link } from "react-router-dom";

// ============================================================
// SERVICES
// ============================================================

const services = [
  {
    title: "Security Guard",
    description:
      "Professional security management designed to protect industrial facilities, assets, employees and operations.",
    image:
      "/assets/portrait-male-security-guard-with-radio-station-camera-screens_23-2150368714.avif",
    icon: <FaIndustry />,
    link: "/industrial-security",
  },
  {
    title: "Security Supervisor",
    description:
      "Reliable manpower and placement solutions connecting organizations with suitable and qualified personnel.",
    image:
      "/assets/business-people-meeting-office_1262-1401.avif",
    icon: <FaBriefcase />,
    link: "/placement-service",
  },
  {
    title: "Field Officer",
    description:
      "Trained and disciplined security guards for offices, industries, institutions, residential and commercial properties.",
    image:
      "/assets/portrait-male-security-guard-with-uniform_23-2150368735.avif",
    icon: <FaUserShield />,
    link: "/security-guards",
  },
];

// ============================================================
// FACTS
// ============================================================

const facts = [
  {
    value: "25 Cr+",
    label: "Revenue",
    icon: <FaBriefcase />,
  },
  {
    value: "2,800+",
    label: "Employees",
    icon: <FaUsers />,
  },
  {
    value: "325+",
    label: "Sites",
    icon: <FaBuilding />,
  },
  {
    value: "150+",
    label: "Customers",
    icon: <FaUserShield />,
  },
  {
    value: "25",
    label: "Branch Offices",
    icon: <FaBuilding />,
  },
  {
    value: "41",
    label: "Districts",
    icon: <FaMapMarkerAlt />,
  },
];

// ============================================================
// HOME
// ============================================================

export default function Home() {
  return (
    <main className="w-full overflow-hidden bg-white">

      {/* =====================================================
          ABOUT / INTRO
      ===================================================== */}

      <section className="bg-gray-50 py-12 sm:py-16 md:py-20 lg:py-24">

        <div className="mx-auto max-w-[1300px] px-4 sm:px-6 lg:px-8">

          <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">

            {/* ================= LEFT CONTENT ================= */}

            <div className="w-full">

              {/* Small Heading */}

              <div className="mb-4 flex items-center gap-3">

                <span className="h-[3px] w-10 bg-red-600 sm:w-12"></span>

                <span className="text-xs font-bold uppercase tracking-[2px] text-red-600 sm:text-sm sm:tracking-[3px]">
                  About Bharat Security
                </span>

              </div>

              {/* Heading */}

              <h1 className="text-3xl font-extrabold leading-tight text-gray-900 sm:text-4xl md:text-5xl lg:text-[52px]">

                Best Security Services

                <span className="block text-red-600">
                  Across India
                </span>

              </h1>

              {/* Paragraph */}

              <p className="mt-5 text-sm leading-7 text-gray-600 sm:text-base md:text-lg md:leading-8">

                M/S Bharat Security Services is a proprietorship firm
                established in March 2014 for industrial security services,
                surveillance, labour solutions and placement services.

              </p>

              <p className="mt-4 text-sm leading-7 text-gray-600 sm:text-base md:leading-8">

                We have grown into a trusted provider of security and
                manpower solutions, serving corporate houses, industries,
                multinational organizations and government institutions
                with dependable and effective services across India.

              </p>

              <p className="mt-4 text-sm leading-7 text-gray-600 sm:text-base md:leading-8">

                Our team consists of experienced managers, security experts
                and trained personnel supported by the infrastructure required
                to effectively manage valuable security and manpower contracts.

              </p>

              {/* ================= TRUST BADGES ================= */}

              <div className="mt-7 grid gap-4 sm:grid-cols-2">

                {/* ISO */}

                <div className="flex items-center gap-3 rounded-xl border border-gray-100 bg-white px-4 py-4 shadow-sm">

                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-red-50 text-red-600">

                    <FaShieldAlt />

                  </div>

                  <div>

                    <p className="text-sm font-bold text-gray-900">
                      ISO Certified
                    </p>

                    <p className="mt-1 text-xs text-gray-500">
                      Quality & Professional Services
                    </p>

                  </div>

                </div>

                {/* Trained Personnel */}

                <div className="flex items-center gap-3 rounded-xl border border-gray-100 bg-white px-4 py-4 shadow-sm">

                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-red-50 text-red-600">

                    <FaUserShield />

                  </div>

                  <div>

                    <p className="text-sm font-bold text-gray-900">
                      Trained Personnel
                    </p>

                    <p className="mt-1 text-xs text-gray-500">
                      Experienced Security Professionals
                    </p>

                  </div>

                </div>

              </div>

            </div>

            {/* ================= RIGHT IMAGE ================= */}

            <div className="relative w-full">

              {/* Decorative Borders */}

              <div className="absolute -left-3 -top-3 hidden h-20 w-20 rounded-tl-3xl border-l-4 border-t-4 border-red-600 md:block lg:-left-4 lg:-top-4 lg:h-24 lg:w-24"></div>

              <div className="absolute -bottom-3 -right-3 hidden h-20 w-20 rounded-br-3xl border-b-4 border-r-4 border-red-600 md:block lg:-bottom-4 lg:-right-4 lg:h-24 lg:w-24"></div>

              {/* Image */}

              <div className="relative overflow-hidden rounded-2xl shadow-2xl">

                <img
                  src="/assets/photo-three-people-with-their-arms-crossed_975681-63974.jpg"
                  alt="Professional Bharat Security team"
                  className="h-[320px] w-full object-cover sm:h-[400px] md:h-[450px] lg:h-[520px]"
                />

                {/* Overlay */}

                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent"></div>

                {/* Image Text */}

                <div className="absolute bottom-0 left-0 right-0 p-5 text-white sm:p-7 md:p-8">

                  <p className="text-xs font-semibold uppercase tracking-[2px] text-red-400 sm:text-sm sm:tracking-widest">
                    Trusted Security Partner
                  </p>

                  <h2 className="mt-2 text-xl font-bold sm:text-2xl md:text-3xl">
                    Protecting People, Property & Business
                  </h2>

                </div>

              </div>

            </div>

          </div>

        </div>

      </section>


      {/* =====================================================
          WHY CHOOSE US
      ===================================================== */}

      <section className="bg-white py-12 sm:py-16 md:py-20">

        <div className="mx-auto max-w-[1300px] px-4 sm:px-6 lg:px-8">

          {/* Header */}

          <div className="mx-auto max-w-3xl text-center">

            <span className="text-xs font-bold uppercase tracking-[2px] text-red-600 sm:text-sm sm:tracking-[3px]">
              Why Choose Us
            </span>

            <h2 className="mt-3 text-2xl font-extrabold text-gray-900 sm:text-3xl md:text-4xl">
              Professional Security You Can Trust
            </h2>

            <p className="mt-4 text-sm leading-7 text-gray-600 sm:text-base">
              We combine experienced management, trained personnel and
              dependable operational support to provide security and manpower
              solutions for different business requirements.
            </p>

          </div>

          {/* Cards */}

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:mt-12 lg:grid-cols-4">

            {[
              {
                icon: <FaUserShield />,
                title: "Experienced Team",
                text: "Experienced managers and trained security professionals.",
              },
              {
                icon: <FaShieldAlt />,
                title: "Reliable Security",
                text: "Professional security solutions focused on people and property.",
              },
              {
                icon: <FaCheckCircle />,
                title: "Quality Service",
                text: "Consistent service delivery with professional standards.",
              },
              {
                icon: <FaUsers />,
                title: "Skilled Manpower",
                text: "Qualified personnel for security and manpower requirements.",
              },
            ].map((item, index) => (

              <div
                key={index}
                className="group rounded-2xl border border-gray-100 bg-white p-6 text-center shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl sm:p-7"
              >

                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-red-50 text-xl text-red-600 transition duration-300 group-hover:bg-red-600 group-hover:text-white sm:h-16 sm:w-16 sm:text-2xl">

                  {item.icon}

                </div>

                <h3 className="mt-5 text-lg font-bold text-gray-900 sm:text-xl">
                  {item.title}
                </h3>

                <p className="mt-3 text-sm leading-6 text-gray-600">
                  {item.text}
                </p>

              </div>

            ))}

          </div>

        </div>

      </section>


      {/* =====================================================
          SERVICES
      ===================================================== */}

      <section className="bg-gray-50 py-12 sm:py-16 md:py-20">

        <div className="mx-auto max-w-[1300px] px-4 sm:px-6 lg:px-8">

          {/* Services Header */}

          <div className="text-center">

            <div className="flex items-center justify-center gap-3">

              <span className="h-[3px] w-8 bg-red-600 sm:w-10"></span>

              <span className="text-xs font-bold uppercase tracking-[2px] text-red-600 sm:text-sm sm:tracking-[3px]">
                Our Services
              </span>

              <span className="h-[3px] w-8 bg-red-600 sm:w-10"></span>

            </div>

            <h2 className="mt-3 text-2xl font-extrabold text-gray-900 sm:text-3xl md:text-4xl">
              Complete Security & Manpower Solutions
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-gray-600 sm:text-base">
              Professional security and manpower solutions delivered by
              trained, disciplined and experienced personnel.
            </p>

          </div>


          {/* ================= 3 SERVICE CARDS ================= */}

          <div className="mx-auto mt-10 grid max-w-6xl gap-6 md:grid-cols-3 md:gap-7 lg:mt-12">

            {services.map((service) => (

              <div
                key={service.title}
                className="group flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-gray-100 transition duration-300 hover:-translate-y-2 hover:shadow-2xl"
              >

                {/* Image */}

                <div className="relative h-52 overflow-hidden sm:h-56">

                  <img
                    src={service.image}
                    alt={service.title}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                  />

                  {/* Overlay */}

                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent"></div>

                  {/* Icon */}

                  <div className="absolute bottom-4 left-4 flex h-12 w-12 items-center justify-center rounded-xl bg-red-600 text-xl text-white shadow-lg">

                    {service.icon}

                  </div>

                </div>


                {/* Content */}

                <div className="flex flex-1 flex-col p-5 sm:p-6">

                  <h3 className="text-xl font-bold text-gray-900">
                    {service.title}
                  </h3>

                  <p className="mt-3 flex-1 text-sm leading-6 text-gray-600">
                    {service.description}
                  </p>

                  <Link
                    to={service.link}
                    className="mt-5 inline-flex w-fit items-center gap-2 font-bold text-red-600 transition-all duration-300 hover:gap-3 hover:text-red-700"
                  >
                    Read More
                    <FaArrowRight className="text-xs" />
                  </Link>

                </div>

              </div>

            ))}

          </div>

        </div>

      </section>


      {/* =====================================================
          FACTS & FIGURES
      ===================================================== */}

      <section className="relative overflow-hidden bg-[#111827] py-12 sm:py-16 md:py-20">

        {/* Decorations */}

        <div className="absolute -right-32 -top-32 h-80 w-80 rounded-full bg-red-600/10 sm:h-96 sm:w-96"></div>

        <div className="absolute -bottom-40 -left-40 h-80 w-80 rounded-full bg-red-600/10 sm:h-96 sm:w-96"></div>


        <div className="relative mx-auto max-w-[1300px] px-4 sm:px-6 lg:px-8">

          {/* Header */}

          <div className="text-center">

            <span className="text-xs font-bold uppercase tracking-[2px] text-red-400 sm:text-sm sm:tracking-[3px]">
              Group Facts & Figures
            </span>

            <h2 className="mt-3 text-2xl font-extrabold text-white sm:text-3xl md:text-4xl">
              Our Growth in Numbers
            </h2>

            <p className="mt-3 text-xs text-gray-400 sm:text-sm">
              * Figures as of 31st March 2024
            </p>

          </div>


          {/* Facts */}

          <div className="mt-10 grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 lg:mt-12 lg:grid-cols-6">

            {facts.map((fact) => (

              <div
                key={fact.label}
                className="rounded-2xl border border-white/10 bg-white/5 p-4 text-center backdrop-blur-sm transition hover:bg-white/10 sm:p-5"
              >

                <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-red-600 text-sm text-white sm:h-12 sm:w-12">
                  {fact.icon}
                </div>

                <h3 className="mt-3 text-xl font-extrabold text-white sm:mt-4 sm:text-2xl md:text-3xl">
                  {fact.value}
                </h3>

                <p className="mt-1 text-[10px] font-semibold uppercase tracking-wider text-gray-400 sm:text-xs">
                  {fact.label}
                </p>

              </div>

            ))}

          </div>

        </div>

      </section>


      {/* =====================================================
          CAREER
      ===================================================== */}

      <section className="bg-white py-12 sm:py-16 md:py-20">

        <div className="mx-auto max-w-[1300px] px-4 sm:px-6 lg:px-8">

          <div className="grid overflow-hidden rounded-2xl bg-red-600 sm:rounded-3xl lg:grid-cols-2">

            {/* Image */}

            <div className="relative min-h-[280px] sm:min-h-[350px]">

              <img
                src="/assets/photo-three-people-with-their-arms-crossed_975681-63974.jpg"
                alt="Bharat Security team"
                className="absolute inset-0 h-full w-full object-cover"
              />

              <div className="absolute inset-0 bg-black/40"></div>

            </div>


            {/* Content */}

            <div className="flex items-center p-7 text-white sm:p-10 md:p-12 lg:p-16">

              <div>

                <span className="text-xs font-bold uppercase tracking-[2px] text-red-100 sm:text-sm sm:tracking-[3px]">
                  Career Opportunities
                </span>

                <h2 className="mt-3 text-2xl font-extrabold sm:text-3xl md:text-4xl">
                  Build Your Career With Bharat Security
                </h2>

                <p className="mt-5 text-sm leading-7 text-red-50 sm:text-base">
                  At Bharat Security, we believe that human resources are
                  the most valuable asset of the company. We provide
                  opportunities for responsible, dedicated and hardworking
                  individuals to become part of our growing team.
                </p>

                <Link
                  to="/contact"
                  className="mt-7 inline-flex items-center gap-3 rounded-lg bg-white px-6 py-3 text-sm font-bold text-red-600 transition hover:bg-gray-100 sm:text-base"
                >
                  Contact Us
                  <FaArrowRight />
                </Link>

              </div>

            </div>

          </div>

        </div>

      </section>


      {/* =====================================================
          FINAL CTA
      ===================================================== */}

      <section className="bg-gray-50 py-12 sm:py-16">

        <div className="mx-auto max-w-[1000px] px-4 text-center sm:px-6">

          {/* Icon */}

          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-red-100 text-xl text-red-600 sm:h-16 sm:w-16 sm:text-2xl">

            <FaPhoneAlt />

          </div>


          <h2 className="mt-5 text-2xl font-extrabold text-gray-900 sm:text-3xl md:text-4xl">

            Looking for Reliable Security & Manpower?

          </h2>


          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-gray-600 sm:text-base">

            Talk to our team about your security, manpower or placement
            requirements. We can help you find the right professional
            solution for your organization.

          </p>


          {/* Buttons */}

          <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">

            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-red-600 px-7 py-3 text-sm font-bold text-white transition hover:bg-red-700 sm:text-base"
            >
              <FaPhoneAlt />
              Contact Us
            </Link>

            <Link
              to="/services"
              className="inline-flex items-center justify-center gap-2 rounded-lg border-2 border-gray-300 bg-white px-7 py-3 text-sm font-bold text-gray-800 transition hover:border-red-600 hover:text-red-600 sm:text-base"
            >
              View Services
              <FaArrowRight />
            </Link>

          </div>

        </div>

      </section>

    </main>
  );
}