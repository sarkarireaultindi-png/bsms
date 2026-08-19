export default function FooterBottom() {
  return (
    <div className="border-t border-white/10 bg-[#0b1120] text-white">

      <div className="mx-auto max-w-[1300px] px-4 py-5 sm:px-6 lg:px-8">

        <div className="flex flex-col items-center justify-between gap-3 text-center md:flex-row md:text-left">

          {/* COPYRIGHT */}

          <p className="text-xs leading-6 text-gray-400 sm:text-sm">
            © {new Date().getFullYear()}{" "}
            <span className="font-semibold text-white">
              Bharat Security & Manpower Services
            </span>
            . All Rights Reserved.
          </p>

          {/* LINKS */}

          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-xs sm:text-sm">

            <a
              href="/privacy-policy"
              className="text-gray-400 transition hover:text-red-500 hover:underline"
            >
              Privacy Policy
            </a>

            <span className="text-gray-600">|</span>

            <a
              href="/terms-and-conditions"
              className="text-gray-400 transition hover:text-red-500 hover:underline"
            >
              Terms & Conditions
            </a>

            <span className="text-gray-600">|</span>

            <a
              href="/contact"
              className="text-gray-400 transition hover:text-red-500 hover:underline"
            >
              Contact Us
            </a>

          </div>

        </div>

      </div>

    </div>
  );
}