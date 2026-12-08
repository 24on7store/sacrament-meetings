import type { Metadata } from 'next';
import LoginForm from '@/components/LoginForm';

export const metadata: Metadata = {
  title: 'Bishopric Sign In',
  description: 'Sign in with bishopric credentials to manage Oakridge Ward Sacrament Meeting schedules.',
};

export default function LoginPage() {
  return (
    <div className="mx-auto max-w-md rounded-xl border border-gray-200 bg-white p-8 shadow-sm">
      <h1 className="text-2xl font-bold text-gray-900">Bishopric Sign In</h1>
      <p className="mt-1 text-sm text-gray-600">
        Sign in to create, edit, and manage Sunday Sacrament Meeting agendas.
      </p>
      <LoginForm />
    </div>
  );
}
