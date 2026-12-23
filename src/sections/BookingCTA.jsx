import ContactForm from '../components/ContactForm'
import Reveal from '../components/Reveal'
import { site } from '../siteInfo'

export default function BookingCTA() {
  return (
    <section
      id="book"
      className="relative bg-mist pt-8 pb-24 sm:pb-32"
    >
      <div className="relative max-w-5xl mx-auto px-6 sm:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">

          {/* Invitation */}
          <Reveal>
            <p className="label mb-6">Book a session</p>
            <h2 className="section-heading mb-6">Start with a conversation</h2>
            <p className="lede mb-10 max-w-md">
              Call or email to learn about availability, rates, or whether
              this is the right place to fulfill your needs.
            </p>

            <div className="flex flex-col sm:flex-row sm:flex-wrap gap-3 mb-10">
              <a href={site.phoneHref} className="btn-primary w-full sm:w-auto">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                </svg>
                Call {site.phone}
              </a>
              {/* Jumps to the form below. This was a mailto: link, dropped
                  because it does nothing without a desktop mail app. */}
              <a href="#message" className="btn-ghost w-full sm:w-auto">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
                </svg>
                Send a message
              </a>
            </div>

            {/* Three facts, not two: the office keeps a narrower window than
                the practice does, and this is the block someone reads just
                before they get in the car. See the note in siteInfo.js. */}
            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              <div>
                <dt className="label mb-2.5">Office</dt>
                <dd className="font-sans font-medium text-[15px] text-ink leading-relaxed">
                  {site.address}<br />{site.addressCity}
                </dd>
              </div>
              <div>
                <dt className="label mb-2.5">Hours</dt>
                <dd className="font-sans font-medium text-[15px] text-ink leading-relaxed">
                  {site.hours}<br />{site.hoursNote}
                </dd>
              </div>
              <div>
                <dt className="label mb-2.5">Office hours</dt>
                <dd className="font-sans font-medium text-[15px] text-ink leading-relaxed">
                  {site.officeHours}<br />
                  <span className="font-normal text-ink-soft">{site.officeHoursNote}</span>
                </dd>
              </div>
            </dl>
          </Reveal>

          {/* Map */}
          <Reveal delay={120}>
            <div className="photo-frame rounded-[2rem] sm:rounded-[2.5rem] shadow-deep bg-cream">
              <iframe
                title={`${site.practice} — ${site.neighborhood}`}
                src="https://maps.google.com/maps?q=11040+Santa+Monica+Blvd,+Los+Angeles,+CA+90025&z=16&output=embed"
                width="100%"
                className="block w-full h-[300px] sm:h-[380px] lg:h-[420px]"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </Reveal>
        </div>

        {/* The message form — replaces the mailto button, which does nothing
            on a computer without a desktop mail app. Cream card on the mist
            band, so .btn-primary is safe inside it. */}
        <Reveal>
          <div id="message" className="soft-card sm:p-10 mt-16 sm:mt-20 max-w-2xl scroll-mt-28">
            <p className="label mb-3">Send a message</p>
            <p className="font-sans text-[15px] text-ink-soft leading-[1.85] mb-8">
              Leave your details and we will get back to you.
            </p>
            <ContactForm />
          </div>
        </Reveal>
      </div>
    </section>
  )
}
