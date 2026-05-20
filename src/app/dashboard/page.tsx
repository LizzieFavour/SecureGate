import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";
import { Button } from "@/components/ui/Button";
import Link from "next/link";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Dashboard - SecureGate",
  description: "Your secure dashboard",
};

export default async function DashboardPage() {
  const session = await getServerSession(authOptions);

  if (!session) {
    redirect("/login");
  }

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      <header className="border-b border-border bg-white py-4 px-6 flex justify-between items-center">
        <h1 className="text-xl font-bold tracking-tight">SecureGate Dashboard</h1>
        <div className="flex items-center gap-4">
          <span className="text-sm text-mutedForeground">Signed in as {session.user?.email}</span>
          <Link href="/api/auth/signout">
            <Button variant="secondary" size="sm">Sign Out</Button>
          </Link>
        </div>
      </header>
      <main className="flex-1 p-8 max-w-4xl mx-auto w-full">
        <div className="bg-white p-8 rounded-xl shadow-sm border border-border">
          <h2 className="text-2xl font-bold mb-4">Welcome back{session.user?.name ? `, ${session.user.name}` : ""}!</h2>
          <p className="text-mutedForeground mb-6">
            You are viewing protected content. This page is only accessible to authenticated users with verified emails.
          </p>
          
          <div className="bg-muted p-4 rounded-md">
            <h3 className="font-semibold mb-2">Security Checklist</h3>
            <ul className="list-disc list-inside space-y-1 text-sm text-mutedForeground">
              <li>Session validated server-side</li>
              <li>Email verification enforced</li>
              <li>Security headers applied (X-Frame-Options, etc)</li>
              <li>Passwords securely hashed with bcrypt (12 rounds)</li>
            </ul>
          </div>
        </div>
      </main>
    </div>
  );
}
