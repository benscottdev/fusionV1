const FeatureCard = ({ icon, title, description }) => {
	return (
		<div className="feature-card">
			{/* Icon Placeholder */}
			<div className="feature-card__icon" aria-label={`${title} icon`}></div>

			{/* Title */}
			<h3 className="feature-card__title">{title}</h3>

			{/* Description */}
			<p className="feature-card__description">{description}</p>
		</div>
	);
};

export default FeatureCard;
