import { FOOTER_DATA } from '../data/portfolioData';
import WordmarkSvg from './WordmarkSvg';

export default function Footer({ onNavigateRoute }) {
  return (
    <footer className="site-footer">
      <div className="site-footer__columns">
        {/* Column 1: SITEMAP */}
        <div className="site-footer__col">
          <div className="site-footer__col-head">
            <p className="site-footer__col-label">SITEMAP</p>
            <div className="site-footer__square" aria-hidden="true" />
          </div>

          <div className="site-footer__links-two-col">
            <div className="site-footer__link-group">
              {FOOTER_DATA.sitemapLeft.map((item) =>
                item.href ? (
                  <a
                    key={item.label}
                    href={item.href}
                    download={item.download || undefined}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="site-footer__link"
                  >
                    {item.label}
                  </a>
                ) : (
                  <button
                    key={item.label}
                    type="button"
                    className="site-footer__link"
                    onClick={() => onNavigateRoute(item.path, item.target)}
                  >
                    {item.label}
                  </button>
                )
              )}
            </div>
            <div className="site-footer__link-group">
              {FOOTER_DATA.sitemapRight.map((item) => (
                <button
                  key={item.label}
                  type="button"
                  className="site-footer__link"
                  onClick={() => onNavigateRoute(item.path, item.target)}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Column 2: DETAILS */}
        <div className="site-footer__col">
          <div className="site-footer__col-head">
            <p className="site-footer__col-label">DETAILS</p>
            <div className="site-footer__square" aria-hidden="true" />
          </div>

          <div className="site-footer__link-group">
            {FOOTER_DATA.details.map((item) => {
              if (item.href) {
                return (
                  <a key={item.label} className="site-footer__link" href={item.href}>
                    {item.label}
                  </a>
                );
              }
              if (item.path) {
                return (
                  <button
                    key={item.label}
                    type="button"
                    className="site-footer__link"
                    onClick={() => onNavigateRoute(item.path)}
                  >
                    {item.label}
                  </button>
                );
              }
              return (
                <span key={item.label} className="site-footer__link" style={{ cursor: 'default' }}>
                  {item.label}
                </span>
              );
            })}
          </div>
        </div>

        {/* Column 3: SOCIALS */}
        <div className="site-footer__col">
          <div className="site-footer__col-head">
            <p className="site-footer__col-label">SOCIALS</p>
            <div className="site-footer__square" aria-hidden="true" />
          </div>

          <div className="site-footer__link-group">
            {FOOTER_DATA.socials.map((item) => (
              <a
                key={item.label}
                className="site-footer__link"
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Full-width heavyweight geometric Name Wordmark matching Hero */}
      <div className="site-footer__wordmark-wrap" aria-label={FOOTER_DATA.wordmark}>
        <WordmarkSvg className="site-footer__wordmark-svg" firstColor="#0b0b0b" lastColor="#0b0b0b" />
      </div>

      {/* Bottom 4-item bar */}
      <div className="site-footer__bottom">
        {FOOTER_DATA.bottomBar.map((text, idx) => (
          <p key={text} className="site-footer__bottom-item">
            {idx === 0 ? <>&copy;{text}</> : text}
          </p>
        ))}
      </div>
    </footer>
  );
}
