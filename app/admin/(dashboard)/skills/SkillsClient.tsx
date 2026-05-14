"use client";

import { useState } from "react";
import { Skill } from "@/types";
import { Plus, Edit2, Trash2, X } from "lucide-react";
import { createSkill, updateSkill, deleteSkill } from "@/actions/skillActions";
import toast from "react-hot-toast";

export default function SkillsClient({ initialSkills }: { initialSkills: Skill[] }) {
  const [skills, setSkills] = useState<Skill[]>(initialSkills);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  
  const [formData, setFormData] = useState({
    name: "",
    percentage: 50,
    icon: ""
  });

  const resetForm = () => {
    setFormData({ name: "", percentage: 50, icon: "" });
    setEditingId(null);
  };

  const handleOpenModal = (skill?: Skill) => {
    if (skill) {
      setFormData({
        name: skill.name,
        percentage: skill.percentage,
        icon: skill.icon || ""
      });
      setEditingId(skill.id);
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
        const res = await updateSkill(editingId, formData);
        if (res.error) throw new Error(res.error);
        toast.success("Skill updated!");
        window.location.reload();
      } else {
        const res = await createSkill(formData);
        if (res.error) throw new Error(res.error);
        toast.success("Skill created!");
        window.location.reload();
      }
    } catch (error) {
      toast.error("An error occurred");
    } finally {
      setIsLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure?")) return;
    try {
      const res = await deleteSkill(id);
      if (res.error) throw new Error(res.error);
      toast.success("Skill deleted!");
      setSkills(skills.filter(s => s.id !== id));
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
        <Plus size={20} /> Tambah Skill
      </button>

      <div className="bg-slate-800 rounded-2xl border border-slate-700 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-900/50 border-b border-slate-700">
                <th className="p-4 text-slate-300 font-semibold">Nama Skill</th>
                <th className="p-4 text-slate-300 font-semibold">Persentase</th>
                <th className="p-4 text-slate-300 font-semibold text-right">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {skills.map((skill) => (
                <tr key={skill.id} className="border-b border-slate-700/50 hover:bg-slate-700/20 transition-colors">
                  <td className="p-4 font-medium text-white">{skill.name}</td>
                  <td className="p-4 text-slate-400">
                    <div className="flex items-center gap-3">
                      <span>{skill.percentage}%</span>
                      <div className="w-32 bg-slate-700 rounded-full h-2 overflow-hidden">
                        <div className="bg-cyan-500 h-2 rounded-full" style={{ width: `${skill.percentage}%` }}></div>
                      </div>
                    </div>
                  </td>
                  <td className="p-4 text-right space-x-2">
                    <button onClick={() => handleOpenModal(skill)} className="p-2 bg-slate-700 hover:bg-blue-600 text-white rounded-lg transition-colors inline-block">
                      <Edit2 size={16} />
                    </button>
                    <button onClick={() => handleDelete(skill.id)} className="p-2 bg-slate-700 hover:bg-red-600 text-white rounded-lg transition-colors inline-block">
                      <Trash2 size={16} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {skills.length === 0 && <div className="p-8 text-center text-slate-500">Belum ada skill</div>}
        </div>
      </div>

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="bg-slate-800 rounded-2xl w-full max-w-md border border-slate-700 shadow-2xl flex flex-col">
            <div className="flex justify-between items-center p-6 border-b border-slate-700">
              <h3 className="text-xl font-bold text-white">{editingId ? "Edit Skill" : "Tambah Skill"}</h3>
              <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-white transition-colors">
                <X size={24} />
              </button>
            </div>
            <div className="p-6">
              <form id="skill-form" onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-1">Nama Skill</label>
                  <input required type="text" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="w-full bg-slate-900 border border-slate-700 rounded-lg p-3 text-white focus:border-blue-500 outline-none" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-1">Persentase ({formData.percentage}%)</label>
                  <input required type="range" min="0" max="100" value={formData.percentage} onChange={e => setFormData({...formData, percentage: parseInt(e.target.value)})} className="w-full" />
                </div>
              </form>
            </div>
            <div className="p-6 border-t border-slate-700 flex justify-end gap-3">
              <button onClick={() => setIsModalOpen(false)} className="px-4 py-2 bg-slate-700 hover:bg-slate-600 text-white rounded-lg transition-colors">Batal</button>
              <button form="skill-form" type="submit" disabled={isLoading} className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors disabled:opacity-50">
                {isLoading ? "Menyimpan..." : "Simpan"}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
