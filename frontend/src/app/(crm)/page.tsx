import Link from "next/link";
import { PageHeader } from "@/components/ui/page-header";
import { businessConfig } from "@/config/business";
import { modules } from "@/config/modules";

export default function HomePage() {
  return (
    <>
      <PageHeader title={businessConfig.name} description="Elegí un módulo para empezar." />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {modules.map((module) => (
          <Link
            key={module.id}
            href={module.href}
            className="rounded-lg border border-border bg-surface p-5 transition-colors hover:border-accent"
          >
            <h2 className="font-medium">{module.label}</h2>
            <p className="mt-1 text-sm text-muted">{module.description}</p>
          </Link>
        ))}
      </div>
    </>
  );
}
