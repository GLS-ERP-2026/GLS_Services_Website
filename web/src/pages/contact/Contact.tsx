import { Layout } from '../../components/layout/Layout';
import { PageBanner } from '../../components/layout/PageBanner';
import { Reveal } from '../../components/ui/Reveal';
import { InfoCard } from '../../components/ui/InfoCard';
import { Button } from '../../components/ui/Button';
import { FactoryIcon, MailIcon, PhoneIcon, PinIcon } from '../../components/ui/icons';
import { useMailForm } from '../../hooks/useMailForm';
import { contactInfo } from '../../data/contact';

/**
 * Pre-filled by links elsewhere: `equipment` from "Enquire Now" on the Services
 * page, `certificate` from "Request a Copy" on the Certifications page.
 */
function fromUrl(name: 'equipment' | 'certificate') {
  return new URLSearchParams(window.location.search).get(name)?.slice(0, 80) ?? '';
}

export function Contact() {
  const certificate = fromUrl('certificate');
  const { message, handleSubmit } = useMailForm((data) => {
    const about = String(data.get('equipment') || '').trim();
    const sender = String(data.get('name')).trim();
    if (certificate && !about) return `Certificate request: ${certificate} (${sender})`;
    return `Website enquiry${about ? `: ${about}` : ''} (${sender})`;
  });

  return (
    <Layout>
      <PageBanner
        image="/assets/images/hero/banner-contact.jpg"
        title="Contact Us"
        description="Tell us about your equipment and we will get back to you within 24 hours."
      />

      <section className="section">
        <div className="container grid-2" style={{ alignItems: 'flex-start' }}>
          <Reveal>
            <InfoCard icon={<PinIcon />} title="Head Office">
              {contactInfo.headOffice.lines.map((line) => (
                <span key={line}>
                  {line}
                  <br />
                </span>
              ))}
              <MapLink query={contactInfo.headOffice.mapQuery} />
            </InfoCard>
            <InfoCard icon={<FactoryIcon />} title="Workshop">
              {contactInfo.workshop.lines.map((line) => (
                <span key={line}>
                  {line}
                  <br />
                </span>
              ))}
              <MapLink query={contactInfo.workshop.mapQuery} />
            </InfoCard>
            <InfoCard icon={<MailIcon />} title="Email">
              {contactInfo.emails.map((email, i) => (
                <span key={email}>
                  <a href={`mailto:${email}`}>{email}</a>
                  {i < contactInfo.emails.length - 1 && <br />}
                </span>
              ))}
            </InfoCard>
            <InfoCard icon={<PhoneIcon />} title="Phone">
              <a href={contactInfo.phoneHref}>{contactInfo.phone}</a>
            </InfoCard>
          </Reveal>

          <Reveal className="form-card">
            <h2 className="section-title" style={{ fontSize: '1.6rem' }}>
              Request a Quote or Send a Message
            </h2>
            <form noValidate onSubmit={handleSubmit}>
              <div className="form-grid">
                <div className="form-group">
                  <label htmlFor="ct-name">
                    Full Name <span className="req">*</span>
                  </label>
                  <input type="text" id="ct-name" name="name" data-label="Name" autoComplete="name" required />
                </div>
                <div className="form-group">
                  <label htmlFor="ct-email">
                    Email <span className="req">*</span>
                  </label>
                  <input type="email" id="ct-email" name="email" data-label="Email" autoComplete="email" required />
                </div>
                <div className="form-group">
                  <label htmlFor="ct-phone">Phone</label>
                  <input type="tel" id="ct-phone" name="phone" data-label="Phone" autoComplete="tel" />
                </div>
                <div className="form-group">
                  <label htmlFor="ct-company">Company</label>
                  <input type="text" id="ct-company" name="company" data-label="Company" autoComplete="organization" />
                </div>
                <div className="form-group">
                  <label htmlFor="ct-equipment">Equipment / Service</label>
                  <input type="text" id="ct-equipment" name="equipment" data-label="Equipment / Service" defaultValue={fromUrl('equipment')} />
                </div>
                <div className="form-group">
                  <label htmlFor="ct-model">Make / Model</label>
                  <input type="text" id="ct-model" name="model" data-label="Make / Model" />
                </div>
                <div className="form-group">
                  <label htmlFor="ct-location">Rig or Site Location</label>
                  <input type="text" id="ct-location" name="location" data-label="Rig or Site Location" />
                </div>
                <div className="form-group">
                  <label htmlFor="ct-when">Required By</label>
                  <input type="text" id="ct-when" name="when" data-label="Required By" />
                </div>
                <div className="form-group full">
                  <label htmlFor="ct-message">
                    Message <span className="req">*</span>
                  </label>
                  <textarea
                    id="ct-message"
                    name="message"
                    data-label="Message"
                    maxLength={1000}
                    required
                    defaultValue={certificate && `Please send me a copy of your ${certificate} certificate.`}
                    placeholder="Share your equipment details and service requirements with our team"
                  />
                </div>
              </div>
              <Button type="submit" block>
                Continue in Email
              </Button>
              <p className="form-note">
                This opens your email app with your details filled in, ready to send. You can attach photos or documents
                there.
              </p>
              <div className={`form-status${message ? ' is-visible' : ''}`} role="status">
                {message}
              </div>
            </form>
          </Reveal>
        </div>
      </section>
    </Layout>
  );
}

function MapLink({ query }: { query: string }) {
  return (
    <a
      className="map-link"
      href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`}
      target="_blank"
      rel="noopener noreferrer"
    >
      View on map
    </a>
  );
}
