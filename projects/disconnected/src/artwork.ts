export const prints = [
  { id: "01", letter: "D", line: "Be here, not online." },
  { id: "02", letter: "I", line: "No WiFi. Just us." },
  { id: "03", letter: "S", line: "Good company. Bad reception." },
  { id: "04", letter: "C", line: "Airplane mode. Human mode." },
  { id: "05", letter: "O", line: "Sorry, we made another app." },
  { id: "06", letter: "N", line: "Use less. Feel more." },
  { id: "07", letter: "N", line: "Powered by humans." },
  { id: "08", letter: "E", line: "No AI. Just you and I." },
  {
    id: "09",
    letter: "C",
    line: "Connecting people since before the internet.",
  },
  { id: "10", letter: "T", line: "Our favourite user is offline." },
].map((print) => ({
  ...print,
  thumbnail: `thumbs/${print.id}-${print.letter}.webp`,
  src: `prints/disconnect/${print.id}-${print.letter}.png`,
}));
