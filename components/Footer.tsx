export default function Footer() {
  return (
    <footer className="bg-slate-950 py-8 border-t border-slate-800">
      <div className="container mx-auto px-6 text-center">
        <p className="text-slate-500">
          &copy; {new Date().getFullYear()} Portfolio Annisa Yulianti. Dibuat dengan Next.js & Tailwind CSS.
        </p>
      </div>
    </footer>
  );
}
