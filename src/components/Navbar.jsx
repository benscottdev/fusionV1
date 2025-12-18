import { useState, useEffect, useRef } from "react";
import { Link, useLocation } from "react-router-dom";
import { gsap } from "gsap";

const Navbar = () => {
	const [isOpen, setIsOpen] = useState(false);
	const [scrolled, setScrolled] = useState(false);
	const navRef = useRef(null);
	const location = useLocation();

	useEffect(() => {
		// Initial reveal animation
		gsap.fromTo(navRef.current, { y: -100, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, ease: "power3.out" });
	}, []);

	useEffect(() => {
		const handleScroll = () => {
			setScrolled(window.scrollY > 50);
		};

		window.addEventListener("scroll", handleScroll);
		return () => window.removeEventListener("scroll", handleScroll);
	}, []);

	useEffect(() => {
		setIsOpen(false);
	}, [location]);

	const navLinks = [
		{ path: "/", label: "Home" },
		{ path: "/features", label: "Features" },
		{ path: "/specs", label: "Specs" },
		{ path: "/how-it-works", label: "How It Works" },
		{ path: "/contact", label: "Contact" },
	];

	return (
		<nav ref={navRef} className={`navbar ${scrolled ? "scrolled" : ""}`}>
			<div className="navbar__container">
				{/* Logo */}
				<Link to="/" className="navbar__logo">
					<div className="navbar__logo-icon" aria-label="Fusion Telemetry Logo"></div>
					<span className="navbar__logo-text">FUSION</span>
				</Link>

				{/* Desktop Navigation */}
				<div className="navbar__links">
					{navLinks.map((link) => (
						<Link key={link.path} to={link.path} className={`navbar__link ${location.pathname === link.path ? "active" : ""}`}>
							{link.label}
						</Link>
					))}
				</div>

				{/* Mobile menu button */}
				<button onClick={() => setIsOpen(!isOpen)} className="navbar__mobile-button" aria-label="Toggle menu" aria-expanded={isOpen}>
					<div className="navbar__hamburger">
						<span className={isOpen ? "open" : ""}></span>
						<span className={isOpen ? "open" : ""}></span>
						<span className={isOpen ? "open" : ""}></span>
					</div>
				</button>
			</div>

			{/* Mobile Navigation */}
			{isOpen && (
				<div className="navbar__mobile-menu">
					{navLinks.map((link) => (
						<Link key={link.path} to={link.path} className={`navbar__mobile-link ${location.pathname === link.path ? "active" : ""}`}>
							{link.label}
						</Link>
					))}
				</div>
			)}
		</nav>
	);
};

export default Navbar;
