import AdminPageHeader from "@/components/AdminPageHeader";
import { Building2} from "lucide-react";

export default function Profiles() {
  return (
    <div className="space-y-4">
      <AdminPageHeader
        title="Profil Perusahaan"
        description="Kelola Profil Perusahaan"
        icon={Building2}
      />
    </div>
  );
}
