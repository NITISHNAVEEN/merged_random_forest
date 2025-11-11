
'use client';

import Image from 'next/image';
import Link from 'next/link';
import {
  Stethoscope,
  Dumbbell,
  Computer,
  Zap,
  ShieldCheck,
  BarChart,
  Users,
  ArrowRight,
} from 'lucide-react';

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import placeholderImages from '@/lib/placeholder-images.json';
import { Separator } from '@/components/ui/separator';
import { cn } from '@/lib/utils';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

export default function Home() {
  const roles = [
    {
      name: 'Doctor',
      description: 'Doctors can predict heart attack risk using random forest rather than considering complex numerous features.',
      href: '/doctor',
      image: placeholderImages.doctor,
    },
    {
      name: 'Sports Coach',
      description: 'Coach can decide a good day to play tennis without worrying about the factors which influence play.',
      href: '/coach',
      image: placeholderImages.sports_coach,
    },
    {
      name: 'Computer Seller',
      description: 'Computer seller can predict whether the customer will buy a computer or not.',
      href: '/seller',
      image: placeholderImages.computer_seller,
    },
  ];

  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-8 md:p-12 bg-background">
      <div className="text-center mb-12 max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-6xl">
          Explore RANDOM FOREST
        </h1>
        <p className="mt-4 text-xl font-semibold text-primary">
          Why use Random Forest?
        </p>
        <p className="mt-2 text-lg text-muted-foreground">
          Random Forest can help you predict the accurate and reliable results
          of your daily life situations.
        </p>
      </div>

      <Tabs defaultValue="beginner" className="w-full max-w-5xl mx-auto">
        <div className="flex justify-center mb-8">
          <TabsList>
            <TabsTrigger value="beginner">BEGINNER</TabsTrigger>
            <TabsTrigger value="advanced">ADVANCED</TabsTrigger>
          </TabsList>
        </div>
        <TabsContent value="beginner">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold tracking-tight text-foreground">
              Choose Your Role
            </h2>
            <p className="mt-2 text-lg text-muted-foreground">
              Select a persona to see how different professionals can benefit from this powerful algorithm.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full">
            {roles.map((role) => (
              <Card
                key={role.name}
                className="w-full overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-shadow duration-300"
              >
                <CardHeader className="p-0">
                  <div className="relative h-48 w-full">
                    <Image
                      src={role.image.src}
                      alt={role.name}
                      width={role.image.width}
                      height={role.image.height}
                      data-ai-hint={role.image['data-ai-hint']}
                      className={cn(
                        'object-cover object-center w-full h-full',
                        role.name === 'Sports Coach' && 'object-contain'
                      )}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                    <div className="absolute bottom-4 left-6 text-white">
                      <CardTitle className="text-2xl font-bold">
                        {role.name}
                      </CardTitle>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="p-6">
                  <CardDescription className="text-base">
                    {role.description}
                  </CardDescription>
                </CardContent>
                <CardFooter className="p-6 pt-0">
                  <Link href={role.href} className="w-full">
                    <Button className="w-full" variant="outline">
                      Select Role
                    </Button>
                  </Link>
                </CardFooter>
              </Card>
            ))}
          </div>
        </TabsContent>
        <TabsContent value="advanced">
          <div className="text-center">
            <h2 className="text-3xl font-bold tracking-tight text-foreground">
              Advanced Features
            </h2>
            <p className="mt-2 text-lg text-muted-foreground">
              Advanced content coming soon!
            </p>
            <div className="mt-6">
              <Link href="/advanced">
                <Button>
                  Go to Advanced Page
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </main>
  );
}
