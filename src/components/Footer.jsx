import { Link } from 'react-router-dom';

const Footer = () => {
	const currentYear = new Date().getFullYear();

	return (
		<footer className="footer">
			<div className="footer__container">
				<div className="footer__grid">
					{/* About Column */}
					<div className="footer__column">
						<h3>About</h3>
						<p>
							Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
						</p>
						<div className="footer__logo">
							<div className="footer__logo-icon" aria-label="Logo"></div>
							<span className="footer__logo-text">FUSION</span>
						</div>
					</div>

					{/* Quick Links Column */}
					<div className="footer__column">
						<h3>Quick Links</h3>
						<ul className="footer__links">
							<li>
								<Link to="/">Home</Link>
							</li>
							<li>
								<Link to="/features">Features</Link>
							</li>
							<li>
								<Link to="/specs">Technical Specs</Link>
							</li>
							<li>
								<Link to="/how-it-works">How It Works</Link>
							</li>
							<li>
								<Link to="/contact">Contact</Link>
							</li>
						</ul>
					</div>

					{/* Contact Info Column */}
					<div className="footer__column">
						<h3>Contact Info</h3>
						<ul className="footer__contact-info">
							<li>Email: info@fusiontelemetry.com</li>
							<li>Phone: +1 (555) 123-4567</li>
							<li>Address: 123 Racing Lane</li>
							<li>City, State 12345</li>
						</ul>

						{/* Social Media Placeholders */}
						<div className="footer__social">
							<div className="footer__social-icon" aria-label="Social media"></div>
							<div className="footer__social-icon" aria-label="Social media"></div>
							<div className="footer__social-icon" aria-label="Social media"></div>
							<div className="footer__social-icon" aria-label="Social media"></div>
						</div>
					</div>
				</div>

				{/* Copyright */}
				<div className="footer__copyright">
					<p>&copy; {currentYear} Fusion Telemetry. All rights reserved.</p>
				</div>
			</div>
		</footer>
	);
};

export default Footer;
