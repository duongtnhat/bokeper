import { LogIn } from "lucide-react";
import { Link, Navigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/features/auth/auth-provider";

export function HomePage() {
  const { isAuthenticated } = useAuth();

  if (isAuthenticated) {
    return <Navigate to="/app" replace />;
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-4">
      <Button asChild size="lg">
        <Link to="/login">
          <LogIn className="h-5 w-5" />
          Đăng nhập
        </Link>
      </Button>
    </main>
  );
}
