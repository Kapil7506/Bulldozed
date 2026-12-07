export default function Footer() {
  return (
    <footer className="bg-ink text-white mt-20">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-16 grid md:grid-cols-4 gap-10">
        <div>
          <div className="font-display text-3xl mb-4">
            BULL<span className="text-orange">DOZED</span>
          </div>
          <p className="text-gray-400 text-sm">
            Premium industrial gear for those who build the future.
          </p>
        </div>
        <div>
          <h4 className="font-display text-lg mb-4 text-orange">Shop</h4>
          <ul className="space-y-2 text-sm text-gray-400">
            <li>Construction Wear</li>
            <li>Safety Equipment</li>
            <li>Accessories</li>
            <li>Machinery</li>
          </ul>
        </div>
        <div>
          <h4 className="font-display text-lg mb-4 text-orange">Support</h4>
          <ul className="space-y-2 text-sm text-gray-400">
            <li>Contact Us</li>
            <li>Shipping</li>
            <li>Returns</li>
            <li>FAQ</li>
          </ul>
        </div>
        <div>
          <h4 className="font-display text-lg mb-4 text-orange">Newsletter</h4>
          <p className="text-sm text-gray-400 mb-3">Get 10% off your first order.</p>
          <div className="flex">
            <input
              className="flex-1 px-3 py-2 bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-orange"
              placeholder="Email"
            />
            <button className="px-4 bg-orange hover:bg-orange-dark">→</button>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 py-6 text-center text-xs text-gray-500">
        © 2025 Bulldozed. All rights reserved.
      </div>
    </footer>
  );
}