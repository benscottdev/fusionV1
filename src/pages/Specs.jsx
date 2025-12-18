import SpecCard from '../components/SpecCard';

const Specs = () => {
	const specifications = [
		{
			title: 'Data Logging Frequency',
			value: '100 Hz',
		},
		{
			title: 'Sensor Types',
			value: '12+ Sensors',
		},
		{
			title: 'Battery Life',
			value: '8-10 Hours',
		},
		{
			title: 'Storage Capacity',
			value: '32 GB',
		},
		{
			title: 'Connectivity',
			value: 'WiFi & BLE',
		},
		{
			title: 'Dimensions',
			value: '85×60×25mm',
		},
	];

	const comparisonData = [
		{
			spec: 'GPS Accuracy',
			value: '2.5m CEP',
			notes: 'High precision for accurate racing lines',
		},
		{
			spec: 'GPS Update Rate',
			value: '10 Hz',
			notes: 'Real-time position tracking',
		},
		{
			spec: 'Lap Time Accuracy',
			value: '±0.01s',
			notes: 'Professional timing precision',
		},
		{
			spec: 'Data Import Formats',
			value: 'CSV, MyChron, Alfano',
			notes: 'Universal compatibility',
		},
		{
			spec: 'Speed Measurement',
			value: '0-200 km/h',
			notes: 'Accurate velocity tracking',
		},
		{
			spec: 'Session Storage',
			value: 'Unlimited',
			notes: 'Cloud-based storage',
		},
		{
			spec: 'Leaderboard Sync',
			value: 'Real-time',
			notes: 'Instant uploads (opt-in)',
		},
		{
			spec: 'Data Comparison',
			value: 'Multi-lap overlay',
			notes: 'Compare against any user',
		},
	];

	return (
		<div className="specs">
			{/* Header Section */}
			<section className="specs__header">
				<div className="specs__header-container">
					<h1 className="specs__header-title">Technical Specifications</h1>
					<p className="specs__header-text">
						Comprehensive technical details for professional racing applications. Built with precision GPS, high-frequency data logging, and seamless cloud integration.
					</p>
				</div>
			</section>

			{/* Spec Cards Grid */}
			<section className="specs__section">
				<h2 className="specs__section-title">Key Specifications</h2>
				<div className="specs__grid">
					{specifications.map((spec, index) => (
						<SpecCard key={index} title={spec.title} value={spec.value} icon={true} />
					))}
				</div>
			</section>

			{/* Comparison Table */}
			<section className="specs__section">
				<h2 className="specs__section-title">Detailed Specifications</h2>
				<div className="specs__table-wrapper">
					<table className="specs__table">
						<thead>
							<tr>
								<th>Specification</th>
								<th>Value</th>
								<th>Notes</th>
							</tr>
						</thead>
						<tbody>
							{comparisonData.map((row, index) => (
								<tr key={index}>
									<td>{row.spec}</td>
									<td>{row.value}</td>
									<td>{row.notes}</td>
								</tr>
							))}
						</tbody>
					</table>
				</div>
			</section>

			{/* 3D Model Section */}
			<section className="specs__section">
				<h2 className="specs__section-title">Interactive 3D Model</h2>
				<div className="specs__3d-model">
					<div className="specs__3d-placeholder">
						<div className="specs__3d-icon"></div>
						<p className="specs__3d-text">3D Interactive Model</p>
						<p className="specs__3d-subtext">Rotate and explore the Fusion Telemetry Logger</p>
					</div>
					<div className="specs__3d-description">
						<h3>Explore Every Detail</h3>
						<p>Interact with our 3D model to see the Fusion Telemetry Logger from every angle. Examine the mounting points, connector locations, and compact design that makes installation simple and secure.</p>
						<ul>
							<li>• Precision-engineered enclosure</li>
							<li>• Weather-resistant design</li>
							<li>• Multiple mounting options</li>
							<li>• Easy-access USB-C port</li>
							<li>• LED status indicators</li>
						</ul>
					</div>
				</div>
			</section>

			{/* Additional Info Section */}
			<section className="specs__info">
				<div className="specs__info-container">
					<h2 className="specs__info-title">Additional Information</h2>
					<div className="specs__info-grid">
						<div>
							<h3 className="specs__info-subtitle">Key Features</h3>
							<ul className="specs__info-list">
								<li>• GPS lap timing & racing line mapping</li>
								<li>• Lap and sector time logging</li>
								<li>• Speed graphs & telemetry visualization</li>
								<li>• Heat map analysis (brake/coast/accel)</li>
								<li>• Best & worst sector identification</li>
								<li>• Historical progress tracking</li>
								<li>• Manual session start/stop</li>
							</ul>
						</div>
						<div>
							<h3 className="specs__info-subtitle">Data & Integration</h3>
							<ul className="specs__info-list">
								<li>• CSV data upload support</li>
								<li>• MyChron data import</li>
								<li>• Alfano data import</li>
								<li>• Social track leaderboards (opt-in)</li>
								<li>• Leaderboard opponent comparison</li>
								<li>• Cloud data synchronization</li>
								<li>• Cross-platform compatibility</li>
							</ul>
						</div>
					</div>
				</div>
			</section>
		</div>
	);
};

export default Specs;
