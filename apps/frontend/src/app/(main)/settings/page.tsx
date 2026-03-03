"use client";

import { authClient } from "@/lib/auth-client";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Mail, KeyRound, LogOut } from "lucide-react";

export default function AccountSettingsPage() {
  const { data: session } = authClient.useSession();

  if (!session?.user) {
    return (
      <div className="flex min-h-full items-center justify-center p-6">
        <p className="text-muted-foreground text-sm">Loading...</p>
      </div>
    );
  }

  const user = session.user;

  return (
    <div className="flex min-h-full flex-1 flex-col overflow-auto">
      <div className="border-border/40 bg-muted/20 flex min-h-full flex-1 flex-col gap-8 px-6 py-8 md:px-8 lg:px-10">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">
            Account settings
          </h1>
          <p className="text-muted-foreground mt-1 text-sm">
            Manage your account and security preferences.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-1 lg:grid-cols-2">
          <Card className="overflow-hidden">
            <CardHeader className="pb-3">
              <div className="flex items-center gap-3">
                <div className="bg-primary/10 text-primary flex size-10 shrink-0 items-center justify-center rounded-lg">
                  <Mail className="size-5" />
                </div>
                <div>
                  <CardTitle className="text-base">Email</CardTitle>
                  <CardDescription>
                    Your account email address.
                  </CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-foreground font-medium">
                {user.email ?? "—"}
              </p>
              <p className="text-muted-foreground mt-0.5 text-xs">
                Used for sign-in and notifications.
              </p>
            </CardContent>
          </Card>

          <Card className="overflow-hidden">
            <CardHeader className="pb-3">
              <div className="flex items-center gap-3">
                <div className="bg-muted flex size-10 shrink-0 items-center justify-center rounded-lg">
                  <KeyRound className="text-muted-foreground size-5" />
                </div>
                <div>
                  <CardTitle className="text-base">Password</CardTitle>
                  <CardDescription>
                    Change your password.
                  </CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <Button variant="outline" size="sm" disabled>
                Change password (coming soon)
              </Button>
            </CardContent>
          </Card>
        </div>

        <Card className="overflow-hidden border-amber-500/20 bg-amber-500/5 dark:bg-amber-500/10">
          <CardHeader className="pb-3">
            <div className="flex items-center gap-3">
              <div className="bg-amber-500/20 text-amber-600 dark:text-amber-400 flex size-10 shrink-0 items-center justify-center rounded-lg">
                <LogOut className="size-5" />
              </div>
              <div>
                <CardTitle className="text-base">Sessions</CardTitle>
                <CardDescription>
                  Sign out of this device and all other devices.
                </CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <Button
              variant="outline"
              size="sm"
              onClick={() => authClient.signOut()}
              className="border-amber-500/30 text-amber-700 hover:bg-amber-500/10 dark:text-amber-400 dark:hover:bg-amber-500/20"
            >
              Sign out everywhere
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
