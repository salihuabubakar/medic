export default function Loading() {
  return (
    <div className="min-h-screen bg-[#F5EBDB] flex items-center justify-center">
      <div className="text-center">
        <div className="relative w-16 h-16 mx-auto mb-6">
          <div className="absolute inset-0 rounded-full border-4 border-[#2E865E]/20" />
          <div className="absolute inset-0 rounded-full border-4 border-t-[#2E865E] animate-spin" />
          <div className="absolute inset-2 rounded-full bg-[#2E865E] flex items-center justify-center">
            <span className="text-white font-bold text-sm">M</span>
          </div>
        </div>
        <p className="text-[#2E865E] font-semibold text-sm tracking-wide">Loading Medico Link…</p>
      </div>
    </div>
  );
}
