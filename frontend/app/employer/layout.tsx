import EmployerGuard from "@/components/Employer/EmployerGuard";
import EmployerNavbar from "@/components/Employer/EmployerNavbar";

export default function EmployerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <EmployerGuard>
      <EmployerNavbar />
      {children}
    </EmployerGuard>
  );
}
