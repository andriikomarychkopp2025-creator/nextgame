/* Дизайн-токени NextGame для Tailwind CSS (Play CDN).
   Імена кольорів стають класами: bg-surface, text-muted, border-line, bg-primary тощо. */
const nextGameConfig = {
	theme: {
		extend: {
			colors: {
				page: "#14121A",        // фон сторінки
				chrome: "#0E0C12",      // шапка і підвал
				surface: "#1B1D36",     // картки й панелі
				raised: "#242747",      // підняті елементи, теги, поля
				line: {
					DEFAULT: "#6F7296", // рамки
					soft: "#4A4C6A",    // світлі рамки іконок
				},
				ink: "#F4F4F6",         // основний текст
				muted: "#9395B2",       // другорядний текст
				primary: {
					DEFAULT: "#6846E5", // головні кнопки
					dark: "#5835D4",    // стан active
				},
				brand: {
					DEFAULT: "#7C5CFF", // логотип, обраний варіант
					soft: "#9680FF",    // акцентний текст і посилання (ЛР7: було #8F75FF — 4,23:1 на bg-raised, стало 4,69:1)
				},
				accent: {
					DEFAULT: "#00CDB8", // бірюзовий акцент
					bright: "#00E5C3",  // рамка фокусу, позитивні значення
				},
				danger: "#FF3B83",
				warning: "#FFB800",
			},
			fontFamily: {
				sans: ["Inter", "system-ui", "sans-serif"],
			},
		},
	},
};

// У браузері налаштування читає Play CDN (глобальний об'єкт tailwind),
// а розширення Tailwind CSS IntelliSense у VS Code — через module.exports.
if (typeof tailwind !== "undefined") tailwind.config = nextGameConfig;
if (typeof module !== "undefined") module.exports = nextGameConfig;
