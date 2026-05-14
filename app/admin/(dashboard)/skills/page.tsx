import { skills } from "@/lib/data";
import SkillsClient from "./SkillsClient";

export default function SkillsPage() {
  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Skills</h1>
          <p className="text-slate-400">Kelola keahlian teknis Anda</p>
        </div>
      </div>
      
      <SkillsClient initialSkills={skills} />
    </div>
  );
}
