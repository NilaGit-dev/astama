
import { Suspense } from "react";
import { db, profileTable } from "@/db";
import { ProfileForm } from "./ProfileForm";
import { Spinner } from "@/components/ui/spinner";

async function ProfileContent() {
  const [profile] = await db
    .select()
    .from(profileTable)
    .limit(1);

  if (!profile) {
    return (
      <p>Data profil perusahaan belum tersedia.</p>
    );
  }

  return <ProfileForm defaultValue={profile} />;
}

export default function ProfilePage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-semibold">
          Profil Perusahaan
        </h1>

        <p className="text-sm text-muted-foreground">
          Kelola informasi profil perusahaan.
        </p>
      </div>

      <Suspense
        fallback={
          <div className="flex justify-center py-10">
            <Spinner />
          </div>
        }
      >
        <ProfileContent />
      </Suspense>
    </div>
  );
}
