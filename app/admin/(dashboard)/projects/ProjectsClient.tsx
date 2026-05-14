"use client";

import { useState } from "react";
import { Project } from "@/types";
import { Plus, Edit2, Trash2, X } from "lucide-react";
import { createProject, updateProject, deleteProject } from "@/actions/projectActions";
import toast from "react-hot-toast";
import Image from "next/image";

export default function ProjectsClient({ initialProjects }: { initialProjects: Project[] }) {
  const [projects, setProjects] = useState<Project[]>(initialProjects);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    image: "",
    thumbnail: "",
    category: "",
    techStack: "",
    githubUrl: "",
    demoUrl: ""
  });

  const resetForm = () => {
    setFormData({
      title: "", description: "", image: "", thumbnail: "",
      category: "", techStack: "", githubUrl: "", demoUrl: ""
    });
    setEditingId(null);
  };

  const handleOpenModal = (project?: Project) => {
    if (project) {
      setFormData({
        title: project.title,
        description: project.description,
        image: project.image || "",
        thumbnail: project.thumbnail || "",
        category: project.category || "",
        techStack: project.techStack,
        githubUrl: project.githubUrl || "",
        demoUrl: project.demoUrl || ""
      });
      setEditingId(project.id);
    } else {
      resetForm();
    }
    setIsModalOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      if (editingId) {
        const res = await updateProject(editingId, formData);
        if (res.error) throw new Error(res.error);
        toast.success("Project updated!");
        // Update local state instead of full page reload
        setProjects(projects.map(p => p.id === editingId ? { ...p, ...formData } as Project : p));
      } else {
        const res = await createProject(formData);
        if (res.error) throw new Error(res.error);
        toast.success("Project created!");
        window.location.reload(); // Simple way to get the new project with ID
      }
      setIsModalOpen(false);
    } catch (error) {
      toast.error("An error occurred");
    } finally {
      setIsLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure?")) return;
    try {
      const res = await deleteProject(id);
      if (res.error) throw new Error(res.error);
      toast.success("Project deleted!");
      setProjects(projects.filter(p => p.id !== id));
    } catch (error) {
      toast.error("Failed to delete");
    }
  };

  return (
    <>
      <button 
        onClick={() => handleOpenModal()}
        className="mb-6 flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors"
      >
        <Plus size={20} /> Tambah Project
      </button>

      <div className="bg-slate-800 rounded-2xl border border-slate-700 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-900/50 border-b border-slate-700">
                <th className="p-4 text-slate-300 font-semibold">Image</th>
                <th className="p-4 text-slate-300 font-semibold">Title</th>
                <th className="p-4 text-slate-300 font-semibold">Category</th>
                <th className="p-4 text-slate-300 font-semibold">Tech</th>
                <th className="p-4 text-slate-300 font-semibold text-right">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {projects.map((project) => (
                <tr key={project.id} className="border-b border-slate-700/50 hover:bg-slate-700/20 transition-colors">
                  <td className="p-4">
                    <div className="w-16 h-16 relative rounded-lg overflow-hidden bg-slate-700">
                      {project.thumbnail || project.image ? (
                        <Image src={project.thumbnail || project.image || ""} alt="" fill className="object-cover" />
                      ) : <span className="text-xs text-slate-500 flex items-center justify-center h-full">No img</span>}
                    </div>
                  </td>
                  <td className="p-4 font-medium text-white">{project.title}</td>
                  <td className="p-4 text-slate-400">{project.category}</td>
                  <td className="p-4 text-slate-400 max-w-xs truncate">{project.techStack}</td>
                  <td className="p-4 text-right space-x-2">
                    <button onClick={() => handleOpenModal(project)} className="p-2 bg-slate-700 hover:bg-blue-600 text-white rounded-lg transition-colors inline-block">
                      <Edit2 size={16} />
                    </button>
                    <button onClick={() => handleDelete(project.id)} className="p-2 bg-slate-700 hover:bg-red-600 text-white rounded-lg transition-colors inline-block">
                      <Trash2 size={16} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {projects.length === 0 && <div className="p-8 text-center text-slate-500">Belum ada project</div>}
        </div>
      </div>

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="bg-slate-800 rounded-2xl w-full max-w-2xl border border-slate-700 shadow-2xl max-h-[90vh] flex flex-col">
            <div className="flex justify-between items-center p-6 border-b border-slate-700">
              <h3 className="text-xl font-bold text-white">{editingId ? "Edit Project" : "Tambah Project"}</h3>
              <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-white transition-colors">
                <X size={24} />
              </button>
            </div>
            <div className="p-6 overflow-y-auto">
              <form id="project-form" onSubmit={handleSubmit} className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-1">Title</label>
                    <input required type="text" value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} className="w-full bg-slate-900 border border-slate-700 rounded-lg p-3 text-white focus:border-blue-500 outline-none" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-1">Category</label>
                    <input type="text" value={formData.category} onChange={e => setFormData({...formData, category: e.target.value})} className="w-full bg-slate-900 border border-slate-700 rounded-lg p-3 text-white focus:border-blue-500 outline-none" />
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-1">Description</label>
                  <textarea required rows={4} value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} className="w-full bg-slate-900 border border-slate-700 rounded-lg p-3 text-white focus:border-blue-500 outline-none resize-none" />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-1">Tech Stack (comma separated)</label>
                  <input required type="text" value={formData.techStack} onChange={e => setFormData({...formData, techStack: e.target.value})} className="w-full bg-slate-900 border border-slate-700 rounded-lg p-3 text-white focus:border-blue-500 outline-none" placeholder="React, Next.js, Tailwind" />
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-1">Image URL</label>
                    <input type="text" value={formData.image} onChange={e => setFormData({...formData, image: e.target.value})} className="w-full bg-slate-900 border border-slate-700 rounded-lg p-3 text-white focus:border-blue-500 outline-none" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-1">Thumbnail URL</label>
                    <input type="text" value={formData.thumbnail} onChange={e => setFormData({...formData, thumbnail: e.target.value})} className="w-full bg-slate-900 border border-slate-700 rounded-lg p-3 text-white focus:border-blue-500 outline-none" />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-1">GitHub URL</label>
                    <input type="text" value={formData.githubUrl} onChange={e => setFormData({...formData, githubUrl: e.target.value})} className="w-full bg-slate-900 border border-slate-700 rounded-lg p-3 text-white focus:border-blue-500 outline-none" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-1">Demo URL</label>
                    <input type="text" value={formData.demoUrl} onChange={e => setFormData({...formData, demoUrl: e.target.value})} className="w-full bg-slate-900 border border-slate-700 rounded-lg p-3 text-white focus:border-blue-500 outline-none" />
                  </div>
                </div>
              </form>
            </div>
            <div className="p-6 border-t border-slate-700 flex justify-end gap-3">
              <button onClick={() => setIsModalOpen(false)} className="px-4 py-2 bg-slate-700 hover:bg-slate-600 text-white rounded-lg transition-colors">Batal</button>
              <button form="project-form" type="submit" disabled={isLoading} className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors disabled:opacity-50">
                {isLoading ? "Menyimpan..." : "Simpan"}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
