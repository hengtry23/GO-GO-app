import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-emerald-900 text-white">
      <div className="max-w-7xl mx-auto px-6 py-12 grid gap-8 sm:grid-cols-3">
        <div>
          <h2 className="text-2xl font-bold mb-2">GOGO</h2>
          <p className="text-emerald-100 text-sm">
            Discover the Kingdom of Wonder, one destination at a time.
          </p>
        </div>

        <div>
          <h3 className="font-semibold mb-3">Explore</h3>
          <ul className="space-y-2 text-sm text-emerald-100">
            <li><Link href="/destinations" className="hover:text-white transition-colors">Destinations</Link></li>
            <li><Link href="/recommendations" className="hover:text-white transition-colors">Recommendations</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="font-semibold mb-3">Company</h3>
          <ul className="space-y-2 text-sm text-emerald-100">
            <li><Link href="/about" className="hover:text-white transition-colors">About</Link></li>
            <li><Link href="/contact" className="hover:text-white transition-colors">Contact</Link></li>
            <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
          </ul>
        </div>
      </div>

      <div className="border-t border-emerald-800 py-4 text-center text-xs text-emerald-200">
        © {new Date().getFullYear()} GOGO. All rights reserved.
      </div>
    </footer>
  );
}
