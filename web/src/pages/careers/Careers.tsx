import { Layout } from '../../components/layout/Layout';
import { PageBanner } from '../../components/layout/PageBanner';
import { Reveal } from '../../components/ui/Reveal';
import { InfoCard } from '../../components/ui/InfoCard';
import { Button } from '../../components/ui/Button';
import { MailIcon } from '../../components/ui/icons';
import { useMailForm } from '../../hooks/useMailForm';
import { contactInfo } from '../../data/contact';

export function Careers() {
  const { message, handleSubmit } = useMailForm(
    (data) => `Job application (${String(data.get('name')).trim()})`,
    '** Please attach your CV (PDF or Word) before sending. **',
  );

  return (
    <Layout>
      <PageBanner
        image="/assets/images/hero/banner-careers.jpg"
        title="Careers at GLS Services"
        description="Work with experienced drilling equipment specialists, in our Sharjah workshop and on rigs worldwide."
      />

      <section className="section">
        <div className="container grid-2" style={{ alignItems: 'flex-start' }}>
          <Reveal>
            <span className="eyebrow">Why GLS</span>
            <h2 className="section-title">Build Your Career in Drilling Equipment Services</h2>
            <p>
              We're an ISO 9001:2015, ISO 14001:2015, ISO 45001:2018 and API Q2 certified company serving oil &amp; gas drilling
              contractors across 17+ countries. We look for people who share our values of integrity, mindfulness and
              humility.
            </p>
            <p className="pill-row" style={{ marginTop: 24 }}>
              <span className="pill">Fresher</span>
              <span className="pill">Junior Level (2&ndash;8 yrs)</span>
              <span className="pill">Senior Level (8&ndash;15 yrs)</span>
              <span className="pill">Supervisor</span>
            </p>
            <InfoCard icon={<MailIcon />} title="Questions about a role?">
              Email us at <a href={`mailto:${contactInfo.emails[0]}`}>{contactInfo.emails[0]}</a> or call{' '}
              <a href={contactInfo.phoneHref}>{contactInfo.phone}</a>.
            </InfoCard>
            <p className="form-note">
              We have no individual openings posted at the moment. General applications are welcome and are reviewed
              against current and upcoming positions.
            </p>
          </Reveal>

          <Reveal className="form-card">
            <form noValidate onSubmit={handleSubmit}>
              <div className="form-grid">
                <div className="form-group">
                  <label htmlFor="c-name">
                    Full Name <span className="req">*</span>
                  </label>
                  <input type="text" id="c-name" name="name" data-label="Name" autoComplete="name" required />
                </div>
                <div className="form-group">
                  <label htmlFor="c-email">
                    Email <span className="req">*</span>
                  </label>
                  <input type="email" id="c-email" name="email" data-label="Email" autoComplete="email" required />
                </div>
                <div className="form-group">
                  <label htmlFor="c-phone">Phone</label>
                  <input type="tel" id="c-phone" name="phone" data-label="Phone" autoComplete="tel" />
                </div>
                <div className="form-group">
                  <label htmlFor="c-position">
                    Position Type <span className="req">*</span>
                  </label>
                  <select id="c-position" name="position" data-label="Position type" required defaultValue="">
                    <option value="" disabled>
                      Select position type
                    </option>
                    <option value="fresher">Fresher</option>
                    <option value="junior">Junior Level (2&ndash;8 years)</option>
                    <option value="senior">Senior Level (8&ndash;15 years)</option>
                    <option value="supervisor">Supervisor</option>
                  </select>
                </div>
                <div className="form-group full">
                  <label htmlFor="c-message">Message</label>
                  <textarea
                    id="c-message"
                    name="message"
                    data-label="Message"
                    maxLength={1000}
                    placeholder="Tell us a little about yourself and the role you're interested in"
                  />
                </div>
              </div>
              <Button type="submit" block>
                Continue in Email
              </Button>
              <p className="form-note">This opens your email app with your details filled in. Attach your CV there, then press Send.</p>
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
