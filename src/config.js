// EVERYTHING you might want to change is in this file.
export const siteConfig = {
  recipientName: 'Jonnah',
  senderName: 'Kelly',
  year: '2027',
  newYearDate: '2027-01-01T00:00:00', // countdown target (her local time)

  theme: { primary: '#B9A0E8', secondary: '#D8C7F5', background: '#17132B', accent: '#F5A9CB', highlight: '#EEE5FF' },

  animations: true,
  soundOnByDefault: true,

  // Leave '' for the built-in 8-bit sounds. For your own, drop files in public/assets/
  // and write e.g. 'assets/music/song.mp3' (no leading slash).
  audio: { music: 'assets/music/safe.mp3', click: '', celebrate: '' },

  // Optional pictures, e.g. 'assets/images/us.jpg'. '' hides them.
  images: {
    letterPhoto: '',
    endingPhoto: '',
    endingPhotos: ['assets/images/pic1.jpg', 'assets/images/pic2.jpg'],
  },

  landing: {
    title: 'Hey, My Lovely Homegirl!',
    subtitle: 'I made something for you before the year ends. I hope you like it...',
    badge: 'NEW MESSAGE!',
    button: 'OPEN YOUR SURPRISE ♡',
    footer: 'Made with pixels, patience, and a little bit of affection.',
  },

  newYear: {
    title: 'HAPPY NEW YEAR!!!',
    subtitle: 'Happy New Year to my favorite hooman!',
    button: 'CONTINUE →',
  },

  letter: {
    title: 'A little letter for you',
    openHint: 'Tap the envelope',
    next: 'NEXT ♡',
    last: 'BUT ONE MORE THING...',
    // One string per page. {name} becomes recipientName.
    paragraphs: [
      'To Jonnah, my lovely bunny homie,',
      "I thank God for your life, for giving me one of the best gifts I could ever have (which is u btw). I am really grateful to have you in my life.",
      'Thank you for staying, for being patient, for forgiving and for loving me. I will forever treasure our small talks, small wins, our laughs (kahit di ako makatawa ng mula sa tiyan T.T) our small dates, def the foodie trips, our highs and lows, and when we go to church, seek and pursue the Lord together.',
      "But also, I ask for forgivness for all the conflicts, misunderstandings, our aways, and all the short comings I have made that have hurted you and made u sad :<",
      'Thank you for staying...thank you for listening...thank you for understanding...thank you for caring...thank you for your kindness...thank you for being you :)',
      "One thing that God reminded me before this year end is that, our friendship is in His good hands.",
      "My prayer to God this year is that may this friendship continue to grow both in faith and love for Jesus.",
      'I love you with the love of the Lord.',

      'Can we start friendship again :> ?',
    ],
  },

  invitation: {
    title: 'One little question...',
    lead: 'So... I was wondering...',
    question: 'Would you like to go on a date with me next year?',
    yesText: 'YES! ♡',
    noText: 'NOPE...',
    yesResponse: ['WAIT...REALLY?!', "YAYYYYY!!! It's a date! ♡", "I'll look forward to making another memory with you."],
    continueText: 'CONTINUE →',
    dodgeMessages: ['hehe, too slow!', 'are you sure? 👀', 'wrong button!', 'the button has left the chat.', 'nope button.exe stopped working', 'try again... if you can.'],
    // A real way to say no, shown after a few dodges. No pressure.
    honestNo: 'Maybe not this time',
    honestNoAfter: 10,
  },

  ending: {
    yesMessage: 'SEE YOU SOONEST! ♡',
    yesSubtitle: 'Until our next year of friendship and adventure with Jesus...',
    alternativeMessage: 'SEE YOU SOON! ♡',
    alternativeSubtitle: "To another year of highs and lows.",
    badge: 'GAME COMPLETE!',
    madeFor: 'Made especially for you. ♡',
    replay: 'PLAY AGAIN ↻',
  },
};
