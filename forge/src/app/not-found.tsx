import Link from 'next/link';
import { Logo } from '@/components/ui/logo';
import { Button } from '@/components/ui/button';

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-bg-base">
      <Logo size="lg" />
      <h1 className="text-4xl font-medium text-text-primary mt-8">404</h1>
      <p className="text-md text-text-secondary mt-2">This page doesn&apos;t exist.</p>
      <Link href="/" className="mt-6">
        <Button variant="primary">Go Home</Button>
      </Link>
    </div>
  );
}