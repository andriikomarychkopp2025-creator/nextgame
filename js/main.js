/* NextGame — спільний скрипт для всіх сторінок. */

// ===== Гамбургер-меню (до lg) =====
const menuToggle = document.getElementById("menu-toggle");
const mainMenu = document.getElementById("main-menu");

if (menuToggle && mainMenu) {
	const setMenu = (open) => {
		menuToggle.setAttribute("aria-expanded", String(open));
		menuToggle.setAttribute("aria-label", open ? "Закрити меню" : "Відкрити меню");
		mainMenu.classList.toggle("hidden", !open);
	};

	menuToggle.addEventListener("click", () => {
		setMenu(menuToggle.getAttribute("aria-expanded") !== "true");
	});

	document.addEventListener("keydown", (event) => {
		if (event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") {
			setMenu(false);
			menuToggle.focus();
		}
	});
}

// ===== Dropdown сортування (сторінка «Каталог») =====
const sortToggle = document.getElementById("sort-toggle");
const sortMenu = document.getElementById("sort-menu");
const sortLabel = document.getElementById("sort-label");

if (sortToggle && sortMenu && sortLabel) {
	const setSort = (open) => {
		sortToggle.setAttribute("aria-expanded", String(open));
		sortMenu.classList.toggle("hidden", !open);
	};

	sortToggle.addEventListener("click", () => {
		setSort(sortToggle.getAttribute("aria-expanded") !== "true");
	});

	// Вибір варіанта: позначаємо його і показуємо в кнопці
	sortMenu.addEventListener("click", (event) => {
		const option = event.target.closest("button");
		if (!option) return;
		sortMenu.querySelectorAll("button").forEach((button) => {
			button.setAttribute("aria-current", String(button === option));
		});
		sortLabel.textContent = option.textContent;
		setSort(false);
		sortToggle.focus();
	});

	// Клік поза меню або Escape закривають його
	document.addEventListener("click", (event) => {
		if (!sortToggle.parentElement.contains(event.target)) setSort(false);
	});
	document.addEventListener("keydown", (event) => {
		if (event.key === "Escape" && sortToggle.getAttribute("aria-expanded") === "true") {
			setSort(false);
			sortToggle.focus();
		}
	});
}

// ===== Квіз: запам'ятовуємо відповіді між кроками =====
const quizForm = document.querySelector("form[data-quiz]");

if (quizForm) {
	const STORAGE_KEY = "nextgame-quiz";

	const loadAnswers = () => {
		try {
			return JSON.parse(sessionStorage.getItem(STORAGE_KEY)) || {};
		} catch {
			return {};
		}
	};

	const saveAnswers = (answers) => {
		try {
			sessionStorage.setItem(STORAGE_KEY, JSON.stringify(answers));
		} catch {
			// сховище недоступне — просто не запам'ятовуємо
		}
	};

	// Відновлюємо варіанти, обрані раніше
	const saved = loadAnswers();
	quizForm.querySelectorAll("input[type=radio], input[type=checkbox]").forEach((input) => {
		if (saved[input.name]) input.checked = saved[input.name].includes(input.value);
	});

	// Зберігаємо кожну зміну вибору
	quizForm.addEventListener("change", () => {
		const answers = loadAnswers();
		const names = new Set([...quizForm.querySelectorAll("input[name]")].map((input) => input.name));
		names.forEach((name) => {
			answers[name] = [...quizForm.querySelectorAll(`input[name="${name}"]:checked`)].map((input) => input.value);
		});
		saveAnswers(answers);
	});
}

// ===== Вікно «Детальніше» (каталог): трейлер YouTube і посилання на Steam =====
const gameDialog = document.getElementById("game-dialog");

if (gameDialog) {
	const dialogTitle = document.getElementById("game-dialog-title");
	const videoBox = gameDialog.querySelector("[data-dialog-video]");
	const steamLink = gameDialog.querySelector("[data-dialog-steam]");
	const dialogMeta = gameDialog.querySelector("[data-dialog-meta]");
	const dialogPrice = gameDialog.querySelector("[data-dialog-price]");
	const dialogSource = gameDialog.querySelector("[data-dialog-source]");
	let lastOpener = null;

	document.querySelectorAll("[data-game-dialog]").forEach((button) => {
		button.addEventListener("click", () => {
			const { title, video, steam, source } = button.dataset;
			lastOpener = button;
			dialogTitle.textContent = title;

			// Платформи, режим, жанр і тривалість та ціну беремо з тієї ж картки
			const card = button.closest("article");
			const tags = [...card.querySelectorAll("li")].map((item) => item.textContent.trim());
			const [genre, price] = [...card.querySelectorAll("p")].map((item) => item.textContent.trim());
			dialogMeta.textContent = [...tags, genre].join(" · ");
			dialogPrice.textContent = price;
			steamLink.href = `https://store.steampowered.com/app/${steam}/`;
			dialogSource.textContent = `Офіційний трейлер з YouTube-каналу ${source}`;

			// iframe створюємо лише під час відкриття, щоб сторінка каталогу не вантажила 6 плеєрів
			const frame = document.createElement("iframe");
			frame.src = `https://www.youtube-nocookie.com/embed/${video}`;
			frame.title = `Офіційний трейлер гри ${title} на YouTube`;
			frame.loading = "lazy";
			frame.allow = "accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen";
			frame.referrerPolicy = "strict-origin-when-cross-origin";
			frame.className = "size-full border-0";
			videoBox.replaceChildren(frame);

			gameDialog.showModal();
		});
	});

	gameDialog.querySelectorAll("[data-dialog-close]").forEach((button) => {
		button.addEventListener("click", () => gameDialog.close());
	});

	// Клік по затемненому фону закриває вікно
	gameDialog.addEventListener("click", (event) => {
		if (event.target === gameDialog) gameDialog.close();
	});

	// Після закриття (кнопкою, фоном або Esc) прибираємо відео, щоб воно зупинилося, і повертаємо фокус
	gameDialog.addEventListener("close", () => {
		if (gameDialog.open) return; // вікно вже відкрили знову для іншої гри
		videoBox.replaceChildren();
		lastOpener?.focus();
	});
}
