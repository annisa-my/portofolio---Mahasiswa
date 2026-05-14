import { projects, skills, certificates, contacts } from "@/lib/data";
import { Briefcase, Code2, Award, MessageSquare } from "lucide-react";

export default function DashboardPage() {
  const projectCount = projects.length;
  const skillCount = skills.length;
  const certCount = certificates.length;
  const msgCount = contacts.length;

  const stats = [
    { label: "Total Projects", value: projectCount, icon: Briefcase, color: "text-blue-500", bg: "bg-blue-500/10" },
    { label: "Total Skills", value: skillCount, icon: Code2, color: "text-green-500", bg: "bg-green-500/10" },
    { label: "Certificates", value: certCount, icon: Award, color: "text-purple-500", bg: "bg-purple-500/10" },
    { label: "Messages", value: msgCount, icon: MessageSquare, color: "text-orange-500", bg: "bg-orange-500/10" },
  ];

  return (
    <div>
      <h1 className="text-3xl font-bold text-white mb-2">Dashboard</h1>
      <p className="text-slate-400 mb-8">Ringkasan statistik portfolio Anda</p>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <div key={i} className="bg-slate-800 p-6 rounded-2xl border border-slate-700 flex items-center gap-4">
            <div className={`p-4 rounded-xl ${stat.bg}`}>
              <stat.icon className={`w-8 h-8 ${stat.color}`} />
            </div>
            <div>
              <p className="text-slate-400 text-sm font-medium">{stat.label}</p>
              <h3 className="text-3xl font-bold text-white mt-1">{stat.value}</h3>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
