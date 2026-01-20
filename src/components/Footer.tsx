import { Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';

export function Footer() {
  const sections = [
    {
      title: 'Support',
      links: ['Help Center', 'Safety information', 'Cancellation options', 'Our COVID-19 Response'],
    },
    {
      title: 'Community',
      links: ['Airbnb.org: disaster relief housing', 'Support Afghan refugees', 'Combating discrimination'],
    },
    {
      title: 'Hosting',
      links: ['Try hosting', 'AirCover: protection for Hosts', 'Explore hosting resources', 'Visit our community forum'],
    },
    {
      title: 'About',
      links: ['Newsroom', 'Learn about new features', 'Letter from our founders', 'Careers', 'Investors'],
    },
  ];

  return (
    <footer className="border-t border-light-gray bg-beige mt-20">
      <div className="max-w-[1120px] mx-auto px-6 py-12">
        {/* Links Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {sections.map((section) => (
            <div key={section.title}>
              <h3 className="font-semibold text-charcoal mb-4">{section.title}</h3>
              <ul className="space-y-3">
                {section.links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-warm-gray hover:text-charcoal transition-colors duration-200 text-sm"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-light-gray flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex flex-wrap items-center gap-4 text-sm text-warm-gray">
            <span>© 2024 StayScape, Inc.</span>
            <span>·</span>
            <a href="#" className="hover:text-charcoal transition-colors duration-200">
              Privacy
            </a>
            <span>·</span>
            <a href="#" className="hover:text-charcoal transition-colors duration-200">
              Terms
            </a>
            <span>·</span>
            <a href="#" className="hover:text-charcoal transition-colors duration-200">
              Sitemap
            </a>
          </div>

          <div className="flex items-center gap-4">
            <a
              href="#"
              className="text-warm-gray hover:text-charcoal transition-colors duration-200"
              aria-label="Facebook"
            >
              <Facebook className="w-5 h-5" />
            </a>
            <a
              href="#"
              className="text-warm-gray hover:text-charcoal transition-colors duration-200"
              aria-label="Twitter"
            >
              <Twitter className="w-5 h-5" />
            </a>
            <a
              href="#"
              className="text-warm-gray hover:text-charcoal transition-colors duration-200"
              aria-label="Instagram"
            >
              <Instagram className="w-5 h-5" />
            </a>
            <a
              href="#"
              className="text-warm-gray hover:text-charcoal transition-colors duration-200"
              aria-label="LinkedIn"
            >
              <Linkedin className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
