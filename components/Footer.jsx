export default function Footer() {
  return (
    <footer className="mt-20 border-t border-brand-200">
      <div className="container-pad py-10 text-sm text-brand-600 grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
        <div>
          <div className="font-semibold text-brand-900">FurnitureStudio</div>
          <p className="mt-2">Thoughtful pieces for cozy homes.</p>
        </div>
        <div>
          <div className="font-semibold text-brand-900">Shop</div>
          <ul className="mt-2 space-y-1">
            <li>Living</li><li>Bedroom</li><li>Office</li><li>Outdoor</li>
          </ul>
        </div>
        <div>
          <div className="font-semibold text-brand-900">Company</div>
          <ul className="mt-2 space-y-1">
            <li>About</li><li>Careers</li><li>Sustainability</li>
          </ul>
        </div>
        <div>
          <div className="font-semibold text-brand-900">Newsletter</div>
          <form className="mt-2 flex gap-2">
            <input className="border border-brand-300 rounded-xl px-3 py-2 w-full" placeholder="Email address" />
            <button className="px-3 py-2 rounded-xl bg-brand-900 text-white">Join</button>
          </form>
        </div>
      </div>
      <div className="container-pad py-6 text-xs text-brand-500">© 2025 FurnitureStudio</div>
    </footer>
  )
}
