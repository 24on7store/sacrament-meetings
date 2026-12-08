import Link from 'next/link';
import { connection } from 'next/server';
import { auth } from '@/auth';
import { signOutAction } from '@/lib/auth-actions';
import NavLinks from './NavLinks';

export default async function Header() {
  await connection();
  const session = await auth();

  const currentDate = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <header className="bg-blue-700 text-white shadow-md print:hidden">
      <div className="max-w-5xl mx-auto px-4 py-4 flex flex-col sm:flex-row justify-between items-center gap-4">
        <div>
          <Link href="/" className="text-2xl font-bold tracking-tight hover:text-blue-100 transition-colors">
            Oakridge Ward
          </Link>
          <p className="text-xs text-blue-200">{currentDate}</p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3">
          <NavLinks />

          {session?.user ? (
            <div className="flex items-center gap-2 border-l border-blue-500 pl-3">
              <span className="text-xs text-blue-100 hidden md:inline">
                {session.user.name}
              </span>
              <form action={signOutAction}>
                <button
                  type="submit"
                  className="rounded-md bg-white px-3 py-1.5 text-xs font-semibold text-blue-800 hover:bg-blue-50 transition-colors"
                >
                  Sign Out
                </button>
              </form>
            </div>
          ) : (
            <Link
              href="/login"
              className="rounded-md bg-white px-3 py-1.5 text-xs font-semibold text-blue-800 hover:bg-blue-50 transition-colors"
            >
              Sign In
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
