import Link from "next/link"

export function SiteFooter() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 px-4 py-12 md:grid-cols-3">
        <div className="space-y-2">
          <h4 className="text-base font-semibold text-slate-900">MMK Services</h4>
          <p className="text-sm text-slate-600">One Stop Solution for Multiple Services.</p>
          <p className="text-sm text-slate-600">All services are personally handled to ensure quality and trust.</p>
        </div>
        <div>
          <h5 className="text-sm font-semibold text-slate-900">Quick Links</h5>
          <ul className="mt-3 space-y-2 text-sm">
            <li>
              <Link className="text-slate-700 hover:text-teal-600" href="/services">
                Services
              </Link>
            </li>
            <li>
              <Link className="text-slate-700 hover:text-teal-600" href="/portfolio">
                Portfolio
              </Link>
            </li>
            <li>
              <Link className="text-slate-700 hover:text-teal-600" href="/contact">
                Contact
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <h5 className="text-sm font-semibold text-slate-900">Contact</h5>
          <ul className="mt-3 space-y-2 text-sm">
            <li className="text-slate-700">Email: hello@mmkservices.com</li>
            <li className="text-slate-700">Phone: +1 (555) 123-4567</li>
            <li className="text-slate-700">
              Social:{" "}
              <a className="hover:text-teal-600" href="#" aria-label="Instagram">
                Instagram
              </a>{" "}
              ·{" "}
              <a className="hover:text-teal-600" href="#" aria-label="Facebook">
                Facebook
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-slate-200 py-4">
        <p className="mx-auto max-w-6xl px-4 text-center text-xs text-slate-500">
          © 2025 MMK Services. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
