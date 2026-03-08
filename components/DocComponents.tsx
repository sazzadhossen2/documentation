export function CodeBlock({
  code,
  language = "json",
  title,
}: {
  code: string;
  language?: string;
  title?: string;
}) {
  return (
    <div className="my-4 rounded-lg overflow-hidden border border-[var(--color-border)]">
      {title && (
        <div className="bg-[var(--color-code-bg)] px-4 py-2 border-b border-gray-700 flex items-center justify-between">
          <span className="text-xs text-gray-400 font-mono">{title}</span>
          <span className="text-xs text-gray-500 uppercase">{language}</span>
        </div>
      )}
      <pre className="bg-[var(--color-code-bg)] p-4 overflow-x-auto">
        <code className="text-sm text-[var(--color-code-text)] font-mono whitespace-pre">
          {code}
        </code>
      </pre>
    </div>
  );
}

export function MethodBadge({ method }: { method: string }) {
  const colors: Record<string, string> = {
    GET: "bg-blue-100 text-blue-700 border-blue-200",
    POST: "bg-green-100 text-green-700 border-green-200",
    PUT: "bg-yellow-100 text-yellow-700 border-yellow-200",
    PATCH: "bg-orange-100 text-orange-700 border-orange-200",
    DELETE: "bg-red-100 text-red-700 border-red-200",
  };

  return (
    <span
      className={`inline-block px-2.5 py-1 rounded-md text-xs font-bold border ${
        colors[method] || "bg-gray-100 text-gray-700 border-gray-200"
      }`}
    >
      {method}
    </span>
  );
}

export function EndpointCard({
  method,
  path,
  description,
  auth,
  children,
}: {
  method: string;
  path: string;
  description: string;
  auth?: boolean;
  children?: React.ReactNode;
}) {
  return (
    <div className="border border-[var(--color-border)] rounded-xl p-5 my-4 hover:shadow-md transition-shadow bg-white">
      <div className="flex flex-wrap items-center gap-3 mb-2">
        <MethodBadge method={method} />
        <code className="text-sm font-mono font-semibold text-[var(--color-text)] break-all">
          {path}
        </code>
        {auth && (
          <span className="ml-auto text-xs bg-amber-50 text-amber-700 px-2 py-1 rounded-full border border-amber-200 flex items-center gap-1">
            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
            </svg>
            Auth Required
          </span>
        )}
      </div>
      <p className="text-sm text-[var(--color-text-muted)] mb-3">{description}</p>
      {children}
    </div>
  );
}

export function InfoBox({
  type = "info",
  title,
  children,
}: {
  type?: "info" | "warning" | "error" | "success";
  title?: string;
  children: React.ReactNode;
}) {
  const styles = {
    info: "bg-blue-50 border-blue-200 text-blue-800",
    warning: "bg-amber-50 border-amber-200 text-amber-800",
    error: "bg-red-50 border-red-200 text-red-800",
    success: "bg-green-50 border-green-200 text-green-800",
  };

  const icons = {
    info: "ℹ️",
    warning: "⚠️",
    error: "❌",
    success: "✅",
  };

  return (
    <div className={`rounded-lg border p-4 my-4 ${styles[type]}`}>
      <div className="flex items-start gap-2">
        <span className="text-lg">{icons[type]}</span>
        <div>
          {title && <p className="font-semibold mb-1">{title}</p>}
          <div className="text-sm">{children}</div>
        </div>
      </div>
    </div>
  );
}

export function FeatureCard({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
}) {
  return (
    <div className="bg-white border border-[var(--color-border)] rounded-xl p-6 hover:shadow-lg transition-all hover:-translate-y-1">
      <div className="w-12 h-12 bg-[var(--color-accent-light)] rounded-xl flex items-center justify-center mb-4 text-[var(--color-accent)]">
        {icon}
      </div>
      <h3 className="font-semibold text-[var(--color-text)] mb-2">{title}</h3>
      <p className="text-sm text-[var(--color-text-muted)] leading-relaxed">{description}</p>
    </div>
  );
}

export function StepCard({
  step,
  title,
  children,
  imageSrc,
  imageAlt,
}: {
  step: number;
  title: string;
  children: React.ReactNode;
  imageSrc?: string;
  imageAlt?: string;
}) {
  return (
    <div className="border border-[var(--color-border)] rounded-xl p-6 my-6 bg-white">
      <div className="flex items-center gap-3 mb-4">
        <div className="w-8 h-8 bg-[var(--color-accent)] text-white rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0">
          {step}
        </div>
        <h3 className="text-lg font-semibold text-[var(--color-text)]">{title}</h3>
      </div>
      <div className="text-sm text-[var(--color-text-muted)] leading-relaxed">{children}</div>
      {imageSrc && (
        <div className="screenshot-container mt-4">
          <img src={imageSrc} alt={imageAlt || title} />
        </div>
      )}
    </div>
  );
}

export function TableWrapper({ children }: { children: React.ReactNode }) {
  return (
    <div className="overflow-x-auto my-4 border border-[var(--color-border)] rounded-lg">
      <table className="w-full text-sm">{children}</table>
    </div>
  );
}
