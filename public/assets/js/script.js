const themePreferenceKey = "site-theme";
const systemThemeQuery = window.matchMedia("(prefers-color-scheme: dark)");
const themeSwitchers = document.querySelectorAll(".theme-switcher");
const validThemePreferences = ["light", "dark", "system"];
let themePreference = localStorage.getItem(themePreferenceKey);

if (!validThemePreferences.includes(themePreference)) {
    themePreference = "system";
}

function applyTheme() {
    const resolvedTheme = themePreference === "system"
        ? (systemThemeQuery.matches ? "dark" : "light")
        : themePreference;

    document.documentElement.dataset.theme = resolvedTheme;
    themeSwitchers.forEach((switcher) => {
        switcher.value = themePreference;
    });
}

themeSwitchers.forEach((switcher) => {
    switcher.addEventListener("change", () => {
        themePreference = switcher.value;
        localStorage.setItem(themePreferenceKey, themePreference);
        applyTheme();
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
