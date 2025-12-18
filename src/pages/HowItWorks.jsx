import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const HowItWorks = () => {
	const stepsRef = useRef([]);
	const arrowsRef = useRef([]);

	useEffect(() => {
		// Sequential reveal animation for steps
		stepsRef.current.forEach((step, index) => {
			gsap.fromTo(
				step,
				{ opacity: 0, scale: 0.8, y: 30 },
				{
					opacity: 1,
					scale: 1,
					y: 0,
					duration: 0.6,
					delay: index * 0.3,
					scrollTrigger: {
						trigger: step,
						start: 'top 80%',
						toggleActions: 'play none none reverse',
					},
				}
			);
		});

		// Animate arrows
		arrowsRef.current.forEach((arrow, index) => {
			if (arrow) {
				gsap.fromTo(
					arrow,
					{ opacity: 0, y: -20 },
					{
						opacity: 1,
						y: 0,
						duration: 0.5,
						delay: index * 0.3 + 0.3,
						scrollTrigger: {
							trigger: arrow,
							start: 'top 80%',
							toggleActions: 'play none none reverse',
						},
					}
				);
			}
		});
	}, []);

	const steps = [
		{
			number: '01',
			title: 'Install & Connect',
			description: 'Mount the Fusion Telemetry logger to your go-kart and connect to our mobile or web app. The GPS unit automatically begins tracking once powered on. No complicated setup required.',
		},
		{
			number: '02',
			title: 'Hit the Track',
			description: 'Use manual start/stop to begin your session when ready. The logger captures GPS position, speed, lap times, and sector splits automatically. Focus on racing while we handle the data.',
		},
		{
			number: '03',
			title: 'Review Your Data',
			description: 'After your session, view detailed lap times, sector analysis, speed graphs, and heat maps. Identify your best and worst sectors, analyze your racing line, and see your lap consistency rating.',
		},
		{
			number: '04',
			title: 'Compare & Compete',
			description: 'Opt-in to share your times on track leaderboards. Select any competitor from the leaderboard to compare your telemetry data directly against theirs. See exactly where they\'re faster and learn from their technique.',
		},
		{
			number: '05',
			title: 'Import & Integrate',
			description: 'Already have data from MyChron or Alfano? Upload CSV files to integrate competitor hardware data with our analysis tools. All your racing data in one powerful platform.',
		},
	];

	return (
		<div className="how-it-works">
			{/* Header Section */}
			<section className="how-it-works__header">
				<div className="how-it-works__header-container">
					<h1 className="how-it-works__header-title">How It Works</h1>
					<p className="how-it-works__header-text">
						From installation to leaderboard domination, here's how Fusion Telemetry helps you improve your lap times and compete with racers worldwide.
					</p>
				</div>
			</section>

			{/* Steps Section */}
			<section className="how-it-works__steps">
				{steps.map((step, index) => (
					<div key={index}>
						{/* Step Card */}
						<div ref={(el) => (stepsRef.current[index] = el)} className="how-it-works__step">
							<div className="how-it-works__step-content">
								{/* Number */}
								<div className="how-it-works__step-number">
									<span>{step.number}</span>
								</div>

								{/* Content */}
								<div className="how-it-works__step-details">
									<h2 className="how-it-works__step-title">{step.title}</h2>
									<p className="how-it-works__step-text">{step.description}</p>
								</div>
							</div>
						</div>

						{/* Arrow */}
						{index < steps.length - 1 && (
							<div ref={(el) => (arrowsRef.current[index] = el)} className="how-it-works__arrow">
								<div className="how-it-works__arrow-line"></div>
							</div>
						)}
					</div>
				))}
			</section>

			{/* Video Placeholder Section */}
			<section className="how-it-works__video">
				<div className="how-it-works__video-container">
					<h2 className="how-it-works__video-title">Watch It In Action</h2>
					<div className="how-it-works__video-placeholder">
						<div className="how-it-works__video-icon"></div>
						<p className="how-it-works__video-text">Video Placeholder</p>
					</div>
				</div>
			</section>
		</div>
	);
};

export default HowItWorks;
