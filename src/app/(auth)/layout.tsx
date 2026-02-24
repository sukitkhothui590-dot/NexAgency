export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-mkt-light text-mkt-heading">
      {children}
    </div>
  );
}
