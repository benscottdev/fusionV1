import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import FeatureCard from "../components/FeatureCard";

gsap.registerPlugin(ScrollTrigger);

const Home = () => {
	const featureCardsRef = useRef([]);

	useEffect(() => {
		// Fade-in animation for feature cards on scroll
		featureCardsRef.current.forEach((card, index) => {
			gsap.fromTo(
				card,
				{ opacity: 0, y: 50 },
				{
					opacity: 1,
					y: 0,
					duration: 0.8,
					delay: index * 0.2,
					scrollTrigger: {
						trigger: card,
						start: "top 80%",
						end: "bottom 20%",
						toggleActions: "play none none reverse",
					},
				}
			);
		});
	}, []);

	const features = [
		{
			title: "GPS Lap Timing & Racing Lines",
			description: "Precision GPS-based lap timing with racing line mapping. Track your exact path around the circuit and identify areas for improvement with every lap.",
		},
		{
			title: "Social Leaderboards",
			description: "Compete with racers worldwide on track-specific leaderboards. Compare your times, analyze opponent data, and set new personal bests.",
		},
		{
			title: "Universal Data Import",
			description: "Import data from MyChron, Alfano, and other competitor hardware via CSV. Integrate all your racing data into one powerful platform.",
		},
	];

	return (
		<div className="home">
			{/* Hero Section */}
			<section className="home__hero">
				<div className="home__hero-container">
					<div className="home__hero-content">
						<h1 className="home__hero-title">Professional Go-Kart Telemetry Logger</h1>
						<p className="home__hero-text">Track every lap, analyze every sector, and dominate the competition. Our advanced telemetry system combines GPS tracking, social leaderboards, and comprehensive data analysis to help you find those crucial tenths of a second.</p>
						<Link to="/features" className="home__hero-cta">
							EXPLORE FEATURES
						</Link>
					</div>
				</div>
			</section>

			{/* Feature Cards Section */}
			<section className="home__features">
				<h2 className="home__features-title">Key Capabilities</h2>
				<div className="home__features-grid">
					{features.map((feature, index) => (
						<div key={index} ref={(el) => (featureCardsRef.current[index] = el)}>
							<FeatureCard title={feature.title} description={feature.description} />
						</div>
					))}
				</div>
			</section>

			{/* CTA Section */}
			<section className="home__cta">
				<div className="home__cta-container">
					<h2 className="home__cta-title">Ready to Optimize Your Performance?</h2>
					<p className="home__cta-text">Join thousands of racers using Fusion Telemetry to improve their lap times and climb the leaderboards.</p>
					<Link to="/contact" className="home__cta-button">
						GET IN TOUCH
					</Link>
				</div>
			</section>
		</div>
	);
};

export default Home;
