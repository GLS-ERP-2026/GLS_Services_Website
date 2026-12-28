import { footerQuickLinks, servicesNav } from '../../data/nav';
import { contactInfo } from '../../data/contact';
import { FactoryIcon, LinkedInIcon, MailIcon, PhoneIcon, PinIcon } from '../ui/icons';
import { asset } from '../../lib/paths';

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-top">
        <div className="footer-grid">
          <div className="footer-about">
            <a href={asset('/index.html')} className="footer-logo">
              <img src={asset('/assets/images/logo/gls-logo-full.png')} alt="GLS Services" />
            </a>
            <p>
              An ISO 9001:2015, ISO 14001:2015, ISO 45001:2018 and API Q2 certified provider of drilling equipment inspection, repair and
              overhaul for oil &amp; gas drilling contractors across 17+ countries.
            </p>
          </div>
          <div>
            <div className="footer-heading">Quick Links</div>
            <ul className="footer-links">
              {footerQuickLinks.map((link) => (
                <li key={link.href}>
                  <a href={asset(link.href)}>{link.label}</a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <div className="footer-heading">Services</div>
            <ul className="footer-links">
              {servicesNav.map((link) => (
                <li key={link.href}>
                  <a href={asset(link.href)}>{link.label}</a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <div className="footer-heading">Contact</div>
            <div className="footer-contact">
              <div className="footer-contact-item">
                <span className="footer-contact-ico">
                  <PinIcon />
                </span>
                <span>
                  <strong>Head Office</strong>
                  {contactInfo.headOffice.short}
                </span>
              </div>
              <div className="footer-contact-item">
                <span className="footer-contact-ico">
                  <FactoryIcon />
                </span>
                <span>
                  <strong>Workshop</strong>
                  {contactInfo.workshop.short}
                </span>
              </div>
              <div className="footer-contact-item">
                <span className="footer-contact-ico">
                  <LinkedInIcon />
                </span>
                <span>
                  <strong>LinkedIn</strong>
                  <a href={contactInfo.linkedIn} target="_blank" rel="noopener noreferrer">
                    linkedin.com/company/glsserv
                  </a>
                </span>
              </div>
              <div className="footer-contact-item">
                <span className="footer-contact-ico">
                  <MailIcon />
                </span>
                <span>
                  <strong>Email</strong>
                  <a href={`mailto:${contactInfo.emails[0]}`}>{contactInfo.emails[0]}</a>
                </span>
              </div>
              <div className="footer-contact-item">
                <span className="footer-contact-ico">
                  <PhoneIcon />
                </span>
                <span>
                  <strong>Phone</strong>
                  <a href={contactInfo.phoneHref}>{contactInfo.phone}</a>
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <div className="footer-bottom-inner">
          <span>&copy; 2026 GLS Services. All rights reserved.</span>
          <a href={asset('/privacy-policy.html')}>Privacy Policy</a>
        </div>
      </div>
    </footer>
  );
}
