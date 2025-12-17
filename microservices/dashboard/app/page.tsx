import type { Link } from '@repo/api';
import { GoogleAuth } from '@repo/google-client';
import Image, { type ImageProps } from 'next/image';

import { Button } from '../components/button';

type Props = Omit<ImageProps, 'src'> & {
  srcLight: string;
  srcDark: string;
};

const ThemeImage = (props: Props) => {
  const { srcLight, srcDark, className = '', ...rest } = props;

  return (
    <>
      <Image {...rest} src={srcLight} className={`imgLight ${className}`} />
      <Image {...rest} src={srcDark} className={`imgDark ${className}`} />
    </>
  );
};

async function getLinks(): Promise<Link[]> {
  try {
    const res = await fetch('http://localhost:3000/links', {
      cache: 'no-store',
    });

    if (!res.ok) {
      throw new Error('Failed to fetch links');
    }

    return res.json();
  } catch (error) {
    console.error('Error fetching links:', error);
    return [];
  }
}

export default async function Home() {
  const links = await getLinks();

  const googleAuthenticationUrl = GoogleAuth.getStaticAuthenticationURL({
    clientId: process.env['CLIENT_ID'] as string,
    clientSecret: process.env['CLIENT_SECRET'] as string,
    redirectUri: process.env['REDIRECT_URI'] as string,
    scope:
      'openid  https://www.googleapis.com/auth/userinfo.email  https://www.googleapis.com/auth/userinfo.profile  https://www.googleapis.com/auth/calendar',
  });

  return (
    <div className="grid min-h-screen grid-rows-[20px_1fr_20px] items-center justify-items-center gap-16 px-8 py-20 md:px-20">
      <main className="row-start-2 flex flex-col items-center gap-8 font-mono text-sm leading-6 tracking-[-0.01em] md:items-start">
        <ThemeImage
          className="h-[38px] w-[180px]"
          srcLight="turborepo-dark.svg"
          srcDark="turborepo-light.svg"
          alt="Turborepo logo"
          width={180}
          height={38}
        />
        <ol className="list-inside list-decimal space-y-2 text-center md:text-left">
          <li>
            Get started by editing <code>microservices/dashboard/app/page.tsx</code>
          </li>
          <li>Save and see your changes instantly.</li>
        </ol>

        <div className="flex flex-wrap justify-center gap-4 md:justify-start">
          <a
            className="flex h-12 items-center justify-center gap-2 rounded-full border border-transparent bg-[var(--foreground)] px-5 font-sans text-base font-medium text-[var(--background)] transition-colors hover:bg-[#383838] dark:hover:bg-[#ccc]"
            href={googleAuthenticationUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Image
              className="h-5 w-5"
              src="/vercel.svg"
              alt="Vercel logomark"
              width={20}
              height={20}
            />
            Sign up with google
          </a>
        </div>

        <Button
          appName="web"
          className="flex h-12 min-w-[180px] items-center justify-center rounded-full border border-[rgba(0,0,0,0.08)] px-5 font-sans text-base font-medium transition-colors hover:bg-[#f2f2f2] dark:border-[rgba(255,255,255,0.145)] dark:hover:bg-[#1a1a1a]"
        >
          Open alert
        </Button>

        {links.length > 0 ? (
          <div className="flex flex-wrap justify-center gap-4 md:justify-start">
            {links.map((link) => (
              <a
                key={link.id}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                title={link.description}
                className="flex h-12 min-w-[180px] items-center justify-center rounded-full border border-[rgba(0,0,0,0.08)] px-5 font-sans text-base font-medium transition-colors hover:bg-[#f2f2f2] dark:border-[rgba(255,255,255,0.145)] dark:hover:bg-[#1a1a1a]"
              >
                {link.title}
              </a>
            ))}
          </div>
        ) : (
          <div className="text-gray-600 dark:text-gray-400">
            No links available. Make sure the NestJS API is running on port
            3000.
          </div>
        )}
      </main>

      <footer className="row-start-3 flex flex-wrap items-center justify-center gap-6 font-sans">
        <a
          href="https://vercel.com/templates?search=turborepo&utm_source=create-next-app&utm_medium=appdir-template&utm_campaign=create-next-app"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 transition hover:underline hover:underline-offset-4"
        >
          <Image
            aria-hidden
            src="/window.svg"
            alt="Window icon"
            width={16}
            height={16}
          />
          Examples
        </a>
        <a
          href="https://turborepo.com?utm_source=create-turbo"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 transition hover:underline hover:underline-offset-4"
        >
          <Image
            aria-hidden
            src="/globe.svg"
            alt="Globe icon"
            width={16}
            height={16}
          />
          Go to turborepo.com →
        </a>
      </footer>
    </div>
  );
}
