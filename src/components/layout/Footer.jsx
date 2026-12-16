import { Link } from 'react-router-dom';
import { FaGithub, FaLinkedin, FaFacebook, FaInstagram, FaYoutube, FaWhatsapp } from 'react-icons/fa';
import { navLinks, socialLinks } from '../../data/site';
import { useSectionNavigation } from '../../hooks/useSectionNavigation';

const socialIcons = {
  github: FaGithub,
  linkedin: FaLinkedin,
  whatsapp: FaWhatsapp,
  facebook: FaFacebook,
  instagram: FaInstagram,
  youtube: FaYoutube,
};

export default function Footer() {
  const { goToSection } = useSectionNavigation();

  return (
    <footer
      className="bg-white/[0.02] backdrop-blur-xl border-t border-white/10 py-12"
      style={{ paddingBottom: 'max(3rem, env(safe-area-inset-bottom))' }}
    >
      <div className="fluid-container">
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8 md:gap-10 mb-10">
          <div>
            <Link to="/" className="inline-flex items-center gap-3 mb-4 min-h-[44px]" onClick={() => goToSection('home')}>
              <img
                src="/istee.png"
                alt="Istewak Hassan Tewak"
                width={40}
                height={40}
                loading="lazy"
                decoding="async"
                className="w-10 h-10 rounded-full border border-primary/30 object-cover"
              />
              <span className="font-bold">
                Istewak<span className="text-primary">.</span>
              </span>
            </Link>
            <p className="text-text/65 text-sm leading-relaxed max-w-[42ch]">
              Software Engineer and Web Developer specializing in React.js and the MERN stack.
            </p>
          </div>

          <div>
            <h2 className="font-semibold mb-4">Quick Links</h2>
            <ul className="grid grid-cols-2 sm:grid-cols-1 gap-x-4 gap-y-1">
              {navLinks.map((link) => (
                <li key={link.label}>
                  {link.path ? (
                    <Link
                      to={link.path}
                      className="inline-flex items-center min-h-[40px] text-text/65 hover:text-primary text-sm transition-colors"
                    >
                      {link.label}
                    </Link>
                  ) : (
                    <button
                      type="button"
                      onClick={() => goToSection(link.section)}
                      className="inline-flex items-center min-h-[40px] text-text/65 hover:text-primary text-sm transition-colors cursor-pointer"
                    >
                      {link.label}
                    </button>
                  )}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="font-semibold mb-4">Social Links</h2>
            <div className="flex flex-wrap gap-2.5">
              {socialLinks.map((social) => {
                const Icon = socialIcons[social.icon];
                return (
                  <a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.name}
                    className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-lg glass hover:bg-primary/10 hover:text-primary transition-colors"
                  >
                    <Icon size={18} />
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        <div className="border-t border-text/10 pt-8 text-center">
          <p className="text-text/60 text-sm">
            &copy; 2026 Istewak Hassan Tewak. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
