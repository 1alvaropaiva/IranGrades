type AuthLayoutProps = {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
};

export default function AuthLayout({
  title,
  subtitle,
  children,
}: AuthLayoutProps) {
  return (
    <div className="min-h-screen flex items-center justify-center px-4 bg-bg-primary text-text-primary">
      <main
        className="
          w-full
          max-w-md
          bg-bg-inner
          rounded-xl
          p-6
          sm:p-8
          shadow-2xl
          border
          border-border-input
        "
      >
        <h1 className="text-2xl font-bold text-center mb-2">
          {title}
        </h1>

        {subtitle && (
          <p className="text-base text-text-secondary text-center mb-8">
            {subtitle}
          </p>
        )}

        {children}
      </main>
    </div>
  );
}
