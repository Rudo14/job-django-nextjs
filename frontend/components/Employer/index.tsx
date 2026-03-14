"use client";

import EmployerFields from "./EmployerFields";
import EmployerHero from "./EmployerHero";

export default function Employer() {
  return (
    <div className="bg-surface">
      <div className="container mx-auto max-w-6xl px-4 py-16 md:py-24">
        <EmployerHero />
        <EmployerFields />
      </div>
    </div>
  );
}
