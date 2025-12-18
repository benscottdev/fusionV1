import { useState, useEffect } from "react";

const ThemeSwitcher = () => {
	const themes = [
		{ id: "dark", name: "Dark", color: "#1e88e5" },
		{ id: "light", name: "Light", color: "#1e88e5" },
		{ id: "blue", name: "Blue", color: "#3b82f6" },
		{ id: "green", name: "Green", color: "#10b981" },
		{ id: "black-accent", name: "Black Accent", color: "#000" },
		{ id: "orange", name: "Orange", color: "#f97316" },
	];

	const [currentTheme, setCurrentTheme] = useState("dark");
	const [isOpen, setIsOpen] = useState(false);

	useEffect(() => {
		// Load theme from localStorage or default to dark
		const savedTheme = localStorage.getItem("theme") || "dark";
		setCurrentTheme(savedTheme);
		document.documentElement.setAttribute("data-theme", savedTheme);
	}, []);

	const changeTheme = (themeId) => {
		setCurrentTheme(themeId);
		document.documentElement.setAttribute("data-theme", themeId);
		localStorage.setItem("theme", themeId);
		setIsOpen(false);
	};

	const currentThemeData = themes.find((t) => t.id === currentTheme);

	return (
		<div className="theme-switcher">
			<button className="theme-switcher__button" onClick={() => setIsOpen(!isOpen)} aria-label="Change theme" aria-expanded={isOpen}>
				<span className="theme-switcher__indicator" style={{ backgroundColor: currentThemeData?.color }}></span>
				<span className="theme-switcher__label">{currentThemeData?.name}</span>
				<span className={`theme-switcher__arrow ${isOpen ? "open" : ""}`}>▼</span>
			</button>

			{isOpen && (
				<div className="theme-switcher__dropdown">
					{themes.map((theme) => (
						<button key={theme.id} className={`theme-switcher__option ${currentTheme === theme.id ? "active" : ""}`} onClick={() => changeTheme(theme.id)} aria-label={`Switch to ${theme.name} theme`}>
							<span className="theme-switcher__option-indicator" style={{ backgroundColor: theme.color }}></span>
							<span>{theme.name}</span>
						</button>
					))}
				</div>
			)}
		</div>
	);
};

export default ThemeSwitcher;
