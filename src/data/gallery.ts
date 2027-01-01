import type { GalleryYear, PageText } from "./types";

/** {photos} turns into the total */
export const galleryPage: PageText = {
  eyebrow: "Gallery",
  lines: ["JECLAT", "in photos"],
  tag: "ফিরে দেখা",
  intro: "{photos} photos from past fests. Last year comes first, day by day, and the older ones follow. Pick any photo to see it full size.",
};

/**
 * /gallery, newest fest first. The first year is the highlighted one: it opens with its `feature`
 * photo and gets bigger rows. To add a photo, put it in public/photos/<year>/ (1600px on the long
 * side is plenty) and add a row with its real width and height, which the layout needs.
 * 2023 is missing because we don't have its photos yet.
 */
export const gallery: GalleryYear[] = [
  {
    year: 2026,
    label: "Last year, day by day",
    feature: "/photos/2026/stage.jpg",
    groups: [
      {
        day: 1,
        label: "Dance, drama and the lamp",
        photos: [
          { src: "/photos/2026/inauguration.jpg", w: 1400, h: 934, caption: "The lamp on day one", alt: "A lit brass lamp in front of the JECLAT 2026 stage" },
          { src: "/photos/2026/dance.jpg", w: 1400, h: 934, caption: "Yellow and blue", alt: "Dancers in yellow and blue costumes in front of a painted backdrop" },
          { src: "/photos/2026/dance-white.jpg", w: 1600, h: 1067, caption: "White and blue", alt: "Four dancers in white and blue saris with their veils held out" },
          { src: "/photos/2026/dance-trio.jpg", w: 1600, h: 1067, caption: "All in step", alt: "Dancers in black saris and red blouses in the same pose" },
          { src: "/photos/2026/drama-scene.jpg", w: 1600, h: 1067, caption: "Mid-scene", alt: "Actors in costume spread across the stage during the dance drama" },
          { src: "/photos/2026/drama-fight.jpg", w: 1600, h: 1067, caption: "The mace fight", alt: "Two actors swinging maces at each other on stage" },
          { src: "/photos/2026/drama-line.jpg", w: 1600, h: 1067, caption: "Before the next scene", alt: "Costumed actors standing in a row under blue light" },
          { src: "/photos/2026/cast.jpg", w: 1400, h: 934, caption: "The full cast", alt: "The full cast of the day one show posing together in costume" },
          { src: "/photos/2026/guitar-yellow.jpg", w: 1067, h: 1600, caption: "Yellow guitar", alt: "A guitarist playing a yellow electric guitar in front of the backdrop" },
          { src: "/photos/2026/two-mics.jpg", w: 1600, h: 1067, caption: "Two mics", alt: "Two singers facing each other in deep blue light" },
        ],
      },
      {
        day: 2,
        label: "Games on stage",
        photos: [
          { src: "/photos/2026/cups-start.jpg", w: 1600, h: 1067, caption: "Cup stacking", alt: "Four students around a green table, starting to stack paper cups" },
          { src: "/photos/2026/cups-tower.jpg", w: 1600, h: 1067, caption: "The tower goes up", alt: "A tall pyramid of paper cups on the table as two others catch up" },
          { src: "/photos/2026/partners.jpg", w: 1600, h: 1067, caption: "Partners", alt: "Pairs holding hands on stage in front of the painted backdrop" },
        ],
      },
      {
        day: 3,
        label: "On the ramp",
        photos: [
          { src: "/photos/2026/ramp-skirt.jpg", w: 1600, h: 1067, caption: "Under the JECLAT sign", alt: "A model in a white shirt and a dark blue skirt under the JECLAT 2026 sign" },
          { src: "/photos/2026/fashion-show.jpg", w: 1067, h: 1600, caption: "A red sari", alt: "A model in a red and gold sari walking the ramp" },
          { src: "/photos/2026/ramp-backs.jpg", w: 1600, h: 1067, caption: "Facing the hall", alt: "Four models seen from behind, looking out at the hall" },
          { src: "/photos/2026/ramp-gold.jpg", w: 1067, h: 1600, caption: "Gold leaves", alt: "A model in a white robe and a gold leaf crown in green light" },
          { src: "/photos/2026/ramp-two.jpg", w: 1600, h: 1067, caption: "Two on the ramp", alt: "Two models in draped cloth, seen from behind, with the crowd beyond the rail" },
          { src: "/photos/2026/ramp-arms.jpg", w: 1067, h: 1600, caption: "Arms out", alt: "Two models at the top of the ramp with their arms spread" },
          { src: "/photos/2026/field-notes.jpg", w: 1600, h: 1067, caption: "Down on the grass", alt: "Students crouched on the field around sheets of paper" },
        ],
      },
      {
        day: 4,
        label: "Paint, games and a disco ball",
        photos: [
          { src: "/photos/2026/tshirt-table.jpg", w: 1600, h: 1067, caption: "Paint and cups", alt: "Two students painting T-shirts at a red table" },
          { src: "/photos/2026/tshirt-painting.jpg", w: 1067, h: 1600, caption: "Painting on a chair", alt: "A student painting lettering on a white T-shirt draped over a chair" },
          { src: "/photos/2026/tshirt-lines.jpg", w: 1067, h: 1600, caption: "First lines", alt: "A student bent over a white T-shirt, drawing the outline" },
          { src: "/photos/2026/ground.jpg", w: 1400, h: 934, caption: "On the ground", alt: "Students mid-game on the campus ground" },
          { src: "/photos/2026/ground-lunge.jpg", w: 1600, h: 1067, caption: "Ready to lunge", alt: "A player crouching low while the others wait" },
          { src: "/photos/2026/ground-hold.jpg", w: 1600, h: 1067, caption: "Caught", alt: "One player holding on to another near the line" },
          { src: "/photos/2026/chair-trick.jpg", w: 1600, h: 1067, caption: "Chair trick", alt: "A performer folded over the back of a green chair on stage" },
          { src: "/photos/2026/headstand.jpg", w: 1600, h: 1067, caption: "Upside down", alt: "A dancer balanced on one arm with the crowd behind" },
          { src: "/photos/2026/prom-night.jpg", w: 1400, h: 934, caption: "The disco ball", alt: "A disco ball throwing gold dots of light across the ceiling" },
        ],
      },
      {
        day: 5,
        label: "Under the beams",
        photos: [
          { src: "/photos/2026/beams.jpg", w: 1600, h: 1067, caption: "Five in the lights", alt: "Five dancers on stage between tall beams of light" },
          { src: "/photos/2026/solo-red.jpg", w: 1067, h: 1600, caption: "Red, alone", alt: "A dancer in red with their arms raised between two spotlights" },
          { src: "/photos/2026/floor-move.jpg", w: 1600, h: 1067, caption: "Down low", alt: "Two dancers mid-move, one low to the floor" },
          { src: "/photos/2026/crew.jpg", w: 1067, h: 1600, caption: "The crew", alt: "A dance crew in white scarves in front of purple light" },
        ],
      },
      {
        day: 6,
        label: "The river, the reunion and the bands",
        photos: [
          { src: "/photos/2026/roadies.jpg", w: 1067, h: 1600, caption: "Ball in the river", alt: "A player reaching for a ball in waist-deep river water" },
          { src: "/photos/2026/river.jpg", w: 1600, h: 1067, caption: "Roadies in the water", alt: "Players in the river with one holding the ball overhead" },
          { src: "/photos/2026/reunion.jpg", w: 1400, h: 934, caption: "Alumni reunion", alt: "Alumni in yellow scarves standing in a line in the hall" },
          { src: "/photos/2026/trophies.jpg", w: 1600, h: 1067, caption: "Quiz trophies", alt: "Rows of small trophies and medals on a table" },
          { src: "/photos/2026/quiz-group.jpg", w: 1600, h: 1067, caption: "After the quiz", alt: "Everyone from the quiz posing with certificates" },
          { src: "/photos/2026/duet.jpg", w: 1400, h: 934, caption: "On the mic", alt: "Two singers silhouetted against orange stage lights" },
          { src: "/photos/2026/singer-red.jpg", w: 1600, h: 1067, caption: "Red lights", alt: "A singer alone on stage under a row of red lights" },
          { src: "/photos/2026/guitar-red.jpg", w: 1600, h: 1067, caption: "Red smoke", alt: "A guitarist in a striped shirt in front of red smoke" },
          { src: "/photos/2026/guitar-purple.jpg", w: 1067, h: 1600, caption: "Purple haze", alt: "A guitarist lit from behind in purple" },
          { src: "/photos/2026/drums.jpg", w: 1600, h: 1067, caption: "The drummer", alt: "A drummer mid-hit, the whole kit lit red" },
          { src: "/photos/2026/bass-blue.jpg", w: 1067, h: 1600, caption: "Bass in blue", alt: "A bass player crossed by one orange beam on a blue stage" },
          { src: "/photos/2026/band-blast.jpg", w: 1400, h: 934, caption: "Silhouette", alt: "A guitarist in silhouette against pink light" },
          { src: "/photos/2026/crowd-beams.jpg", w: 1600, h: 1067, caption: "From the back", alt: "The crowd in the dark with white beams coming off the stage" },
        ],
      },
      {
        day: 7,
        label: "The last night",
        photos: [
          { src: "/photos/2026/stage.jpg", w: 1600, h: 1066, caption: "The main stage", alt: "The main stage lit in blue and pink with the crowd in front" },
          { src: "/photos/2026/crowd.jpg", w: 1400, h: 934, caption: "Out on the ramp", alt: "A performer on the ramp, seen from behind, facing a packed crowd at night" },
          { src: "/photos/2026/cap-silhouette.jpg", w: 1600, h: 1067, caption: "Backlit", alt: "A singer with a hand on their cap, lit from behind" },
          { src: "/photos/2026/pink-smoke.jpg", w: 1067, h: 1600, caption: "Pink smoke", alt: "A musician in sunglasses on a stage full of pink smoke" },
          { src: "/photos/2026/dj.jpg", w: 1067, h: 1600, caption: "At the decks", alt: "A DJ at the decks under yellow beams" },
          { src: "/photos/2026/smoke.jpg", w: 1067, h: 1600, caption: "Smoke and light", alt: "A performer on a flight case with lit smoke behind" },
          { src: "/photos/2026/hands-up.jpg", w: 1067, h: 1600, caption: "Hand up", alt: "A performer standing wide with one hand in the air" },
          { src: "/photos/2026/confetti-mic.jpg", w: 1600, h: 1067, caption: "Gold in the air", alt: "A performer on a flight case with a mic as gold confetti falls" },
          { src: "/photos/2026/confetti.jpg", w: 1400, h: 934, caption: "Confetti", alt: "Gold confetti bursting over a guitarist and the front rows" },
        ],
      },
    ],
  },
  {
    year: 2025,
    label: "The concert night",
    // the marks on these photos are the photographers' own: leave them on
    credit: "Photos: Palash Halder Photography, Black Eyed Event House",
    groups: [
      {
        photos: [
          { src: "/photos/2025/aerial-orange.jpg", w: 1600, h: 1200, caption: "The ground from above", alt: "A drone view of the packed ground with orange and blue beams coming off the stage" },
          { src: "/photos/2025/aerial-green.jpg", w: 1600, h: 1200, caption: "Green beams", alt: "A drone view of the crowd spread across the ground under green light" },
          { src: "/photos/2025/smoke-jets.jpg", w: 1600, h: 1067, caption: "Smoke jets", alt: "A singer walking the ramp between two columns of smoke" },
          { src: "/photos/2025/singer-crowd.jpg", w: 1600, h: 1067, caption: "Out to the crowd", alt: "A singer on the ramp facing a sea of raised hands" },
          { src: "/photos/2025/into-crowd.jpg", w: 1600, h: 1067, caption: "Into the crowd", alt: "A singer leaning into the front rows as people reach out" },
          { src: "/photos/2025/front-rows.jpg", w: 1600, h: 1067, caption: "Hands up", alt: "Raised hands in silhouette in front of a pink stage" },
          { src: "/photos/2025/ramp-orange.jpg", w: 1600, h: 1067, caption: "Facing everyone", alt: "A singer seen from behind, looking out over the crowd in orange light" },
          { src: "/photos/2025/bass-ramp.jpg", w: 1600, h: 1067, caption: "Bass on the ramp", alt: "A bass player with long dreadlocks, seen from behind, playing to the crowd" },
          { src: "/photos/2025/guitar-white.jpg", w: 1600, h: 1067, caption: "White lights", alt: "A guitarist with curly hair playing in front of white stage lights" },
        ],
      },
    ],
  },
  {
    year: 2024,
    label: "From the lamp to the last show",
    groups: [
      {
        photos: [
          { src: "/photos/2024/lamp.jpg", w: 1600, h: 1067, caption: "Lighting the lamp", alt: "Three people lighting the brass lamp together on stage" },
          { src: "/photos/2024/dance-form.jpg", w: 1600, h: 1067, caption: "Opening dance", alt: "Dancers in red, white and orange holding a formation on stage" },
          { src: "/photos/2024/dance-red.jpg", w: 1600, h: 898, caption: "Red light", alt: "Four dancers with arms out in red light" },
          { src: "/photos/2024/dance-kneel.jpg", w: 1600, h: 898, caption: "Three dancers", alt: "Three dancers in saris, two of them kneeling, in front of a painted backdrop" },
          { src: "/photos/2024/wall-painting.jpg", w: 1600, h: 1067, caption: "Wall painting", alt: "Students painting a figure on the campus wall" },
          { src: "/photos/2024/dance-duo.jpg", w: 1600, h: 1067, caption: "Face to face", alt: "Two dancers pulling against each other in purple light" },
          { src: "/photos/2024/paint-table.jpg", w: 1600, h: 1067, caption: "Paint and cups", alt: "Two students bent over the same painting, with paper cups of colour around them" },
          { src: "/photos/2024/sign.jpg", w: 1600, h: 1067, caption: "Under the sign", alt: "A group standing under the lit JECLAT 2K24 sign" },
          { src: "/photos/2024/dance-floor.jpg", w: 1600, h: 1067, caption: "The dance floor", alt: "A crowded hall in purple light, seen from the back" },
          { src: "/photos/2024/play.jpg", w: 1600, h: 1067, caption: "The play", alt: "Three actors on stage, two of them sitting on the floor" },
          { src: "/photos/2024/kurta-crew.jpg", w: 1600, h: 1067, caption: "In step", alt: "Dancers in dark kurtas mid-move on stage" },
          { src: "/photos/2024/hall-two.jpg", w: 1600, h: 1067, caption: "Facing the hall", alt: "Two dancers seen from behind with the hall in front of them" },
          { src: "/photos/2024/hall-three.jpg", w: 1600, h: 1067, caption: "Three on the edge", alt: "Three performers from behind, looking at the crowd through the haze" },
          { src: "/photos/2024/quiz-group.jpg", w: 1600, h: 1067, caption: "The group photo", alt: "A large group posing on stage in front of the backdrop" },
          { src: "/photos/2024/drummer.jpg", w: 1600, h: 1067, caption: "Blue drums", alt: "A drummer in a striped shirt, lit blue" },
          { src: "/photos/2024/band-wide.jpg", w: 1600, h: 899, caption: "The band", alt: "A band on a wide stage under blue beams" },
          { src: "/photos/2024/band-close.jpg", w: 1600, h: 899, caption: "Two guitars", alt: "Two guitarists side by side above the crowd" },
          { src: "/photos/2024/acoustic.jpg", w: 1067, h: 1600, caption: "Acoustic", alt: "A singer with an acoustic guitar at the mic" },
          { src: "/photos/2024/bass.jpg", w: 1067, h: 1600, caption: "On bass", alt: "A bass player in white light with the crowd below" },
          { src: "/photos/2024/spotlight.jpg", w: 1066, h: 1600, caption: "One spotlight", alt: "A singer alone in a single spotlight on a black stage" },
          { src: "/photos/2024/sparks.jpg", w: 1600, h: 1067, caption: "Sparks", alt: "Three fountains of sparks going off across a dark stage" },
        ],
      },
    ],
  },
];
