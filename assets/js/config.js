/* Update this file for each invitation. Keep the theme keys aligned with CSS variables. */
window.INVITATION_CONFIG = {
  site: {
    title: "Mohammed Shibili & Suhana Nasrin — Marriage Invitation",
    description: "You are warmly invited to celebrate the marriage of Mohammed Shibili and Suhana Nasrin."
  },
  theme: {
    ivory: "#F1E3CE", plum: "#3A070C", lavender: "#6F0B17",
    mauve: "#A51520", lilac: "#D0B294", champagne: "#C9A35F"
  },
  couple: {
    bride: {
      name: "Suhana Nasrin",
      shortName: "Suhana",
      relation: "Daughter of",
      parents: "Sajina T & Ibrahim T",
      sibling: ""
    },
    groom: {
      name: "Mohammed Shibili",
      shortName: "Shibili",
      relation: "Son of",
      parents: "Mohammed Sharif T & Shyni N",
      siblings: "Shinun Ahammed"
    }
  },
  wedding: {
    isoDate: "2027-01-03T11:00:00+05:30",
    date: "January 3, 2027",
    day: "Sunday",
    time: "11:00 AM"
  },
  venue: {
    name: "Shifa Convention Center",
    address: "Perinthalmanna, Keralam",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Shifa+Convention+Center%2C+Perinthalmanna%2C+Kerala"
  },
  media: {
    cover: "./assets/cover.png",
    introVideo: "./assets/intro-placeholder.mp4",
    introPoster: "",
    music: "./assets/music.mp3",
    gallery: [
      { src: "./assets/im1.jpeg", alt: "Moments, softly held", caption: "A moment to remember" },
            { src: "./assets/im2.png", alt: "Moments, softly held", caption: "A moment to remember" },
      { src: "./assets/im3.png", alt: "Moments, softly held", caption: "A moment to remember" },
      { src: "./assets/im4.png", alt: "Moments, softly held", caption: "A moment to remember" }

    ]
  },
  copy: {
    bismillah: "﷽",
    bismillahTranslation: "In the name of Allah, the Most Gracious, the Most Merciful",
    welcomeLine: "We request the honour of your presence at the marriage of",
    invitation: "With the blessings of our families, we invite you to share in our joy.",
    heroClosing: "as they begin their forever in faith and love.",
    welcomeTitle: "A Blessed Beginning",
    welcomeBody: "With hearts full of gratitude, we warmly invite you to join us as we celebrate this beautiful beginning with the love, prayers, and blessings of our families.",
    gifts: "Your love, blessings, and presence are the greatest gifts we could ever ask for.",
    closing: "We can’t wait to celebrate with you."
  },
  program: [
    { time: "10:30 AM", title: "Guest Arrival", note: "Welcome and family greetings" },
    { time: "11:00 AM", title: "Marriage Ceremony", note: "Solemnisation & duas" },
    { time: "11:30 AM", title: "Blessings & Photos", note: "Family greetings & photographs" },
    { time: "12:00 PM", title: "Feast / Lunch", note: "A celebration feast shared with love" }
  ],
  preWeddingEvents: [
    { name: "Marriage Day", date: "January 3, 2027", time: "11:00 AM", location: "Shifa Convention Center, Perinthalmanna, Keralam", mapLink: "https://www.google.com/maps/search/?api=1&query=Shifa+Convention+Center%2C+Perinthalmanna%2C+Kerala" }
  ],
  dressCode: { swatches: ["#3A070C", "#6F0B17", "#A51520", "#C9A35F", "#F1E3CE"] },
  rsvp: { fields: { name: "Your full name", email: "Email address", note: "A note for the couple", attendance: ["Joyfully accepts", "Regretfully declines"], guests: ["1", "2", "3", "4", "5"] } }
};
