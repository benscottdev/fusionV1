import { useState } from 'react';

const Contact = () => {
	const [formData, setFormData] = useState({
		name: '',
		email: '',
		subject: '',
		message: '',
	});

	const handleChange = (e) => {
		setFormData({
			...formData,
			[e.target.name]: e.target.value,
		});
	};

	const handleSubmit = (e) => {
		e.preventDefault();
		// Placeholder - form does not actually submit
		alert('This is a placeholder form. In production, this would submit your message.');
	};

	return (
		<div className="contact">
			{/* Header Section */}
			<section className="contact__header">
				<div className="contact__header-container">
					<h1 className="contact__header-title">Contact Us</h1>
					<p className="contact__header-text">
						Lorem ipsum dolor sit amet, consectetur adipiscing elit. Get in touch with our team for inquiries, support, or partnership opportunities.
					</p>
				</div>
			</section>

			{/* Contact Section */}
			<section className="contact__content">
				<div className="contact__grid">
					{/* Contact Form */}
					<div className="contact__form-wrapper">
						<h2 className="contact__form-title">Send Us a Message</h2>
						<form onSubmit={handleSubmit} className="contact__form">
							{/* Name Field */}
							<div className="contact__field">
								<label htmlFor="name">Name *</label>
								<input type="text" id="name" name="name" value={formData.name} onChange={handleChange} required placeholder="Your name" />
							</div>

							{/* Email Field */}
							<div className="contact__field">
								<label htmlFor="email">Email *</label>
								<input type="email" id="email" name="email" value={formData.email} onChange={handleChange} required placeholder="your.email@example.com" />
							</div>

							{/* Subject Field */}
							<div className="contact__field">
								<label htmlFor="subject">Subject *</label>
								<input type="text" id="subject" name="subject" value={formData.subject} onChange={handleChange} required placeholder="What is this regarding?" />
							</div>

							{/* Message Field */}
							<div className="contact__field">
								<label htmlFor="message">Message *</label>
								<textarea id="message" name="message" value={formData.message} onChange={handleChange} required rows="6" placeholder="Your message here..."></textarea>
							</div>

							{/* Submit Button */}
							<button type="submit" className="contact__submit">
								SEND MESSAGE
							</button>
						</form>
					</div>

					{/* Contact Information Sidebar */}
					<div className="contact__sidebar">
						<h2 className="contact__sidebar-title">Contact Information</h2>

						<div className="contact__info">
							{/* Office */}
							<div className="contact__info-item">
								<h3>
									<div className="contact__info-icon"></div>
									Office
								</h3>
								<p>
									123 Racing Lane
									<br />
									Motorsport City, ST 12345
									<br />
									United States
								</p>
							</div>

							{/* Email */}
							<div className="contact__info-item">
								<h3>
									<div className="contact__info-icon"></div>
									Email
								</h3>
								<p>
									info@fusiontelemetry.com
									<br />
									support@fusiontelemetry.com
								</p>
							</div>

							{/* Phone */}
							<div className="contact__info-item">
								<h3>
									<div className="contact__info-icon"></div>
									Phone
								</h3>
								<p>
									Sales: +1 (555) 123-4567
									<br />
									Support: +1 (555) 123-4568
								</p>
							</div>

							{/* Hours */}
							<div className="contact__info-item">
								<h3>
									<div className="contact__info-icon"></div>
									Hours
								</h3>
								<p>
									Monday - Friday
									<br />
									9:00 AM - 6:00 PM EST
								</p>
							</div>
						</div>

						{/* Social Media */}
						<div className="contact__social">
							<h3>Follow Us</h3>
							<div className="contact__social-icons">
								<div className="contact__social-icon" aria-label="Social media"></div>
								<div className="contact__social-icon" aria-label="Social media"></div>
								<div className="contact__social-icon" aria-label="Social media"></div>
								<div className="contact__social-icon" aria-label="Social media"></div>
							</div>
						</div>
					</div>
				</div>
			</section>

			{/* Map Placeholder */}
			<section className="contact__map">
				<div className="contact__map-placeholder">
					<div className="contact__map-icon"></div>
					<p className="contact__map-text">Map Placeholder</p>
				</div>
			</section>
		</div>
	);
};

export default Contact;
