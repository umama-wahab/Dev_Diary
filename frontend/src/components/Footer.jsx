import { Link } from 'react-router-dom';
import { HiOutlinePencilSquare } from 'react-icons/hi2';
import { FiGithub, FiTwitter, FiLinkedin } from 'react-icons/fi';

export default function Footer() {
  return (
    <footer className="bg-[#0F172A] text-[#94A3B8] mt-24">
      <div className="max-w-6xl mx-auto px-6 py-14 grid grid-cols-1 sm:grid-cols-3 gap-10">
        {/* Brand */}
        <div>
          <Link to="/" className="flex items-center gap-2 mb-3">
            <span className="w-8 h-8 rounded-lg bg-[#2563EB] flex items-center justify-center">
              <HiOutlinePencilSquare className="text-white w-4 h-4" />
            </span>
            <span className="font-bold text-white text-lg">DevDiary</span>
          </Link>
          <p className="text-sm leading-relaxed">
            A place for developers to share ideas, document journeys, and build in public.
          </p>
        </div>

        {/* Links */}
        <div>
          <h4 className="text-white text-sm font-semibold mb-4 uppercase tracking-wider">Platform</h4>
          <ul className="space-y-2 text-sm">
            <li><Link to="/" className="hover:text-white transition-colors">Home</Link></li>
            <li><Link to="/blogs" className="hover:text-white transition-colors">Explore</Link></li>
            <li><Link to="/register" className="hover:text-white transition-colors">Start writing</Link></li>
            <li><Link to="/login" className="hover:text-white transition-colors">Sign in</Link></li>
          </ul>
        </div>

        {/* Social */}
        <div>
          <h4 className="text-white text-sm font-semibold mb-4 uppercase tracking-wider">Connect</h4>
          <div className="flex gap-4">
            <a href="https://github.com" target="_blank" rel="noreferrer" className="hover:text-white transition-colors">
              <FiGithub className="w-5 h-5" />
            </a>
            <a href="https://twitter.com" target="_blank" rel="noreferrer" className="hover:text-white transition-colors">
              <FiTwitter className="w-5 h-5" />
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="hover:text-white transition-colors">
              <FiLinkedin className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 py-5 text-center text-xs">
        © {new Date().getFullYear()} DevDiary. Built for developers.
      </div>
    </footer>
  );
}
