"use client";

import { useState } from "react";
import { Certificate } from "@/types";
import { Plus, Edit2, Trash2, X } from "lucide-react";
import { createCertificate, updateCertificate, deleteCertificate } from "@/actions/certificateActions";
import toast from "react-hot-toast";
import Image from "next/image";

export default function CertificatesClient({ initialCertificates }: { initialCertificates: Certificate[] }) {
  const [certs, setCerts] = useState<Certificate[]>(initialCertificates);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  
  const [formData, setFormData] = useState({
    title: "",
    issuer: "",
    image: "",
    description: ""
  });

  const resetForm = () => {
    setFormData({ title: "", issuer: "", image: "", description: "" });
    setEditingId(null);
  };

  const handleOpenModal = (cert?: Certificate) => {
    if (cert) {
      setFormData({
        title: cert.title,
        issuer: cert.issuer,
        image: cert.image,
        description: cert.description || ""
      });
      setEditingId(cert.id);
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
        const res = await updateCertificate(editingId, formData);
        if (res.error) throw new Error(res.error);
        toast.success("Certificate updated!");
        window.location.reload();
      } else {
        const res = await createCertificate(formData);
        if (res.error) throw new Error(res.error);
        toast.success("Certificate created!");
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
      const res = await deleteCertificate(id);
      if (res.error) throw new Error(res.error);
      toast.success("Certificate deleted!");
      setCerts(certs.filter(c => c.id !== id));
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
        <Plus size={20} /> Tambah Sertifikat
      </button>

      <div className="bg-slate-800 rounded-2xl border border-slate-700 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-900/50 border-b border-slate-700">
                <th className="p-4 text-slate-300 font-semibold">Preview</th>
                <th className="p-4 text-slate-300 font-semibold">Judul</th>
                <th className="p-4 text-slate-300 font-semibold">Penerbit</th>
                <th className="p-4 text-slate-300 font-semibold text-right">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {certs.map((cert) => (
                <tr key={cert.id} className="border-b border-slate-700/50 hover:bg-slate-700/20 transition-colors">
                  <td className="p-4">
                    <div className="w-16 h-12 relative rounded overflow-hidden bg-slate-700">
                      {cert.image ? (
                        <Image src={cert.image} alt="" fill className="object-cover" />
                      ) : <span className="text-xs text-slate-500 flex items-center justify-center h-full">No img</span>}
                    </div>
                  </td>
                  <td className="p-4 font-medium text-white">{cert.title}</td>
                  <td className="p-4 text-slate-400">{cert.issuer}</td>
                  <td className="p-4 text-right space-x-2">
                    <button onClick={() => handleOpenModal(cert)} className="p-2 bg-slate-700 hover:bg-blue-600 text-white rounded-lg transition-colors inline-block">
                      <Edit2 size={16} />
                    </button>
                    <button onClick={() => handleDelete(cert.id)} className="p-2 bg-slate-700 hover:bg-red-600 text-white rounded-lg transition-colors inline-block">
                      <Trash2 size={16} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {certs.length === 0 && <div className="p-8 text-center text-slate-500">Belum ada sertifikat</div>}
        </div>
      </div>

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="bg-slate-800 rounded-2xl w-full max-w-md border border-slate-700 shadow-2xl flex flex-col">
            <div className="flex justify-between items-center p-6 border-b border-slate-700">
              <h3 className="text-xl font-bold text-white">{editingId ? "Edit Sertifikat" : "Tambah Sertifikat"}</h3>
              <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-white transition-colors">
                <X size={24} />
              </button>
            </div>
            <div className="p-6">
              <form id="cert-form" onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-1">Judul Sertifikat</label>
                  <input required type="text" value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} className="w-full bg-slate-900 border border-slate-700 rounded-lg p-3 text-white focus:border-blue-500 outline-none" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-1">Penerbit</label>
                  <input required type="text" value={formData.issuer} onChange={e => setFormData({...formData, issuer: e.target.value})} className="w-full bg-slate-900 border border-slate-700 rounded-lg p-3 text-white focus:border-blue-500 outline-none" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-1">Image URL</label>
                  <input required type="text" value={formData.image} onChange={e => setFormData({...formData, image: e.target.value})} className="w-full bg-slate-900 border border-slate-700 rounded-lg p-3 text-white focus:border-blue-500 outline-none" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-1">Deskripsi (Opsional)</label>
                  <textarea rows={3} value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} className="w-full bg-slate-900 border border-slate-700 rounded-lg p-3 text-white focus:border-blue-500 outline-none resize-none" />
                </div>
              </form>
            </div>
            <div className="p-6 border-t border-slate-700 flex justify-end gap-3">
              <button onClick={() => setIsModalOpen(false)} className="px-4 py-2 bg-slate-700 hover:bg-slate-600 text-white rounded-lg transition-colors">Batal</button>
              <button form="cert-form" type="submit" disabled={isLoading} className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors disabled:opacity-50">
                {isLoading ? "Menyimpan..." : "Simpan"}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
