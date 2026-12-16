// Pokemon personality quiz //
const PokemonTypings = {
    Normal_Fairy: 'Normal/Fairy',
    Fire: 'Fire',
    Fighting: 'Fighting',
    Water: 'Water',
    Flying: 'Flying',
    Ice: 'Ice',
    Grass: 'Grass',
    Dark: 'Dark',
    Electric: 'Electric',
    Psychic: 'Psychic',
    Rock_Ground: 'Rock/Ground',
    Bug: 'Bug',
    Ghost: 'Ghost',
    Steel: 'Steel',
    Poison: 'Poison',
    Dragon: 'Dragon'
}

const quizBackgroundVideo = document.getElementById("quiz-background");
const playBackgroundVideoButton = document.getElementById("play-background-video");

function playQuizBackgroundVideo() {
    quizBackgroundVideo.muted = true;
    quizBackgroundVideo.play().catch(error => {
        console.warn("Background video autoplay was blocked:", error);
        playBackgroundVideoButton.hidden = false;
    });
}

quizBackgroundVideo.addEventListener("playing", () => {
    playBackgroundVideoButton.hidden = true;
});
quizBackgroundVideo.addEventListener("error", () => {
    console.error("Background video failed to load:", quizBackgroundVideo.error);
});
playBackgroundVideoButton.addEventListener("click", playQuizBackgroundVideo);
playQuizBackgroundVideo();

 // Maybe just some fancy colors for their heading, I don't know if this needs to be in the JS though //
const PokemonTypeColors = {
    Normal_Fairy: '#A8A77A',
    Fire: '#EE8130',
    Fighting: '#C22E28',
    Water: '#6390F0',
    Flying: '#A98FF3',                           
    Ice: '#96D9D6',
    Grass: '#7AC74C',
    Dark: '#705746',
    Electric: '#F7D02C',
    Psychic: '#F95587',
    Rock_Ground: '#B6A136',
    Bug: '#A6B91A',
    Ghost: '#735797',
    Steel: '#B7B7CE',
    Poison: '#A33EA1',
    Dragon: '#6F35FC'
}

const PokemonTypeDescriptions = {
    Normal_Fairy: 'Kind to everyone they meet and see the world through rose-tinted glasses, fairy types are carefree and always wearing a smile. They often have their heads in the clouds and their optimism is infectious, these people always brighten a room and are always trying to brighten the moods of others. Fairy types may be air-headed and struggle with knowing just what to say or taking a hint but even in personal situations their intentions speak for themselves.',
    Fire: 'Fire types are known for their intense and outgoing nature, incredibly passionate about what they do and always giving 100%. These people often are very sociable and have the ability of people being naturally drawn towards their optimistic spirit. Their emotions do tend to run hot though so they are quick to upset, often disliking when things don’t go their way or when people show hesitation.',
    Fighting: 'Passionate about what they do and even more passionate about their friends, fighting types like to be active and help those around them be active as well. These people are outgoing and always trying to improve themselves in some way, they’re not afraid either to push their friends to improve even if they come off rude as a result. Tough when they need to be but just as kind when needed too, fighting types often understand people’s limits better than themselves.',
    Water: 'The most laidback of the typings, water types like to take life slow and take things one step at a time. These people are content with where they are and are quite hard to upset, most people can befriend water types due to them being open to people of all views and walks of life. They do struggle with fighting off laziness at times though, often procrastinating whenever possible.',
    Flying: 'A free spirit who’s always trying new things, flying types are known for their incredible talent and love to have eyes on them. One week they may be trying to learn a new instrument and the next they’re learning how to draw. They’re carefree and incredibly confident, often wanting praise despite already knowing how talented they are.',
    Ice: 'Incredibly social and always friendly, they appear to have everything together but struggle heavily with self confidence. Ice types like to be around people but paradoxically are drained in the process due to being introverts, they worry about appearances and have a habit of placing their worth on how the people around them see them. People who are able to see their struggles and help them through it will see someone who just wants to be a good person. Incredibly kind and empathetic but easy to hurt.',
    Grass: 'Grass types are incredibly selfless and defined by their innate kindness, always willing to help those in need and always willing to listen to other’s struggles. They’re optimists who believe anyone can change if they’re just given the chance. Unfortunately at times though, their selfless acts can come at the expense of their own happiness.',
    Dark: 'Incredibly quiet and always keeping to themselves, dark types often lack confidence and are wary of the people around them in fear of being hurt. Despite this quiet exterior those who do break past it see someone with a heart of gold, people who have great empathy and when comfortable are actually quite social. They cherish those who see past their often awkward or off-putting demeanor and try to look deeper.',
    Electric: 'Very hyper and always unpredictable, electric types have their moods change within seconds and people struggle to keep up! Incredibly fun to be around even if sometimes a bit much, electric types find each day a new adventure and thrive off of unpredictability in their lives. Others may find them a bit much due to their hyper-activeness but being content and yourself is what matters most.',
    Psychic: 'Quiet but with a wealth of knowledge, psychic types mainly like to focus on self-improvement and pursuing greater heights. They’re realists who see things through logic and every step they make is calculated and thorough. They don’t have much social experience so can appear at times cold or awkward but due to their knowledge they are actually great listeners who are always willing to help a close friend.',
    Rock_Ground: 'Incredibly shy and quiet, these people get drained quickly in social situations preferring small circles over big gatherings. Even with people they love they can appear meek or awkward but this doesn’t mean they’re necessarily uncomfortable with them, they like to show their love through actions and never hold a grudge. They aren’t insecure about themselves most of the time but they do have an issue often of being overlooked due to struggling to speak up.',
    Bug: 'Quiet but self-assured, bug types stick close to their friends and are uncaring of how others see them. People who aren’t afraid of looking weird or silly as they know the things they love and what a true friend is. Bug types are some of the best listeners because of their deeply empathetic natures, incredibly relaxed but still understanding. They can be a bit goofy at times and ramble greatly about their interests, you know around them you can be that way too.',
    Ghost: 'One of the more boisterous typings, ghosts often have a carefree demeanor focused around the idea of just trying to have a good time. Incredibly social and often dubbed as the ‘class clown’, they love being in the spotlight and making those around them laugh. They’re incredibly fun to hang out with but can struggle when it comes to personal matters, they show their care more through their actions.',
    Steel: 'One of the most quiet typings, they mainly keep to themselves and focus on their own personal goals. Steel types are driven by a clear cut path and do not compromise for anything, incredibly stubborn but known for their intense resolve and loyalty. They often appear unfeeling and rigid, disliking change and struggling with communication. This does not mean they dislike talking however, they just find it difficult to learn new things especially with people unfamiliar to them.',
    Poison: 'Poison types already know what they want and are focused mainly around the path to get there. They have a quick temper and don’t like people who try to get in the way of their goals. They often appear grumpy but are mainly just passionate about what they do and uncaring of how others perceive them. People who are also passionate about what they do will find that despite their off-standish demeanor they just want to see themselves and those around them soar.',
    Dragon: 'Dragons are the most intense of the typings however also the most honorable, they focus on a strong sense of justice and are natural leaders. People are drawn to them due to their motto of ‘always doing what’s right’, incredibly admirable but a bit rigid too. Incredibly loyal to their friends but not afraid to tell them when they’re doing something wrong.'
}

const PokemonTypeImages = {
  Normal_Fairy: './PokemonImages/Fairy.jpeg',
  Fire: './PokemonImages/Fire.jpg',
  Fighting: './PokemonImages/Fighting.jpeg',
  Water: './PokemonImages/Water.jpg',
  Flying: './PokemonImages/Flying.jpeg',
  Ice: './PokemonImages/Ice.jpeg',
  Grass: './PokemonImages/Grass.jpeg',
  Dark: './PokemonImages/Dark.jpeg',
  Electric: './PokemonImages/Electric.jpg',
  Psychic: './PokemonImages/Psychic.jpeg',
  Rock_Ground: './PokemonImages/RockGround.jpg',
  Bug: './PokemonImages/Bug.jpeg',
  Ghost: './PokemonImages/Ghost.jpeg',
  Steel: './PokemonImages/Steel.jpeg',
  Poison: './PokemonImages/Poison.jpeg',
  Dragon: './PokemonImages/Dragon.jpeg'
}

const ImageCredits = [
    { image: './PokemonImages/Fairy.jpeg', credit: 'Image by <a href="https://x.com/AkuoArt/status/1951324227711156375">AkuoArt - Twitter</a>' },
    { image: './PokemonImages/Fire.jpg', credit: 'Image by <a href="https://www.deviantart.com/missypena/art/The-Fire-Starters-II-378982986">Missypena - Deviantart</a>' },
    { image: './PokemonImages/Fighting.jpeg', credit: 'Image by <a href="https://www.facebook.com/shinnoyume/posts/fighting-type-i-think-ill-make-them-all-stickers-to-display-at-conventions-theyr/1041949247935961/">Shin No Yume - Facebook</a>' },
    { image: './PokemonImages/Water.jpg', credit: 'Image by <a href="https://www.reddit.com/r/Pokemonart/comments/1rcwr9b/oc_grassfirewater_type_themed_art/">Kurapixel - Reddit</a>' },
    { image: './PokemonImages/Flying.jpeg', credit: 'Image by <a href="https://x.com/Tukimi_088">Tukimi_088 - Twitter</a>' },
    { image: './PokemonImages/Ice.jpeg', credit: 'Image by <a href="https://x.com/PaulDrawsArt/status/1465673498525851660?a=W6fk3AEzjQ4vdtGNxlY&s=20">PaulDrawsArt - Twitter</a>' },
    { image: './PokemonImages/Grass.jpeg', credit: 'Image by <a href="https://www.instagram.com/trashieart/">TrashieArt - Instagram</a>' },
    { image: './PokemonImages/Dark.jpeg', credit: 'Image by <a href="https://www.facebook.com/groups/347269265856033/posts/1606049906644623/">Unknown, please help me!</a>' },
    { image: './PokemonImages/Electric.jpg', credit: 'Image by <a href="https://www.artstation.com/artwork/Ny4E0d">Nereviza - ArtStation</a>' },
    { image: './PokemonImages/Psychic.jpeg', credit: 'Image by <a href="https://www.instagram.com/p/Da0xyn-PAEv/?__d=1%2B">Alexiakhodanian - Instagram</a>' },
    { image: './PokemonImages/RockGround.jpg', credit: 'Image by <a href="https://www.deviantart.com/lvstarlitsky">Lvstarlitsky - Deviantart</a>' },
    { image: './PokemonImages/Bug.jpeg', credit: 'Image by <a href="https://x.com/AkuoArt/status/1953520923136455034">AkuoArt - Twitter</a>' },
    { image: './PokemonImages/Ghost.jpeg', credit: 'Image by <a href="https://www.deviantart.com/sleevedraw/art/Ghost-pokemon-749919981">SleeveDraw - Deviantart</a>' },
    { image: './PokemonImages/Steel.jpeg', credit: 'Image by <a href="https://www.instagram.com/p/DXn9P3UFKk3/">Arvyewaldo - Instagram</a>' },
    { image: './PokemonImages/Poison.jpeg', credit: 'Image by <a href="https://x.com/ScaleSketch/status/1597747426567520257">ScaleSketch - Twitter</a>' },
    { image: './PokemonImages/Dragon.jpeg', credit: 'Image by <a href="https://www.deviantart.com/lunarfirefox/art/Pokemon-Dragons-x14-469462491">LunarFirefox - Deviantart</a>' }
];
const PokemonTypeAudio = {
    Audio3: './Audio/audio3.mp3',
    Audio2: './Audio/audio2.mp3',
    Audio1: './Audio/audio1.mp3' }

const PokemonBannerGifs = {
    BannerGif1: './PokemonImages/Rayquaza.gif',
    BannerGif2: './PokemonImages/Ho-Oh.gif',
    BannerGif3: './PokemonImages/Lugia.gif',
}
// The scores must initialize at 0 before the questions start, they can increase or decrease depending on the user's choices //
const scores = {
    Normal_Fairy: 0,
    Fire: 0,
    Fighting: 0,
    Water: 0,
    Flying: 0,
    Ice: 0,
    Grass: 0,
    Dark: 0,
    Electric: 0,
    Psychic: 0,
    Rock_Ground: 0,
    Bug: 0,
    Ghost: 0,
    Steel: 0,
    Poison: 0,
    Dragon: 0
}

const clickSounds = [
    "Audio/Click1.wav",
    "Audio/Click2.wav",
    "Audio/Click3.wav"
];

const clickSoundPlayers = clickSounds.map(file => {
    const sound = new Audio(file);
    sound.preload = "auto";
    sound.load();
    return sound;
});
const backgroundMusicTracks = [
    "Audio/ORAS Nighttime.mp3",
    "Audio/Partner's Theme.mp3",
    "Audio/Personality Test.mp3"
];
const backgroundMusic = new Audio();
backgroundMusic.volume = 0.3;
backgroundMusic.addEventListener("ended", playNextBackgroundTrack);

let shuffledBackgroundTracks = [];
let lastBackgroundTrack = null;
let backgroundMusicStarted = false;

function playNextBackgroundTrack() {
    if (shuffledBackgroundTracks.length === 0) {
        shuffledBackgroundTracks = [...backgroundMusicTracks];
        for (let index = shuffledBackgroundTracks.length - 1; index > 0; index--) {
            const randomIndex = Math.floor(Math.random() * (index + 1));
            [shuffledBackgroundTracks[index], shuffledBackgroundTracks[randomIndex]] =
                [shuffledBackgroundTracks[randomIndex], shuffledBackgroundTracks[index]];
        }
        if (shuffledBackgroundTracks[0] === lastBackgroundTrack) {
            [shuffledBackgroundTracks[0], shuffledBackgroundTracks[1]] =
                [shuffledBackgroundTracks[1], shuffledBackgroundTracks[0]];
        }
    }

    const track = shuffledBackgroundTracks.shift();
    lastBackgroundTrack = track;
    backgroundMusic.src = track;
    backgroundMusic.play().catch(error => {
        backgroundMusicStarted = false;
        console.error(`Unable to play background track "${track}":`, error);
    });
}

function startBackgroundMusic() {
    if (backgroundMusicStarted) return;
    backgroundMusicStarted = true;
    playNextBackgroundTrack();
}

// Updates the score with each question //
function updateScore(type, value) {
    if (scores.hasOwnProperty(type)) {
        scores[type] += value;
    } else {
        console.error(`Type ${type} does not exist in scores.`);
    }
}
// Function to determine the type that scores the highest, but what if there's a tie??? //
function getHighestScoreType() {
    let highestType = null;
    let highestScore = -Infinity;

    for (const [type, score] of Object.entries(scores)) {
        if (score > highestScore) {
            highestScore = score;
            highestType = type;
        }
    }

    return highestType;
}

let selectedResultType = null;

function displayResult() {
    const highestType = getHighestScoreType();
    if (!highestType) return;

    const answersContainer = document.getElementById("answers-container");
    showTypeResult(highestType);

    answersContainer.innerHTML = `
        <button id="restart-quiz" class="pmd_border_green" type="button">Try Again?</button>
    `;

    document.getElementById("restart-quiz").addEventListener("click", startQuiz);
    renderPercentageChart();
}

function showTypeResult(type) {
    if (!PokemonTypings[type]) {
        console.error(`Cannot display an unknown Pokémon type: ${type}`);
        return;
    }

    selectedResultType = type;
    const questionContainer = document.getElementById("question-container");
    questionContainer.innerHTML = `
        <h2>Your Pokémon type is ${PokemonTypings[type]}</h2>
        <img class="result-image" src="${PokemonTypeImages[type]}" alt="${PokemonTypings[type]} Pokémon type">
        <p class="credit-text">${ImageCredits.find(credit => credit.image === PokemonTypeImages[type])?.credit || ''}</p>
        <p class="result-description">${PokemonTypeDescriptions[type]}</p>
    `;

    document.querySelectorAll(".percentage-result-button").forEach(button => {
        button.setAttribute("aria-pressed", String(button.dataset.type === type));
    });
}
function typePercentage(type) {
    const totalScore = Object.values(scores).reduce((acc, score) => acc + score, 0);
    if (totalScore === 0) return 0;
    return (scores[type] / totalScore) * 100;
}
// function that renders the chart and percentage legend, also has events for clicking the chart slices and legend buttons which take you to different results //
function renderPercentageChart() {
    const percentagesContainer = document.getElementById("percentages-container");
    if (!percentagesContainer) return;

    const activeTypes = Object.keys(PokemonTypings)
        .map(type => ({
            type: type,
            name: PokemonTypings[type],
            percent: typePercentage(type),
            color: PokemonTypeColors[type] || "#CCCCCC"
        }))
        .filter(item => item.percent > 0)
        .sort((a, b) => b.percent - a.percent);

    if (activeTypes.length === 0) {
        percentagesContainer.innerHTML = "<p style='text-align:center;'>Dude how??.</p>";
        return;
    }

    let currentPercent = 0;
    const gradientStops = [];
    const chartSlices = [];
    let legendItemsHTML = "";

    activeTypes.forEach(item => {
        const startPercent = currentPercent;
        const endPercent = currentPercent + item.percent;
        gradientStops.push(`${item.color} ${startPercent.toFixed(2)}% ${endPercent.toFixed(2)}%`);
        chartSlices.push({ ...item, startPercent, endPercent });

        legendItemsHTML += `
            <li class="percentage-legend-item">
                <button type="button" class="percentage-result-button" data-type="${item.type}" aria-pressed="false">
                    <span class="percentage-swatch" style="background-color: ${item.color};"></span>
                    <span><strong>${item.name}:</strong> ${item.percent.toFixed(1)}%</span>
                </button>
            </li>
        `;

        currentPercent += item.percent;
    });

    percentagesContainer.innerHTML = `
        <div class="percentage-chart-layout">
            <div class="percentage-chart-container">
                <div id="percentage-chart" class="percentage-chart" role="img" aria-label="Click a slice or choose a percentage to view that Pokémon type's result"></div>
                <div id="percentage-chart-tooltip" class="percentage-chart-tooltip" role="status" aria-live="polite">Hover for details, or click a slice or percentage to view its result.</div>
            </div>
            <ul class="percentage-legend">
                ${legendItemsHTML}
            </ul>
        </div>
    `;

    const chart = document.getElementById("percentage-chart");
    const tooltip = document.getElementById("percentage-chart-tooltip");
    chart.style.background = `conic-gradient(${gradientStops.join(", ")})`;

    percentagesContainer.querySelectorAll(".percentage-result-button").forEach(button => {
        button.setAttribute("aria-pressed", String(button.dataset.type === selectedResultType));
        button.addEventListener("click", () => showTypeResult(button.dataset.type));
    });

    const getSliceAtPosition = event => {
        const bounds = chart.getBoundingClientRect();
        const x = event.clientX - (bounds.left + bounds.width / 2);
        const y = event.clientY - (bounds.top + bounds.height / 2);
        const angle = (Math.atan2(y, x) * 180 / Math.PI + 450) % 360;
        const hoveredPercent = angle / 360 * 100;
        const sliceIndex = chartSlices.findIndex((slice, index) =>
            hoveredPercent >= slice.startPercent &&
            (hoveredPercent < slice.endPercent || index === chartSlices.length - 1)
        );

        return sliceIndex === -1 ? null : chartSlices[sliceIndex];
    };

    chart.addEventListener("pointermove", event => {
        const slice = getSliceAtPosition(event);
        if (slice) {
            tooltip.textContent = `${slice.name}: ${slice.percent.toFixed(1)}%`;
        }
    });

    chart.addEventListener("click", event => {
        const slice = getSliceAtPosition(event);
        if (slice) showTypeResult(slice.type);
    });

    chart.addEventListener("pointerleave", () => {
        tooltip.textContent = "Hover to view the typing percentages!";
    });
}

function playClickSound() {
    const sound = clickSoundPlayers[Math.floor(Math.random() * clickSoundPlayers.length)];
    sound.currentTime = 0;

    sound.play().catch(error => {
        console.error(`Could not play click sound "${sound.src}":`, error);
    });
}
// Questions and answers are both lists of themselves associated with one another, their answers also can affect multiple typings at a time //
// Answers can decrease or increase the score, the amount is NOT limited to one //
const questions = [
    {
         question: "You’re at a buffet with some friends, what are you planning on getting?",
        answers: [
            {
                text: "Just a balanced assortment of veggies, meats and other things, treating myself doesn’t mean letting myself go!",
                scores: [
                    { type: "Psychic", scoreChange: 1 },
                    { type: "Steel", scoreChange: 1 },
                    { type: "Bug", scoreChange: 1 }
                ]
            },
            {
                text: "Anything expensive! Stuff like seafood, cake and maybe some premium desserts! I’ve got to make the most of what I paid to get here.",
                scores: [
                    { type: "Electric", scoreChange: 1 },
                    { type: "Flying", scoreChange: 1 },
                    { type: "Ice", scoreChange: -1 }
                ]
            },
            {
                text: "Everything is good, I think I’ll try stuffing my plate to the brim!",
                scores: [
                    { type: "Fire", scoreChange: 1 },
                    { type: "Fighting", scoreChange: 1 },
                    { type: "Ghost", scoreChange: 1 }
                ]
            },
            {
                text: "I’ll probably see what the theme is and what everyone else is going for first, then I’ll decide.",
                scores: [
                    { type: "Grass", scoreChange: 1 },
                    { type: "Dark", scoreChange: 1 },
                    { type: "Rock_Ground", scoreChange: 1 },
                    { type: "Ice", scoreChange: 1 }
                ]
            }
        ]
    },
    {
        question: "You did something wrong and now everyone is disappointed in you, what are you doing and how do you feel?",
        answers: [
            {
                text: "I feel bad, I’m going to apologize to everyone right away to make amends",
                scores: [
                    { type: "Dragon", scoreChange: 1 },
                    { type: "Fighting", scoreChange: 1 }
                ]
            },
            {
                text: "I’m going to apologize and try to make things right but I am going to mull over it a lot after the fact.",
                scores: [
                    { type: "Grass", scoreChange: 1 },
                    { type: "Ice", scoreChange: 1 }
                ]
            },
            {
                text: "It only matters if my friends feel I did something wrong, otherwise what is there to feel sorry for? They’d know what’s best",
                scores: [
                    { type: "Ghost", scoreChange: 1 },
                    { type: "Fire", scoreChange: 1 }
                ]
            },
            {
                text: "It doesn’t matter, there’s no use feeling sorry and I’ll just move on from it without doing anything. It’s not that I didn’t do something wrong, it’s that it’s no use feeling bad over it.",
                scores: [
                    { type: "Poison", scoreChange: 2 },
                    { type: "Steel", scoreChange: 1 },
                    { type: "Flying", scoreChange: 1 }
                ]
            }
        ]
    },
    {
        question: "You’re going to get a gift for a friend. What sort of gift do you want to get them?",
        answers: [
            {
                text: "Something incredibly expensive to show just how much they mean to me, that will show them the lengths i’ll go for them.",
                scores: [
                    { type: "Normal_Fairy", scoreChange: 1 },
                    { type: "Electric", scoreChange: 1 }
                ]
            },
            {
                text: "Something personal, I’ll choose something for them that reminds them of me",
                scores: [
                    { type: "Bug", scoreChange: 1 },
                    { type: "Ice", scoreChange: 1 },
                    { type : "Ghost", scoreChange: 1 }
                ]
            },
            {
                text: "Also something personal, I’ll choose something for them that I feel reminds me of them",
                scores: [
                    { type: "Fighting", scoreChange: 1 },
                    { type: "Dragon", scoreChange: 1 }
                ]
            },
            {
                text: "Something quick and simple, gifts are nice but I’d rather show how I feel by time we spend together",
                scores: [
                    { type: "Psychic", scoreChange: 1 },
                    { type: "Water", scoreChange: 1 }
                ]
            }
        ]
    },
    {
        question: "Someone is picking a fight with your friend! What are you going to do?",
        answers: [
            {
                text: "I’m going to call for help so that it can be broken up quickly, I’m not able to do much myself",
                scores: [
                    { type: "Dragon", scoreChange: 1 },
                    { type: "Ice", scoreChange: 1 },
                    { type: "Grass", scoreChange: 1 }
                ]
            },
            {
                text: "Not thinking twice about stepping in to defend them, if they’re picking a fight with them they’re picking a fight with me too.",
                scores: [
                    { type: "Fire", scoreChange: 1 },
                    { type: "Fighting", scoreChange: 1 },
                    { type: "Flying", scoreChange: 1 }
                ]
            },
            {
                text: "I’ll find a way to deter them to me so my friend can get away safely, that’s what matters most",
                scores: [
                    { type: "Electric", scoreChange: 1 },
                    { type: "Ghost", scoreChange: 1 }
                ]
            },
            {
                text: "There’s not much I can do, I’ll run away and pretend I didn’t see anything",
                scores: [
                    { type: "Dark", scoreChange: 1 },
                    { type: "Poison", scoreChange: 1 },
                    { type: "Steel", scoreChange: 1 }
                ]
            }
        ]
    },
    {
        question: "Your friend isn’t talking to you and seems upset, they were fine yesterday! What will you do?",
        answers: [
            {
                text: "Ask if something happened to them between today and yesterday, I’m worried if something went wrong.",
                scores: [
                    { type: "Dragon", scoreChange: 1 },
                    { type: "Bug", scoreChange: 1 },
                    { type: "Fighting", scoreChange: 1 }
                ]
            },
            {
                text: "Did I do something wrong? I’ll ask if I did something to make them upset and apologize, I wouldn’t want to have hurt them without realizing.",
                scores: [
                    { type: "Ice", scoreChange: 1 },
                    { type: "Dark", scoreChange: 1 }
                ]
            },
            {
                text: "We don’t have to talk about what happened if they don’t want to, I won’t force them to talk and it’s not my business.",
                scores: [
                    { type: "Steel", scoreChange: 1 },
                    { type: "Water", scoreChange: 1 },
                    { type: "Psychic", scoreChange: 1 },
                    { type: "Ghost", scoreChange: 1 }
                ]
            },
            {
                text: "I won’t press them on the matter but I will feel a bit upset if they won’t tell me, it’s not right.",
                scores: [
                    { type: "Normal_Fairy", scoreChange: 1 },
                    { type: "Fire", scoreChange: 1 }
                ]
            }
        ]
    },
    {
        question: "What sort of things do you like to do in your free time?",
        answers: [
            {
                text: "Video games as a way to unwind, nice to turn off my mind and relax",
                scores: [
                    { type: "Bug", scoreChange: 1 },
                    { type: "Ice", scoreChange: 1 }
                ]
            },
            {
                text: "Something to help get the creative juices flowing! I love to draw and write.",
                scores: [
                    { type: "Grass", scoreChange: 1 },
                    { type: "Dark", scoreChange: 1 },
                    { type: "Ghost", scoreChange: 1 }
                ]
            },
            {
                text: "A way to make my body active, sports are a fun way to feel alive",
                scores: [
                    { type: "Fire", scoreChange: 1 },
                    { type: "Fighting", scoreChange: 1 }
                ]
            },
            {
                text: "I just like to work on things that make me feel productive, helping around the house or helping those in need makes me feel fulfilled",
                scores: [
                    { type: "Electric", scoreChange: 1 },
                    { type: "Flying", scoreChange: 1 }
                ]
            }
        ]
    },
    {
        question: "What is something that you can’t stand from another person?",
        answers: [
            {
                text: "Someone with no empathy, people should treat others the way they want to be treated",
                scores: [
                    { type: "Grass", scoreChange: 1 },
                    { type: "Normal_Fairy", scoreChange: 1 },
                    { type: "Dark", scoreChange: 1 }
                ]
            },
            {
                text: "Someone with no sense of shame, people should know how to behave themselves and know to value their self-image",
                scores: [
                    { type: "Ice", scoreChange: 1 },
                    { type: "Dark", scoreChange: 1 },
                    { type: "Rock_Ground", scoreChange: 1 }
                ]
            },
            {
                text: "Someone with no morals, there are some lines you just don’t cross. Those people don’t deserve respect.",
                scores: [
                    { type: "Dragon", scoreChange: 2 }
                ]
            }
        ]
    },
    {
        question: "How do you like to take out your anger and frustration?",
        answers: [
            {
                text: "I like to take my mind off things by doing something else that I like, I try to forget about what’s making me upset.",
                scores: [
                    { type: "Fighting", scoreChange: 1 },
                    { type: "Water", scoreChange: 1 }
                ]
            },
            {
                text: "I need somewhere to vent out my anger! I need a place to scream and just air out what’s making me so upset.",
                scores: [
                    { type: "Fire", scoreChange: 1 },
                    { type: "Electric", scoreChange: 1 }
                ]
            },
            {
                text: "Bundling up my anger is best for me, I don’t want anyone to worry about what’s making me upset even if it’s them",
                scores: [
                    { type: "Ice", scoreChange: 1 },
                    { type: "Dark", scoreChange: 1 }
                ]
            },
            {
                text: "Talking about the problem usually makes me feel better, even if it may hurt someone’s feelings or be selfish.",
                scores: [
                    { type: "Psychic", scoreChange: 1 },
                    { type: "Normal_Fairy", scoreChange: 1 }
                ]
            }
        ]
    },
    {
        question: "Do you have a high opinion of yourself?",
        answers: [
            {
                text: "I think I'm amazing!",
                scores: [
                    { type: "Fire", scoreChange: 1 },
                    { type: "Electric", scoreChange: 1 },
                    { type: "Normal_Fairy", scoreChange: 1 },
                    { type: "Flying", scoreChange: 1 },
                    { type: "Ghost", scoreChange: 1 }
                ]
            },
            {
                text: "I think i’m alright, I could be better",
                scores: [
                    { type: "Bug", scoreChange: 1 },
                    { type: "Psychic", scoreChange: 1 },
                    { type: "Water", scoreChange: 1 },
                    { type: "Fighting", scoreChange: 1 }
                ]
            },
            {
                text: "Not really…",
                scores: [
                    { type: "Ice", scoreChange: 1 },
                    { type: "Dark", scoreChange: 1 }
                ]
            }
        ]
    },
    {
        question: "You’re invited to a party! What’re you gonna do!",
        answers: [
            {
                text: "Going out on the dance floor and talking with everyone I can, I live for this!",
                scores: [
                    { type: "Ghost", scoreChange: 1 },
                    { type: "Fire", scoreChange: 1 },
                    { type: "Electric", scoreChange: 1 }
                ]
            },
            {
                text: "Just sticking with some friends throughout the party, maybe talking to a few people here and there",
                scores: [
                    { type: "Ice", scoreChange: 1 },
                    { type: "Grass", scoreChange: 1 },
                    { type: "Normal_Fairy", scoreChange: 1 }
                ]
            },
            {
                text: "Probably a bit awkward and just staying to the side, I’m likely only here because a friend wanted me there.",
                scores: [
                    { type: "Dark", scoreChange: 1 },
                    { type: "Bug", scoreChange: 1 },
                    { type: "Rock_Ground", scoreChange: 1 }
                ]
            },
            {
                text: "Party? I’m not going to that",
                scores: [
                    { type: "Steel", scoreChange: 2 },
                    { type: "Fire", scoreChange: -1 },
                    { type: "Electric", scoreChange: -1 }
                ]
            }
        ]
    },
    {
        question: "What kind of companion would you want?",
        answers: [
            {
                text: "Someone outgoing who can get me out and about, their excitement is infectious!",
                scores: [
                    { type: "Fighting", scoreChange: 1 },
                    { type: "Electric", scoreChange: 1 },
                    { type: "Fire", scoreChange: 1 },
                    { type: "Ghost", scoreChange: 1 }
                ]
            },
            {
                text: "A person who will listen to me and not judge, they’re quiet but I can trust them with the real me",
                scores: [
                    { type: "Ice", scoreChange: 1 },
                    { type: "Dark", scoreChange: 1 },
                    { type: "Rock_Ground", scoreChange: 1 }
                ]
            },
            {
                text: "A person who’s popular, they’re popular for a reason and I want to be surrounded by people",
                scores: [
                    { type: "Psychic", scoreChange: -1 },
                    { type: "Fire", scoreChange: 1 },
                    { type: "Flying", scoreChange: 1 }
                ]
            },
            {
                text: "Someone who’s just like me, they match my energy and likes the same things I do",
                scores: [
                    { type: "Water", scoreChange: 1 },
                    { type: "Dragon", scoreChange: 1 },
                    { type: "Steel", scoreChange: 1 },
                    {type: "Bug", scoreChange: 1 }
                ]
            }
        ]
    },
    {
        question: "Do you prefer to be busy a lot of the time or always free?",
        answers: [
            {
                text: "I like always having something to do, it feels wrong to be idle!",
                scores: [
                    { type: "Fire", scoreChange: 1 },
                    { type: "Fighting", scoreChange: 1 },
                    { type: "Electric", scoreChange: 1 }
                ]
            },
            {
                text: "A mix of free and busy is always nice",
                scores: [
                    { type: "Psychic", scoreChange: 1 },
                    { type: "Dragon", scoreChange: 1 }
                ]
            },
            {
                text: "I like to have a lot of free time so I don’t feel restricted about what I do",
                scores: [
                    { type: "Water", scoreChange: 1 },
                    { type: "Flying", scoreChange: 1 },
                    { type: "Rock_Ground", scoreChange: 1 },
                    { type: "Bug", scoreChange: 1 }
                ]
            }
        ]
    },
    {
        question: "If you were watching a movie, what sort of genre would you see?",
        answers: [
            {
                text: "Comedy",
                scores: [
                    { type: "Ghost", scoreChange: 1 },
                    { type: "Electric", scoreChange: 1 }
                ]
            },
            {
                text: "Action",
                scores: [
                    { type: "Fire", scoreChange: 1 },
                    { type: "Fighting", scoreChange: 1 },
                    { type: "Dragon", scoreChange: 1 }
                ]
            },
            {
                text: "Horror",
                scores: [
                    { type: "Electric", scoreChange: 1 },
                    { type: "Ghost", scoreChange: 1 }
                ]
            },
            {
                text: "Romance",
                scores: [
                    { type: "Normal_Fairy", scoreChange: 1 },
                    { type: "Flying", scoreChange: 1 },
                    { type: "Grass", scoreChange: 1 }
                ]
            }
        ]
    },
    {
        question: "If you were in love with someone, how would you try to show them how you feel?",
        answers: [
            {
                text: "I would say it outright, in a polite and genuine manner",
                scores: [
                    { type: "Psychic", scoreChange: 1 },
                    { type: "Dragon", scoreChange: 1 },
                    { type: "Fire", scoreChange: 1 }
                ]
            },
            {
                text: "Expressing my love through gifts should help get the message through to them",
                scores: [
                    { type: "Grass", scoreChange: 1 },
                    { type: "Normal_Fairy", scoreChange: 1 }
                ]
            },
            {
                text: "Small talk is a great way to slowly get closer, maybe soon enough they’ll feel the same?",
                scores: [
                    { type: "Rock_Ground", scoreChange: 1 },
                    { type: "Steel", scoreChange: 1 }
                ]
            },
            {
                text: "Talk to them more slowly and become more intimate, keep nudging towards your feelings till they get the hint.",
                scores: [
                    { type: "Flying", scoreChange: 1 },
                    { type: "Water", scoreChange: 1 },
                    { type: "Fighting", scoreChange: 1 }
                ]
            },
            {
                text: "I’m not telling them how I feel!",
                scores: [
                    { type: "Ice", scoreChange: 1 },
                    { type: "Dark", scoreChange: 1 },
                    { type: "Poison", scoreChange: 1 }
                ]
            }
        ]
    },
        {
        question: "Do you like attending lively parties?",
        answers: [
            {
                text: "Yes",
                scores: [
                    { type: "Electric", scoreChange: 1 },
                    { type: "Fire", scoreChange: 1 }
                ]
            },
            {
                text: "No",
                scores: [
                    { type: "Steel", scoreChange: 1 },
                    { type: "Rock_Ground", scoreChange: 1 },
                    { type: "Dark", scoreChange: 1 }
                ]
            }
        ]
    },
    {
        question: "Do you prefer being inside or outside?",
        answers: [
            {
                text: "I prefer being inside and unwinding for my own things",
                scores: [
                    { type: "Bug", scoreChange: 1 },
                    { type: "Dark", scoreChange: 1 }
                ]
            },
            {
                text: "I like to go out and about, every day is an adventure!",
                scores: [
                    { type: "Fire", scoreChange: 1 },
                    { type: "Electric", scoreChange: 1 },
                    { type: "Fighting", scoreChange: 1 }
                ]
            }
        ]
    },
    {
        question: "Your friend often ends up running late to meet you, is that alright?",
        answers: [
            {
                text: "Not at all! It isn’t fair that I have to wait for them, they should be more respectful of my time",
                scores: [
                    { type: "Dragon", scoreChange: 1 },
                    { type: "Electric", scoreChange: 1 }
                ]
            },
            {
                text: "It’s fine, life happens and I don’t mind waiting a little",
                scores: [
                    { type: "Water", scoreChange: 1 },
                    { type: "Psychic", scoreChange: 1 }
                ]
            },
            {
                text: "I wonder if something is wrong?",
                scores: [
                    { type: "Grass", scoreChange: 1 },
                    { type: "Ice", scoreChange: 1 },
                    { type: "Dark", scoreChange: 1 }
                ]
            }
        ]
    },
    {
        question: "If someone else got blamed for something you did, would you feel bad?",
        answers: [
            {
                text: "Absolutely, it’s not fair that someone gets punished for something I did.",
                scores: [
                    { type: "Dragon", scoreChange: 2 },
                    { type: "Fighting", scoreChange: 1 }
                ]
            },
            {
                text: "Well if it works in my favor I suppose it’s ok…",
                scores: [
                    { type: "Steel", scoreChange: 1 },
                    { type: "Rock_Ground", scoreChange: 1 }
                ]
            }
        ]
    },
    {
        question: "If your friend did something really terrible, would you be honest with them?",
        answers: [
            {
                text: "No, even if I disagree with what they did we’re friends and it isn’t my place to say",
                scores: [
                    { type: "Ice", scoreChange: 1 },
                    { type: "Grass", scoreChange: 1 }
                ]
            },
            {
                text: "Yes, I feel that even if it doesn’t relate to me as a friend I should let them know that it isn’t right. They should always do the right thing.",
                scores: [
                    { type: "Dragon", scoreChange: 2 },
                    { type: "Dark", scoreChange: 1 }
                ]
            },
            {
                text: "No, considering they’re my friend maybe there’s another side I'm unaware of?",
                scores: [
                    { type: "Rock_Ground", scoreChange: 1 },
                    { type: "Normal_Fairy", scoreChange: 1 }
                ]
            },
            {
                text: "Yes, I won’t dissuade how they feel though since it isn’t my place. I’ll just offer my opinion.",
                scores: [
                    { type: "Psychic", scoreChange: 1 },
                    { type: "Water", scoreChange: 2 }
                ]
            }
        ]
    },
    {
        question: "There’s someone new at the place you work! What will you do?",
        answers: [
            {
                text: "I’ll show them around the place so that they feel welcome!",
                scores: [
                    { type: "Fire", scoreChange: 1 },
                    { type: "Electric", scoreChange: 1 },
                    { type: "Normal_Fairy", scoreChange: 1 },
                    { type: "Grass", scoreChange: 1 }
                ]
            },
            {
                text: "Keep my distance till I know more about them, I don’t trust just anyone",
                scores: [
                    { type: "Steel", scoreChange: 2 },
                    { type: "Psychic", scoreChange: 1 },
                    { type: "Dark", scoreChange: 2 },
                    { type: "Poison", scoreChange: 2 }
                ]
            },
            {
                text: "Maybe I’ll initiate small talk if I have to but I’ll probably talk more to them down the line.",
                scores: [
                    { type: "Bug", scoreChange: 1 },
                    { type: "Water", scoreChange: 1 },
                    { type: "Flying", scoreChange: 1 }
                ]
            }
        ]
    },
        {
        question: "Your friend is giving you lots of playful insults but it’s clear they’re just messing around, what do you do?",
        answers: [
            {
                text: "What if they’re being serious? It hurts a lot but I can’t get the courage to say anything..",
                scores: [
                    { type: "Ice", scoreChange: 2 },
                    { type: "Rock_Ground", scoreChange: 1 }
                ]
            },
            {
                text: "We mess with each other all the time, it’s fine and i’ll probably throw some their way too",
                scores: [
                    { type: "Water", scoreChange: 1 },
                    { type: "Ghost", scoreChange: 2 }
                ]
            },
            {
                text: "I’m not letting any insults towards me joking or not slide, I can’t stand any disrespect.",
                scores: [
                    { type: "Dragon", scoreChange: 1 },
                    { type: "Poison", scoreChange: 2 }
                ]
            }
        ]
    },
    {
        question: "Do you believe it’s always important to give your all in everything you do?",
        answers: [
            {
                text: "Absolutely!",
                scores: [
                    { type: "Fire", scoreChange: 2 },
                    { type: "Fighting", scoreChange: 2 }
                ]
            },
            {
                text: "Not really",
                scores: [
                    { type: "Water", scoreChange: 1 },
                    { type: "Fire", scoreChange: -1 },
                    { type: "Fighting", scoreChange: -1 }
                ]
            }
        ]
    },
    {
        question: "You find yourself in front of a large crowd on stage, you’re delivering a presentation. They’re all staring at you.. How do you do?",
        answers: [
            {
                text: "I deliver my presentation clearly and thoroughly, it’s just a crowd",
                scores: [
                    { type: "Psychic", scoreChange: 1 },
                    { type: "Water", scoreChange: 1 },
                    { type: "Dragon", scoreChange: 1 }
                ]
            },
            {
                text: "I panic a lot and stammer over my words, I feel I'm humiliating myself in front of everyone..",
                scores: [
                    { type: "Rock_Ground", scoreChange: 2 }
                ]
            },
            {
                text: "The best way to deal with nervousness is some bravado! I try to be incredibly casual and quirky the whole time to show confidence",
                scores: [
                    { type: "Ghost", scoreChange: 2 },
                    { type: "Normal_Fairy", scoreChange: 1 },
                    { type: "Flying", scoreChange: 1 }
                ]
            },
            {
                text: "I think I'll just see if there’s some other way to present…",
                scores: [
                    { type: "Ice", scoreChange: 1 },
                    { type: "Rock_Ground", scoreChange: 1 }
                ]
            }
        ]
    },
    {
        question: "If you were to receive a birthday gift what would you like it to be?",
        answers: [
            {
                text: "Something expensive to be proud of! They really shouldn’t have but I'm glad they did!",
                scores: [
                    { type: "Electric", scoreChange: 2 },
                    { type: "Normal_Fairy", scoreChange: 1 },
                    { type: "Flying", scoreChange: 2 }
                ]
            },
            {
                text: "Something that reminds me of the person giving it, something I can enjoy but also look at fondly from them.",
                scores: [
                    { type: "Dragon", scoreChange: 1 },
                    { type: "Dark", scoreChange: 2 },
                    { type: "Rock_Ground", scoreChange: 1 }
                ]
            },
            {
                text: "Something perfectly reflecting myself, something that I love and absolutely will get a lot of use out of",
                scores: [
                    { type: "Psychic", scoreChange: 1 },
                    { type: "Steel", scoreChange: 1 },
                    { type: "Fighting", scoreChange: 2 }
                ]
            }
        ]
    },
    {
        question: "What aspect of yourself are you most proud of?",
        answers: [
            {
                text: "Cheeriness",
                scores: [
                    { type: "Fire", scoreChange: 1 },
                    { type: "Electric", scoreChange: 1 }
                ]
            },
            {
                text: "Looks",
                scores: [
                    { type: "Flying", scoreChange: 2 },
                    { type: "Fighting", scoreChange: 1 },
                    { type: "Dragon", scoreChange: -1 }
                ]
            },
            {
                text: "Maturity",
                scores: [
                    { type: "Psychic", scoreChange: 2 },
                    { type: "Dragon", scoreChange: 1 }
                ]
            },
            {
                text: "Wealth/Success",
                scores: [
                    { type: "Fighting", scoreChange: 1 },
                    { type: "Ghost", scoreChange: 1 }
                ]
            },
            {
                text: "Being Easy-Going",
                scores: [
                    { type: "Water", scoreChange: 2 },
                    { type: "Bug", scoreChange: 1 }
                ]
            }
        ]
    },
    {
        question: "Are you happy with where you are?",
        answers: [
            {
                text: "Yes, I am content with the way my life is",
                scores: [
                    { type: "Water", scoreChange: 1 },
                    { type: "Electric", scoreChange: 1 },
                    { type: "Flying", scoreChange: 1 }
                ]
            },
            {
                text: "It could be better but I’ll get there",
                scores: [
                    { type: "Psychic", scoreChange: 1 },
                    { type: "Bug", scoreChange: 1 }
                ]
            },
            {
                text: "Not at all, I feel I can do a lot better",
                scores: [
                    { type: "Dark", scoreChange: 2 },
                    { type: "Poison", scoreChange: 2 }
                ]
            }
        ]
    },
        {
        question: "A genie suddenly appears and asks you what your greatest wish is. What will you say?",
        answers: [
            {
                text: "I want to be incredibly wealthy, I want to be able to attain anything I wish",
                scores: [
                    { type: "Fire", scoreChange: 2 },
                    { type: "Fighting", scoreChange: -1 }
                ]
            },
            {
                text: "I want to be incredibly beautiful to the point everyone looks at me!",
                scores: [
                    { type: "Ice", scoreChange: 2 },
                    { type: "Ghost", scoreChange: 1 }
                ]
            },
            {
                text: "I want to be happy and content with where I am, I need nothing more than stability",
                scores: [
                    { type: "Dark", scoreChange: 2 },
                    { type: "Psychic", scoreChange: 1 },
                    { type: "Grass", scoreChange: 1 }
                ]
            },
            {
                text: "I wish for everyone to be happy and for world peace to be achieved!",
                scores: [
                    { type: "Normal_Fairy", scoreChange: 2 }
                ]
            }
        ]
    },
    {
        question: "There’s a game all of your friends like but you find pretty boring. What will you do?",
        answers: [
            {
                text: "Buy the game and play with them anyway, I don’t like it but at least it’s with them",
                scores: [
                    { type: "Ice", scoreChange: 1 },
                    { type: "Grass", scoreChange: 1 }
                ]
            },
            {
                text: "I’ll just stick to the stuff I like and try to encourage them to play that instead",
                scores: [
                    { type: "Rock_Ground", scoreChange: 1 },
                    { type: "Fire", scoreChange: 1 },
                    { type: "Steel", scoreChange: 1 }
                ]
            }
        ]
    },
    {
        question: "In games what sort of role do you like?",
        answers: [
            {
                text: "I like to play an offensive role, something that lets me get in on most of the action!",
                scores: [
                    { type: "Fire", scoreChange: 1 },
                    { type: "Ghost", scoreChange: 1 },
                    { type: "Flying", scoreChange: 1 },
                    { type: "Electric", scoreChange: 1 }
                ]
            },
            {
                text: "I like to play a defensive role, I like being able to play with a lot of leeway.",
                scores: [
                    { type: "Fighting", scoreChange: 1 },
                    { type: "Water", scoreChange: 1 },
                    { type: "Dragon", scoreChange: 1 }
                ]
            },
            {
                text: "I like to play a supportive role, casting healing spells on allies and granting buffs from afar is important",
                scores: [
                    { type: "Dark", scoreChange: 1 },
                    { type: "Ice", scoreChange: 1 },
                    { type: "Bug", scoreChange: 1 },
                    { type: "Normal_Fairy", scoreChange: 1 }
                ]
            }
        ]
    },
    {
        question: "How strict are you to your own beliefs and ideals?",
        answers: [
            {
                text: "My views never change because I know what is truly just and right",
                scores: [
                    { type: "Steel", scoreChange: 2 },
                    { type: "Fire", scoreChange: 1 }
                ]
            },
            {
                text: "It’s always good to have your mind open to other perspectives",
                scores: [
                    { type: "Water", scoreChange: 1 },
                    { type: "Psychic", scoreChange: 1 }
                ]
            },
            {
                text: "My views hardly change but I do respect and listen to others",
                scores: [
                    { type: "Dragon", scoreChange: 2 },
                    { type: "Rock_Ground", scoreChange: 1 }
                ]
            }
        ]
    },
    {
        question: "How do you feel about change?",
        answers: [
            {
                text: "Change is a good thing and can lead to more possibilities, it’s fun to see new things",
                scores: [
                    { type: "Flying", scoreChange: 2 },
                    { type: "Fire", scoreChange: 1 },
                    { type: "Electric", scoreChange: 1 },
                    { type: "Fighting", scoreChange: 1 },
                    { type: "Steel", scoreChange: -1 }
                ]
            },
            {
                text: "Adjusting to change is hard, it’s easier to stick with what’s already known",
                scores: [
                    { type: "Steel", scoreChange: 2 },
                    { type: "Rock_Ground", scoreChange: 1 }
                ]
            }
        ]
    },
    {
        question: "Are you a more emotional or logical person",
        answers: [
            {
                text: "Emotional",
                scores: [
                    { type: "Fire", scoreChange: 1 },
                    { type: "Electric", scoreChange: 2 },
                    { type: "Dark", scoreChange: 2 },
                    { type: "Ice", scoreChange: 1 },
                    { type: "Normal_Fairy", scoreChange: 2 }
                ]
            },
            {
                text: "Logical",
                scores: [
                    { type: "Psychic", scoreChange: 2 },
                    { type: "Poison", scoreChange: 2 }
                ]
            },
            {
                text: "Somewhere in between",
                scores: [
                    { type: "Water", scoreChange: 1 },
                    { type: "Bug", scoreChange: 1 }
                ]
            }
        ]
    },
        {
        question: "It’s important to tell the truth even if it hurts those who hear it",
        answers: [
            {
                text: "Yes, it’ll do more good in the end",
                scores: [
                    { type: "Dragon", scoreChange: 2 },
                    { type: "Fighting", scoreChange: 2 }
                ]
            },
            {
                text: "No, some things are better off not known",
                scores: [
                    { type: "Rock_Ground", scoreChange: 1 },
                    { type: "Dark", scoreChange: 1 },
                    { type: "Grass", scoreChange: 1 },
                    { type: "Dragon", scoreChange: -1 },
                    { type: "Fighting", scoreChange: -1 }
                ]
            }
        ]
    },
    {
        question: "How would you describe your living space?",
        answers: [
            {
                text: "Very organized! Everything is where it needs to be, constantly kept tidy and in place.",
                scores: [
                    { type: "Psychic", scoreChange: 2 },
                    { type: "Flying", scoreChange: 1 }
                ]
            },
            {
                text: "A bit messy but not to the point I can’t get what I need, it’s not horrible but I don’t need it perfect either",
                scores: [
                    { type: "Bug", scoreChange: 2 },
                    { type: "Grass", scoreChange: 1 }
                ]
            },
            {
                text: "Very messy! Everything isn’t in an organized place but it doesn’t matter because I know where everything is personally",
                scores: [
                    { type: "Fire", scoreChange: 2 },
                    { type: "Electric", scoreChange: 2 }
                ]
            }
        ]
    },
    {
        question: "Do you feel first impressions are important?",
        answers: [
            {
                text: "Absolutely!",
                scores: [
                    { type: "Flying", scoreChange: 1 },
                    { type: "Fire", scoreChange: 1 },
                    { type: "Grass", scoreChange: 2 },
                    { type: "Ice", scoreChange: 2 }
                ]
            },
            {
                text: "Not really..",
                scores: [
                    { type: "Psychic", scoreChange: 1 },
                    { type: "Water", scoreChange: 1 },
                    { type: "Poison", scoreChange: 2 },
                    { type: "Steel", scoreChange: 1 }
                ]
            }
        ]
    },
    {
        question: "Are you able to comfortably talk about yourself without any worries of whatever others may say or feel?",
        answers: [
            {
                text: "I can talk about myself with just about anyone, once I start I can’t stop!",
                scores: [
                    { type: "Fire", scoreChange: 1 },
                    { type: "Flying", scoreChange: 1 },
                    { type: "Electric", scoreChange: 1 }
                ]
            },
            {
                text: "I don’t like revealing just about anything to everyone, I stick to close friends for personal topics as they have my trust.",
                scores: [
                    { type: "Bug", scoreChange: 2 },
                    { type: "Dragon", scoreChange: 1 },
                    { type: "Fighting", scoreChange: 1 }
                ]
            },
            {
                text: "I’m always reserved just in case something I say can hurt someone, it’s hard to really be myself",
                scores: [
                    { type: "Ice", scoreChange: 2 },
                    { type: "Dark", scoreChange: 2 }
                ]
            }
        ]
    },
    {
        question: "Are you someone who likes to hear the good or bad news first?",
        answers: [
            {
                text: "The good news is probably important",
                scores: [
                    { type: "Fighting", scoreChange: 1 },
                    { type: "Normal_Fairy", scoreChange: 2 }
                ]
            },
            {
                text: "Oh dear, what's the bad news…",
                scores: [
                    { type: "Dark", scoreChange: 2 },
                    { type: "Ice", scoreChange: 2 }
                ]
            }
        ]
    },
    {
        question: "Would you rather make a lot of money doing something you hate or make little money doing something you love?",
        answers: [
            {
                text: "Something I hate, that money can be used for the things I love",
                scores: [
                    { type: "Poison", scoreChange: 2 },
                    { type: "Psychic", scoreChange: 1 }
                ]
            },
            {
                text: "Something I love, if it takes so much time out of me it’s important i’m happy",
                scores: [
                    { type: "Flying", scoreChange: 1 },
                    { type: "Fire", scoreChange: 1 }
                ]
            }
        ]
    },
    {
        question: "Are you the type of person who likes to do work before they relax or after they relax?",
        answers: [
            {
                text: "Before I relax, best to get it out of the way so it isn’t stuck in my head the entire time",
                scores: [
                    { type: "Psychic", scoreChange: 1 },
                    { type: "Fire", scoreChange: 1 }
                ]
            },
            {
                text: "After I relax, I want to feel my best before I get to work and rest is important! That or I'm procrastinating.",
                scores: [
                    { type: "Rock_Ground", scoreChange: 1 },
                    { type: "Dark", scoreChange: 1 }
                ]
            }
        ]
    },
    {
        question: "Would you say that you’re someone who’s emotions change quite quickly?",
        answers: [
            {
                text: "Yes, I’m incredibly unpredictable and that’s something people always say about me!",
                scores: [
                    { type: "Electric", scoreChange: 2 },
                    { type: "Fire", scoreChange: 1 }
                ]
            },
            {
                text: "No, it usually takes obvious cues for my mood to change",
                scores: [
                    { type: "Steel", scoreChange: 2 },
                    { type: "Electric", scoreChange: -1 },
                    { type: "Water", scoreChange: 1 }
                ]
            },
            {
                text: "Somewhat, mainly when it comes to if someone says something that makes me angry or sad",
                scores: [
                    { type: "Fighting", scoreChange: 1 },
                    { type: "Poison", scoreChange: 1 },
                    { type: "Rock_Ground", scoreChange: 1 }
                ]
            }
        ]
    },
    {
        question: "Be honest, are you a procrastinator?",
        answers: [
            {
                text: "Maybe just a bit, I can’t help my mind wandering a bit but I get stuff done eventually",
                scores: [
                    { type: "Water", scoreChange: 1 },
                    { type: "Bug", scoreChange: 1 },
                    { type: "Grass", scoreChange: 1 }
                ]
            },
            {
                text: "Not at all, I like to stay on top of things and do things efficiently",
                scores: [
                    { type: "Psychic", scoreChange: 2 },
                    { type: "Fighting", scoreChange: 1 },
                    { type: "Poison", scoreChange: 2 }
                ]
            },
            {
                text: "Nooooo, I TOTALLY don’t get things done at the last possible moment and am just barely coasting by!",
                scores: [
                    { type: "Electric", scoreChange: 2 },
                    { type: "Normal_Fairy", scoreChange: 1 }
                ]
            }
        ]
    },
    {
        question: "Do you prefer to be on your own or with others?",
        answers: [
            {
                text: "I like to stay by myself",
                scores: [
                    { type: "Steel", scoreChange: 2 },
                    { type: "Poison", scoreChange: 2 },
                    { type: "Dark", scoreChange: 1 },
                    { type: "Psychic", scoreChange: 1 }
                ]
            },
            {
                text: "I like to be around others",
                scores: [
                    { type: "Electric", scoreChange: 1 },
                    { type: "Flying", scoreChange: 1 },
                    { type: "Fire", scoreChange: 1 },
                    { type: "Fighting", scoreChange: 1 },
                    { type: "Normal_Fairy", scoreChange: 1 }
                ]
            },
            {
                text: "It depends on my mood",
                scores: [
                    { type: "Rock_Ground", scoreChange: 1 },
                    { type: "Ice", scoreChange: 1 },
                    { type: "Water", scoreChange: 1 }
                ]
            }
        ]
    },
    {
        question: "Do you second guess yourself after you’ve made a decision? Even if you felt strongly in the moment?",
        answers: [
            {
                text: "Not at all, I stick by my views and know what I’ve done was correct",
                scores: [
                    { type: "Psychic", scoreChange: 2 },
                    { type: "Dragon", scoreChange: 2 },
                    { type: "Fire", scoreChange: 1 },
                    { type: "Dark", scoreChange: -1 },
                    { type: "Ice", scoreChange: -1 }
                ]
            },
            {
                text: "All the time, even if I feel strong in the moment, after a little bit I start worrying about if there was a side I didn’t acknowledge or a mistake I made.",
                scores: [
                    { type: "Ice", scoreChange: 2 },
                    { type: "Dark", scoreChange: 2 },
                    { type: "Rock_Ground", scoreChange: 1 },
                    { type: "Normal_Fairy", scoreChange: 2 }
                ]
            },
            {
                text: "Sometimes but only if I truly wholeheartedly believe I might’ve done something wrong",
                scores: [
                    { type: "Bug", scoreChange: 2 },
                    { type: "Fighting", scoreChange: 2 }
                ]
            }
        ]
    },
    {
        question: "How would your friends describe you?",
        answers: [
            {
                text: "Outgoing",
                scores: [
                    { type: "Fire", scoreChange: 2 },
                    { type: "Electric", scoreChange: 2 },
                    { type: "Ice", scoreChange: 1 },
                    { type: "Dark", scoreChange: -1 },
                    { type: "Steel", scoreChange: -1 }
                ]
            },
            {
                text: "Shy and quiet",
                scores: [
                    { type: "Dark", scoreChange: 2 },
                    { type: "Rock_Ground", scoreChange: 2 },
                    { type: "Electric", scoreChange: -1 },
                    { type: "Fire", scoreChange: -1 },
                    { type: "Steel", scoreChange: 1 }
                ]
            },
            {
                text: "Relaxed",
                scores: [
                    { type: "Water", scoreChange: 2 },
                    { type: "Flying", scoreChange: 2 }
                ]
            },
            {
                text: "Down to earth",
                scores: [
                    { type: "Dragon", scoreChange: 2 },
                    { type: "Psychic", scoreChange: 2 }
                ]
            },
            {
                text: "Incredibly kind",
                scores: [
                    { type: "Normal_Fairy", scoreChange: 2 },
                    { type: "Grass", scoreChange: 1 },
                    { type: "Dark", scoreChange: 1 }
                ]
            }
        ]
    },
    {
        question: "Do you mull on mistakes you’ve made a long time ago? Even if you can’t do anything about it?",
        answers: [
            {
                text: "Yes, I feel if I forget them then I haven’t learned anything. They bother me all the time",
                scores: [
                    { type: "Ice", scoreChange: 2 },
                    { type: "Dark", scoreChange: 2 },
                    { type: "Grass", scoreChange: 2 }
                ]
            },
            {
                text: "No, what’s done is done and I’ve done all I can",
                scores: [
                    { type: "Psychic", scoreChange: 2 },
                    { type: "Water", scoreChange: 2 },
                    { type: "Dragon", scoreChange: 1 },
                    { type: "Ice", scoreChange: -1 },
                    { type: "Rock_Ground", scoreChange: -1 }
                ]
            }
        ]
    },
        {
        question: "Someone keeps provoking you to fight, they’re throwing insults that really make you upset and you want nothing more than to shut them up. Will you give in?",
        answers: [
            {
                text: "I was already about to throw a punch after that first line!",
                scores: [
                    { type: "Fire", scoreChange: 2 },
                    { type: "Electric", scoreChange: 2 },
                    { type: "Psychic", scoreChange: -1 },
                    { type: "Water", scoreChange: -1 }
                ]
            },
            {
                text: "I’ll try to hold off for a while and be the bigger person but in the end I won’t be able to stop myself and fight",
                scores: [
                    { type: "Dark", scoreChange: 1 },
                    { type: "Poison", scoreChange: 1 },
                    { type: "Ghost", scoreChange: 1 },
                    { type: "Fighting", scoreChange: 1 }
                ]
            },
            {
                text: "I’ll hold myself back but I’ll definitely still be upset, just barely contained myself",
                scores: [
                    { type: "Dark", scoreChange: 1 },
                    { type: "Rock_Ground", scoreChange: 1 },
                    { type: "Ice", scoreChange: 1 }
                ]
            },
            {
                text: "I already know what they say isn’t true, I’ll be the bigger person and walk away. It’s them who should be ashamed",
                scores: [
                    { type: "Psychic", scoreChange: 2 },
                    { type: "Water", scoreChange: 1 }
                ]
            }
        ]
    },
    {
        question: "You’re invited to a great party! Everyone is bringing something, what are you bringing?",
        answers: [
            {
                text: "I’ll bring the champagne! Everyone is having a good time tonight!",
                scores: [
                    { type: "Flying", scoreChange: 2 },
                    { type: "Electric", scoreChange: 2 },
                    { type: "Ice", scoreChange: 1 },
                    { type: "Normal_Fairy", scoreChange: 1 },
                    { type: "Ghost", scoreChange: 2 }
                ]
            },
            {
                text: "I’ll be getting the sides, they’re just as important as the main dish!",
                scores: [
                    { type: "Dark", scoreChange: 2 },
                    { type: "Ice", scoreChange: 1 },
                    { type: "Rock_Ground", scoreChange: 1 }
                ]
            },
            {
                text: "I’ll go and get the cups and plates, they’re essential for people well… eating!",
                scores: [
                    { type: "Psychic", scoreChange: 1 },
                    { type: "Water", scoreChange: 1 }
                ]
            },
            {
                text: "I’ll bring out the main dish, it’s what people came for and it's going to be the main event!",
                scores: [
                    { type: "Fire", scoreChange: 1 },
                    { type: "Dragon", scoreChange: 1 }
                ]
            }
        ]
    },
    {
        question: "Even if you love your friends, how do you usually feel once you’re done hanging out with them?",
        answers: [
            {
                text: "Really happy to have hung out!",
                scores: [
                    { type: "Fire", scoreChange: 1 },
                    { type: "Flying", scoreChange: 1 },
                    { type: "Electric", scoreChange: 1 },
                    { type: "Normal_Fairy", scoreChange: 2 },
                    { type: "Ghost", scoreChange: 1 }
                ]
            },
            {
                text: "Kinda drained from it all but still happy, social events even if fun can be exhausting",
                scores: [
                    { type: "Ice", scoreChange: 2 },
                    { type: "Bug", scoreChange: 1 },
                    { type: "Poison", scoreChange: 1 }
                ]
            },
            {
                text: "Depressed, it’s already over…",
                scores: [
                    { type: "Grass", scoreChange: 1 },
                    { type: "Dark", scoreChange: 2 }
                ]
            }
        ]
    },
    {
        question: "You’re going out for a fun day out with some friends! What sort of vibe are you going for?",
        answers: [
            {
                text: "Nah, a chill hangout around the house where we stay indoors and play games is the best",
                scores: [
                    { type: "Rock_Ground", scoreChange: 1 },
                    { type: "Steel", scoreChange: 1 },
                    { type: "Dark", scoreChange: 1 },
                    { type: "Water", scoreChange: 1 },
                    { type: "Bug", scoreChange: 1 }
                ]
            },
            {
                text: "Let’s go out into the city and explore, find some fun shops and cool restaurants!",
                scores: [
                    { type: "Normal_Fairy", scoreChange: 1 },
                    { type: "Fire", scoreChange: 1 },
                    { type: "Electric", scoreChange: 1 }
                ]
            },
            {
                text: "Something more relaxing sounds fun, maybe going out to the park for a picnic or grabbing a drink from a nearby cafe",
                scores: [
                    { type: "Psychic", scoreChange: 1 },
                    { type: "Grass", scoreChange: 1 },
                    { type: "Normal_Fairy", scoreChange: 1 }
                ]
            },
            {
                text: "We can try something new, let’s go bungee jumping, hang gliding or something else. Let’s make some memories!",
                scores: [
                    { type: "Fire", scoreChange: 1 },
                    { type: "Electric", scoreChange: 1 },
                    { type: "Fighting", scoreChange: 1 },
                    { type: "Ghost", scoreChange: 1 },
                    { type: "Flying", scoreChange: 1 }
                ]
            },
            {
                text: "Just a nice bite out while talking for a while, some awesome food with some awesome people",
                scores: [
                    { type: "Ice", scoreChange: 1 },
                    { type: "Grass", scoreChange: 1 },
                    { type: "Water", scoreChange: 1 }
                ]
            }
        ]
    },
    {
        question: "You’re in class but it’s been pretty boring and quiet, there’s nothing to do. What’ll you do to liven things up?",
        answers: [
            {
                text: "Maybe cause a scene with some friends, make a bunch of people laugh while drawing the ire of the teachers",
                scores: [
                    { type: "Ghost", scoreChange: 2 },
                    { type: "Fire", scoreChange: 1 },
                    { type: "Electric", scoreChange: 1 }
                ]
            },
            {
                text: "I’ll just draw something on my notebook to entertain myself, just little doodles for practice and fun",
                scores: [
                    { type: "Flying", scoreChange: 1 },
                    { type: "Bug", scoreChange: 1 }
                ]
            },
            {
                text: "I’ll… just sleep until the period is over, there’s nothing really to do.",
                scores: [
                    { type: "Water", scoreChange: 1 },
                    { type: "Rock_Ground", scoreChange: 1 },
                    { type: "Dark", scoreChange: 1 }
                ]
            },
            {
                text: "If there’s nothing to do I might as well be productive, I’ll get some homework for other classes done so I can be free later",
                scores: [
                    { type: "Poison", scoreChange: 2 },
                    { type: "Psychic", scoreChange: 1 }
                ]
            }
        ]
    },
    {
        question: "You get humiliated in front of everyone! What do you do?",
        answers: [
            {
                text: "Just try to run away from it all, gosh so embarrassing!",
                scores: [
                    { type: "Ice", scoreChange: 1 },
                    { type: "Rock_Ground", scoreChange: 1 },
                    { type: "Bug", scoreChange: 1 }
                ]
            },
            {
                text: "Shrug it off, they’re all just being a bunch of children",
                scores: [
                    { type: "Steel", scoreChange: 2 },
                    { type: "Water", scoreChange: 1 },
                    { type: "Fire", scoreChange: -1 },
                    { type: "Poison", scoreChange: -1 }
                ]
            },
            {
                text: "Get mad! Who do you think you’re messing with?!",
                scores: [
                    { type: "Fire", scoreChange: 2 },
                    { type: "Poison", scoreChange: 2 }
                ]
            }
        ]
    },
    {
        question: "What’s the easiest way to make you angry?",
        answers: [
            {
                text: "Insulting an insecurity of mine",
                scores: [
                    { type: "Ice", scoreChange: 2 },
                    { type: "Grass", scoreChange: 1 },
                    { type: "Ghost", scoreChange: 2 }
                ]
            },
            {
                text: "Insulting a friend who’s been with me through it all",
                scores: [
                    { type: "Dark", scoreChange: 2 },
                    { type: "Grass", scoreChange: 1 },
                    { type: "Normal_Fairy", scoreChange: 2 },
                    { type: "Fighting", scoreChange: 2 },
                    { type: "Rock_Ground", scoreChange: 2 },
                    { type: "Bug", scoreChange: 1 }
                ]
            },
            {
                text: "Insulting a family member who’s taken care of me",
                scores: [
                    { type: "Dark", scoreChange: 2 },
                    { type: "Rock_Ground", scoreChange: 2 },
                    { type: "Electric", scoreChange: 1 },
                    { type: "Bug", scoreChange: 1 },
                    { type: "Poison", scoreChange: 2 }
                ]
            },
            {
                text: "I only really care if you get physical with me",
                scores: [
                    { type: "Fire", scoreChange: 2 }
                ]
            },
            {
                text: "I don’t let those things get to me",
                scores: [
                    { type: "Water", scoreChange: 2 },
                    { type: "Psychic", scoreChange: 1 },
                    { type: "Flying", scoreChange: 1 },
                    { type: "Steel", scoreChange: 2 },
                    { type: "Ice", scoreChange: -1 },
                    { type: "Dark", scoreChange: -1 }
                ]
            }
        ]
    },
    {
        question: "Do you think that no matter what happens, life goes on?",
        answers: [
            {
                text: "Absolutely",
                scores: [
                    { type: "Water", scoreChange: 2 },
                    { type: "Fighting", scoreChange: 2 }
                ]
            },
            {
                text: "Absolutely not",
                scores: [
                    { type: "Dark", scoreChange: 2 },
                    { type: "Ice", scoreChange: 2 }
                ]
            }
        ]
    },
    {
        question: "Are you fine with being ‘embarrassing’ amongst your friends?",
        answers: [
            {
                text: "No! I don’t want to be judged by them",
                scores: [
                    { type: "Ice", scoreChange: 1 },
                    { type: "Grass", scoreChange: 1 }
                ]
            },
            {
                text: "They won’t care so it’s completely fine! I’m always being embarrassing!",
                scores: [
                    { type: "Ghost", scoreChange: 1 },
                    { type: "Electric", scoreChange: 1 }
                ]
            },
            {
                text: "Only with really close friends",
                scores: [
                    { type: "Dark", scoreChange: 1 },
                    { type: "Bug", scoreChange: 1 },
                    { type: "Psychic", scoreChange: 1 },
                    { type: "Rock_Ground", scoreChange: 1 }
                ]
            }
        ]
    },
    {
        question: "What sort of person do you look up to the most?",
        answers: [
            {
                text: "Someone who never betrays their beliefs",
                scores: [
                    { type: "Dragon", scoreChange: 1 },
                    { type: "Fighting", scoreChange: 1 }
                ]
            },
            {
                text: "Someone who despite everything that’s happened to them is still happy",
                scores: [
                    { type: "Dark", scoreChange: 1 },
                    { type: "Ice", scoreChange: 1 },
                    { type: "Rock_Ground", scoreChange: 1 }
                ]
            },
            {
                text: "Someone who even with a rough life is able to come on top and be successful",
                scores: [
                    { type: "Poison", scoreChange: 1 },
                    { type: "Fire", scoreChange: 1 }
                ]
            },
            {
                text: "Just someone who I can relate to",
                scores: [
                    { type: "Water", scoreChange: 1 },
                    { type: "Steel", scoreChange: 1 }
                ]
            }
        ]
    },
    {
        question: "Could you ever bring it on yourself to absolutely hate someone?",
        answers: [
            {
                text: "I could not",
                scores: [
                    { type: "Normal_Fairy", scoreChange: 2 },
                    { type: "Water", scoreChange: 1 }
                ]
            },
            {
                text: "I absolutely could",
                scores: [
                    { type: "Poison", scoreChange: 1 },
                    { type: "Steel", scoreChange: 1 }
                ]
            }
        ]
    },
        {
        question: "Do you believe that even the worst people can change if they’re given the chance? That anyone can be a good person?",
        answers: [
            {
                text: "Some things are just not meant to be",
                scores: [
                    { type: "Dark", scoreChange: 1 },
                    { type: "Ice", scoreChange: 1 },
                    { type: "Poison", scoreChange: 1 },
                    { type: "Steel", scoreChange: 1 }
                ]
            },
            {
                text: "Anyone can be a good person if they just try",
                scores: [
                    { type: "Normal_Fairy", scoreChange: 2 },
                    { type: "Dragon", scoreChange: 1 },
                    { type: "Grass", scoreChange: 1 }
                ]
            }
        ]
    },
    {
        question: "Your friend decides to break ties with you over someone who said something clearly not true. What will you do?",
        answers: [
            {
                text: "I’ll never forgive them, I thought they knew better",
                scores: [
                    { type: "Poison", scoreChange: 2 },
                    { type: "Dragon", scoreChange: 1 }
                ]
            },
            {
                text: "I’ll try to desperately win them back, maybe there was a misunderstanding? They need to know they’re in the wrong",
                scores: [
                    { type: "Rock_Ground", scoreChange: 1 },
                    { type: "Grass", scoreChange: 1 },
                    { type: "Fire", scoreChange: 1 },
                    { type: "Fighting", scoreChange: 1 }
                ]
            },
            {
                text: "It hurts but if that’s the way things are so be it, I am open still to conversation and becoming friends later",
                scores: [
                    { type: "Water", scoreChange: 1 },
                    { type: "Psychic", scoreChange: 1 },
                    { type: "Flying", scoreChange: 1 }
                ]
            },
            {
                text: "I’ll only hate the person who tore us apart, it’s only them who could have done wrong. I’ll try to bring us back but I won’t let them take any blame",
                scores: [
                    { type: "Normal_Fairy", scoreChange: 2 },
                    { type: "Electric", scoreChange: 1 },
                    { type: "Fire", scoreChange: 1 },
                    { type: "Ghost", scoreChange: 1 }
                ]
            }
        ]
    },
    {
        question: "Do you think it’s fine to poke fun at a friend’s flaws if they’re comfortable with it and find it engaging?",
        answers: [
            {
                text: "Even as a joke I could never insult a friend for fun",
                scores: [
                    { type: "Dark", scoreChange: 1 },
                    { type: "Ice", scoreChange: 1 },
                    { type: "Dragon", scoreChange: 1 },
                    { type: "Normal_Fairy", scoreChange: 1 },
                    { type: "Grass", scoreChange: 2 }
                ]
            },
            {
                text: "We poke fun at each other all the time! Neither of us take it personally",
                scores: [
                    { type: "Fire", scoreChange: 1 },
                    { type: "Fighting", scoreChange: 1 },
                    { type: "Electric", scoreChange: 1 }
                ]
            },
            {
                text: "I’m fine with poking fun at them, I may push it too far at times though",
                scores: [
                    { type: "Ghost", scoreChange: 2 },
                    { type: "Fire", scoreChange: 1 },
                    { type: "Electric", scoreChange: 1 }
                ]
            }
        ]
    },
    {
        question: "You’re painting a picture that’s going to be your magnum opus for everyone to see, what does this painting represent?",
        answers: [
            {
                text: "It represents all of me, it shows the aspects of my being and life both good and ugly. It shows that we all are beautiful for who we are",
                scores: [
                    { type: "Flying", scoreChange: 1 },
                    { type: "Water", scoreChange: 1 },
                    { type: "Psychic", scoreChange: 1 },
                    { type: "Bug", scoreChange: 1 },
                    { type: "Electric", scoreChange: 1 }
                ]
            },
            {
                text: "A representation of my worries and struggles, it is supposed to be a way to help me break free from my pains. Maybe a way even for others to feel seen.",
                scores: [
                    { type: "Dark", scoreChange: 2 },
                    { type: "Ice", scoreChange: 2 },
                    { type: "Grass", scoreChange: 1 },
                    { type: "Rock_Ground", scoreChange: 1 }
                ]
            },
            {
                text: "Something that is a representation of my love, it represents all that I care for and all that I hold dear. It’s giving back to those who’ve aided me thus far.",
                scores: [
                    { type: "Grass", scoreChange: 2 },
                    { type: "Normal_Fairy", scoreChange: 2 },
                    { type: "Fighting", scoreChange: 1 }
                ]
            },
            {
                text: "A representation of the world, it shows my view of everything that has happened and how people are as a whole. It will dazzle the masses and be talked about for many years.",
                scores: [
                    { type: "Flying", scoreChange: 1 },
                    { type: "Poison", scoreChange: 1 },
                    { type: "Ghost", scoreChange: 1 }
                ]
            }
        ]
    },
        {
        question: "What would you be most terrified of losing?",
        answers: [
            {
                text: "Losing who I am",
                scores: [
                    { type: "Dragon", scoreChange: 1 },
                    { type: "Fire", scoreChange: 1 },
                    { type: "Ice", scoreChange: -1 },
                    { type: "Flying", scoreChange: 1 },
                    { type: "Electric", scoreChange: 1 }
                ]
            },
            {
                text: "Losing all who I love",
                scores: [
                    { type: "Dark", scoreChange: 1 },
                    { type: "Ice", scoreChange: 1 },
                    { type: "Grass", scoreChange: 1 },
                    { type: "Normal_Fairy", scoreChange: 1 },
                    { type: "Rock_Ground", scoreChange: 1 }
                ]
            },
            {
                text: "Losing what I love to do",
                scores: [
                    { type: "Fighting", scoreChange: 1 },
                    { type: "Poison", scoreChange: 1 },
                    { type: "Ghost", scoreChange: 1 }
                ]
            }
        ]
    },
    {
        question: "Could you feel happy without ever leaving a mark on history? Knowing that only those immediately around you will cherish your memory?",
        answers: [
            {
                text: "It’s ok to not be famous or in the history books",
                scores: [
                    { type: "Water", scoreChange: 1 },
                    { type: "Electric", scoreChange: 1 }
                ]
            },
            {
                text: "I don’t want to be forgotten, I want to be known by all and be immortalized",
                scores: [
                    { type: "Flying", scoreChange: 2 }
                ]
            }
        ]
    },
    {
        question: "Someone you don’t know seems to be crying alone, everyone is watching but no one is doing anything.. What would you do?",
        answers: [
            {
                text: "I can’t do anything myself, what would be the point of going over?",
                scores: [
                    { type: "Poison", scoreChange: 1 },
                    { type: "Steel", scoreChange: 1 }
                ]
            },
            {
                text: "There’s too many people… I’d be too scared to go up to them, what would I even say?",
                scores: [
                    { type: "Dark", scoreChange: 1 },
                    { type: "Ice", scoreChange: 1 },
                    { type: "Rock_Ground", scoreChange: 1 }
                ]
            },
            {
                text: "Even if everyone is watching me and I don’t know them, I want to help make them feel better",
                scores: [
                    { type: "Grass", scoreChange: 1 },
                    { type: "Normal_Fairy", scoreChange: 1 },
                    { type: "Dragon", scoreChange: 1 },
                    { type: "Electric", scoreChange: 1 }
                ]
            }
        ]
    },
    {
        question: "Do you often say things you don’t mean and hope others are able to read in between the lines?",
        answers: [
            {
                text: "It’s not good to have people read between the lines, I just say things upfront",
                scores: [
                    { type: "Psychic", scoreChange: 1 },
                    { type: "Steel", scoreChange: 1 },
                    { type: "Poison", scoreChange: 1 },
                    { type: "Electric", scoreChange: 1 }
                ]
            },
            {
                text: "It’s a bad habit of mine, it’s hard to say what I really feel",
                scores: [
                    { type: "Grass", scoreChange: 1 },
                    { type: "Rock_Ground", scoreChange: 1 }
                ]
            },
            {
                text: "If I have something I’m scared of saying, I just won’t say it at all",
                scores: [
                    { type: "Dark", scoreChange: 1 },
                    { type: "Ice", scoreChange: 1 }
                ]
            }
        ]
    },
        {
        question: "Do you find yourself making rash assumptions of people you’ve just met? Do these assumptions stick with you?",
        answers: [
            {
                text: "I feel first impressions are everything, if someone doesn’t give good vibes I’m just staying away",
                scores: [
                    { type: "Fire", scoreChange: 1 },
                    { type: "Normal_Fairy", scoreChange: 1 },
                    { type: "Ghost", scoreChange: 1 }
                ]
            },
            {
                text: "Even if someone may have a bad first impression I don’t feel it’s right to judge so hastily, I make my own judgements based on what I’ve seen",
                scores: [
                    { type: "Psychic", scoreChange: 1 },
                    { type: "Grass", scoreChange: 1 },
                    { type: "Water", scoreChange: 1 },
                    { type: "Dragon", scoreChange: 1 }
                ]
            },
            {
                text: "I may make some judgements in my head but I am open to changing them if someone proves me wrong enough. I’m still cautious",
                scores: [
                    { type: "Dark", scoreChange: 1 },
                    { type: "Rock_Ground", scoreChange: 1 },
                    { type: "Ice", scoreChange: 1 }
                ]
            }
        ]
    },
    {
        question: "Would you consider yourself more of a leader or a follower?",
        answers: [
            {
                text: "A leader, everyone listens to what I say and are drawn to me",
                scores: [
                    { type: "Fire", scoreChange: 2 },
                    { type: "Dragon", scoreChange: 2 },
                    { type: "Grass", scoreChange: 2 },
                    { type: "Ghost", scoreChange: 1 },
                    { type: "Electric", scoreChange: 1 },
                    { type: "Dark", scoreChange: -1 },
                    { type: "Rock_Ground", scoreChange: -1 },
                    { type: "Bug", scoreChange: -1 }
                ]
            },
            {
                text: "A follower, I don’t like being in the spotlight",
                scores: [
                    { type: "Dark", scoreChange: 1 },
                    { type: "Rock_Ground", scoreChange: 1 },
                    { type: "Bug", scoreChange: 1 },
                    { type: "Psychic", scoreChange: 1 },
                    { type: "Water", scoreChange: 1 }
                ]
            }
        ]
    },
    {
        question: "How do you like the schedule of your day to be?",
        answers: [
            {
                text: "Tightly packed with activities for each part of the day, I like to know already what I’m doing",
                scores: [
                    { type: "Fire", scoreChange: 1 },
                    { type: "Fighting", scoreChange: 1 },
                    { type: "Dragon", scoreChange: 1 },
                    { type: "Poison", scoreChange: 1 }
                ]
            },
            {
                text: "It’s quite lax, nothing is really planned so I just do whatever I wish at any time. Productivity may fall from that but it’s fine",
                scores: [
                    { type: "Water", scoreChange: 1 },
                    { type: "Normal_Fairy", scoreChange: 1 }
                ]
            },
            {
                text: "I like it to be just a little planned but not too much, there are some clear things that have to be done but I still have room to do whatever",
                scores: [
                    { type: "Bug", scoreChange: 1 },
                    { type: "Ice", scoreChange: 1 },
                    { type: "Grass", scoreChange: 1 }
                ]
            }
        ]
    },
    {
        question: "Are you self conscious about your appearance in front of others?",
        answers: [
            {
                text: "Yes! I have to always look my very best",
                scores: [
                    { type: "Flying", scoreChange: 2 },
                    { type: "Dark", scoreChange: 1 },
                    { type: "Ice", scoreChange: 1 }
                ]
            },
            {
                text: "Only when it’s with those I care about, friends and family",
                scores: [
                    { type: "Rock_Ground", scoreChange: 1 },
                    { type: "Bug", scoreChange: 1 }
                ]
            },
            {
                text: "I don’t care how others perceive me",
                scores: [
                    { type: "Psychic", scoreChange: 1 },
                    { type: "Water", scoreChange: 1 },
                    { type: "Ghost", scoreChange: 1 },
                    { type: "Poison", scoreChange: 1 },
                    { type: "Normal_Fairy", scoreChange: 1 },
                    { type: "Steel", scoreChange: 1 },
                    { type: "Bug", scoreChange: 2 },
                    { type: "Ice", scoreChange: -1 },
                    { type: "Flying", scoreChange: -1 }
                ]
            }
        ]
    },
        {
        question: "You haven’t been getting along with a friend much as of late, it’s neither person's fault but there’s clearly some tension. What do you do?",
        answers: [
            {
                text: "Try to talk to each other clearly about the situation to help clear the air",
                scores: [
                    { type: "Psychic", scoreChange: 1 },
                    { type: "Water", scoreChange: 1 },
                    { type: "Fire", scoreChange: 1 },
                    { type: "Fighting", scoreChange: 1 }
                ]
            },
            {
                text: "I’d try to wait for it to go away, time heals all wounds",
                scores: [
                    { type: "Poison", scoreChange: 1 },
                    { type: "Steel", scoreChange: 1 },
                    { type: "Ghost", scoreChange: 1 }
                ]
            },
            {
                text: "Apologize and take complete blame for the situation to help show accountability",
                scores: [
                    { type: "Ice", scoreChange: 2 },
                    { type: "Dragon", scoreChange: -1 },
                    { type: "Electric", scoreChange: 1 }
                ]
            },
            {
                text: "Allude to the situation to talk about it, hoping they communicate about it first",
                scores: [
                    { type: "Dark", scoreChange: 1 },
                    { type: "Rock_Ground", scoreChange: 1 },
                    { type: "Bug", scoreChange: 1 }
                ]
            }
        ]
    },
    {
        question: "Would you say you have a bad habit of being a people pleaser?",
        answers: [
            {
                text: "I often try to help others at the detriment of myself",
                scores: [
                    { type: "Ice", scoreChange: 2 },
                    { type: "Grass", scoreChange: 2 }
                ]
            },
            {
                text: "I love to help others but it’s just in my nature!",
                scores: [
                    { type: "Normal_Fairy", scoreChange: 1 },
                    { type: "Fighting", scoreChange: 1 }
                ]
            },
            {
                text: "Nope!",
                scores: [
                    { type: "Poison", scoreChange: 1 },
                    { type: "Steel", scoreChange: 1 }
                ]
            }
        ]
    },
    {
        question: "What would your friends or yourself say is your greatest flaw in your character",
        answers: [
            {
                text: "Chattiness",
                scores: [
                    { type: "Electric", scoreChange: 2 },
                    { type: "Normal_Fairy", scoreChange: 1 },
                    { type: "Ghost", scoreChange: 1 },
                    { type: "Fighting", scoreChange: 1 },
                    { type: "Fire", scoreChange: 1 },
                    { type: "Rock_Ground", scoreChange: -1 }
                ]
            },
            {
                text: "Sensitivity",
                scores: [
                    { type: "Dark", scoreChange: 1 },
                    { type: "Ice", scoreChange: 1 },
                    { type: "Rock_Ground", scoreChange: 1 },
                    { type: "Water", scoreChange: -1 }
                ]
            },
            {
                text: "Quick-Temper",
                scores: [
                    { type: "Fire", scoreChange: 2 },
                    { type: "Poison", scoreChange: 2 }
                ]
            },
            {
                text: "Obliviousness",
                scores: [
                    { type: "Normal_Fairy", scoreChange: 2 },
                    { type: "Electric", scoreChange: 1 },
                    { type: "Ghost", scoreChange: 2 }
                ]
            },
            {
                text: "Stubbornness",
                scores: [
                    { type: "Steel", scoreChange: 1 },
                    { type: "Poison", scoreChange: 1 },
                    { type: "Fire", scoreChange: 1 },
                    { type: "Flying", scoreChange: 1 }
                ]
            }
        ]
    },
    {
        question: "You’re at work and things just keep piling up one after another, there’s so much to do and it all has to be done right! How are you feeling?",
        answers: [
            {
                text: "Stressed and trying to do everything, my mind is racing thinking of all the things I have to get to",
                scores: [
                    { type: "Bug", scoreChange: 1 },
                    { type: "Rock_Ground", scoreChange: 1 }
                ]
            },
            {
                text: "Calm, even if there are high stakes stressing will only make me work worse",
                scores: [
                    { type: "Psychic", scoreChange: 2 },
                    { type: "Water", scoreChange: 1 },
                    { type: "Dragon", scoreChange: 1 }
                ]
            },
            {
                text: "Freezing, too many things is making it hard to think about what I should be getting to first",
                scores: [
                    { type: "Ice", scoreChange: 1 },
                    { type: "Dark", scoreChange: 1 }
                ]
            },
            {
                text: "Pumped up, I thrive off of pressure and this sort of environment helps me push myself to my limits!",
                scores: [
                    { type: "Fighting", scoreChange: 2 },
                    { type: "Electric", scoreChange: 1 },
                    { type: "Flying", scoreChange: 1 },
                    { type: "Fire", scoreChange: 1 }
                ]
            }
        ]
    },
    {
        question: "You’re overwhelmed with a lot of things that others may find really easy and dumb, do you feel fine asking for help?",
        answers: [
            {
                text: "Yes, when I’m unable to do something by myself it’s ok to ask for help",
                scores: [
                    { type: "Bug", scoreChange: 1 },
                    { type: "Fighting", scoreChange: 1 },
                    { type: "Water", scoreChange: 1 },
                    { type: "Psychic", scoreChange: 1 }
                ]
            },
            {
                text: "No, if it’s so easy for everyone, clearly I'm doing something wrong. I’ll just work harder",
                scores: [
                    { type: "Ice", scoreChange: 1 },
                    { type: "Grass", scoreChange: 1 },
                    { type: "Dark", scoreChange: 1 },
                    { type: "Psychic", scoreChange: -1 }
                ]
            }
        ]
    },
        {
        question: "In a group project what sort of role do you like to play?",
        answers: [
            {
                text: "The leader who helps delegate all of the tasks and manage progress",
                scores: [
                    { type: "Dragon", scoreChange: 2 },
                    { type: "Grass", scoreChange: 1 },
                    { type: "Fire", scoreChange: 1 }
                ]
            },
            {
                text: "The one who focuses on getting the easiest role out of everyone",
                scores: [
                    { type: "Water", scoreChange: 1 },
                    { type: "Ghost", scoreChange: 1 },
                    { type: "Normal_Fairy", scoreChange: 1 }
                ]
            },
            {
                text: "The one who focuses on getting the most difficult role to get it out of the way for everyone",
                scores: [
                    { type: "Psychic", scoreChange: 1 },
                    { type: "Fighting", scoreChange: 1 },
                    { type: "Bug", scoreChange: 1 }
                ]
            },
            {
                text: "I’m fine with whatever role I get, easy or hard",
                scores: [
                    { type: "Water", scoreChange: 1 },
                    { type: "Flying", scoreChange: 1 },
                    { type: "Dark", scoreChange: 1 }
                ]
            }
        ]
    },
    {
        question: "A game you spent a lot of money on yesterday is now marked today at 50% off! How are you feeling?",
        answers: [
            {
                text: "Angry! That’s so unfair!",
                scores: [
                    { type: "Fire", scoreChange: 1 },
                    { type: "Dragon", scoreChange: 1 }
                ]
            },
            {
                text: "Sad, I’ll shed a few tears for my wallet",
                scores: [
                    { type: "Bug", scoreChange: 1 },
                    { type: "Rock_Ground", scoreChange: 1 }
                ]
            },
            {
                text: "Neutral, it is what it is",
                scores: [
                    { type: "Psychic", scoreChange: 1 },
                    { type: "Water", scoreChange: 1 }
                ]
            }
        ]
    },
    {
        question: "Once you hate someone, are you ever able to forgive them if they’ve made amends?",
        answers: [
            {
                text: "I’ll never forgive someone who’s wronged me, some things can never be forgotten",
                scores: [
                    { type: "Dragon", scoreChange: 2 },
                    { type: "Poison", scoreChange: 1 }
                ]
            },
            {
                text: "I can forgive someone so long as they truly are sorry",
                scores: [
                    { type: "Grass", scoreChange: 2 },
                    { type: "Psychic", scoreChange: 1 },
                    { type: "Water", scoreChange: 1 }
                ]
            }
        ]
    },
    {
        question: "Could you get along with a friend who’s friends with someone you hate?",
        answers: [
            {
                text: "People can be friends with whoever they like, it won’t stop me from hanging out",
                scores: [
                    { type: "Psychic", scoreChange: 1 },
                    { type: "Water", scoreChange: 1 }
                ]
            },
            {
                text: "I can’t hang out with someone like that, if they can condone what they did to me I don’t want to associate",
                scores: [
                    { type: "Fire", scoreChange: 1 },
                    { type: "Electric", scoreChange: 1 }
                ]
            },
            {
                text: "I’ll only be friends if they cut off ties with them, it shows where their priority lies",
                scores: [
                    { type: "Dragon", scoreChange: 2 }
                ]
            }
        ]
    },
    {
        question: "If you were a pokemon, what sort of pokemon would you like to be?",
        answers: [
            {
                text: "Something cute",
                scores: [
                    { type: "Normal_Fairy", scoreChange: 1 },
                    { type: "Grass", scoreChange: 1 },
                    { type: "Rock_Ground", scoreChange: 1 },
                    { type: "Bug", scoreChange: 1 }
                ]
            },
            {
                text: "Something cool and powerful",
                scores: [
                    { type: "Fire", scoreChange: 1 },
                    { type: "Electric", scoreChange: 1 },
                    { type: "Poison", scoreChange: 1 }
                ]
            },
            {
                text: "Something that mirrors myself",
                scores: [
                    { type: "Dark", scoreChange: 1 },
                    { type: "Ice", scoreChange: 1 },
                    { type: "Ghost", scoreChange: 1 }
                ]
            },
            {
                text: "Something that embodies who I want to be",
                scores: [
                    { type: "Fighting", scoreChange: 1 },
                    { type: "Psychic", scoreChange: 1 }
                ]
            }
        ]
    },
    {
        question: "In a friend, what trait do you value the most?",
        answers: [
            {
                text: "Honesty",
                scores: [
                    { type: "Dragon", scoreChange: 1 },
                    { type: "Fighting", scoreChange: 1 },
                    { type: "Poison", scoreChange: 1 }
                ]
            },
            {
                text: "Loyalty",
                scores: [
                    { type: "Dark", scoreChange: 1 },
                    { type: "Ice", scoreChange: 1 },
                    { type: "Rock_Ground", scoreChange: 1 }
                ]
            },
            {
                text: "Kindness",
                scores: [
                    { type: "Dark", scoreChange: 1 },
                    { type: "Normal_Fairy", scoreChange: 1 },
                    { type: "Grass", scoreChange: 1 }
                ]
            },
            {
                text: "Having the same energy",
                scores: [
                    { type: "Electric", scoreChange: 2 },
                    { type: "Steel", scoreChange: 1 },
                    { type: "Water", scoreChange: 1 },
                    { type: "Ghost", scoreChange: 1 }
                ]
            },
            {
                text: "Strength",
                scores: [
                    { type: "Fire", scoreChange: 1 },
                    { type: "Fighting", scoreChange: 1 }
                ]
            }
        ]
    },
        {
        question: "If you were to describe what happiness is to you, what would you say it is?",
        answers: [
            {
                text: "Having everything I could ever want",
                scores: [
                    { type: "Fire", scoreChange: 1 },
                    { type: "Electric", scoreChange: 1 },
                    { type: "Poison", scoreChange: 1 }
                ]
            },
            {
                text: "Being content with where/who I am",
                scores: [
                    { type: "Dark", scoreChange: 1 },
                    { type: "Water", scoreChange: 1 },
                    { type: "Flying", scoreChange: 1 },
                    { type: "Fighting", scoreChange: 1 }
                ]
            },
            {
                text: "Being surrounded by those I love",
                scores: [
                    { type: "Ice", scoreChange: 1 },
                    { type: "Rock_Ground", scoreChange: 1 },
                    { type: "Bug", scoreChange: 1 }
                ]
            },
            {
                text: "The joy of those around me",
                scores: [
                    { type: "Grass", scoreChange: 1 },
                    { type: "Normal_Fairy", scoreChange: 1 },
                    { type: "Ghost", scoreChange: 1 }
                ]
            }
        ]
    },
    {
        question: "If someone criticizes you, do you find it easy to take their words to heart?",
        answers: [
            {
                text: "Only if it’s constructive, I won’t be hurt by it if it’s to make me better",
                scores: [
                    { type: "Psychic", scoreChange: 1 },
                    { type: "Water", scoreChange: 1 },
                    { type: "Dragon", scoreChange: 1 },
                    { type: "Fighting", scoreChange: 1 }
                ]
            },
            {
                text: "If it’s constructive I’ll understand what they mean, it might sting a little though",
                scores: [
                    { type: "Bug", scoreChange: 1 },
                    { type: "Rock_Ground", scoreChange: 1 },
                    { type: "Ice", scoreChange: 1 }
                ]
            },
            {
                text: "No, not always do people understand the full picture!",
                scores: [
                    { type: "Fire", scoreChange: 2 },
                    { type: "Ghost", scoreChange: 1 },
                    { type: "Normal_Fairy", scoreChange: 1 },
                    { type: "Electric", scoreChange: 1 }
                ]
            }
        ]
    },
    {
        question: "You’re lost on a stranded island with no escape! What is one thing you’d bring to help you survive?",
        answers: [
            {
                text: "A weapon like a knife or spear to help hunt food and make a shelter",
                scores: [
                    { type: "Fire", scoreChange: 1 },
                    { type: "Electric", scoreChange: 1 },
                    { type: "Fighting", scoreChange: 1 }
                ]
            },
            {
                text: "A lighter or other fire starter to help keep me warm and cook",
                scores: [
                    { type: "Ghost", scoreChange: 1 },
                    { type: "Dark", scoreChange: 1 },
                    { type: "Rock_Ground", scoreChange: 1 }
                ]
            },
            {
                text: "A kettle to purify water for safe consumption",
                scores: [
                    { type: "Psychic", scoreChange: 1 },
                    { type: "Bug", scoreChange: 1 },
                    { type: "Water", scoreChange: 1 },
                    { type: "Poison", scoreChange: 1 }
                ]
            }
        ]
    },
    {
        question: "You find a wallet on the side of the road! It seems to have a lot of money inside of it… What do you do?",
        answers: [
            {
                text: "I’ll just ignore it",
                scores: [
                    { type: "Steel", scoreChange: 1 },
                    { type: "Dark", scoreChange: 1 },
                    { type: "Poison", scoreChange: 1 }
                ]
            },
            {
                text: "I’ll go to the police and return it",
                scores: [
                    { type: "Dragon", scoreChange: 1 },
                    { type: "Grass", scoreChange: 1 },
                    { type: "Normal_Fairy", scoreChange: 1 },
                    { type: "Fighting", scoreChange: 1 }
                ]
            },
            {
                text: "Is anyone around? If not, I’ll pack it for myself",
                scores: [
                    { type: "Water", scoreChange: 1 },
                    { type: "Electric", scoreChange: 1 }
                ]
            }
        ]
    },
    {
        question: "If you could change one thing from your past, what would it be?",
        answers: [
            {
                text: "A horrible thing I did in a past relationship",
                scores: [
                    { type: "Dark", scoreChange: 1 },
                    { type: "Fire", scoreChange: 1 },
                    { type: "Normal_Fairy", scoreChange: 1 },
                    { type: "Ghost", scoreChange: 1 },
                    { type: "Poison", scoreChange: 1 }
                ]
            },
            {
                text: "Finally saying the words I wanted to say to someone",
                scores: [
                    { type: "Ice", scoreChange: 1 },
                    { type: "Grass", scoreChange: 1 },
                    { type: "Rock_Ground", scoreChange: 1 }
                ]
            },
            {
                text: "Redoing a major event that would’ve changed the course of my life",
                scores: [
                    { type: "Fire", scoreChange: 1 },
                    { type: "Flying", scoreChange: 1 },
                    { type: "Electric", scoreChange: 1 }
                ]
            },
            {
                text: "I wouldn’t change a thing",
                scores: [
                    { type: "Psychic", scoreChange: 1 },
                    { type: "Water", scoreChange: 1 },
                    { type: "Steel", scoreChange: 1 }
                ]
            }
        ]
    },
        {
        question: "When you’re stressed what do you usually do to help yourself calm down?",
        answers: [
            {
                text: "I try to clear my head with deep breathes and emptying my mind",
                scores: [
                    { type: "Psychic", scoreChange: 1 },
                    { type: "Water", scoreChange: 1 },
                    { type: "Dragon", scoreChange: 1 },
                    { type: "Steel", scoreChange: 1 }
                ]
            },
            {
                text: "Doing something I love to put my mind off of it",
                scores: [
                    { type: "Grass", scoreChange: 1 },
                    { type: "Normal_Fairy", scoreChange: 1 },
                    { type: "Flying", scoreChange: 1 },
                    { type: "Electric", scoreChange: 1 },
                    { type: "Fire", scoreChange: 1 },
                    { type: "Poison", scoreChange: 1 }
                ]
            },
            {
                text: "Talking to somebody about an unrelated manner",
                scores: [
                    { type: "Dark", scoreChange: 1 },
                    { type: "Ice", scoreChange: 1 },
                    { type: "Rock_Ground", scoreChange: 1 },
                    { type: "Ghost", scoreChange: 1 }
                ]
            },
            {
                text: "Talking to somebody about the problem even if minor",
                scores: [
                    { type: "Fighting", scoreChange: 1 },
                    { type: "Bug", scoreChange: 1 },
                    { type: "Water", scoreChange: 1 }
                ]
            }
        ]
    },
    {
        question: "What sorts of things motivate you to get out of bed in the morning?",
        answers: [
            {
                text: "Being able to make a difference in the world",
                scores: [
                    { type: "Grass", scoreChange: 1 },
                    { type: "Normal_Fairy", scoreChange: 1 }
                ]
            },
            {
                text: "Being able to do what I love",
                scores: [
                    { type: "Fire", scoreChange: 1 },
                    { type: "Fighting", scoreChange: 1 },
                    { type: "Electric", scoreChange: 1 },
                    { type: "Ghost", scoreChange: 1 },
                    { type: "Poison", scoreChange: 1 },
                    { type: "Steel", scoreChange: 1 }
                ]
            },
            {
                text: "Being able to talk with those I love",
                scores: [
                    { type: "Ice", scoreChange: 1 },
                    { type: "Grass", scoreChange: 1 },
                    { type: "Ghost", scoreChange: 1 },
                    { type: "Rock_Ground", scoreChange: 1 },
                    { type: "Bug", scoreChange: 1 }
                ]
            },
            {
                text: "It’s a bit hard to get out of bed…",
                scores: [
                    { type: "Dark", scoreChange: 1 },
                    { type: "Ice", scoreChange: 1 },
                    { type: "Water", scoreChange: 1 }
                ]
            }
        ]
    },
    {
        question: "Would you say you’re someone who likes sports?",
        answers: [
            {
                text: "Not really…",
                scores: [
                    { type: "Bug", scoreChange: 1 },
                    { type: "Rock_Ground", scoreChange: 1 },
                    { type: "Psychic", scoreChange: 1 },
                    { type: "Fire", scoreChange: -1 },
                    { type: "Fighting", scoreChange: -1 }
                ]
            },
            {
                text: "I love sports!",
                scores: [
                    { type: "Fire", scoreChange: 1 },
                    { type: "Fighting", scoreChange: 1 },
                    { type: "Electric", scoreChange: 1 }
                ]
            },
            {
                text: "I mean it’s OK for me",
                scores: [
                    { type: "Water", scoreChange: 1 },
                    { type: "Flying", scoreChange: 1 },
                    { type: "Ice", scoreChange: 1 }
                ]
            }
        ]
    },
    {
        question: "Do you think gut feelings are important to take into account?",
        answers: [
            {
                text: "Yeah!",
                scores: [
                    { type: "Electric", scoreChange: 1 },
                    { type: "Normal_Fairy", scoreChange: 1 },
                    { type: "Ghost", scoreChange: 1 },
                    { type: "Fire", scoreChange: 1 }
                ]
            },
            {
                text: "Not really…",
                scores: [
                    { type: "Psychic", scoreChange: 2 },
                    { type: "Steel", scoreChange: 1 },
                    { type: "Poison", scoreChange: 1 }
                ]
            }
        ]
    },
        {
        question: "When you’re stressed what do you usually do to help yourself calm down?",
        answers: [
            {
                text: "I try to clear my head with deep breathes and emptying my mind",
                scores: [
                    { type: "Psychic", scoreChange: 1 },
                    { type: "Water", scoreChange: 1 },
                    { type: "Dragon", scoreChange: 1 },
                    { type: "Steel", scoreChange: 1 }
                ]
            },
            {
                text: "Doing something I love to put my mind off of it",
                scores: [
                    { type: "Grass", scoreChange: 1 },
                    { type: "Normal_Fairy", scoreChange: 1 },
                    { type: "Flying", scoreChange: 1 },
                    { type: "Electric", scoreChange: 1 },
                    { type: "Fire", scoreChange: 1 },
                    { type: "Poison", scoreChange: 1 }
                ]
            },
            {
                text: "Talking to somebody about an unrelated manner",
                scores: [
                    { type: "Dark", scoreChange: 1 },
                    { type: "Ice", scoreChange: 1 },
                    { type: "Rock_Ground", scoreChange: 1 },
                    { type: "Ghost", scoreChange: 1 }
                ]
            },
            {
                text: "Talking to somebody about the problem even if minor",
                scores: [
                    { type: "Fighting", scoreChange: 1 },
                    { type: "Bug", scoreChange: 1 },
                    { type: "Water", scoreChange: 1 }
                ]
            }
        ]
    },
    {
        question: "What sorts of things motivate you to get out of bed in the morning?",
        answers: [
            {
                text: "Being able to make a difference in the world",
                scores: [
                    { type: "Grass", scoreChange: 1 },
                    { type: "Normal_Fairy", scoreChange: 1 }
                ]
            },
            {
                text: "Being able to do what I love",
                scores: [
                    { type: "Fire", scoreChange: 1 },
                    { type: "Fighting", scoreChange: 1 },
                    { type: "Electric", scoreChange: 1 },
                    { type: "Ghost", scoreChange: 1 },
                    { type: "Poison", scoreChange: 1 },
                    { type: "Steel", scoreChange: 1 }
                ]
            },
            {
                text: "Being able to talk with those I love",
                scores: [
                    { type: "Ice", scoreChange: 1 },
                    { type: "Grass", scoreChange: 1 },
                    { type: "Ghost", scoreChange: 1 },
                    { type: "Rock_Ground", scoreChange: 1 },
                    { type: "Bug", scoreChange: 1 }
                ]
            },
            {
                text: "It’s a bit hard to get out of bed…",
                scores: [
                    { type: "Dark", scoreChange: 1 },
                    { type: "Ice", scoreChange: 1 },
                    { type: "Water", scoreChange: 1 }
                ]
            }
        ]
    },
    {
        question: "Would you say you’re someone who likes sports?",
        answers: [
            {
                text: "Not really…",
                scores: [
                    { type: "Bug", scoreChange: 1 },
                    { type: "Rock_Ground", scoreChange: 1 },
                    { type: "Psychic", scoreChange: 1 },
                    { type: "Fire", scoreChange: -1 },
                    { type: "Fighting", scoreChange: -1 }
                ]
            },
            {
                text: "I love sports!",
                scores: [
                    { type: "Fire", scoreChange: 1 },
                    { type: "Fighting", scoreChange: 1 },
                    { type: "Electric", scoreChange: 1 }
                ]
            },
            {
                text: "I mean it’s OK for me",
                scores: [
                    { type: "Water", scoreChange: 1 },
                    { type: "Flying", scoreChange: 1 },
                    { type: "Ice", scoreChange: 1 }
                ]
            }
        ]
    },
    {
        question: "Do you think gut feelings are important to take into account?",
        answers: [
            {
                text: "Yeah!",
                scores: [
                    { type: "Electric", scoreChange: 1 },
                    { type: "Normal_Fairy", scoreChange: 1 },
                    { type: "Ghost", scoreChange: 1 },
                    { type: "Fire", scoreChange: 1 }
                ]
            },
            {
                text: "Not really…",
                scores: [
                    { type: "Psychic", scoreChange: 2 },
                    { type: "Steel", scoreChange: 1 },
                    { type: "Poison", scoreChange: 1 }
                ]
            }
        ]
    },
        {
        question: "An unknown number is calling you on your phone! What do you do?",
        answers: [
            {
                text: "Pick it up! Maybe it’s someone I know who just got my number?",
                scores: [
                    { type: "Fire", scoreChange: 1 },
                    { type: "Ghost", scoreChange: 1 },
                    { type: "Electric", scoreChange: 1 },
                    { type: "Normal_Fairy", scoreChange: 1 }
                ]
            },
            {
                text: "Contemplate if I should, is there anyone who I don’t have the number of who should be calling me now?",
                scores: [
                    { type: "Bug", scoreChange: 1 },
                    { type: "Psychic", scoreChange: 1 }
                ]
            },
            {
                text: "Ignore it, it’s likely spam if I don’t have the number",
                scores: [
                    { type: "Dark", scoreChange: 1 },
                    { type: "Steel", scoreChange: 1 },
                    { type: "Water", scoreChange: 1 },
                    { type: "Poison", scoreChange: 1 }
                ]
            }
        ]
    },
    {
        question: "You receive a text from a friend saying they want to talk about something in a few hours, it seems serious.. How do you feel during that waiting time?",
        answers: [
            {
                text: "I’m worried sick about what’s going on, did something happen to them? Did I do something wrong?",
                scores: [
                    { type: "Ice", scoreChange: 1 },
                    { type: "Dark", scoreChange: 1 },
                    { type: "Rock_Ground", scoreChange: 1 }
                ]
            },
            {
                text: "A bit worried but mostly just annoyed that something serious I have to wait so long for, what if it’s a false alarm?",
                scores: [
                    { type: "Normal_Fairy", scoreChange: 1 },
                    { type: "Fire", scoreChange: 1 },
                    { type: "Fighting", scoreChange: 1 },
                    { type: "Poison", scoreChange: 1 },
                    { type: "Steel", scoreChange: 1 }
                ]
            },
            {
                text: "I’m fine with waiting, I’m sure it’s something I’ll be able to deal with when the time comes",
                scores: [
                    { type: "Water", scoreChange: 1 },
                    { type: "Flying", scoreChange: 1 },
                    { type: "Dragon", scoreChange: 1 }
                ]
            }
        ]
    },
    {
        question: "You’ve been working on a project for hours that’s due the next morning and you thought you were finally done, you’re absolutely exhausted and you just learned of a big mistake you made. Are you going to stay up to fix it or just let it go?",
        answers: [
            {
                text: "I’ll make one last push to finish it right, it may take a bit but I’ll know that I did well",
                scores: [
                    { type: "Fighting", scoreChange: 1 },
                    { type: "Bug", scoreChange: 1 },
                    { type: "Psychic", scoreChange: 1 },
                    { type: "Poison", scoreChange: 1 }
                ]
            },
            {
                text: "I’ve done so much at this point I can’t even care anymore",
                scores: [
                    { type: "Water", scoreChange: 1 },
                    { type: "Ghost", scoreChange: 1 },
                    { type: "Fire", scoreChange: 1 }
                ]
            },
            {
                text: "I’ll try to finish it quickly because GOD I want to sleep already",
                scores: [
                    { type: "Electric", scoreChange: 1 },
                    { type: "Flying", scoreChange: 1 },
                    { type: "Normal_Fairy", scoreChange: 1 }
                ]
            }
        ]
    },
        {
        question: "Which do you think is more important? How you feel about yourself or how others feel about you",
        answers: [
            {
                text: "How I feel about myself",
                scores: [
                    { type: "Bug", scoreChange: 1 },
                    { type: "Fire", scoreChange: 1 },
                    { type: "Ghost", scoreChange: 1 },
                    { type: "Normal_Fairy", scoreChange: 1 },
                    { type: "Water", scoreChange: 1 },
                    { type: "Flying", scoreChange: 1 },
                    { type: "Psychic", scoreChange: 1 },
                    { type: "Steel", scoreChange: 1 },
                    { type: "Poison", scoreChange: 1 },
                    { type: "Fighting", scoreChange: 1 },
                    { type: "Electric", scoreChange: 1 }
                ]
            },
            {
                text: "How others feel about me",
                scores: [
                    { type: "Dark", scoreChange: 1 },
                    { type: "Ice", scoreChange: 1 },
                    { type: "Rock_Ground", scoreChange: 1 },
                    { type: "Grass", scoreChange: 1 }
                ]
            }
        ]
    },
    {
        question: "If you’re playing a game what sort of genre do you prefer?",
        answers: [
            {
                text: "Something to test my skills and compete",
                scores: [
                    { type: "Fire", scoreChange: 1 },
                    { type: "Fighting", scoreChange: 1 },
                    { type: "Dragon", scoreChange: 1 }
                ]
            },
            {
                text: "Something to help me unwind that I don’t have to think about",
                scores: [
                    { type: "Water", scoreChange: 1 },
                    { type: "Steel", scoreChange: 1 }
                ]
            },
            {
                text: "Something that makes me use my head to solve problems",
                scores: [
                    { type: "Psychic", scoreChange: 1 },
                    { type: "Bug", scoreChange: 1 },
                    { type: "Poison", scoreChange: 1 }
                ]
            },
            {
                text: "Something that lets me express myself and be as creative as I like",
                scores: [
                    { type: "Grass", scoreChange: 1 },
                    { type: "Normal_Fairy", scoreChange: 1 },
                    { type: "Flying", scoreChange: 1 }
                ]
            }
        ]
    },
    {
        question: "Would you change a core part of yourself if it meant that those around you would like you more?",
        answers: [
            {
                text: "Yeah",
                scores: [
                    { type: "Ice", scoreChange: 2 },
                    { type: "Grass", scoreChange: 1 }
                ]
            },
            {
                text: "Nope",
                scores: [
                    { type: "Psychic", scoreChange: 1 },
                    { type: "Water", scoreChange: 1 }
                ]
            }
        ]
    },
    {
        question: "Do you find yourself thrown off when things don’t go the way you expect them to?",
        answers: [
            {
                text: "Yeah",
                scores: [
                    { type: "Rock_Ground", scoreChange: 2 },
                    { type: "Steel", scoreChange: 2 }
                ]
            },
            {
                text: "Nope",
                scores: [
                    { type: "Electric", scoreChange: 2 },
                    { type: "Fire", scoreChange: 1 },
                    { type: "Flying", scoreChange: 2 },
                    { type: "Steel", scoreChange: -1 }
                ]
            }
        ]
    }

]
// The user can choose to have a quiz with 30, 60 or 100 questions, these are also called standard, long and full //

const quizLengthOptions = [30, 60, 100];
const quizNameOptions = ["Standard Quiz (30 Questions)", "Long Quiz (60 Questions)", "Full Quiz(100 Questions)"];


// Simple randomize question function! //

function getRandomQuestions(numQuestions) {
    const shuffledQuestions = [...questions];
    for (let index = shuffledQuestions.length - 1; index > 0; index--) {
        const randomIndex = Math.floor(Math.random() * (index + 1));
        [shuffledQuestions[index], shuffledQuestions[randomIndex]] =
            [shuffledQuestions[randomIndex], shuffledQuestions[index]];
    }
    return shuffledQuestions.slice(0, numQuestions);
}
// This function will be called when the user selects a quiz length, and it will return a random set of questions based on the selected length. //
function askLengthQuestion() {
    const lengthQuestion = {
        question: "Welcome! Care to take a quiz?",
        image: "PokemonImages/Soul.jpg",
        answers: quizNameOptions.map((name, index) => ({
            text: name,
            scores: [] // No scores as this question is not part of the list //
        }))
    };
    return lengthQuestion;
}

// So now a function needs to be called to start the quiz, and it will ask the user to select a quiz length, then it will call getRandomQuestions with the selected length and return the questions to be asked. //
let quizQuestions = [];
let currentQuestionIndex = 0;
function displayQuestion(question) {
    const questionContainer = document.getElementById("question-container");
    questionContainer.innerHTML = "";

    if (question.image) {
        const layout = document.createElement("div");
        layout.className = "welcome-layout";

        const imageFrame = document.createElement("div");
        imageFrame.className = "welcome-soul-frame";

        const image = document.createElement("img");
        image.className = "welcome-soul-art";
        image.src = question.image;
        image.alt = "Soul icon";
        imageFrame.append(image);

        const heading = document.createElement("h2");
        heading.className = "quiz-prompt pmd_border_green";
        heading.textContent = question.question;

        layout.append(imageFrame, heading);
        questionContainer.append(layout);
    } else {
        questionContainer.innerHTML = `<h2 class="quiz-prompt pmd_border_green">${question.question}</h2>`;
    }

    displayAnswers(question.answers);
}
// Displays all the answers associated with the question, this will also play a sound and update the score based on the choice //
function displayAnswers(answers) {
    const answersContainer = document.getElementById("answers-container");
    answersContainer.innerHTML = "";

    answers.forEach((answer, index) => {
        const button = document.createElement("button");
        button.type = "button";
        button.classList.add("pmd_border_green");
        button.textContent = answer.text;

        button.addEventListener("click", () => {
            playClickSound();
            if (answer.scores.length === 0) {
              const title = document.querySelector("h1");
                if (title) title.style.display = "none";
                const selectedLength = quizLengthOptions[index];
                quizQuestions = getRandomQuestions(selectedLength);
                currentQuestionIndex = 0;
                displayQuestion(quizQuestions[currentQuestionIndex]);
                return;
            }

            answer.scores.forEach(score => updateScore(score.type, score.scoreChange));
            currentQuestionIndex++;

            if (currentQuestionIndex < quizQuestions.length) {
                displayQuestion(quizQuestions[currentQuestionIndex]);
            } else {
                displayResult();
            }
        });

        answersContainer.appendChild(button);
    });
}

function startQuiz() {
    const title = document.querySelector("h1");
    if (title) title.style.display = "block";

    Object.keys(scores).forEach(type => scores[type] = 0);
    selectedResultType = null;
    quizQuestions = [];
    currentQuestionIndex = 0;

    const percentagesContainer = document.getElementById("percentages-container");
    if (percentagesContainer) percentagesContainer.innerHTML = "";

    const lengthQuestion = askLengthQuestion();
    displayQuestion(lengthQuestion);
}
// just gets the random gifs //
function getRandomGIFBanner() {
    const bannerGifs = Object.values(PokemonBannerGifs);
    const randomIndex = Math.floor(Math.random() * bannerGifs.length);
    return bannerGifs[randomIndex];
}
// Function for when the page loads, it starts a random banner gif and background music starts when a key/click is pressed //
if (typeof document !== "undefined") {
    document.addEventListener("DOMContentLoaded", () => {
        const heroGif = document.getElementById("hero-gif");
            heroGif.src = getRandomGIFBanner();
        document.addEventListener("pointerdown", startBackgroundMusic);
        document.addEventListener("keydown", startBackgroundMusic);
        startQuiz();
    });
}