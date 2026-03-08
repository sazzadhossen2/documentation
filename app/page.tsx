import Link from "next/link";

const mobileStack = ["Flutter SDK ^3.9.2", "GetX State Management", "Dio HTTP Client", "Google Maps Flutter", "Stripe and SSLCommerz Payments", "Mobile Scanner (QR)", "Google Sign-In"];
const adminStack = ["Next.js 16 (App Router)", "React 19", "TypeScript", "TailwindCSS", "Axios HTTP Client", "Lucide React Icons", "React Hot Toast"];
const backendStack = ["Node.js / Express", "MongoDB Atlas", "JWT Authentication", "Google Maps API", "Stripe Payment Gateway", "SSLCommerz Gateway", "ImgBB Image Hosting"];

function CheckItem({ text }: { text: string }) {
  return (
    <li className="flex items-center gap-2 text-sm text-slate-500">
      <svg className="w-4 h-4 text-green-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
      </svg>
      {text}
    </li>
  );
}

function CardLink({ href, color, title, desc, icon }: { href: string; color: string; title: string; desc: string; icon: React.ReactNode }) {
  return (
    <Link href={href} className="no-underline group">
      <div className="bg-white border border-slate-200 rounded-xl p-6 hover:shadow-lg transition-all hover:-translate-y-1 h-full">
        <div className={`w-12 h-12 ${color} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
          {icon}
        </div>
        <h3 className="font-semibold text-slate-800 mb-2">{title}</h3>
        <p className="text-sm text-slate-500">{desc}</p>
      </div>
    </Link>
  );
}

export default function HomePage() {
  return (
    <div className="max-w-none">
      <div className="text-center py-8 sm:py-16">
        <div className="inline-flex items-center gap-2 bg-green-50 text-green-700 px-4 py-1.5 rounded-full text-sm font-medium mb-6">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
          </svg>
          UV Charging Documentation
        </div>
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-800 mb-4">
          EV Charging Platform<br />
          <span className="text-green-500">Complete Documentation</span>
        </h1>
        <p className="text-lg text-slate-500 max-w-2xl mx-auto mb-8">
          Everything you need to know about the UV Charging platform — REST API, Admin Dashboard, Flutter Mobile App, and deployment guides.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <Link href="/api-docs" className="inline-flex items-center gap-2 bg-green-500 text-white px-6 py-3 rounded-xl font-medium hover:bg-green-600 transition-colors no-underline">
            API Reference
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
          <Link href="/build" className="inline-flex items-center gap-2 bg-white border border-slate-200 text-slate-800 px-6 py-3 rounded-xl font-medium hover:bg-gray-50 transition-colors no-underline">
            Build &amp; Deploy Guide
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 my-8 sm:my-12">
        <CardLink href="/api-docs" color="bg-blue-50 text-blue-600" title="API Reference" desc="Complete REST API documentation with 50+ endpoints — Authentication, Stations, Bookings, Payments, Admin APIs and more."
          icon={<svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" /></svg>} />
        <CardLink href="/admin" color="bg-purple-50 text-purple-600" title="Admin Panel" desc="Next.js 16 admin dashboard — Manage stations, brands, models, bookings, users, reviews, QR codes and notifications."
          icon={<svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 17V7m0 10a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2h2a2 2 0 012 2m0 10a2 2 0 002 2h2a2 2 0 002-2M9 7a2 2 0 012-2h2a2 2 0 012 2m0 10V7" /></svg>} />
        <CardLink href="/app" color="bg-green-50 text-green-600" title="Mobile App (Flutter)" desc="Cross-platform EV charging app — Google Maps, Stripe payments, QR scanning, real-time charging sessions."
          icon={<svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" /></svg>} />
        <CardLink href="/build" color="bg-orange-50 text-orange-600" title="Build &amp; Deploy" desc="Step-by-step guide — Change app name and icon, build APK/IPA, upload to Play Store and App Store."
          icon={<svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" /></svg>} />
        <a href="https://uv-charging-backend-1.onrender.com/api-docs" target="_blank" rel="noopener noreferrer" className="no-underline group">
          <div className="bg-white border border-slate-200 rounded-xl p-6 hover:shadow-lg transition-all hover:-translate-y-1 h-full">
            <div className="w-12 h-12 bg-cyan-50 text-cyan-600 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
            </div>
            <h3 className="font-semibold text-slate-800 mb-2">Swagger UI</h3>
            <p className="text-sm text-slate-500">Interactive API explorer — test endpoints directly in your browser.</p>
          </div>
        </a>
        <div className="bg-white border border-slate-200 rounded-xl p-6 h-full">
          <div className="w-12 h-12 bg-rose-50 text-rose-600 rounded-xl flex items-center justify-center mb-4">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2" /></svg>
          </div>
          <h3 className="font-semibold text-slate-800 mb-2">Backend Stack</h3>
          <p className="text-sm text-slate-500">Node.js / Express with MongoDB Atlas, JWT auth, Google Maps API, Stripe and SSLCommerz.</p>
        </div>
      </div>

      <div className="my-8 sm:my-12">
        <h2 className="text-2xl font-bold text-center mb-8">Platform Tech Stack</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-slate-50 rounded-xl p-6">
            <h3 className="font-semibold text-slate-800 mb-4 flex items-center gap-2">
              <span className="text-2xl" role="img" aria-label="phone">📱</span> Mobile App
            </h3>
            <ul className="space-y-2 pl-0 list-none">
              {mobileStack.map((item) => <CheckItem key={item} text={item} />)}
            </ul>
          </div>
          <div className="bg-slate-50 rounded-xl p-6">
            <h3 className="font-semibold text-slate-800 mb-4 flex items-center gap-2">
              <span className="text-2xl" role="img" aria-label="desktop">🖥</span> Admin Panel
            </h3>
            <ul className="space-y-2 pl-0 list-none">
              {adminStack.map((item) => <CheckItem key={item} text={item} />)}
            </ul>
          </div>
          <div className="bg-slate-50 rounded-xl p-6">
            <h3 className="font-semibold text-slate-800 mb-4 flex items-center gap-2">
              <span className="text-2xl" role="img" aria-label="gear">⚙️</span> Backend
            </h3>
            <ul className="space-y-2 pl-0 list-none">
              {backendStack.map((item) => <CheckItem key={item} text={item} />)}
            </ul>
          </div>
        </div>
      </div>

      <div className="bg-slate-900 rounded-xl p-6 my-8">
        <h3 className="text-white mt-0 mb-4">🔗 Base URLs</h3>
        <div className="space-y-3">
          <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3">
            <span className="text-gray-400 text-sm w-28 flex-shrink-0">Production:</span>
            <code className="text-green-400 text-sm break-all">https://uv-charging-backend-1.onrender.com/api/v1</code>
          </div>
          <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3">
            <span className="text-gray-400 text-sm w-28 flex-shrink-0">Local:</span>
            <code className="text-green-400 text-sm">http://localhost:3000/api/v1</code>
          </div>
          <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3">
            <span className="text-gray-400 text-sm w-28 flex-shrink-0">Swagger:</span>
            <code className="text-blue-400 text-sm break-all">https://uv-charging-backend-1.onrender.com/api-docs</code>
          </div>
          <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3">
            <span className="text-gray-400 text-sm w-28 flex-shrink-0">Auth:</span>
            <code className="text-yellow-400 text-sm">{"Bearer Token — Authorization: Bearer <token>"}</code>
          </div>
        </div>
      </div>
    </div>
  );
}