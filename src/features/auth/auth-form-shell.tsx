import type { PropsWithChildren } from "react";
import { Link } from "react-router-dom";

export function AuthFormShell({ children }: PropsWithChildren) {
  return (
    <main className="flex min-h-screen items-center justify-center px-4 py-10">
      <div className="w-full max-w-md">
        <Link to="/" className="mb-6 block text-center text-lg font-semibold">
          Bokeper
        </Link>
        {children}
      </div>
    </main>
  );
}
