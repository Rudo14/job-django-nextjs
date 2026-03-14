export default function Footer() {
  return (
    <footer className="mt-auto border-t border-border py-4">
      <div className="container mx-auto max-w-6xl">
        <p className="text-center text-sm text-foreground">
          © {new Date().getFullYear()} Jobs
        </p>
      </div>
    </footer>
  );
}
