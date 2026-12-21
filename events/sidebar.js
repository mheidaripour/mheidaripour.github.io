(() => {
    const eventGroups = [
        ["Conferences", [
            ["usenix-security-2026", "USENIX Security ’26"],
            ["wicys-2026", "WiCyS 2026"],
            ["ieee-sp-2024", "IEEE Security & Privacy 2024"],
            ["cans-2023", "CANS 2023"],
        ]],
        ["Research talks and posters", [
            ["srnl-augusta-research-gathering-2025", "Savannah River National Lab Talk"],
            ["au-uga-cps-symposium-2025", "AU–UGA CPS Symposium"],
            ["technet-augusta-2024", "TechNet Augusta 2024"],
            ["secrypt-2024", "SECRYPT 2024"],
            ["graduate-research-day-2024", "Graduate Research Day 2024"],
        ]],
        ["Campus activities", [
            ["innovate-pitch-competition-2025", "Innovate 2025 Pitch Competition"],
            ["augusta-multicultural-event-2025", "Augusta Multicultural Event"],
            ["wicys-penetration-testing-roadmap-2024", "Penetration Testing Career Roadmap"],
            ["undergraduate-panel-augusta", "Undergraduate Panel"],
        ]],
        ["Research and campus visits", [
            ["purdue-university-2026", "Purdue University"],
            ["uconn-research-meetup-2025", "UConn Research Meetup"],
            ["princeton-university-2025", "Princeton University"],
            ["nc-state-university-2025", "North Carolina State University"],
            ["stanford-university-2024", "Stanford University"],
            ["uc-berkeley-2024", "UC Berkeley"],
            ["georgia-tech-2024", "Georgia Tech"],
        ]],
    ];

    const sidebar = document.querySelector(".event-sidebar");
    const eventsUrl = new URL("./", document.currentScript.src);
    const currentPath = window.location.pathname.replace(/\/index\.html$/, "/");
    const groups = document.createElement("div");
    groups.className = "event-sidebar-groups";

    for (const [category, events] of eventGroups) {
        const label = document.createElement("p");
        label.className = "event-sidebar-category";
        label.textContent = category;

        const list = document.createElement("ul");
        list.setAttribute("aria-label", category);
        list.setAttribute("role", "list");

        for (const [slug, title] of events) {
            const eventUrl = new URL(slug + "/", eventsUrl);
            const link = document.createElement("a");
            link.href = new URL("index.html", eventUrl);
            link.textContent = title;
            if (eventUrl.pathname === currentPath) link.setAttribute("aria-current", "page");

            const item = document.createElement("li");
            item.append(link);
            list.append(item);
        }

        groups.append(label, list);
    }

    sidebar.append(groups);

    const profileHeading = document.querySelector(".home-page-layout main h1");
    if (profileHeading) {
        const alignSidebar = () => {
            const offset = profileHeading.getBoundingClientRect().top - sidebar.getBoundingClientRect().top;
            sidebar.style.setProperty("--profile-heading-offset", offset + "px");
        };

        const profileLayout = new ResizeObserver(alignSidebar);
        profileLayout.observe(profileHeading.parentElement);
        profileLayout.observe(profileHeading.closest(".row"));
        alignSidebar();
    }
})();
