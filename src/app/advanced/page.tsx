
'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';

export default function AdvancedPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-8 md:p-12 bg-background">
      <div className="text-center">
        <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-6xl mb-8">
          Coming Soon
        </h1>
        <Link href="/">
          <Button>
            <ArrowLeft className="w-4 h-4 mr-2" />
            Go back to Homepage
          </Button>
        </Link>
      </div>
    </main>
  );
}
