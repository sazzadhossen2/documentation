import { CodeBlock, InfoBox } from "@/components/DocComponents";

export default function AdminDocsPage() {
  return (
    <div className="prose max-w-none">
      <h1>⚡ Admin Panel Documentation</h1>
      <p>
        A full-featured <strong>Next.js 16</strong> admin dashboard for the UV Charging EV platform.
        Manage charging stations, bookings, vehicle brands &amp; models, users, reviews, and notifications.
      </p>

      {/* ==================== TECH STACK ==================== */}
      <h2 id="tech-stack">Tech Stack</h2>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr>
              <th className="text-left p-3 bg-gray-50 border">Technology</th>
              <th className="text-left p-3 bg-gray-50 border">Version</th>
              <th className="text-left p-3 bg-gray-50 border">Purpose</th>
            </tr>
          </thead>
          <tbody>
            <tr><td className="p-3 border font-semibold">Next.js</td><td className="p-3 border">16.1.6</td><td className="p-3 border">React framework, App Router</td></tr>
            <tr><td className="p-3 border font-semibold">React</td><td className="p-3 border">19.2.3</td><td className="p-3 border">UI library</td></tr>
            <tr><td className="p-3 border font-semibold">TypeScript</td><td className="p-3 border">^5</td><td className="p-3 border">Type safety</td></tr>
            <tr><td className="p-3 border font-semibold">TailwindCSS</td><td className="p-3 border">^4</td><td className="p-3 border">Utility-first styling</td></tr>
            <tr><td className="p-3 border font-semibold">Axios</td><td className="p-3 border">^1.13.6</td><td className="p-3 border">HTTP client for API calls</td></tr>
            <tr><td className="p-3 border font-semibold">lucide-react</td><td className="p-3 border">^0.575.0</td><td className="p-3 border">Icon library</td></tr>
            <tr><td className="p-3 border font-semibold">react-hot-toast</td><td className="p-3 border">^2.6.0</td><td className="p-3 border">Toast notifications</td></tr>
          </tbody>
        </table>
      </div>

      {/* ==================== PROJECT STRUCTURE ==================== */}
      <h2 id="project-structure">Project Structure</h2>
      <CodeBlock
        title="uv-charging-admin/"
        language="text"
        code={`uv-charging-admin/
├── app/
│   ├── globals.css               # Global styles
│   ├── layout.tsx                # Root layout (Toaster)
│   ├── page.tsx                  # Root redirect → /dashboard
│   ├── login/
│   │   └── page.tsx              # Login page (public)
│   ├── station-qr/
│   │   └── [id]/
│   │       └── page.tsx          # Public QR display page
│   └── (admin)/                  # Protected admin route group
│       ├── layout.tsx            # Admin layout (Sidebar + auth)
│       ├── dashboard/page.tsx    # Stats overview
│       ├── stations/page.tsx     # Charging stations CRUD + QR
│       ├── brands/page.tsx       # Vehicle brands CRUD
│       ├── models/page.tsx       # Vehicle models CRUD
│       ├── bookings/page.tsx     # Bookings list (read-only)
│       ├── users/page.tsx        # User list + delete
│       ├── reviews/page.tsx      # Reviews list (read-only)
│       └── notifications/page.tsx# Notifications
├── components/
│   └── Sidebar.tsx               # Navigation sidebar
├── lib/
│   ├── api.ts                    # Axios with auth interceptors
│   ├── imageUpload.ts            # ImgBB upload service
│   └── useAdminAuth.ts           # Auth guard hook
├── next.config.ts                # API rewrites
└── package.json`}
      />

      {/* ==================== GETTING STARTED ==================== */}
      <h2 id="getting-started">Getting Started</h2>

      <h3>Prerequisites</h3>
      <ul>
        <li>Node.js 18+</li>
        <li>Backend server running at <code>http://localhost:3001</code></li>
        <li>MongoDB Atlas connection configured on the backend</li>
      </ul>

      <h3>Installation</h3>
      <CodeBlock
        title="Terminal"
        language="bash"
        code={`# Clone the repository
git clone https://github.com/ripannaasmind/uv-charging-Admin.git
cd uv-charging-Admin

# Install dependencies
npm install

# Start the development server
npm run dev`}
      />

      <InfoBox type="info">
        Open <a href="http://localhost:3000" target="_blank" rel="noopener noreferrer">http://localhost:3000</a> in your browser.
      </InfoBox>

      <h3>Build for Production</h3>
      <CodeBlock title="Terminal" language="bash" code={`npm run build\nnpm start`} />

      <h3>Environment Variables</h3>
      <CodeBlock
        title=".env.local"
        language="env"
        code={`# ImgBB API Key for image uploads
NEXT_PUBLIC_IMGBB_API_KEY=your_imgbb_api_key_here`}
      />

      {/* ==================== AUTHENTICATION ==================== */}
      <h2 id="authentication">Authentication</h2>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr>
              <th className="text-left p-3 bg-gray-50 border">Item</th>
              <th className="text-left p-3 bg-gray-50 border">Detail</th>
            </tr>
          </thead>
          <tbody>
            <tr><td className="p-3 border font-semibold">Login endpoint</td><td className="p-3 border"><code>POST /api/v1/admin/login</code></td></tr>
            <tr><td className="p-3 border font-semibold">Token storage</td><td className="p-3 border"><code>localStorage</code> key: <code>admin_token</code></td></tr>
            <tr><td className="p-3 border font-semibold">User storage</td><td className="p-3 border"><code>localStorage</code> key: <code>admin_user</code></td></tr>
            <tr><td className="p-3 border font-semibold">Default credentials</td><td className="p-3 border"><code>admin@uvcharging.com</code> / <code>Admin@1234</code></td></tr>
          </tbody>
        </table>
      </div>

      <InfoBox type="info" title="Auth Flow">
        <ol className="!pl-4">
          <li>User submits email + password on <code>/login</code></li>
          <li>Backend returns a JWT token on success</li>
          <li>Token is saved to <code>localStorage</code></li>
          <li>All subsequent API requests attach <code>Authorization: Bearer &lt;token&gt;</code></li>
          <li>On 401 response, token is cleared → redirect to <code>/login</code></li>
          <li>The <code>useAdminAuth</code> hook checks for a token on every protected page</li>
        </ol>
      </InfoBox>

      {/* ==================== DASHBOARD ==================== */}
      <h2 id="dashboard">Dashboard</h2>
      <p><strong>Route:</strong> <code>/dashboard</code> — <strong>File:</strong> <code>app/(admin)/dashboard/page.tsx</code></p>
      <p>Displays summary stats cards fetched from <code>GET /api/v1/admin/dashboard</code>:</p>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 my-4">
        {[
          { label: "Users", field: "totalUsers", icon: "👤" },
          { label: "Bookings", field: "totalBookings", icon: "📅" },
          { label: "Stations", field: "totalStations", icon: "⚡" },
          { label: "Sessions", field: "totalSessions", icon: "🔌" },
          { label: "Reviews", field: "totalReviews", icon: "⭐" },
          { label: "Brands", field: "totalBrands", icon: "🏷" },
          { label: "Revenue", field: "totalRevenue", icon: "💰" },
        ].map((card) => (
          <div key={card.field} className="bg-white border border-[var(--color-border)] rounded-lg p-4 text-center">
            <span className="text-2xl">{card.icon}</span>
            <p className="text-sm font-semibold text-[var(--color-text)] !mb-0 !mt-1">{card.label}</p>
            <p className="text-xs text-[var(--color-text-muted)] !mb-0"><code>{card.field}</code></p>
          </div>
        ))}
      </div>

      {/* ==================== STATIONS ==================== */}
      <h2 id="stations">Charging Stations</h2>
      <p><strong>Route:</strong> <code>/stations</code> — The most feature-rich page in the admin panel.</p>

      <h3>Station List Table</h3>
      <p>Columns: Name, Address, Status badge, Price/hr, Slot count, QR thumbnail, Actions</p>

      <h3>Add / Edit Station Modal Fields</h3>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr>
              <th className="text-left p-2 bg-gray-50 border">Field</th>
              <th className="text-left p-2 bg-gray-50 border">Type</th>
              <th className="text-left p-2 bg-gray-50 border">Notes</th>
            </tr>
          </thead>
          <tbody>
            <tr><td className="p-2 border">Station Name</td><td className="p-2 border">text</td><td className="p-2 border">Required</td></tr>
            <tr><td className="p-2 border">Address</td><td className="p-2 border">text</td><td className="p-2 border">Required; &quot;Get Location&quot; button auto-geocodes</td></tr>
            <tr><td className="p-2 border">Status</td><td className="p-2 border">select</td><td className="p-2 border">Available / Unavailable</td></tr>
            <tr><td className="p-2 border">Available In</td><td className="p-2 border">text</td><td className="p-2 border">e.g. &quot;10 Min&quot;</td></tr>
            <tr><td className="p-2 border">Price Per Hour (display)</td><td className="p-2 border">text</td><td className="p-2 border">e.g. &quot;$10/hr&quot;</td></tr>
            <tr><td className="p-2 border">Price Per Hour Value</td><td className="p-2 border">number</td><td className="p-2 border">Numeric value for calculations</td></tr>
            <tr><td className="p-2 border">Tax (%)</td><td className="p-2 border">number</td><td className="p-2 border">Applied to bookings</td></tr>
            <tr><td className="p-2 border">Lat / Lng</td><td className="p-2 border">readonly</td><td className="p-2 border">Auto-filled by geocoder</td></tr>
            <tr><td className="p-2 border">Slot Config</td><td className="p-2 border">3 numbers</td><td className="p-2 border">Start Hour, End Hour, Interval (mins)</td></tr>
            <tr><td className="p-2 border">Images</td><td className="p-2 border">file upload</td><td className="p-2 border">Multi-image upload via ImgBB</td></tr>
            <tr><td className="p-2 border">About</td><td className="p-2 border">textarea</td><td className="p-2 border">Description</td></tr>
            <tr><td className="p-2 border">Amenities</td><td className="p-2 border">checkboxes</td><td className="p-2 border">12 options</td></tr>
          </tbody>
        </table>
      </div>

      <h3>Amenities Options</h3>
      <div className="flex flex-wrap gap-2 my-3">
        {["Restaurant", "Wi-Fi", "Parking", "Restroom", "Coffee", "Shopping", "ATM", "Lounge", "EV Parts", "Security", "Lighting", "Wheelchair"].map((a) => (
          <span key={a} className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm">{a}</span>
        ))}
      </div>

      <h3>Slot Detail Modal</h3>
      <ul>
        <li><strong>Stats bar:</strong> Price/hr, tax%, free slot count, booked slot count</li>
        <li><strong>Date selector:</strong> 7 clickable date pills with booking counts</li>
        <li><strong>Slot grid:</strong> Each slot shows startTime → endTime + Free (green) or Booked (red) badge</li>
      </ul>

      <h3>QR Code System</h3>
      <ul>
        <li>Large QR image with corner bracket scan frame</li>
        <li>Token ID display</li>
        <li><strong>Download</strong> button — saves QR as PNG</li>
        <li><strong>Regenerate</strong> button — calls <code>POST /api/v1/admin/stations/:id/qr</code></li>
        <li><strong>Open Public QR Page</strong> — opens <code>/station-qr/:id</code> in new tab</li>
      </ul>

      {/* ==================== BRANDS & MODELS ==================== */}
      <h2 id="brands-models">Vehicle Brands &amp; Models</h2>

      <h3>Brands</h3>
      <p><strong>Route:</strong> <code>/brands</code> — CRUD for EV vehicle brands.</p>
      <ul>
        <li>Fields: Name (text), Image (file upload → ImgBB)</li>
        <li>Image preview with remove (✕) button</li>
        <li>Save disabled while uploading</li>
      </ul>

      <h3>Models</h3>
      <p><strong>Route:</strong> <code>/models</code> — CRUD for EV vehicle models, associated with a brand.</p>
      <ul>
        <li>Fields: Brand (dropdown), Model Name (text), Image (file upload)</li>
        <li>Filter models by brand using a dropdown</li>
      </ul>

      {/* ==================== BOOKINGS ==================== */}
      <h2 id="bookings">Bookings</h2>
      <p><strong>Route:</strong> <code>/bookings</code> — Read-only list of all bookings.</p>
      <p>Columns: Station, Vehicle, Date, Time, Amount, Paid (Yes/No), Status, Created At</p>

      <div className="flex flex-wrap gap-2 my-3">
        <span className="bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full text-sm font-medium">Upcoming</span>
        <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-medium">Completed</span>
        <span className="bg-red-100 text-red-700 px-3 py-1 rounded-full text-sm font-medium">Cancelled</span>
      </div>

      {/* ==================== USERS ==================== */}
      <h2 id="users">Users</h2>
      <p><strong>Route:</strong> <code>/users</code> — List of all registered users with delete capability.</p>
      <p>Columns: Full Name, Email, Phone, Auth Provider (badge), Verified (Yes/No), Joined date, Delete action</p>

      {/* ==================== REVIEWS ==================== */}
      <h2 id="reviews-page">Reviews</h2>
      <p><strong>Route:</strong> <code>/reviews</code> — Read-only list of all station reviews.</p>
      <p>Columns: User (name + email), Station, Star Rating (1–5), Review text, Date</p>

      {/* ==================== NOTIFICATIONS ==================== */}
      <h2 id="notifications-page">Notifications</h2>
      <p><strong>Route:</strong> <code>/notifications</code> — Paginated notification list with read/unread management.</p>

      {/* ==================== IMAGE UPLOAD ==================== */}
      <h2 id="image-upload">Image Upload System</h2>
      <InfoBox type="info" title="ImgBB Integration">
        All images (station images, brand logos, model images) are uploaded to ImgBB via the
        <code>lib/imageUpload.ts</code> service. Supported formats: JPEG, PNG, GIF, WebP (max 5MB).
      </InfoBox>

      {/* ==================== DEPLOYMENT ==================== */}
      <h2 id="deployment">Deployment</h2>
      <CodeBlock
        title="Build & Deploy"
        language="bash"
        code={`# Build for production
npm run build

# Start production server
npm start

# Deploy to Vercel (recommended)
npx vercel --prod`}
      />
    </div>
  );
}
