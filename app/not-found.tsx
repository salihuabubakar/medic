import Link from "next/link";

export default function NotFound() {
  return (
    <main className="min-h-screen bg-[#F5EBDB] flex items-center justify-center px-6">
      <div className="text-center">
        {/* Logo */}
        <Link href="/" className="inline-flex items-center gap-2 mb-10">
          <div className="w-9 h-9 rounded-full bg-[#2E865E] flex items-center justify-center shadow-md">
            <span className="text-white font-bold">M</span>
          </div>
          <span className="font-bold text-[#2E865E] text-xl">Medico Link</span>
        </Link>

        {/* 404 */}
        <div className="text-[120px] md:text-[160px] font-extrabold text-[#2E865E]/10 leading-none select-none mb-4">
          404
        </div>

        <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4">
          Page Not Found
        </h1>
        <p className="text-gray-500 max-w-md mx-auto mb-10 leading-relaxed">
          Looks like this shift doesn&apos;t exist. The page you&apos;re looking for may have been moved or removed.
        </p>

        <div className="flex flex-wrap gap-3 justify-center">
          <Link
            href="/"
            className="bg-[#2E865E] text-white font-bold px-8 py-4 rounded-full hover:bg-[#236B4A] transition-all shadow-lg shadow-[#2E865E]/20 hover:-translate-y-0.5"
          >
            Back to Home
          </Link>
          <Link
            href="#contact"
            className="bg-white text-[#2E865E] font-bold px-8 py-4 rounded-full border-2 border-[#2E865E] hover:bg-[#D9EEE4] transition-all"
          >
            Contact Us
          </Link>
        </div>
      </div>
    </main>
  );
}
