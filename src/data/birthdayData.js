export const birthdayData = {
  // Configurable recipient & unlock password (Date of Birth: 9 December)
  name: "Mom",
  password: "9 December",
  senderBadge: "With Love From Your Children & Family 🤍",
  celebrationBadge: "December 9th • Birthday Celebration",

  greeting: "HAPPY BIRTHDAY",
  subtitle:
    "May your life always be filled with happiness, laughter, good health, peace, and endless smiles.",

  // Three interactive dashboard cards (hover/flip preview + click to navigate)
  dashboardCards: [
    {
      id: "memories",
      stage: "memories",
      badge: "01 • Family Album",
      title: "Beautiful Memories",
      previewText:
        "Cherished photos with your son, Precious, Kate, Hazel, and the whole family captured in love.",
      actionLabel: "Open Memories →",
      icon: "camera",
    },
    {
      id: "letter",
      stage: "letter",
      badge: "02 • Handwritten",
      title: "Personal Birthday Letter",
      previewText:
        "A sealed heartfelt tribute written just for you, celebrating your strength, warmth, and love.",
      actionLabel: "Read Letter →",
      icon: "mail",
    },
    {
      id: "voucher",
      stage: "voucher",
      badge: "03 • Hidden Reward",
      title: "Secret Birthday Surprise",
      previewText:
        "Scratch off the magic pink seal to uncover a special birthday treat waiting just for you.",
      actionLabel: "Reveal Surprise →",
      icon: "sparkles",
    },
  ],

  // 8 family photos in the exact requested order
  memories: [
    {
      id: 1,
      image: "/images/memory-1.jpg",
      caption: "With Her Son",
      date: "Memory 01 • Proud & Cherished",
      note: "Standing side by side with pride, warmth, and unbreakable family love.",
    },
    {
      id: 2,
      image: "/images/memory-2.jpg",
      caption: "With Precious",
      date: "Memory 02 • Sweet Smiles",
      note: "Bright smiles and warm hugs with Precious — pure joy in every moment.",
    },
    {
      id: 3,
      image: "/images/memory-3.jpg",
      caption: "With Kate",
      date: "Memory 03 • Precious Moments",
      note: "Held close with tenderness, care, and a mother's endless love for Kate.",
    },
    {
      id: 4,
      image: "/images/memory-4.jpg",
      caption: "With Hazel",
      date: "Memory 04 • Little Princess",
      note: "Hazel shining in her golden dress — smiles that brighten the whole room.",
    },
    {
      id: 5,
      image: "/images/memory-5.jpg",
      caption: "Joyful Moments Together",
      date: "Memory 05 • Warm Hugs",
      note: "Laughter, playfulness, and cozy moments that mean the world to us.",
    },
    {
      id: 6,
      image: "/images/memory-6.jpg",
      caption: "Radiant & Graceful",
      date: "Memory 06 • Shining Bright",
      note: "Your beauty, grace, and loving spirit inspire everyone around you.",
    },
    {
      id: 7,
      image: "/images/memory-7.jpg",
      caption: "Heart Full of Gratitude",
      date: "Memory 07 • Blessed & Loved",
      note: "Thankful for every prayer, blessing, and joyful day we share with you.",
    },
    {
      id: 8,
      image: "/images/memory-8.jpg",
      caption: "Our Beautiful Family",
      date: "Memory 08 • Forever Together",
      note: "Surrounded by all the children — our greatest treasure is having you.",
    },
  ],

  // Stage 4: Secret Scratch Voucher
  voucherBadge: "OFFICIAL NOTICE",
  voucher: "YOU WON A SPECIAL BIRTHDAY TREAT!",
  voucherSubtext:
    "Redeemable anytime for a special family feast, relaxation, and a day of being spoiled with love.",

  // Stage 5: Letter Written in Time
  letter: `Dearest Mom,

Happy Birthday on December 9th!

Today is a special day to celebrate the most loving, strong, and wonderful mother anyone could ever ask for.

Thank you for every sacrifice, every warm hug, every prayer, and every joyful moment you share with your son, Precious, Kate, Hazel, and the entire family.

May God bless you with long life, radiant health, endless peace, and abundant joy in every new chapter ahead.

With all our love,
Your Children & Family`,

  // Stage 6: One More Surprise
  giftHeading: "ONE MORE SURPRISE FROM YOUR FAMILY!",
  giftTitle: "A Special Birthday Keepsake",
  giftQuote:
    "May every second of your life be filled with sparkle, joy, good health, and blessings.",
  giftSignOff: "BIRTHDAY GIFT FROM YOUR FAMILY",

  // Stage 7: Final Celebration
  finalMessage:
    "May all your dreams and prayers come true. You deserve every beautiful thing life has to offer.",
};
