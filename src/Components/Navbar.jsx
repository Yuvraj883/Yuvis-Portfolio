import { useState } from 'react';
import { Link } from 'react-scroll';
import { AiOutlineClose, AiOutlineMenu } from 'react-icons/ai';

const RESUME_URL = 'https://drive.google.com/file/d/189ubp3Og4N3O8Tm8VyaPHcW2UAjZp4v_/view';

const NAV_ITEMS = [
  { to: 'projects', label: 'Work' },
  { to: 'experience', label: 'Experience' },
  { to: 'capabilities', label: 'Capabilities' },
  { to: 'about', label: 'About' },
  { to: 'contact', label: 'Contact' },
];

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-gray-200">
      <div className="max-w-6xl mx-auto px-6 lg:px-10 h-16 flex items-center justify-between">
        <Link
          to="home"
          smooth={true}
          duration={350}
          offset={-64}
          onClick={closeMenu}
          className="text-base font-semibold tracking-tight text-[#111827] cursor-pointer hover:text-[#065F46] transition-colors"
        >
          Yuvraj Singh
        </Link>

        <nav className="hidden md:flex items-center gap-7" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              smooth={true}
              duration={350}
              offset={-64}
              className="text-sm font-medium text-[#4B5563] hover:text-[#111827] transition-colors cursor-pointer"
            >
              {item.label}
            </Link>
          ))}
          <a
            href={RESUME_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-medium bg-[#065F46] text-white px-4 py-2 rounded-md hover:bg-[#047857] transition-colors"
          >
            Open resume
          </a>
        </nav>

        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          className="md:hidden p-2 text-[#111827] hover:bg-gray-100 rounded-md"
        >
          {menuOpen ? <AiOutlineClose size={22} /> : <AiOutlineMenu size={22} />}
        </button>
      </div>

      {menuOpen && (
        <nav
          className="md:hidden bg-white border-t border-gray-200 px-6 py-4"
          aria-label="Mobile navigation"
        >
          <div className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                smooth={true}
                duration={350}
                offset={-64}
                onClick={closeMenu}
                className="py-2.5 text-sm font-medium text-[#111827] border-b border-gray-100 last:border-b-0 cursor-pointer"
              >
                {item.label}
              </Link>
            ))}
            <a
              href={RESUME_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={closeMenu}
              className="mt-3 inline-flex justify-center text-sm font-medium bg-[#065F46] text-white px-4 py-2.5 rounded-md hover:bg-[#047857] transition-colors"
            >
              Open resume
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}

export default Navbar;
