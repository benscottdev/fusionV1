const SpecCard = ({ title, value, icon }) => {
	return (
		<div className="spec-card">
			{/* Icon Placeholder */}
			{icon && <div className="spec-card__icon" aria-label={`${title} icon`}></div>}

			{/* Title */}
			<h3 className="spec-card__title">{title}</h3>

			{/* Value */}
			<p className="spec-card__value">{value}</p>
		</div>
	);
};

export default SpecCard;
