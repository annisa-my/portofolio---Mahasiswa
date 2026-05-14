import { contacts } from "@/lib/data";

export default function MessagesPage() {
  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Pesan Masuk</h1>
          <p className="text-slate-400">Pesan dari pengunjung portfolio Anda</p>
        </div>
      </div>

      <div className="space-y-4">
        {contacts.length > 0 ? (
          contacts.map((msg: any) => (
            <div key={msg.id} className="bg-slate-800 p-6 rounded-2xl border border-slate-700 shadow-lg">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-lg font-bold text-white">{msg.name}</h3>
                  <p className="text-blue-400 text-sm">{msg.email}</p>
                </div>
                <span className="text-xs text-slate-500">Baru saja</span>
              </div>
              <p className="text-slate-300 leading-relaxed bg-slate-900/50 p-4 rounded-xl border border-slate-700/50">
                {msg.message}
              </p>
            </div>
          ))
        ) : (
          <div className="bg-slate-800 p-12 rounded-2xl border border-slate-700 text-center">
            <p className="text-slate-500">Belum ada pesan yang masuk.</p>
          </div>
        )}
      </div>
    </div>
  );
}
