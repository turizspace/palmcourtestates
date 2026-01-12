export default function Footer() {
  return (
    <footer className="border-t mt-16 border-gray-200 py-8 bg-white">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <div>
          <div className="h-font text-lg font-semibold text-[#0b3d91]">Palm Court Estates</div>
          <div className="text-sm text-gray-500">© {new Date().getFullYear()} Palm Court Estates</div>
        </div>
        <div className="text-sm text-gray-500">Designed for family living • 24/7 security • Borehole water</div>
      </div>
    </footer>
  );
}
