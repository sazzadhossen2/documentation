import { CodeBlock, InfoBox } from "@/components/DocComponents";

export default function AppDocsPage() {
  return (
    <div className="prose max-w-none">
      <h1>📱 Mobile App Documentation (Flutter)</h1>
      <p>
        A full-featured <strong>Flutter</strong> mobile application for locating, booking, and managing
        electric vehicle (EV) charging sessions. Built with <strong>GetX</strong> for state management,
        <strong> Dio</strong> for networking, and <strong>Google Maps</strong> for real-time station discovery.
      </p>

      {/* ==================== FEATURES ==================== */}
      <h2 id="features">Features</h2>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr>
              <th className="text-left p-3 bg-gray-50 border">Category</th>
              <th className="text-left p-3 bg-gray-50 border">Features</th>
            </tr>
          </thead>
          <tbody>
            <tr><td className="p-3 border font-semibold">Authentication</td><td className="p-3 border">Email/password registration, OTP verification, login, forgot password, Google Sign-In</td></tr>
            <tr><td className="p-3 border font-semibold">Home</td><td className="p-3 border">Dashboard with nearby stations overview</td></tr>
            <tr><td className="p-3 border font-semibold">Map</td><td className="p-3 border">Google Maps with custom markers, real-time location, polyline routes</td></tr>
            <tr><td className="p-3 border font-semibold">Booking</td><td className="p-3 border">Book charging slots, view details, navigate, QR scanning, confirm arrival</td></tr>
            <tr><td className="p-3 border font-semibold">Charging</td><td className="p-3 border">Start/stop/extend sessions, live monitoring</td></tr>
            <tr><td className="p-3 border font-semibold">Payments</td><td className="p-3 border">Stripe integration, SSLCommerz gateway, multiple payment methods</td></tr>
            <tr><td className="p-3 border font-semibold">Profile</td><td className="p-3 border">Edit profile, upload picture, manage vehicles, favourites, saved locations</td></tr>
            <tr><td className="p-3 border font-semibold">Vehicles</td><td className="p-3 border">Add vehicles by brand/model, view vehicle details</td></tr>
            <tr><td className="p-3 border font-semibold">Notifications</td><td className="p-3 border">View and manage push notifications</td></tr>
            <tr><td className="p-3 border font-semibold">Other</td><td className="p-3 border">Privacy policy, help center/FAQ, dark/light theme</td></tr>
          </tbody>
        </table>
      </div>

      {/* ==================== TECH STACK ==================== */}
      <h2 id="tech-stack">Tech Stack</h2>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr>
              <th className="text-left p-3 bg-gray-50 border">Technology</th>
              <th className="text-left p-3 bg-gray-50 border">Purpose</th>
            </tr>
          </thead>
          <tbody>
            <tr><td className="p-3 border font-semibold">Flutter SDK ^3.9.2</td><td className="p-3 border">Cross-platform UI framework</td></tr>
            <tr><td className="p-3 border font-semibold">GetX ^4.7.3</td><td className="p-3 border">State management, DI, routing</td></tr>
            <tr><td className="p-3 border font-semibold">Dio ^5.9.1</td><td className="p-3 border">HTTP client for REST API calls</td></tr>
            <tr><td className="p-3 border font-semibold">Google Maps Flutter ^2.14.2</td><td className="p-3 border">Interactive maps</td></tr>
            <tr><td className="p-3 border font-semibold">Geolocator ^14.0.2</td><td className="p-3 border">Device location services</td></tr>
            <tr><td className="p-3 border font-semibold">Flutter Polyline Points ^2.1.0</td><td className="p-3 border">Route polylines on map</td></tr>
            <tr><td className="p-3 border font-semibold">Flutter Stripe ^12.3.0</td><td className="p-3 border">Stripe payment processing</td></tr>
            <tr><td className="p-3 border font-semibold">Flutter SSLCommerz ^3.0.1</td><td className="p-3 border">SSLCommerz payment gateway</td></tr>
            <tr><td className="p-3 border font-semibold">Google Sign-In ^7.2.0</td><td className="p-3 border">Google OAuth authentication</td></tr>
            <tr><td className="p-3 border font-semibold">Flutter ScreenUtil ^5.9.3</td><td className="p-3 border">Responsive UI scaling</td></tr>
            <tr><td className="p-3 border font-semibold">Mobile Scanner ^7.2.0</td><td className="p-3 border">QR/barcode scanning</td></tr>
            <tr><td className="p-3 border font-semibold">Image Picker ^1.2.1</td><td className="p-3 border">Camera/gallery image selection</td></tr>
            <tr><td className="p-3 border font-semibold">Shared Preferences ^2.5.4</td><td className="p-3 border">Local key-value storage</td></tr>
          </tbody>
        </table>
      </div>

      {/* ==================== ARCHITECTURE ==================== */}
      <h2 id="architecture">Architecture</h2>
      <p>The project follows a <strong>feature-first</strong> architecture with clear separation of concerns:</p>

      <CodeBlock
        title="Architecture Diagram"
        language="text"
        code={`┌─────────────────────────────────────────────┐
│                    App Layer                │
│  (Colors, Themes, Widgets, Assets, Utils)   │
├─────────────────────────────────────────────┤
│                Feature Layer                │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  │
│  │   Auth   │  │ Booking  │  │   Home   │  │
│  │ ┌──────┐ │  │ ┌──────┐ │  │ ┌──────┐ │  │
│  │ │Model │ │  │ │Model │ │  │ │  UI  │ │  │
│  │ ├──────┤ │  │ ├──────┤ │  │ │Ctrl. │ │  │
│  │ │  UI  │ │  │ │  UI  │ │  │ │Screen│ │  │
│  │ │Ctrl. │ │  │ │Ctrl. │ │  │ └──────┘ │  │
│  │ │Screen│ │  │ │Screen│ │  └──────────┘  │
│  │ └──────┘ │  │ └──────┘ │                │
│  └──────────┘  └──────────┘  + Map, Profile│
│                Profile, Notifications, etc. │
├─────────────────────────────────────────────┤
│                 Core Layer                  │
│  ┌───────────────────────────────────────┐  │
│  │             Services                  │  │
│  │  NetworkClient │ ApiService │ Session │  │
│  │  SharedPrefs │ PaymentService │ ImgBB │  │
│  ├───────────────────────────────────────┤  │
│  │             Utilities                 │  │
│  │  DistanceHelper │ MapMarkerHelper     │  │
│  └───────────────────────────────────────┘  │
└─────────────────────────────────────────────┘`}
      />

      <InfoBox type="info" title="Pattern per feature module">
        <ul className="!pl-4">
          <li><code>model/</code> — Data models (JSON serialization/deserialization)</li>
          <li><code>UI/controller/</code> — GetX controllers (business logic, API calls)</li>
          <li><code>UI/screen/</code> — Flutter widget screens (presentation)</li>
        </ul>
      </InfoBox>

      {/* ==================== PROJECT STRUCTURE ==================== */}
      <h2 id="project-structure">Project Structure</h2>

      <CodeBlock
        title="lib/"
        language="text"
        code={`lib/
├── main.dart                          # App entry point
├── controller_binder_screen.dart      # GetX dependency injection
│
├── app/                               # Shared app-level utilities
│   ├── assets.dart                    # Asset path constants
│   ├── color.dart                     # KColors — app color palette
│   ├── resource.dart                  # R class — static access
│   ├── theme_controller.dart          # Theme management
│   ├── loading.dart                   # Loading indicator widget
│   ├── widget_button.dart             # Reusable button widget
│   ├── winput_text.dart               # Reusable text input
│   └── wtext.dart                     # Reusable text widget
│
├── core/                              # Core infrastructure
│   ├── service/
│   │   ├── api_service/
│   │   │   └── api_service.dart       # NetworkService — base API config
│   │   ├── network/
│   │   │   ├── network_client.dart    # Dio-based HTTP client
│   │   │   └── network_responce.dart  # NetworkResponse model
│   │   ├── session/
│   │   │   └── session.dart           # In-memory auth token cache
│   │   ├── shared_preferance/
│   │   │   └── shared_prefarance.dart # SharedPreferences wrapper
│   │   ├── payment/
│   │   │   └── payment_service.dart   # Stripe & SSLCommerz
│   │   └── imgbb/
│   │       └── imgbb_service.dart     # ImgBB image upload
│   └── utils/
│       ├── distance_helper.dart       # Haversine distance & ETA
│       └── map_marker_helper.dart     # Custom SVG map markers
│
├── feature/                           # Feature modules
│   ├── main_screen.dart               # Main scaffold + bottom nav
│   ├── bottom_sheet_Navigation.dart   # Custom bottom navigation
│   │
│   ├── Auth/                          # Authentication
│   │   ├── model/user_model.dart
│   │   └── UI/
│   │       ├── controller/auth_controller.dart
│   │       └── screen/
│   │           ├── splash_screen.dart
│   │           ├── onboarding_screen.dart
│   │           ├── login_screen.dart
│   │           ├── sign_in_screen.dart
│   │           ├── verify_otp_screen.dart
│   │           ├── forgotpassword_screen.dart
│   │           ├── forgot_otp_verify_screen.dart
│   │           └── create_new_password_screen.dart
│   │
│   ├── Home/                          # Home dashboard
│   ├── map/                           # Map & station discovery
│   ├── booking/                       # Booking flow
│   ├── Charging/                      # Charging sessions
│   ├── Notification/                  # Notifications
│   ├── profile/                       # Profile management
│   ├── vehicel model/                 # Vehicle management
│   └── viewdetails/                   # Station detail view`}
      />

      {/* ==================== GETTING STARTED ==================== */}
      <h2 id="getting-started">Getting Started</h2>

      <h3>Prerequisites</h3>
      <ul>
        <li>Flutter SDK ^3.9.2</li>
        <li>Dart SDK</li>
        <li>Android Studio / Xcode</li>
        <li>Google Maps API key</li>
        <li>Stripe publishable key</li>
      </ul>

      <h3>Installation</h3>
      <CodeBlock
        title="Terminal"
        language="bash"
        code={`# Clone the repository
git clone <repo-url>
cd evcharg

# Get dependencies
flutter pub get

# Run the app
flutter run`}
      />

      <div className="screenshot-container my-6">
        <div className="bg-gray-800 px-4 py-2 flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-red-500"></div>
          <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
          <div className="w-3 h-3 rounded-full bg-green-500"></div>
          <span className="text-gray-400 text-xs ml-2">Terminal — flutter pub get</span>
        </div>
        <div className="bg-[var(--color-code-bg)] p-4">
          <p className="text-green-400 text-sm font-mono !mb-1">PS C:\Users\HP\StudioProjects\evcharg&gt; flutter pub get</p>
          <p className="text-gray-300 text-sm font-mono !mb-1">Running &quot;flutter pub get&quot; in evcharg...</p>
          <p className="text-gray-300 text-sm font-mono !mb-1">Resolving dependencies...</p>
          <p className="text-green-400 text-sm font-mono !mb-0">Got dependencies!</p>
        </div>
      </div>

      <InfoBox type="success" title="Screenshot Reference">
        Use the <strong>Pub get</strong> button in the top-right of <code>pubspec.yaml</code> in VS Code/Android Studio,
        or run <code>flutter pub get</code> in the terminal. Both options work the same way.
      </InfoBox>

      {/* ==================== SCREENS & ASSETS ==================== */}
      <h2 id="screens">Screens &amp; Assets</h2>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr>
              <th className="text-left p-3 bg-gray-50 border">Asset</th>
              <th className="text-left p-3 bg-gray-50 border">Description</th>
            </tr>
          </thead>
          <tbody>
            <tr><td className="p-3 border"><code>Splash.png</code></td><td className="p-3 border">Splash/loading screen</td></tr>
            <tr><td className="p-3 border"><code>Onboarding.png</code></td><td className="p-3 border">Onboarding walkthrough</td></tr>
            <tr><td className="p-3 border"><code>login.png</code></td><td className="p-3 border">Login screen background</td></tr>
            <tr><td className="p-3 border"><code>charging.png</code></td><td className="p-3 border">Charging visuals</td></tr>
            <tr><td className="p-3 border"><code>booking_details.png</code></td><td className="p-3 border">Booking details illustration</td></tr>
            <tr><td className="p-3 border"><code>success.png</code></td><td className="p-3 border">Success confirmation screens</td></tr>
            <tr><td className="p-3 border"><code>stopCharging.png</code></td><td className="p-3 border">Charging stopped illustration</td></tr>
            <tr><td className="p-3 border"><code>activeMapIcon.svg</code></td><td className="p-3 border">Custom map marker (available)</td></tr>
            <tr><td className="p-3 border"><code>inactiveMapIcon.svg</code></td><td className="p-3 border">Custom map marker (unavailable)</td></tr>
          </tbody>
        </table>
      </div>

      {/* ==================== CORE SERVICES ==================== */}
      <h2 id="core-services">Core Services</h2>

      <h3>NetworkClient (<code>network_client.dart</code>)</h3>
      <p>Dio-based HTTP client wrapper with interceptors for auth tokens, error handling, and base URL configuration.</p>

      <h3>ApiService (<code>api_service.dart</code>)</h3>
      <p>Base API configuration — sets the production/local base URL for all network calls.</p>

      <h3>Session (<code>session.dart</code>)</h3>
      <p>In-memory auth token cache. Populated on login, cleared on logout.</p>

      <h3>PaymentService (<code>payment_service.dart</code>)</h3>
      <p>Handles both Stripe and SSLCommerz payment flows.</p>

      <h3>ImgBB Service (<code>imgbb_service.dart</code>)</h3>
      <p>Image upload service for profile pictures and other user-uploaded images.</p>

      <h3>Distance Helper (<code>distance_helper.dart</code>)</h3>
      <p>Haversine formula distance calculation and ETA estimation between user and station locations.</p>

      <h3>Map Marker Helper (<code>map_marker_helper.dart</code>)</h3>
      <p>Generates custom SVG-based Google Map markers for active/inactive charging stations.</p>
    </div>
  );
}
