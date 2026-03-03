"use client";

import { authClient } from "@/lib/auth-client";

export default function ProfilePage() {
  const { data: session } = authClient.useSession();
  const user = session?.user;

  if (!user) {
    return <p className="text-muted-foreground px-4 py-6 text-sm">Loading...</p>;
  }

  return (
    <div className="space-y-8 px-4 py-6">
      <div className="flex items-center gap-4">
        {user.image ? (
          <img
            src={user.image}
            alt=""
            className="h-20 w-20 rounded-full border-2 border-border"
          />
        ) : (
          <div className="bg-muted flex h-20 w-20 items-center justify-center rounded-full border-2 border-border text-2xl font-semibold text-muted-foreground">
            {(user.name ?? user.email ?? "?").slice(0, 1).toUpperCase()}
          </div>
        )}
        <div>
          <p className="text-lg font-semibold">{user.name ?? "—"}</p>
          <p className="text-muted-foreground text-sm">{user.email ?? "—"}</p>
        </div>
      </div>
      <dl className="space-y-4 max-w-md">
        <div>
          <dt className="text-muted-foreground text-sm font-medium">Name</dt>
          <dd className="mt-0.5 text-sm">{user.name ?? "—"}</dd>
        </div>
        <div>
          <dt className="text-muted-foreground text-sm font-medium">Email</dt>
          <dd className="mt-0.5 text-sm">{user.email ?? "—"}</dd>
        </div>
      </dl>
    </div>
  );
}
