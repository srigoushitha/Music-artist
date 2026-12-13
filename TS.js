
// Album tracklists

const albums = {

    taylor: [
        "Tim McGraw",
        "Picture to Burn",
        "Teardrops on My Guitar",
        "A Place in This World",
        "Cold as You",
        "The Outside",
        "Tied Together with a Smile",
        "Stay Beautiful",
        "Should've Said No",
        "Mary's Song (Oh My My My)",
        "Our Song"
    ],

    "1989": [
        "Welcome to New York",
        "Blank Space",
        "Style",
        "Out of the Woods",
        "All You Had to Do Was Stay",
        "Shake It Off",
        "I Wish You Would",
        "Bad Blood",
        "Wildest Dreams",
        "How You Get the Girl",
        "This Love",
        "I Know Places",
        "Clean"
    ],

    reputation: [
        "...Ready for It?",
        "End Game",
        "I Did Something Bad",
        "Don't Blame Me",
        "Delicate",
        "Look What You Made Me Do",
        "So It Goes...",
        "Gorgeous",
        "Getaway Car",
        "King of My Heart",
        "Dancing with Our Hands Tied",
        "Dress",
        "This Is Why We Can't Have Nice Things",
        "Call It What You Want",
        "New Year's Day"
    ],

    midnights: [
        "Lavender Haze",
        "Maroon",
        "Anti-Hero",
        "Snow on the Beach",
        "You're on Your Own, Kid",
        "Midnight Rain",
        "Question...?",
        "Vigilante Shit",
        "Bejeweled",
        "Labyrinth",
        "Karma",
        "Sweet Nothing",
        "Mastermind"
    ]

};

// Display album tracks

function showTracks(albumName) {

    const trackDisplay =
        document.getElementById("track-display");

    const tracks = albums[albumName];

    trackDisplay.innerHTML = "<h3>Album Tracklist</h3>";

    const list = document.createElement("ol");

    tracks.forEach(function(song) {

        const item = document.createElement("li");

        item.textContent = song;

        list.appendChild(item);

    });

    trackDisplay.appendChild(list);

}

// Fan club registration

document.getElementById("fanForm")
.addEventListener("submit", function(event) {

    event.preventDefault();

    const name =
        document.getElementById("name").value;

    document.getElementById("message").textContent =
        "Thank you, " + name +
        "! Welcome to Taylor Swift Fan Club 💖";

    this.reset();

});

// Feedback form

document.getElementById("feedbackForm")
.addEventListener("submit", function(event) {

    event.preventDefault();

    const rating =
        document.getElementById("rating").value;

    document.getElementById("feedbackMessage").textContent =
        "Thank you for your feedback! Rating: " + rating;

    this.reset();

});
