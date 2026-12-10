export default function Footer() {
  return (
    <footer className="bg-secondary py-12 px-4 border-t border-surface">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-4 gap-8">
          <div>
            <div className="text-xl font-bold text-ivory tracking-wider mb-4">INTAN<span className="text-gold">SHOP</span></div>
            <p className="text-muted text-sm">A Smarter Way to Shop. Platform penemuan produk untuk masyarakat Indonesia.</p>
          </div>
          <div>
            <h4 className="text-ivory font-semibold mb-4">Navigasi</h4>
            <ul className="space-y-2 text-sm text-muted">
              <li><a href="#" className="hover:text-gold">Home</a></li>
              <li><a href="#" className="hover:text-gold">Kategori</a></li>
              <li><a href="#" className="hover:text-gold">Trending</a></li>
              <li><a href="#" className="hover:text-gold">Tentang</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-ivory font-semibold mb-4">Legal</h4>
            <ul className="space-y-2 text-sm text-muted">
              <li><a href="#" className="hover:text-gold">Kebijakan Privasi</a></li>
              <li><a href="#" className="hover:text-gold">Syarat & Ketentuan</a></li>
              <li><a href="#" className="hover:text-gold">Disclaimer Affiliate</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-ivory font-semibold mb-4">Kontak</h4>
            <p className="text-sm text-muted">info@intanshop.com</p>
          </div>
        </div>
        <div className="border-t border-surface mt-10 pt-8 text-center text-muted text-sm">
          © 2026 INTANSHOP. Semua hak dilindungi.
        </div>
      </div>
    </footer>
  )
}
