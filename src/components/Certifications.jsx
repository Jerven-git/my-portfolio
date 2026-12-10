import { ArrowUpRight } from 'lucide-react';
import SectionHeading from './SectionHeading';

const certificates = [
  {
    title: 'Google I/O Extended Davao 2024',
    type: 'Certificate of Appreciation',
    date: 'July 20, 2024',
    dateTime: '2024-07-20',
    image: 'google-io-extended-davao-2024.png',
    pdf: 'Google I_OX Certificate - Jerven Q. Latayada.pdf',
  },
  {
    title: 'Best Practices for WordPress site on AWS',
    type: 'Certificate of Attendance',
    date: 'November 25, 2022',
    dateTime: '2022-11-25',
    image: 'wordpress-on-aws-2022.png',
    pdf: 'Jerven Q Latayada Best WordPress Practices on AWS E-Certificate.pdf',
  },
];

export default function Certifications() {
  return (
    <section id="certifications" className="certifications bg-canvas px-6 py-24 text-ink md:py-28" aria-label="Certifications">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          title="Certifications"
          lede="Learning through developer events and technical workshops."
        />
        <ul className="certificate-list">
          {certificates.map((certificate) => (
            <li key={certificate.pdf}>
              <a
                className="certificate-link"
                href={`${import.meta.env.BASE_URL}${encodeURIComponent(certificate.pdf)}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View ${certificate.title} certificate (PDF, opens in a new tab)`}
              >
                <div className="certificate-preview">
                  <img
                    src={`${import.meta.env.BASE_URL}certifications/${certificate.image}`}
                    alt={`${certificate.type} awarded to Jerven Q. Latayada for ${certificate.title}`}
                    loading="lazy"
                    width="1000"
                    height={certificate.dateTime === '2024-07-20' ? 706 : 563}
                  />
                </div>
                <div className="certificate-meta">
                  <span>{certificate.type}</span>
                  <time dateTime={certificate.dateTime}>{certificate.date}</time>
                </div>
                <h3>{certificate.title}</h3>
                <span className="certificate-action">View certificate <span className="certificate-format">PDF</span><ArrowUpRight size={20} aria-hidden="true" /></span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
