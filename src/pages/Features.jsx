import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const Features = () => {
	const featureCardsRef = useRef([]);

	useEffect(() => {
		// Stagger animation for feature cards
		gsap.fromTo(
			featureCardsRef.current,
			{ opacity: 0, y: 30 },
			{
				opacity: 1,
				y: 0,
				duration: 0.6,
				stagger: 0.15,
				ease: "power3.out",
				scrollTrigger: {
					trigger: featureCardsRef.current[0],
					start: "top 85%",
				},
			}
		);
	}, []);

	const features = [
		{
			title: "GPS Lap Timing & Racing Line Mapping",
			description: "High-precision GPS tracking records your exact racing line on every lap. Visualize your path around the circuit, compare different lines through corners, and identify the fastest route to shave seconds off your lap times.",
		},
		{
			title: "Lap & Sector Time Logging",
			description: "Automatic lap time detection with detailed sector breakdowns. Track your progress through each section of the circuit and identify exactly where you're gaining or losing time compared to your best laps.",
		},
		{
			title: "Speed Graphs & Telemetry",
			description: "Comprehensive speed telemetry with visual graphs showing your velocity throughout each lap. Analyze acceleration, braking points, and top speeds to optimize your racing performance.",
		},
		{
			title: "Heat Map Analysis",
			description: "Color-coded track heat maps show where you're braking, coasting, or accelerating. Instantly identify opportunities to carry more speed through corners and optimize your racing line for maximum performance.",
		},
		{
			title: "Best & Worst Sector Analysis",
			description: "Automatically identifies your strongest and weakest sectors. Compare your performance across different parts of the track to focus your practice on areas with the most room for improvement.",
		},
		{
			title: "Social Track Leaderboards",
			description: "Opt-in to share your lap times on track-specific leaderboards. Compete with racers worldwide, see where you rank, and challenge yourself to climb to the top of your local circuit.",
		},
		{
			title: "Leaderboard Comparison Mode",
			description: "Select any opponent from the leaderboard to use as your target. Compare your telemetry directly against theirs to learn their techniques and identify where you can improve to beat their times.",
		},
		{
			title: "Universal Data Import",
			description: "Import CSV data from MyChron, Alfano, and other competitor hardware. Consolidate all your racing data into one platform and leverage our advanced analysis features regardless of your hardware source.",
		},
		{
			title: "Historical Progress Tracking",
			description: "Track your improvement over time with historical data analysis. View your lap time trends, consistency ratings, and performance evolution across multiple sessions and race days.",
		},
		{
			title: "Manual Session Capture",
			description: "Full control over your data collection with manual start/stop session capture. Record only the laps that matter, label your sessions, and keep your data organized exactly how you want it.",
		},
	];

	return (
		<div className="features-dark">
			{/* Header Section */}
			<section className="features-dark__header">
				<div className="features-dark__header-container">
					<h1 className="features-dark__header-title">Features</h1>
					<p className="features-dark__header-text">Discover the comprehensive suite of features designed to elevate your racing performance. From GPS lap timing to social leaderboards, every tool you need to improve and compete.</p>
				</div>
			</section>

			{/* Feature Cards Grid */}
			<section className="features-dark__content">
				<div className="features-dark__grid">
					{features.map((feature, index) => (
						<div key={index} ref={(el) => (featureCardsRef.current[index] = el)} className="features-dark__card">
							<h3 className="features-dark__card-title">{feature.title}</h3>
							<p className="features-dark__card-description">{feature.description}</p>
							<div className="features-dark__card-accent"></div>
						</div>
					))}
				</div>
			</section>

			{/* Stats Section */}
			<section className="features-dark__stats">
				<div className="features-dark__stats-container">
					<div className="features-dark__stat">
						<div className="features-dark__stat-number">100Hz</div>
						<div className="features-dark__stat-label">Data Logging Frequency</div>
					</div>
					<div className="features-dark__stat">
						<div className="features-dark__stat-number">10Hz</div>
						<div className="features-dark__stat-label">GPS Update Rate</div>
					</div>
					<div className="features-dark__stat">
						<div className="features-dark__stat-number">±0.01s</div>
						<div className="features-dark__stat-label">Lap Time Accuracy</div>
					</div>
					<div className="features-dark__stat">
						<div className="features-dark__stat-number">Unlimited</div>
						<div className="features-dark__stat-label">Cloud Storage</div>
					</div>
				</div>
			</section>
		</div>
	);
};

export default Features;
