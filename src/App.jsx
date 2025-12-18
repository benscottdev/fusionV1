import { useEffect, useRef } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { gsap } from 'gsap';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ThemeSwitcher from './components/ThemeSwitcher';
import Home from './pages/Home';
import Features from './pages/Features';
import Specs from './pages/Specs';
import HowItWorks from './pages/HowItWorks';
import Contact from './pages/Contact';

// Component to handle page transitions
const PageTransition = ({ children }) => {
	const location = useLocation();
	const contentRef = useRef(null);

	useEffect(() => {
		// Page transition animation
		gsap.fromTo(contentRef.current, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' });

		// Scroll to top on route change
		window.scrollTo(0, 0);
	}, [location]);

	return <div ref={contentRef}>{children}</div>;
};

function App() {
	return (
		<Router>
			<div className="app">
				<Navbar />
				<ThemeSwitcher />
				<main className="main-content">
					<PageTransition>
						<Routes>
							<Route path="/" element={<Home />} />
							<Route path="/features" element={<Features />} />
							<Route path="/specs" element={<Specs />} />
							<Route path="/how-it-works" element={<HowItWorks />} />
							<Route path="/contact" element={<Contact />} />
						</Routes>
					</PageTransition>
				</main>
				<Footer />
			</div>
		</Router>
	);
}

export default App;
