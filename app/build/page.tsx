import { CodeBlock, InfoBox, StepCard } from "@/components/DocComponents";

export default function BuildDeployPage() {
  return (
    <div className="prose max-w-none">
      <h1>🚀 Build &amp; Deploy Guide</h1>
      <p>
        Complete step-by-step guide to configure, build, and deploy the UV Charging Flutter app
        for <strong>Android</strong> and <strong>iOS</strong>. Includes changing app name, app icon,
        building release APK/IPA, and uploading to Play Store and App Store.
      </p>

      {/* ==================== FLUTTER SETUP ==================== */}
      <h2 id="flutter-setup">1. Flutter Project Setup</h2>

      <StepCard step={1} title="Clone & Install Dependencies">
        <p>Clone the repository and install all Flutter dependencies:</p>
        <CodeBlock
          title="Terminal"
          language="bash"
          code={`git clone <repo-url>
cd evcharg
flutter pub get`}
        />
        <p className="mt-2">
          You can also click the <strong>&quot;Pub get&quot;</strong> button in the top-right corner of your
          <code> pubspec.yaml</code> file in VS Code or Android Studio.
        </p>
      </StepCard>

      {/* Screenshot reference for flutter pub get */}
      <div className="border-2 border-slate-200 rounded-xl overflow-hidden my-6">
        <div className="bg-slate-800 px-4 py-2 flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-red-500"></div>
          <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
          <div className="w-3 h-3 rounded-full bg-green-500"></div>
          <span className="text-gray-400 text-xs ml-2">pubspec.yaml — Flutter Pub Get</span>
        </div>
        <div className="bg-slate-900 p-4 font-mono text-sm">
          <div className="flex justify-between items-center mb-3">
            <span className="text-gray-500">Flutter commands</span>
            <div className="flex gap-2">
              <span className="bg-blue-600 text-white px-3 py-1 rounded text-xs font-bold">Pub get</span>
              <span className="text-gray-400 px-3 py-1 text-xs">Pub upgrade</span>
              <span className="text-gray-400 px-3 py-1 text-xs">Pub outdated</span>
            </div>
          </div>
          <div className="text-gray-300 space-y-1">
            <p className="!mb-0"><span className="text-gray-500">56</span>  <span className="text-purple-400">dev_dependencies:</span></p>
            <p className="!mb-0"><span className="text-gray-500">65</span>    <span className="text-cyan-400">flutter_lints: ^5.0.0</span></p>
            <p className="!mb-0"><span className="text-gray-500">67</span>  <span className="text-purple-400">flutter_icons:</span></p>
            <p className="!mb-0"><span className="text-gray-500">68</span>    <span className="text-cyan-400">android: true</span></p>
            <p className="!mb-0"><span className="text-gray-500">69</span>    <span className="text-cyan-400">ios: true</span></p>
            <p className="!mb-0"><span className="text-gray-500">70</span>    <span className="text-cyan-400">image_path: assets/images/logo.png</span></p>
          </div>
          <div className="mt-4 border-t border-gray-700 pt-3">
            <p className="text-green-400 !mb-0">PS C:\Users\HP\StudioProjects\evcharg&gt; <span className="text-white">flutter pub get</span></p>
          </div>
        </div>
      </div>

      <InfoBox type="info" title="Two ways to run pub get">
        <p><strong>Option 1:</strong> Click the <strong>Pub get</strong> button at the top-right of <code>pubspec.yaml</code></p>
        <p><strong>Option 2:</strong> Run <code>flutter pub get</code> in the terminal</p>
      </InfoBox>

      {/* ==================== CHANGE ANDROID NAME ==================== */}
      <h2 id="android-name">2. Change Android App Name</h2>

      <StepCard step={1} title="Open AndroidManifest.xml">
        <p>Navigate to:</p>
        <CodeBlock
          title="File Path"
          language="text"
          code={`android/app/src/main/AndroidManifest.xml`}
        />
      </StepCard>

      <StepCard step={2} title='Change the android:label value'>
        <p>Find the <code>&lt;application&gt;</code> tag and change the <code>android:label</code> attribute:</p>
        <CodeBlock
          title="AndroidManifest.xml"
          language="xml"
          code={`<manifest xmlns:android="http://schemas.android.com/apk/res/android">
    <uses-permission android:name="android.permission.INTERNET"/>
    <uses-permission android:name="android.permission.ACCESS_FINE_LOCATION"/>
    <uses-permission android:name="android.permission.ACCESS_COARSE_LOCATION"/>
    <uses-permission android:name="android.permission.CAMERA"/>

    <application
        android:label="Ev Charging"     ← CHANGE THIS TO YOUR APP NAME
        android:name="\${applicationName}"
        android:icon="@mipmap/ic_launcher"
        android:usesCleartextTraffic="true">
        ...
    </application>
</manifest>`}
        />
      </StepCard>

      {/* Screenshot mockup for Android name change */}
      <div className="border-2 border-slate-200 rounded-xl overflow-hidden my-6">
        <div className="bg-slate-800 px-4 py-2 flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-red-500"></div>
          <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
          <div className="w-3 h-3 rounded-full bg-green-500"></div>
          <span className="text-gray-400 text-xs ml-2">AndroidManifest.xml</span>
        </div>
        <div className="bg-slate-900 p-4 font-mono text-sm text-gray-300 space-y-1">
          <p className="!mb-0"><span className="text-blue-400">&lt;manifest</span> <span className="text-green-400">xmlns:android=</span><span className="text-yellow-300">&quot;http://schemas.android.com/apk/res/android&quot;</span><span className="text-blue-400">&gt;</span></p>
          <p className="!mb-0 pl-4"><span className="text-blue-400">&lt;uses-permission</span> <span className="text-green-400">android:name=</span><span className="text-yellow-300">&quot;android.permission.INTERNET&quot;</span><span className="text-blue-400">/&gt;</span></p>
          <p className="!mb-0 pl-4"><span className="text-blue-400">&lt;uses-permission</span> <span className="text-green-400">android:name=</span><span className="text-yellow-300">&quot;android.permission.ACCESS_FINE_LOCATION&quot;</span><span className="text-blue-400">/&gt;</span></p>
          <p className="!mb-0 pl-4"><span className="text-blue-400">&lt;uses-permission</span> <span className="text-green-400">android:name=</span><span className="text-yellow-300">&quot;android.permission.CAMERA&quot;</span><span className="text-blue-400">/&gt;</span></p>
          <p className="!mb-0"></p>
          <p className="!mb-0 pl-4"><span className="text-blue-400">&lt;application</span></p>
          <p className="!mb-0 pl-8 bg-yellow-500/20 border-l-4 border-yellow-400"><span className="text-green-400">android:label=</span><span className="text-yellow-300 font-bold">&quot;Ev Charging&quot;</span></p>
          <p className="!mb-0 pl-8"><span className="text-green-400">android:name=</span><span className="text-yellow-300">&quot;$&#123;applicationName&#125;&quot;</span></p>
          <p className="!mb-0 pl-8"><span className="text-green-400">android:icon=</span><span className="text-yellow-300">&quot;@mipmap/ic_launcher&quot;</span></p>
          <p className="!mb-0 pl-8"><span className="text-green-400">android:usesCleartextTraffic=</span><span className="text-yellow-300">&quot;true&quot;</span><span className="text-blue-400">&gt;</span></p>
        </div>
      </div>

      <InfoBox type="warning" title="Important">
        Change <code>android:label=&quot;Ev Charging&quot;</code> to your desired app name. This is the name that appears on the device home screen.
      </InfoBox>

      {/* ==================== CHANGE iOS NAME ==================== */}
      <h2 id="ios-name">3. Change iOS App Name</h2>

      <StepCard step={1} title="Open Info.plist">
        <p>Navigate to:</p>
        <CodeBlock
          title="File Path"
          language="text"
          code={`ios/Runner/Info.plist`}
        />
      </StepCard>

      <StepCard step={2} title="Change CFBundleDisplayName">
        <p>Find <code>CFBundleDisplayName</code> and change its value:</p>
        <CodeBlock
          title="Info.plist"
          language="xml"
          code={`<key>CFBundleDevelopmentRegion</key>
<string>$(DEVELOPMENT_LANGUAGE)</string>
<key>CFBundleDisplayName</key>
<string>Ev Charging</string>     ← CHANGE THIS TO YOUR APP NAME
<key>CFBundleExecutable</key>
<string>$(EXECUTABLE_NAME)</string>
<key>CFBundleIdentifier</key>
<string>$(PRODUCT_BUNDLE_IDENTIFIER)</string>
<key>CFBundleName</key>
<string>evcharg</string>         ← ALSO CHANGE THIS`}
        />
      </StepCard>

      {/* Screenshot mockup for iOS name change */}
      <div className="border-2 border-slate-200 rounded-xl overflow-hidden my-6">
        <div className="bg-slate-800 px-4 py-2 flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-red-500"></div>
          <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
          <div className="w-3 h-3 rounded-full bg-green-500"></div>
          <span className="text-gray-400 text-xs ml-2">Info.plist</span>
        </div>
        <div className="bg-slate-900 p-4 font-mono text-sm text-gray-300 space-y-1">
          <p className="!mb-0"><span className="text-blue-400">&lt;key&gt;</span>CFBundleDevelopmentRegion<span className="text-blue-400">&lt;/key&gt;</span></p>
          <p className="!mb-0"><span className="text-blue-400">&lt;string&gt;</span>$(DEVELOPMENT_LANGUAGE)<span className="text-blue-400">&lt;/string&gt;</span></p>
          <p className="!mb-0"><span className="text-blue-400">&lt;key&gt;</span>CFBundleDisplayName<span className="text-blue-400">&lt;/key&gt;</span></p>
          <p className="!mb-0 bg-yellow-500/20 border-l-4 border-yellow-400"><span className="text-blue-400">&lt;string&gt;</span><span className="font-bold text-yellow-300">Ev Charging</span><span className="text-blue-400">&lt;/string&gt;</span></p>
          <p className="!mb-0"><span className="text-blue-400">&lt;key&gt;</span>CFBundleExecutable<span className="text-blue-400">&lt;/key&gt;</span></p>
          <p className="!mb-0"><span className="text-blue-400">&lt;string&gt;</span>$(EXECUTABLE_NAME)<span className="text-blue-400">&lt;/string&gt;</span></p>
          <p className="!mb-0"><span className="text-blue-400">&lt;key&gt;</span>CFBundleIdentifier<span className="text-blue-400">&lt;/key&gt;</span></p>
          <p className="!mb-0"><span className="text-blue-400">&lt;string&gt;</span>$(PRODUCT_BUNDLE_IDENTIFIER)<span className="text-blue-400">&lt;/string&gt;</span></p>
          <p className="!mb-0"><span className="text-blue-400">&lt;key&gt;</span>CFBundleName<span className="text-blue-400">&lt;/key&gt;</span></p>
          <p className="!mb-0"><span className="text-blue-400">&lt;string&gt;</span>evcharg<span className="text-blue-400">&lt;/string&gt;</span></p>
        </div>
      </div>

      {/* ==================== CHANGE APP ICON ==================== */}
      <h2 id="app-icon">4. Change App Icon (Android &amp; iOS)</h2>

      <InfoBox type="info" title="Uses flutter_launcher_icons package">
        The app icon is configured via the <code>flutter_icons</code> section in <code>pubspec.yaml</code>.
        This generates icons for both Android and iOS from a single source image.
      </InfoBox>

      <StepCard step={1} title="Prepare Your Icon Image">
        <p>Create a <strong>1024×1024 PNG</strong> icon image and place it in:</p>
        <CodeBlock
          title="Icon Path"
          language="text"
          code={`assets/images/logo.png`}
        />
        <p>Requirements:</p>
        <ul>
          <li>PNG format, 1024×1024 pixels</li>
          <li>No transparency for iOS (use solid background)</li>
          <li>No rounded corners — the OS handles that</li>
        </ul>
      </StepCard>

      <StepCard step={2} title="Configure pubspec.yaml">
        <p>Make sure the <code>flutter_icons</code> section in <code>pubspec.yaml</code> is configured:</p>
        <CodeBlock
          title="pubspec.yaml"
          language="yaml"
          code={`flutter_icons:
  android: true
  ios: true
  image_path: assets/images/logo.png
  adaptive_icon_background: "#0B0A10"
  adaptive_icon_foreground: assets/images/logo.png`}
        />
      </StepCard>

      {/* Screenshot mockup for pubspec icon config */}
      <div className="border-2 border-slate-200 rounded-xl overflow-hidden my-6">
        <div className="bg-slate-800 px-4 py-2 flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-red-500"></div>
          <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
          <div className="w-3 h-3 rounded-full bg-green-500"></div>
          <span className="text-gray-400 text-xs ml-2">pubspec.yaml — flutter_icons configuration</span>
        </div>
        <div className="bg-slate-900 p-4 font-mono text-sm text-gray-300 space-y-1">
          <p className="!mb-0"><span className="text-gray-500">67</span>  <span className="text-purple-400 bg-green-500/10 border-l-4 border-green-400 pl-2">flutter_icons:</span></p>
          <p className="!mb-0"><span className="text-gray-500">68</span>    <span className="text-cyan-400 bg-green-500/10 border-l-4 border-green-400 pl-2">android: true</span></p>
          <p className="!mb-0"><span className="text-gray-500">69</span>    <span className="text-cyan-400 bg-green-500/10 border-l-4 border-green-400 pl-2">ios: true</span></p>
          <p className="!mb-0"><span className="text-gray-500">70</span>    <span className="text-cyan-400 bg-green-500/10 border-l-4 border-green-400 pl-2">image_path: assets/images/logo.png</span></p>
          <p className="!mb-0"><span className="text-gray-500">71</span>    <span className="text-cyan-400 bg-green-500/10 border-l-4 border-green-400 pl-2">adaptive_icon_background: &quot;#0B0A10&quot;</span></p>
          <p className="!mb-0"><span className="text-gray-500">72</span>    <span className="text-cyan-400 bg-green-500/10 border-l-4 border-green-400 pl-2">adaptive_icon_foreground: assets/images/logo.png</span></p>
        </div>
      </div>

      <StepCard step={3} title="Generate the Icons">
        <p>Run these commands in order:</p>
        <CodeBlock
          title="Terminal"
          language="bash"
          code={`flutter pub get
dart run flutter_launcher_icons`}
        />
        <p className="mt-2 text-green-600 font-semibold">✅ This will generate all required icon sizes for both Android and iOS automatically!</p>
      </StepCard>

      <InfoBox type="success" title="What gets generated">
        <ul className="!pl-4">
          <li><strong>Android:</strong> <code>mipmap-mdpi</code>, <code>mipmap-hdpi</code>, <code>mipmap-xhdpi</code>, <code>mipmap-xxhdpi</code>, <code>mipmap-xxxhdpi</code> icon variants</li>
          <li><strong>iOS:</strong> All required <code>AppIcon</code> sizes in <code>Assets.xcassets</code></li>
          <li><strong>Android Adaptive:</strong> Foreground + background layers for Android 8.0+ adaptive icons</li>
        </ul>
      </InfoBox>

      {/* ==================== BUILD APK ==================== */}
      <h2 id="build-apk">5. Build Android APK</h2>

      <StepCard step={1} title="Build Release APK">
        <CodeBlock
          title="Terminal"
          language="bash"
          code={`# Build release APK
flutter build apk --release

# Or build split APKs per ABI (smaller file sizes)
flutter build apk --split-per-abi --release`}
        />
        <p className="mt-2">Output location:</p>
        <CodeBlock
          title="Output"
          language="text"
          code={`build/app/outputs/flutter-apk/app-release.apk

# If split-per-abi:
build/app/outputs/flutter-apk/app-arm64-v8a-release.apk
build/app/outputs/flutter-apk/app-armeabi-v7a-release.apk
build/app/outputs/flutter-apk/app-x86_64-release.apk`}
        />
      </StepCard>

      <StepCard step={2} title="Build App Bundle (for Play Store)">
        <p>Google Play Store requires <strong>AAB (Android App Bundle)</strong> format:</p>
        <CodeBlock
          title="Terminal"
          language="bash"
          code={`flutter build appbundle --release`}
        />
        <p className="mt-2">Output location:</p>
        <CodeBlock
          title="Output"
          language="text"
          code={`build/app/outputs/bundle/release/app-release.aab`}
        />
      </StepCard>

      <InfoBox type="warning" title="Signing the APK">
        For Play Store release, you need to sign the app. Create a keystore file:
        <CodeBlock
          title="Terminal"
          language="bash"
          code={`keytool -genkey -v -keystore ~/upload-keystore.jks -keyalg RSA \\
  -keysize 2048 -validity 10000 -alias upload`}
        />
        <p>Then configure <code>android/key.properties</code> and update <code>android/app/build.gradle</code>.</p>
      </InfoBox>

      {/* ==================== BUILD iOS ==================== */}
      <h2 id="build-ios">6. Build iOS IPA</h2>

      <InfoBox type="warning" title="Requirements">
        <ul className="!pl-4">
          <li>macOS with Xcode installed</li>
          <li>Apple Developer account ($99/year)</li>
          <li>Valid provisioning profile and signing certificate</li>
        </ul>
      </InfoBox>

      <StepCard step={1} title="Configure Xcode Project">
        <CodeBlock
          title="Terminal"
          language="bash"
          code={`cd ios
pod install
cd ..
open ios/Runner.xcworkspace`}
        />
        <p className="mt-2">In Xcode, set:</p>
        <ul>
          <li>Bundle Identifier</li>
          <li>Team (your Apple Developer account)</li>
          <li>Signing Certificate</li>
          <li>Minimum iOS version</li>
        </ul>
      </StepCard>

      <StepCard step={2} title="Build IPA">
        <CodeBlock
          title="Terminal"
          language="bash"
          code={`flutter build ipa --release`}
        />
        <p className="mt-2">Output location:</p>
        <CodeBlock
          title="Output"
          language="text"
          code={`build/ios/ipa/evcharg.ipa`}
        />
      </StepCard>

      {/* ==================== PLAY STORE ==================== */}
      <h2 id="play-store">7. Upload to Google Play Store</h2>

      <div className="space-y-4">
        <StepCard step={1} title="Create Play Console Account">
          <p>Go to <a href="https://play.google.com/console" target="_blank" rel="noopener noreferrer" className="text-green-600 underline">Google Play Console</a> and pay the one-time $25 registration fee.</p>
        </StepCard>

        <StepCard step={2} title="Create New App">
          <ul>
            <li>Click <strong>&quot;Create app&quot;</strong></li>
            <li>Fill in app name, language, app/game type, free/paid</li>
            <li>Accept the developer agreement</li>
          </ul>
        </StepCard>

        <StepCard step={3} title="Complete Store Listing">
          <ul>
            <li><strong>Short description</strong> (80 chars max)</li>
            <li><strong>Full description</strong> (4000 chars max)</li>
            <li><strong>Screenshots</strong> — minimum 2, at least phone + 7-inch tablet</li>
            <li><strong>Feature graphic</strong> — 1024×500 PNG</li>
            <li><strong>App icon</strong> — 512×512 PNG (32-bit, no alpha)</li>
            <li><strong>Category</strong> — Auto &amp; Vehicles / Tools</li>
            <li><strong>Contact details</strong> — email, website, phone</li>
          </ul>
        </StepCard>

        <StepCard step={4} title="Content Rating">
          <p>Complete the content rating questionnaire to receive IARC and other ratings.</p>
        </StepCard>

        <StepCard step={5} title="Pricing & Distribution">
          <p>Set the app as Free or Paid, select target countries.</p>
        </StepCard>

        <StepCard step={6} title="Upload AAB File">
          <ul>
            <li>Go to <strong>Production → Create new release</strong></li>
            <li>Upload your <code>app-release.aab</code> file</li>
            <li>Add release notes</li>
            <li>Click <strong>&quot;Review release&quot;</strong> → <strong>&quot;Start rollout to production&quot;</strong></li>
          </ul>
        </StepCard>

        <StepCard step={7} title="Wait for Review">
          <p>Google typically reviews new apps within <strong>1-7 days</strong>. You&apos;ll get an email when approved.</p>
        </StepCard>
      </div>

      {/* ==================== APP STORE ==================== */}
      <h2 id="app-store">8. Upload to Apple App Store</h2>

      <div className="space-y-4">
        <StepCard step={1} title="Create App Store Connect Account">
          <p>Go to <a href="https://appstoreconnect.apple.com" target="_blank" rel="noopener noreferrer" className="text-green-600 underline">App Store Connect</a>. Requires Apple Developer Program ($99/year).</p>
        </StepCard>

        <StepCard step={2} title="Create New App">
          <ul>
            <li>Click <strong>&quot;+&quot;</strong> → <strong>&quot;New App&quot;</strong></li>
            <li>Select iOS platform</li>
            <li>Fill in: Name, Primary Language, Bundle ID, SKU</li>
          </ul>
        </StepCard>

        <StepCard step={3} title="Upload Build via Xcode or Transporter">
          <CodeBlock
            title="Option A — Using Flutter CLI"
            language="bash"
            code={`flutter build ipa --release
# Then upload via Transporter app or:
xcrun altool --upload-app --type ios \\
  --file build/ios/ipa/evcharg.ipa \\
  --apiKey <key> --apiIssuer <issuer>`}
          />
          <p className="mt-2"><strong>Option B:</strong> Open <code>ios/Runner.xcworkspace</code> in Xcode → Product → Archive → Distribute App</p>
        </StepCard>

        <StepCard step={4} title="Complete App Information">
          <ul>
            <li><strong>Screenshots</strong> — 6.7&quot;, 6.5&quot;, 5.5&quot; iPhone sizes (minimum)</li>
            <li><strong>Description</strong>, Keywords, Support URL, Marketing URL</li>
            <li><strong>App category</strong> — Navigation or Utilities</li>
            <li><strong>Privacy Policy URL</strong> (required)</li>
            <li><strong>Age rating</strong></li>
          </ul>
        </StepCard>

        <StepCard step={5} title="Submit for Review">
          <p>Click <strong>&quot;Submit for Review&quot;</strong>. Apple typically reviews within <strong>24-48 hours</strong>.</p>
        </StepCard>
      </div>

      {/* ==================== QUICK REFERENCE ==================== */}
      <h2 id="quick-reference">Quick Reference Summary</h2>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr>
              <th className="text-left p-3 bg-gray-50 border">Task</th>
              <th className="text-left p-3 bg-gray-50 border">File / Command</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="p-3 border font-semibold">Change Android App Name</td>
              <td className="p-3 border"><code>android/app/src/main/AndroidManifest.xml</code> → <code>android:label</code></td>
            </tr>
            <tr>
              <td className="p-3 border font-semibold">Change iOS App Name</td>
              <td className="p-3 border"><code>ios/Runner/Info.plist</code> → <code>CFBundleDisplayName</code></td>
            </tr>
            <tr>
              <td className="p-3 border font-semibold">Change App Icon</td>
              <td className="p-3 border">
                <code>pubspec.yaml</code> → <code>flutter_icons</code> section, then run:<br />
                <code>flutter pub get &amp;&amp; dart run flutter_launcher_icons</code>
              </td>
            </tr>
            <tr>
              <td className="p-3 border font-semibold">Build Android APK</td>
              <td className="p-3 border"><code>flutter build apk --release</code></td>
            </tr>
            <tr>
              <td className="p-3 border font-semibold">Build Android AAB</td>
              <td className="p-3 border"><code>flutter build appbundle --release</code></td>
            </tr>
            <tr>
              <td className="p-3 border font-semibold">Build iOS IPA</td>
              <td className="p-3 border"><code>flutter build ipa --release</code></td>
            </tr>
            <tr>
              <td className="p-3 border font-semibold">Upload to Play Store</td>
              <td className="p-3 border">Upload <code>.aab</code> to Google Play Console → Production</td>
            </tr>
            <tr>
              <td className="p-3 border font-semibold">Upload to App Store</td>
              <td className="p-3 border">Upload <code>.ipa</code> via Xcode/Transporter to App Store Connect</td>
            </tr>
          </tbody>
        </table>
      </div>

      <InfoBox type="success" title="All Done!">
        After completing these steps, your app will be live on both Google Play Store and Apple App Store.
        Remember to test thoroughly before submitting for review!
      </InfoBox>
    </div>
  );
}
