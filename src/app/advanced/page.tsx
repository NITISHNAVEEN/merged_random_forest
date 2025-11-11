
'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Construction } from 'lucide-react';

export default function AdvancedPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-8 md:p-12 bg-background">
      <div className="text-center">
        <Construction className="mx-auto h-16 w-16 text-primary mb-4" />
        <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-6xl mb-4">
          Coming Soon
        </h1>
        <p className="mt-2 text-lg text-muted-foreground mb-8">
          This section is under construction. Check back later for advanced features!
        </p>
        <Link href="/">
          <Button>
            <ArrowLeft className="mr-2 h-4 w-4" /> Go Back to Home
          </Button>
        </Link>
      </div>
    </main>
  );
}
