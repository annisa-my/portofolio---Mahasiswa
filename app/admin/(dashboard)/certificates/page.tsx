import { certificates } from "@/lib/data";
import CertificatesClient from "./CertificatesClient";

export default function CertificatesAdminPage() {
  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Certificates</h1>
          <p className="text-slate-400">Kelola sertifikat dan penghargaan Anda</p>
        </div>
      </div>
      
      <CertificatesClient initialCertificates={certificates} />
    </div>
  );
}
