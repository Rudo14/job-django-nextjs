export default function AuthCard({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-[80vh] flex-col items-center justify-center w-full">
      <div className="mx-auto w-full max-w-md rounded-lg bg-surface p-6 text-center shadow-md">
        <h1 className="mb-6 text-2xl font-semibold text-foreground">{title}</h1>
        {children}
      </div>
    </div>
  );
}
