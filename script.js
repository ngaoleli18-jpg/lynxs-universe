 
// =====================================
// LYNX'S UNIVERSE
// =====================================

// MOTIVATION GENERATOR

const motivations = [
    "Trust the process. Fear the biceps. 😭",
    "Another day of voluntary suffering. 💀",
    "The biceps aren't going to build themselves.",
    "Six months away? The comeback is personal.",
    "Gym first. Complaints later. 😂",
    "Main character training arc activated. 💪",
    "Pain is temporary. Biceps are forever."
];

const motivationText = document.getElementById("motivation-text");
const motivationButton = document.getElementById("motivation-button");

motivationButton.addEventListener("click", function () {
    const randomIndex = Math.floor(Math.random() * motivations.length);
    motivationText.textContent = motivations[randomIndex];
});

document.getElementById("year").textContent =
    new Date().getFullYear();


// =====================================
// TRAINING ARC SYSTEM
// =====================================

let workoutData = JSON.parse(
    localStorage.getItem("lynxWorkouts")
) || {
    sessions: [],
    xp: 0
};


// GET TODAY'S DATE

function getToday() {
    const date = new Date();

    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
}


// SAVE PROGRESS

function saveWorkoutData() {
    localStorage.setItem(
        "lynxWorkouts",
        JSON.stringify(workoutData)
    );
}


// CALCULATE STREAK

function calculateStreak() {

    const dates = [...new Set(workoutData.sessions)].sort().reverse();

    if (dates.length === 0) {
        return 0;
    }

    const today = getToday();

    const yesterdayDate = new Date();
    yesterdayDate.setDate(yesterdayDate.getDate() - 1);

    const yesterday = [
        yesterdayDate.getFullYear(),
        String(yesterdayDate.getMonth() + 1).padStart(2, "0"),
        String(yesterdayDate.getDate()).padStart(2, "0")
    ].join("-");

    if (dates[0] !== today && dates[0] !== yesterday) {
        return 0;
    }

    let streak = 0;
    let expectedDate = new Date(`${dates[0]}T12:00:00`);

    for (const date of dates) {

        const expected = [
            expectedDate.getFullYear(),
            String(expectedDate.getMonth() + 1).padStart(2, "0"),
            String(expectedDate.getDate()).padStart(2, "0")
        ].join("-");

        if (date !== expected) {
            break;
        }

        streak++;

        expectedDate.setDate(expectedDate.getDate() - 1);
    }

    return streak;
}


// UPDATE DASHBOARD

function updateTrainingDashboard() {

    const totalSessions = new Set(workoutData.sessions).size;
    const streak = calculateStreak();

    document.getElementById("total-sessions").textContent =
        totalSessions;

    document.getElementById("current-streak").textContent =
        streak;

    document.getElementById("total-xp").textContent =
        workoutData.xp;


    // LEVEL SYSTEM: 60 XP PER LEVEL

    const level = Math.floor(workoutData.xp / 60) + 1;

    const currentXP = workoutData.xp % 60;

    const percentage = (currentXP / 60) * 100;

    const levelNames = [
        "Rookie Era",
        "Comeback Era",
        "Gym Regular",
        "Biceps Apprentice",
        "Gym Legend"
    ];

    const levelName =
        levelNames[Math.min(level - 1, levelNames.length - 1)];

    document.getElementById("level-badge").textContent =
        `LEVEL ${level}`;

    document.getElementById("level-name").textContent =
        levelName;

    document.getElementById("xp-progress").textContent =
        `${currentXP} / 60 XP`;

    document.getElementById("xp-bar").style.width =
        `${percentage}%`;


    // ACHIEVEMENTS

    const milestones = [1, 3, 7, 14];

    milestones.forEach(function (milestone) {

        const badge = document.getElementById(`badge-${milestone}`);

        if (totalSessions >= milestone) {
            badge.classList.remove("locked");
            badge.classList.add("unlocked");
        } else {
            badge.classList.add("locked");
            badge.classList.remove("unlocked");
        }

    });


    // DAILY CHECK-IN

    const button = document.getElementById("checkin-button");
    const message = document.getElementById("checkin-message");

    if (workoutData.sessions.includes(getToday())) {

        button.disabled = true;
        button.textContent = "✓ WORKOUT LOGGED";

        message.textContent =
            "You survived today's session. The biceps approve. 😭";

    } else {

        button.disabled = false;
        button.textContent = "+ LOG TODAY'S WORKOUT";

        message.textContent =
            "Your comeback story is waiting.";

    }

}


// CHECK-IN BUTTON

document.getElementById("checkin-button").addEventListener(
    "click",
    function () {

        const today = getToday();

        if (workoutData.sessions.includes(today)) {
            return;
        }

        workoutData.sessions.push(today);

        workoutData.xp += 20;

        saveWorkoutData();

        updateTrainingDashboard();

        alert("WORKOUT LOGGED! 💪\nThe biceps arc continues. 😭");

    }
);


// INITIALIZE

updateTrainingDashboard();


// =====================================
// DRAMA THEATRE SYSTEM
// =====================================

// LOAD SAVED EPISODES

let dramaEpisodes = JSON.parse(
    localStorage.getItem("lynxDramaEpisodes")
) || [];


// SAVE EPISODES

function saveDramaEpisodes() {

    localStorage.setItem(
        "lynxDramaEpisodes",
        JSON.stringify(dramaEpisodes)
    );

}


// CREATE AN EPISODE ELEMENT SAFELY

function createEpisodeElement(episode) {

    const card = document.createElement("article");
    card.className = "episode-card";

    const top = document.createElement("div");
    top.className = "episode-top";

    const details = document.createElement("div");

    const title = document.createElement("h4");
    title.textContent = episode.title;

    const category = document.createElement("span");
    category.className = "episode-category";
    category.textContent = episode.category;

    details.append(title, category);

    const rating = document.createElement("span");
    rating.className = "episode-rating";
    rating.textContent = "🍿".repeat(episode.rating);

    top.append(details, rating);


    const commentary = document.createElement("p");
    commentary.className = "episode-commentary";
    commentary.textContent = episode.commentary;


    const bottom = document.createElement("div");
    bottom.className = "episode-bottom";

    const date = document.createElement("span");
    date.className = "episode-date";
    date.textContent = episode.date;


    const deleteButton = document.createElement("button");
    deleteButton.className = "delete-episode";
    deleteButton.textContent = "DELETE EPISODE";

    deleteButton.addEventListener("click", function () {

        const confirmed = confirm(
            "Are you sure you want to delete this episode?"
        );

        if (!confirmed) {
            return;
        }

        dramaEpisodes = dramaEpisodes.filter(function (item) {
            return item.id !== episode.id;
        });

        saveDramaEpisodes();
        renderDramaEpisodes();

    });


    bottom.append(date, deleteButton);

    card.append(top, commentary, bottom);

    return card;

}


// DISPLAY ALL EPISODES

function renderDramaEpisodes() {

    const episodeList = document.getElementById("episode-list");

    episodeList.replaceChildren();

    document.getElementById("episode-count").textContent =
        dramaEpisodes.length;

    if (dramaEpisodes.length === 0) {

        const empty = document.createElement("div");
        empty.className = "empty-episodes";

        const icon = document.createElement("span");
        icon.textContent = "🍿";

        const heading = document.createElement("h3");
        heading.textContent = "It's suspiciously quiet...";

        const description = document.createElement("p");
        description.textContent =
            "No drama episodes yet. The theatre is waiting.";

        empty.append(icon, heading, description);

        episodeList.appendChild(empty);

        return;

    }

    dramaEpisodes.forEach(function (episode) {

        const episodeElement = createEpisodeElement(episode);

        episodeList.appendChild(episodeElement);

    });

}


// SUBMIT A NEW EPISODE

document.getElementById("drama-form").addEventListener(
    "submit",
    function (event) {

        event.preventDefault();

        const title = document.getElementById("episode-title").value.trim();

        const category = document.getElementById("drama-category").value;

        const rating = Number(
            document.getElementById("chaos-rating").value
        );

        const commentary = document
            .getElementById("episode-commentary")
            .value.trim();

        if (!title || !commentary) {
            alert("Please complete all the episode details.");
            return;
        }

        const newEpisode = {

            id: Date.now(),

            title: title,

            category: category,

            rating: rating,

            commentary: commentary,

            date: new Date().toLocaleDateString()

        };

        dramaEpisodes.unshift(newEpisode);

        saveDramaEpisodes();

        renderDramaEpisodes();

        this.reset();

        alert("NEW EPISODE ADDED! 🍿\nThe audience is invested. 😭");

    }
);


// INITIALIZE DRAMA THEATRE

renderDramaEpisodes();


// =====================================
// LYNX'S SECRET SURPRISE
// =====================================

const secretButton = document.getElementById("secret-button");
const secretMessage = document.getElementById("secret-message");

secretButton.addEventListener("click", function () {

    const isHidden = secretMessage.hidden;

    secretMessage.hidden = !isHidden;

    secretButton.textContent = isHidden
        ? "CLOSE YOUR SURPRISE ♡"
        : "OPEN YOUR LITTLE SURPRISE ♡";

    secretButton.setAttribute("aria-expanded", String(isHidden));

});

