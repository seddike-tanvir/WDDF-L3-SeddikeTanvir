const themePreferenceKey = "site-theme";
const systemThemeQuery = window.matchMedia("(prefers-color-scheme: dark)");
const themeOptions = document.querySelectorAll("[data-theme-option]");
const themeLabels = document.querySelectorAll("[data-theme-label]");
const themeMenus = document.querySelectorAll(".theme-menu");
const validThemePreferences = ["light", "dark", "system"];
let themePreference = localStorage.getItem(themePreferenceKey);

if (!validThemePreferences.includes(themePreference)) {
    themePreference = "light";
}

function applyTheme() {
    const resolvedTheme = themePreference === "system"
        ? (systemThemeQuery.matches ? "dark" : "light")
        : themePreference;

    document.documentElement.dataset.theme = resolvedTheme;
    themeLabels.forEach((label) => {
        label.textContent = themePreference.charAt(0).toUpperCase() + themePreference.slice(1);
    });
    themeOptions.forEach((option) => {
        const isSelected = option.dataset.themeOption === themePreference;
        const checkmark = option.querySelector(".theme-check");

        option.classList.toggle("bg-base-200", isSelected);
        option.classList.toggle("font-semibold", isSelected);
        option.setAttribute("aria-pressed", String(isSelected));
        checkmark.classList.toggle("hidden", !isSelected);
    });
}

themeOptions.forEach((option) => {
    option.addEventListener("click", () => {
        themePreference = option.dataset.themeOption;
        localStorage.setItem(themePreferenceKey, themePreference);
        applyTheme();
        themeMenus.forEach((menu) => {
            menu.open = false;
        });
    });
});

systemThemeQuery.addEventListener("change", () => {
    if (themePreference === "system") {
        applyTheme();
    }
});

applyTheme();

function showDateTime() {
    const dateTimeBox = document.getElementById("dateTime");

    if (dateTimeBox) {
        const clockIcon = dateTimeBox.querySelector(".fa-clock");
        dateTimeBox.textContent = "Date and Time: " + new Date().toLocaleString();
        if (clockIcon) {
            dateTimeBox.prepend(clockIcon);
        }
    }
}

showDateTime();
setInterval(showDateTime, 1000);

const contactForm = document.getElementById("contactForm");

if (contactForm) {
    contactForm.addEventListener("submit", (event) => {
        event.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const message = document.getElementById("message").value.trim();
        const formMessage = document.getElementById("formMessage");

        if (!name || !email || !message) {
            formMessage.textContent = "Please complete all fields.";
            formMessage.className = "text-error text-center mt-4 font-semibold";
            return;
        }

        const subject = encodeURIComponent("Website message from " + name);
        const body = encodeURIComponent(message + "\n\nFrom: " + name + "\nEmail: " + email);
        formMessage.textContent = "Opening your email app...";
        formMessage.className = "text-success text-center mt-4 font-semibold";
        window.location.href = "mailto:sayseddike@gmail.com?subject=" + subject + "&body=" + body;
    });
}
