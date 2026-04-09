export default function Footer() {
  return (
    <footer className="bg-neutral-900 text-white py-12">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-xl font-bold mb-4">Tianguis Bitcoin Mérida</h3>
            <p className="text-neutral-400">
              Marketplace soberano de Mérida, Yucatán
            </p>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Enlaces</h4>
            <ul className="space-y-2 text-neutral-400">
              <li>
                <a href="/categories" className="hover:text-white">
                  Categorías
                </a>
              </li>
              <li>
                <a href="/merchants" className="hover:text-white">
                  Vendedores
                </a>
              </li>
              <li>
                <a href="/about" className="hover:text-white">
                  Acerca de
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Contacto</h4>
            <p className="text-neutral-400">⚡ Lightning Network</p>
          </div>
        </div>
        <div className="border-t border-neutral-800 mt-8 pt-8 text-center text-neutral-400">
          <p>© 2024 Tianguis Bitcoin Mérida. Construido sobre Nostr.</p>
        </div>
      </div>
    </footer>
  );
}
