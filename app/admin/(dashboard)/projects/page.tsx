import { projects } from "@/lib/data";
import ProjectsClient from "./ProjectsClient";

export default function ProjectsPage() {
  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Projects</h1>
          <p className="text-slate-400">Kelola portfolio project Anda</p>
        </div>
      </div>
      
      <ProjectsClient initialProjects={projects} />
    </div>
  );
}
