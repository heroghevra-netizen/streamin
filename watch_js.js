const catalogue = [
            {
                id: "anime",
                title: "Anime",
                items: [
                    { id: 1, title: "Takopi's Original Sin", year: 2025, duration: "6 Episodes", rating: "8.7", genre: "Drama · Sci-Fi", poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTjZePVPVYel2NKnT2RKpwlSA-FCMcdDYxn59vIELvcbQ&s=10",description:"Takopi's Original Sin",video: "https://archive.org/download/takopis-original-sin_202611/master.m3u8",
                        episodes:[
                            "https://archive.org/download/takopis-original-sin_202611/master.m3u8",
                            "https://archive.org/download/data154/playlist.m3u8",
                            "videos/Takopi's Original Sin - S01E02.mp4",
                            "videos/Death Note-S01E01.mp4",
                            "videos/Death Note - S01E02.mp4",
                            "videos/Death Note - S01E03.mp4",
                            "videos/Death Note - S01E04.mp4"
                    ]},
                    { id: 2, title: "Jujutsu Kaisen", year: 2020, duration: "59 Episodes", rating: "8.5", genre: "Action · Supernatural", poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ2bwOv4Nh9X-VqmDmE_LpcxXxA2AU7o3XGMK9JbYo3Rg&s=10",description:"Jujutsu Kaisen",video:"videos/Jujutsu Kaisen-S01E01.mkv" },
                    { id: 3, title: "Demon Slayer", year: 2019, duration: "26 Episodes", rating: "8.6", genre: "Action · Fantasy", poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTXzELtpZAEuaDDc01stFo9TqYiAzRMpTWasxjUd1W59A&s=10",description:"Demon Slayer",video:"videos/Death Note - S01E02.mp4" },
                    { id: 4, title: "Death Note", year: 2006, duration: "37 Episodes", rating:"8.9",genre: "psychological · thriller · supernatural · mystery", poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQX3sTPj01ghJ-WApdFymcRUpGWnWc6q0Li-ZSl_YQK6g&s=10",description:"Death Note",video:"videos/Death Note-S01E01.mp4"}
                ]
            },
            {
                id: "k-drama",
                title: "K-Drama",
                items: [
                    { id: 5, title: "Queen of Tears", year: 2024, duration: "16 Episodes", rating: "8.2", genre: "Romance · Drama", poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTHcxetO8KKGXvnSChx4BQl00tmkd9njwFib2-IQmZcoQ&s",description:"Queen of Tears",video:"" },
                    { id: 6, title: "Genie, Make a Wish", year: 2025, duration: "13 Episodes", rating: "6.6", genre: "fantasy · romantic · comedy", poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSuva5-GGlTh5aSLEdGIlV_BRDjiydVO_FYgVnAC1ulMQ&s=10",description:"Genie, Make a Wish",video:"" },
                    { id: 7, title: "Business Proposal", year: 2022, duration: "12 Episodes", rating: "8.1", genre: "Romance · Comedy", poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTocoUfjTD94hhy1GLby0MBrUeipLzxh8VHkCh5_5UNEQ&s=10",description:"Business Proposal",video:"" },
                    { id: 8, title: "Crash Landing on You", year: 2019, duration: "16 Episodes", rating: "8.7", genre: "Romance · Drama", poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRzSBZsSnZnnlIWwBKPE2PWH9_iKwgYBoxNKegNRS4hoQ&s=10",description:"Crash Landing on You",video:"" }
                ]
            }
        ];

const urlParams = new URLSearchParams(window.location.search);
const contentId = Number(urlParams.get("id"));

const selectedContent = catalogue
    .flatMap(category => category.items)
    .find(content => content.id === contentId);


if (!selectedContent) {
    // Display Content Not Found message
    document.body.innerHTML = `
        <div class="error-message">
            <h1>Content Not Found!</h1>
            <p>The content you are looking for does not exist.</p>
            <a href="index.html">Back to Home</a>
        </div>
    `;

}
else {

    // Dynamic Watch Page Title
    const contentTitle= document.getElementById("content-title");
    contentTitle.textContent=selectedContent.title;
    
    // Dynamic Watch Page Poster
    const videoPlayer = document.getElementById("video-player");
    videoPlayer.poster=selectedContent.poster;

    // Dynamic Watch Page Metadata
    // year
    document.getElementById("content-year").textContent="Year: "+selectedContent.year;

    // Total Episodes
    document.getElementById("content-duration").textContent="Total Episodes: "+selectedContent.duration;

    // Genre
    document.getElementById("content-genre").textContent="Genre: "+selectedContent.genre;

    // Rating
    document.getElementById("content-rating").textContent="⭐Rating: "+selectedContent.rating+"/10";

    // Description
    document.getElementById("content-description").textContent ="" + selectedContent.description;

    // Video error event listener
    videoPlayer.addEventListener("error", function () {
        console.log("Video playback failed");
    });

    // Dynamic Video Source
    const episodeSources = selectedContent.episodes || [];
    const requestedEpisode = Number(urlParams.get("episode"))|| 1;
    let initialEpisode;

    if(episodeSources[requestedEpisode-1]){
        initialEpisode = requestedEpisode
    }
    else{
        initialEpisode = 1;
    }
    const videoSource = videoPlayer.querySelector("source");
    videoSource.src = episodeSources[initialEpisode - 1] || selectedContent.video;
    videoPlayer.load();


    // Dynamic Video Episode Buttons
    const episodeButtons = parseInt(selectedContent.duration);
    const episodeList = document.getElementById("episode-buttons");

    for (let i = 1; i <= episodeButtons; i++) {
        const listItem = document.createElement("li");
        const buttons = document.createElement("button");

        buttons.textContent = "Episode " + i;

        const episodeSource = episodeSources[i - 1];

        if (episodeSource) {
            // URL se selected episode ko active banao
            if(i === initialEpisode){
                buttons.classList.add("active");
            }
            buttons.addEventListener("click", function () {
                videoSource.src = episodeSource;
                videoPlayer.load();
                episodeList.querySelector(".active")?.classList.remove("active");
                buttons.classList.add("active");
                urlParams.set("episode", String(i));
                window.history.replaceState(
                    null,
                    "",
                    `${window.location.pathname}?${urlParams.toString()}${window.location.hash}`
                )

            });
        } else {
            buttons.disabled = true;
            buttons.title = "Video unavailable";
        }

        listItem.appendChild(buttons);
        episodeList.appendChild(listItem);
    }
}