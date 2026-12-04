import Link from "next/link";

export default function NotFound() {
  return (
    <div className="py-16">
      <p className="font-mono text-sm text-muted">404</p>
      <h1 className="mt-3 text-3xl font-semibold tracking-tight">This page doesn&apos;t exist.</h1>
      <p className="mt-4 text-muted">It may have moved when the site was rebuilt.</p>
      <Link href="/" className="mt-8 inline-block text-sm text-accent underline-offset-4 hover:underline">
        ← Back home
      </Link>
    </div>
  );
}
