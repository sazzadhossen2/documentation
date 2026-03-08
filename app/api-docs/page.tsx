import { CodeBlock, EndpointCard, InfoBox } from "@/components/DocComponents";

export default function ApiDocsPage() {
  return (
    <div className="prose max-w-none">
      <h1>API Reference</h1>
      <p>
        Complete REST API documentation for the UV Charging backend. Base URL:{" "}
        <code>https://uv-charging-backend-1.onrender.com/api/v1</code>
      </p>

      <InfoBox type="info" title="Authentication">
        Most endpoints require a Bearer token. Include{" "}
        <code>Authorization: Bearer &lt;token&gt;</code> in the request header.
        Date format used: <code>&quot;dd MMM, Day&quot;</code> — e.g.{" "}
        <code>&quot;08 Mar, Sun&quot;</code>
      </InfoBox>

      <div className="bg-[var(--color-code-bg)] rounded-xl p-5 my-6">
        <h3 className="text-white !mt-0 !mb-3 text-base">Standard Response Format</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <span className="text-xs text-green-400 font-mono">Success</span>
            <CodeBlock
              code={`{
  "status": "Success",
  "message": "...",
  "data": { ... }
}`}
            />
          </div>
          <div>
            <span className="text-xs text-red-400 font-mono">Error</span>
            <CodeBlock
              code={`{
  "status": "fail",
  "message": "Error reason here"
}`}
            />
          </div>
        </div>
      </div>

      {/* ==================== AUTHENTICATION ==================== */}
      <h2 id="authentication">1. Authentication</h2>

      <EndpointCard method="POST" path="/Register" description="Register a new user. OTP is sent to the provided email.">
        <CodeBlock
          title="Request Body"
          language="json"
          code={`{
  "fullName": "John Doe",
  "email": "john@example.com",
  "password": "Password@123",
  "phone": "+8801700000000"
}`}
        />
        <CodeBlock
          title="Response 200"
          language="json"
          code={`{
  "status": "Success",
  "message": "OTP sent to email.",
  "data": {
    "_id": "...",
    "fullName": "John Doe",
    "email": "john@example.com",
    "isVerified": false
  }
}`}
        />
      </EndpointCard>

      <EndpointCard method="POST" path="/Login" description="Login with email + password. Returns JWT token.">
        <CodeBlock
          title="Request Body"
          language="json"
          code={`{ "email": "john@example.com", "password": "Password@123" }`}
        />
        <CodeBlock
          title="Response 200"
          language="json"
          code={`{
  "status": "Success",
  "message": "Login successful.",
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIs...",
    "user": {
      "_id": "...",
      "fullName": "John Doe",
      "email": "john@example.com",
      "isVerified": true
    }
  }
}`}
        />
      </EndpointCard>

      <EndpointCard method="POST" path="/VerifyOTP" description="Verify the OTP sent after registration or forgot password.">
        <CodeBlock title="Request Body" language="json" code={`{ "email": "john@example.com", "otp": "123456" }`} />
      </EndpointCard>

      <EndpointCard method="POST" path="/ResendOTP" description="Resend OTP to email.">
        <CodeBlock title="Request Body" language="json" code={`{ "email": "john@example.com" }`} />
      </EndpointCard>

      <EndpointCard method="POST" path="/GoogleLogin" description="Login or register via Google OAuth token.">
        <CodeBlock title="Request Body" language="json" code={`{ "idToken": "google_id_token_here" }`} />
      </EndpointCard>

      <EndpointCard method="POST" path="/ForgotPassword" description="Send OTP to email for password reset.">
        <CodeBlock title="Request Body" language="json" code={`{ "email": "john@example.com" }`} />
      </EndpointCard>

      <EndpointCard method="POST" path="/VerifyForgotOTP" description="Verify OTP received from /ForgotPassword.">
        <CodeBlock title="Request Body" language="json" code={`{ "email": "john@example.com", "otp": "123456" }`} />
      </EndpointCard>

      <EndpointCard method="POST" path="/ResetPassword" description="Set a new password after OTP verification.">
        <CodeBlock title="Request Body" language="json" code={`{ "email": "john@example.com", "password": "NewPassword@123" }`} />
      </EndpointCard>

      <EndpointCard method="GET" path="/UserLogout" description="Logout (clears cookie/token on server if applicable)." />

      {/* ==================== PROFILE ==================== */}
      <h2 id="profile">2. Profile</h2>

      <EndpointCard method="GET" path="/Profile" description="Get the authenticated user's profile." auth>
        <CodeBlock
          title="Response 200"
          language="json"
          code={`{
  "status": "Success",
  "data": {
    "_id": "...",
    "fullName": "John Doe",
    "email": "john@example.com",
    "phone": "+8801700000000",
    "profileImage": "https://...",
    "isVerified": true,
    "authProvider": "email"
  }
}`}
        />
      </EndpointCard>

      <EndpointCard method="PUT" path="/UpdateProfile" description="Update name, phone, or profile image. Supports multipart/form-data for image upload." auth>
        <div className="overflow-x-auto my-3">
          <table className="w-full text-sm">
            <thead>
              <tr>
                <th className="text-left p-2 bg-gray-50 border">Field</th>
                <th className="text-left p-2 bg-gray-50 border">Type</th>
                <th className="text-left p-2 bg-gray-50 border">Required</th>
              </tr>
            </thead>
            <tbody>
              <tr><td className="p-2 border"><code>fullName</code></td><td className="p-2 border">string</td><td className="p-2 border">No</td></tr>
              <tr><td className="p-2 border"><code>phone</code></td><td className="p-2 border">string</td><td className="p-2 border">No</td></tr>
              <tr><td className="p-2 border"><code>profileImage</code></td><td className="p-2 border">file (binary)</td><td className="p-2 border">No</td></tr>
            </tbody>
          </table>
        </div>
      </EndpointCard>

      {/* ==================== VEHICLES ==================== */}
      <h2 id="vehicles">3. Vehicles</h2>

      <EndpointCard method="GET" path="/MyVehicles" description="Get all vehicles for the authenticated user." auth />

      <EndpointCard method="POST" path="/MyVehicles" description="Add a new vehicle. Sets it as active and deactivates all other vehicles." auth>
        <CodeBlock
          title="Request Body"
          language="json"
          code={`{
  "modelId": "64f1a2b3c4d5e6f7a8b9c0d1",
  "connectorType": "CCS2",
  "batteryCapacityKwh": 75
}`}
        />
      </EndpointCard>

      <EndpointCard method="DELETE" path="/MyVehicles/:id" description="Delete a vehicle by ID." auth />

      <EndpointCard method="PUT" path="/MyVehicles/:id/toggle" description="Toggle vehicle Active / Disabled. Activating a vehicle deactivates all others." auth />

      <EndpointCard method="GET" path="/VehicleBrands" description="Get all vehicle brands (for Set-Up Vehicle step 1)." auth />

      <EndpointCard method="GET" path="/VehicleModels/:brandId" description="Get all models for a specific brand (step 2)." auth />

      <EndpointCard method="GET" path="/VehicleModelDetail/:modelId" description="Get detail of a specific model." auth />

      <EndpointCard method="GET" path="/ConnectorTypes" description="Get static list of connector types (step 3)." auth />

      {/* ==================== SAVED LOCATIONS ==================== */}
      <h2 id="saved-locations">4. Saved Locations</h2>

      <EndpointCard method="GET" path="/SavedLocations" description="Get user's saved locations." auth />

      <EndpointCard method="POST" path="/SavedLocations/toggle" description="Add or remove a saved location (toggles by address)." auth>
        <CodeBlock
          title="Request Body"
          language="json"
          code={`{
  "name": "Home",
  "address": "123 Main St, Dhaka",
  "latitude": 23.8103,
  "longitude": 90.4125
}`}
        />
      </EndpointCard>

      {/* ==================== FAVOURITE STATIONS ==================== */}
      <h2 id="favourite-stations">5. Favourite Stations</h2>

      <EndpointCard method="GET" path="/FavouriteStations" description="Get user's favourite stations." auth />

      <EndpointCard method="POST" path="/FavouriteStations/toggle" description="Add or remove a station from favourites." auth>
        <CodeBlock title="Request Body" language="json" code={`{ "stationId": "64f1a2b3c4d5e6f7a8b9c0d1" }`} />
      </EndpointCard>

      {/* ==================== NOTIFICATIONS ==================== */}
      <h2 id="notifications">6. Notifications</h2>

      <EndpointCard method="GET" path="/Notifications" description="Get user's notification settings." auth />

      <EndpointCard method="PATCH" path="/Notifications" description="Update notification preferences." auth>
        <CodeBlock
          title="Request Body"
          language="json"
          code={`{ "generalNotification": true, "emailNotification": false, "vibration": true }`}
        />
      </EndpointCard>

      <EndpointCard method="GET" path="/NotificationInbox" description="Get inbox notifications (paginated). Query: ?page=1&limit=20" auth />

      <EndpointCard method="PUT" path="/notifications/:id/read" description="Mark a single notification as read." auth />

      <EndpointCard method="PUT" path="/notifications/all/read" description="Mark all notifications as read." auth />

      {/* ==================== REVIEWS ==================== */}
      <h2 id="reviews">7. Reviews</h2>

      <EndpointCard method="POST" path="/SubmitReview" description="Submit a review for a station." auth>
        <CodeBlock
          title="Request Body"
          language="json"
          code={`{
  "stationId": "64f1a2b3c4d5e6f7a8b9c0d1",
  "rating": 5,
  "description": "Great charging experience!"
}`}
        />
      </EndpointCard>

      {/* ==================== STATIONS ==================== */}
      <h2 id="stations">8. Stations</h2>

      <EndpointCard method="GET" path="/NearestStations" description="Get all charging stations sorted nearest-first using real GPS distance ($geoNear). If no coordinates provided → returns all sorted by static distanceKm." auth>
        <div className="overflow-x-auto my-3">
          <table className="w-full text-sm">
            <thead>
              <tr>
                <th className="text-left p-2 bg-gray-50 border">Param</th>
                <th className="text-left p-2 bg-gray-50 border">Type</th>
                <th className="text-left p-2 bg-gray-50 border">Required</th>
                <th className="text-left p-2 bg-gray-50 border">Description</th>
              </tr>
            </thead>
            <tbody>
              <tr><td className="p-2 border"><code>latitude</code></td><td className="p-2 border">number</td><td className="p-2 border">No</td><td className="p-2 border">User&apos;s current latitude</td></tr>
              <tr><td className="p-2 border"><code>longitude</code></td><td className="p-2 border">number</td><td className="p-2 border">No</td><td className="p-2 border">User&apos;s current longitude</td></tr>
            </tbody>
          </table>
        </div>
      </EndpointCard>

      <EndpointCard method="GET" path="/StationDetail/:id" description="Get full station detail. Pass user location for real driving distance via Google. Pass date to get slot availability." auth>
        <div className="overflow-x-auto my-3">
          <table className="w-full text-sm">
            <thead>
              <tr>
                <th className="text-left p-2 bg-gray-50 border">Param</th>
                <th className="text-left p-2 bg-gray-50 border">Type</th>
                <th className="text-left p-2 bg-gray-50 border">Description</th>
              </tr>
            </thead>
            <tbody>
              <tr><td className="p-2 border"><code>latitude</code></td><td className="p-2 border">number</td><td className="p-2 border">User&apos;s latitude (for Google distance)</td></tr>
              <tr><td className="p-2 border"><code>longitude</code></td><td className="p-2 border">number</td><td className="p-2 border">User&apos;s longitude</td></tr>
              <tr><td className="p-2 border"><code>date</code></td><td className="p-2 border">string</td><td className="p-2 border">e.g. &quot;08 Mar, Sun&quot;</td></tr>
            </tbody>
          </table>
        </div>
      </EndpointCard>

      {/* ==================== BOOKINGS ==================== */}
      <h2 id="bookings">9. Bookings</h2>

      <InfoBox type="info" title="Booking Flow">
        The booking flow follows: Select Station → Pick Date → Pick Slot → Select Vehicle → Confirm → Pay → Navigate → Arrive → Charge
      </InfoBox>

      <EndpointCard method="POST" path="/CreateBooking" description="Create a new booking." auth>
        <CodeBlock
          title="Request Body"
          language="json"
          code={`{
  "stationId": "...",
  "vehicleId": "...",
  "slotId": "...",
  "date": "08 Mar, Sun",
  "startTime": "09:00",
  "endTime": "10:00"
}`}
        />
      </EndpointCard>

      <EndpointCard method="GET" path="/MyBookings" description="Get user's bookings. Filter by status: ?status=Upcoming|Completed|Cancelled" auth />

      <EndpointCard method="GET" path="/BookingDetail/:id" description="Get full booking detail by ID." auth />

      <EndpointCard method="PUT" path="/CancelBooking/:id" description="Cancel a booking." auth />

      {/* ==================== PAYMENT ==================== */}
      <h2 id="payment">10. Payment</h2>

      <EndpointCard method="POST" path="/CreatePaymentIntent" description="Create a Stripe payment intent for a booking." auth>
        <CodeBlock
          title="Request Body"
          language="json"
          code={`{ "bookingId": "64f1a2b3c4d5e6f7a8b9c0d1" }`}
        />
      </EndpointCard>

      <EndpointCard method="POST" path="/SSLCommerzInit" description="Initialize SSLCommerz payment for a booking." auth>
        <CodeBlock
          title="Request Body"
          language="json"
          code={`{ "bookingId": "64f1a2b3c4d5e6f7a8b9c0d1" }`}
        />
      </EndpointCard>

      {/* ==================== NAVIGATION & ARRIVAL ==================== */}
      <h2 id="navigation">11. Navigation &amp; Arrival</h2>

      <EndpointCard method="POST" path="/StartNavigation/:bookingId" description="Mark navigation started for a booking." auth />

      <EndpointCard method="POST" path="/ConfirmArrival/:bookingId" description="Confirm arrival at station (via QR scan or manual)." auth>
        <CodeBlock title="Request Body" language="json" code={`{ "qrToken": "station_qr_token_here" }`} />
      </EndpointCard>

      {/* ==================== CHARGING SESSION ==================== */}
      <h2 id="charging-session">12. Charging Session</h2>

      <EndpointCard method="POST" path="/StartCharging/:bookingId" description="Start a charging session." auth />

      <EndpointCard method="POST" path="/StopCharging/:bookingId" description="Stop a charging session." auth />

      <EndpointCard method="POST" path="/ExtendCharging/:bookingId" description="Extend a charging session by additional slots." auth>
        <CodeBlock
          title="Request Body"
          language="json"
          code={`{ "additionalSlots": 2 }`}
        />
      </EndpointCard>

      <EndpointCard method="GET" path="/ChargingStatus/:bookingId" description="Get live charging session status." auth />

      {/* ==================== ADMIN ==================== */}
      <h2 id="admin">13. Admin APIs</h2>

      <InfoBox type="warning" title="Admin Authentication">
        Admin endpoints require admin JWT token. Login via <code>POST /admin/login</code>.
        Default credentials: <code>admin@uvcharging.com</code> / <code>Admin@1234</code>
      </InfoBox>

      <h3>Admin Auth</h3>
      <EndpointCard method="POST" path="/admin/login" description="Admin login. Returns JWT token.">
        <CodeBlock
          title="Request Body"
          language="json"
          code={`{ "email": "admin@uvcharging.com", "password": "Admin@1234" }`}
        />
      </EndpointCard>

      <h3>Admin Dashboard</h3>
      <EndpointCard method="GET" path="/admin/dashboard" description="Get dashboard stats: totalUsers, totalBookings, totalStations, totalSessions, totalReviews, totalBrands, totalRevenue." auth />

      <h3>Admin Brands</h3>
      <EndpointCard method="GET" path="/admin/brands" description="List all vehicle brands." auth />
      <EndpointCard method="POST" path="/admin/brands" description="Create a new brand (name + image URL)." auth />
      <EndpointCard method="PUT" path="/admin/brands/:id" description="Update a brand." auth />
      <EndpointCard method="DELETE" path="/admin/brands/:id" description="Delete a brand." auth />

      <h3>Admin Vehicle Models</h3>
      <EndpointCard method="GET" path="/admin/models" description="List all models. Optional filter: ?brandId=..." auth />
      <EndpointCard method="POST" path="/admin/models" description="Create a new model." auth />
      <EndpointCard method="PUT" path="/admin/models/:id" description="Update a model." auth />
      <EndpointCard method="DELETE" path="/admin/models/:id" description="Delete a model." auth />

      <h3>Admin Stations</h3>
      <EndpointCard method="GET" path="/admin/stations" description="List all stations." auth />
      <EndpointCard method="POST" path="/admin/stations" description="Create a new station with full config (name, address, slots, amenities, images, pricing)." auth />
      <EndpointCard method="PUT" path="/admin/stations/:id" description="Update a station." auth />
      <EndpointCard method="DELETE" path="/admin/stations/:id" description="Delete a station." auth />
      <EndpointCard method="POST" path="/admin/stations/:id/qr" description="Generate or regenerate QR code for a station." auth />

      <h3>Admin Users</h3>
      <EndpointCard method="GET" path="/admin/users" description="List all users." auth />
      <EndpointCard method="DELETE" path="/admin/users/:id" description="Delete a user." auth />

      <h3>Admin Bookings &amp; Reviews</h3>
      <EndpointCard method="GET" path="/admin/bookings" description="List all bookings." auth />
      <EndpointCard method="GET" path="/admin/reviews" description="List all reviews." auth />

      <h3>Public Endpoints</h3>
      <EndpointCard method="GET" path="/public/station-qr/:id" description="Get public QR page data for a station. No auth required." />
    </div>
  );
}
