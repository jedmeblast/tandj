/* Everything you might want to edit is in this file. */

/* Your anniversary note to Tessa. This is a draft: rewrite it in your own words. */
const NOTE = {
  greeting: "To my Ilong,",
  lines: [
    "Happy 5th anniversary!",
    "Five years since we said our vows in that garden.",
    "Thank you for every meal you cooked, every ordinary day you made feel like a date, and for accepting even the worst parts of me.",
    "I would marry you all over again."
  ],
  sign: "Love, your Buna"
};

/* Hero slideshow: [photo, focus point, "wide" or "phone" or "both"]. */
const HERO = [
  ["assets/photos/65.jpg", "50% 30%", "phone"],
  ["assets/photos/37.jpg", "50% 30%", "wide"],
  ["assets/photos/76.jpg", "50% 28%", "wide"],
  ["assets/photos/29.jpg", "58% 50%", "both"],
  ["assets/photos/budzceremony.jpg", "58% 50%", "both"],
  ["assets/photos/40.jpg", "47% 40%", "both"]
];

/* Galleries: add more file names to show more photos. */
const WEDDING = [1,65,29,37,40,76].map(n => `assets/photos/${n}.jpg`)
  .concat([14,9,8,10,11,2,6,7,3,4,5].map(n => `img/wedprep/${n}.jpg`));
const PRENUP = [1,2,3,4,5,6,7,8,9,10].map(n => `img/p${n}.jpg`);

const PROPOSAL = [
 "So John Jed asked me to recreate our first picture together taken, 8 years ago, in the same spot with the same pose, before Valentine’s day. Of course, I readily agreed because.. this girl already has a clue of what might happen 😜.",
 "I even googled with him on what time-best to go there to make sure we get the perfect weather.",
 "When we were busy setting up the camera and tripod, out of the blue he said, “Sge na love sge na love...”",
 "I turned around and there he was, on his knees with a red jewelry box. 😭",
 "I didn't know what happened, next thing I know, I was squatting (kanang nagpungko) and shrieking. And he said, “Tindog sa” 🤣",
 "On one knee, he continued saying: Tessa Joy E Policios, WILL YOU MARRY ME?",
 "I immediately replied “YES”, with conviction and almost interrupted him. 🤣 Sorry naman first time!",
 "I may have a clue that this would happen during this moment, but the feeling of being asked to, is the best! 🥰",
 "Thank you love for doing this for us. For going through the process with me without shortcuts.",
 "For almost 8 years, I have come to understand that this is your love language, you treasure important moments, you remember important dates (though forgetful at other things), and have always been consistent and sweet since day one.",
 "So now, I am saying goodbye to my almost 8-year-old hashtag #datingJed and saying hello to #JOYfulwithJED"
];

const QA = [
 {
  "q": "How did you first meet your partner?",
  "t": "In CEVI, but what retained me the most is our first interaction in Mercedarian, Dauis for the PST Training",
  "j": "CEVI Head Office"
 },
 {
  "q": "What did you wear on your first date?",
  "t": "Wore running outfit",
  "j": "Guess. (tag-ana)"
 },
 {
  "q": "Where did you go on your first date?",
  "t": "Acaia de Bubu, we went there as a friend. Haha!",
  "j": "ICM WOF."
 },
 {
  "q": "Describe what you first thought of them in one word.",
  "t": "Neat",
  "j": "Arte, red lips pirme."
 },
 {
  "q": "When did you know that they are ‘the one’?",
  "t": "Jed was faithful and honest to me since day 1. He made me feel secure about everything in our relationship that makes me realize that he is ‘the one’ since day 1.",
  "j": "When she appreciates simple things I do for her and accepts worst parts of me."
 },
 {
  "q": "Who said “I love you” first?",
  "t": "Jed. He kept saying ‘I love you’ to me for like a month. I wanted to say ‘I love you too’ very badly that every time he says it, the marupok me inside is hysterical. But, I wanted to be sure first.",
  "j": "Me."
 },
 {
  "q": "When and where was your first kiss?",
  "t": "In his car",
  "j": "Can’t remember when exactly basta sa car."
 },
 {
  "q": "Who is the tidiest?",
  "t": "Jed.",
  "j": "Tessa."
 },
 {
  "q": "Who is the funniest?",
  "t": "Jed.",
  "j": "Me."
 },
 {
  "q": "Which one of you is a better driver?",
  "t": "Jed",
  "j": "Me."
 },
 {
  "q": "Who does the most cooking?",
  "t": "Me",
  "j": "Tessa"
 },
 {
  "q": "Who is the best cook?",
  "t": "Me",
  "j": "Tessa"
 },
 {
  "q": "Who does the most cleaning?",
  "t": "Me",
  "j": "Tessa"
 },
 {
  "q": "What’s your partner’s favorite TV show?",
  "t": "Jed likes the old comedy-style movies.",
  "j": "Korean movies"
 },
 {
  "q": "What would your partner’s ideal date be?",
  "t": "Campfire date",
  "j": "Beach outing"
 },
 {
  "q": "What is their pet name for you?",
  "t": "Ilong",
  "j": "Buna"
 },
 {
  "q": "What was the first movie you saw together?",
  "t": "An animated movie Epic. It was supposed to be a group date but only the two of us showed up for the movie. I know it was the moment that the universe conspired to make it happen.",
  "j": "All I can remember was it was a cartoon"
 },
 {
  "q": "What’s their favorite band and/or artist?",
  "t": "Linkin Park",
  "j": "Disney Artists"
 },
 {
  "q": "Do you have a song and, if so, what is it?",
  "t": "Lucky",
  "j": "Bok Love"
 },
 {
  "q": "What is their silliest fear?",
  "t": "Cockroaches haha! He panics when he sees one.",
  "j": "Snakes"
 },
 {
  "q": "What is your partner’s favorite junk food?",
  "t": "Chips",
  "j": "Lays"
 },
 {
  "q": "What is their favorite ice cream flavor?",
  "t": "Mango",
  "j": "Chocoyey"
 },
 {
  "q": "What is their favorite candy bar?",
  "t": "Kit-kat",
  "j": "Cotton candy?Aw"
 },
 {
  "q": "Name the best gift they ever gave you.",
  "t": "My Dream Wedding.",
  "j": "When she said YES"
 },
 {
  "q": "If your partner was a Disney character, who would they be?",
  "t": "Kristoff",
  "j": "Tinky (Tinker Bell)"
 },
 {
  "q": "How often do you go on dates together?",
  "t": "Everyday. We do everything together after office and we considered it a date.",
  "j": "More or less 3 times a week"
 },
 {
  "q": "What was your partner’s first pet called?",
  "t": "Kobe",
  "j": "Snowy"
 },
 {
  "q": "If you won the lottery, what’s the first thing you’d buy together?",
  "t": "House",
  "j": "Invest in a business"
 },
 {
  "q": "If your partner had a superpower, what would it be?",
  "t": "Super strength and speed that would allow him to ride a bike all day long. Haha!",
  "j": "Makalupad para laag bisag asa."
 },
 {
  "q": "What would your partner say your best feature is?",
  "t": "Legs. Char!",
  "j": "Perfect."
 },
 {
  "q": "What is your partner’s best feature?",
  "t": "Nose.",
  "j": "Legs."
 },
 {
  "q": "What is your partner’s dream job?",
  "t": "CEO of Tech Company. Haha!",
  "j": "Baking!"
 },
 {
  "q": "Who has the worst handwriting?",
  "t": "Jed",
  "j": "Me"
 },
 {
  "q": "Who is more adventurous?",
  "t": "Jed",
  "j": "Me"
 },
 {
  "q": "Who is more honest?",
  "t": "Jed",
  "j": "Tessa"
 },
 {
  "q": "Which of you finishes your meals first?",
  "t": "Jed",
  "j": "Tessa"
 },
 {
  "q": "What color are your partner’s eyes?",
  "t": "Brownish-black",
  "j": "Brown"
 },
 {
  "q": "Who is the better listener?",
  "t": "Me",
  "j": "Tessa"
 },
 {
  "q": "Who is more emotional?",
  "t": "Me",
  "j": "Tessa"
 },
 {
  "q": "What is your partner’s favorite color?",
  "t": "Blue",
  "j": "Pink"
 },
 {
  "q": "If your partner needed a lift at 3 AM, who would they call?",
  "t": "Eillen or Jay",
  "j": "Me"
 },
 {
  "q": "What high school did your partner go to?",
  "t": "HSS",
  "j": "BISU"
 },
 {
  "q": "If your partner were an animal, which would they be?",
  "t": "Dog",
  "j": "Dog"
 },
 {
  "q": "What’s your partner’s best personality trait?",
  "t": "Respectful",
  "j": "Religious"
 },
 {
  "q": "How many kids does your partner want?",
  "t": "2",
  "j": "3"
 },
 {
  "q": "What’s your partner’s worst habit?",
  "t": "Fartssss a lottt",
  "j": "Pala-utot"
 },
 {
  "q": "What’s their hidden talent?",
  "t": "Jed has a very good singing voice",
  "j": "Bookkeeping"
 },
 {
  "q": "What is your partner’s ideal vacation?",
  "t": "Overnight by the beach",
  "j": "Paragliding"
 },
 {
  "q": "If money were no object, where would you live together?",
  "t": "Abroad",
  "j": "Virgin Island"
 }
];

const SUPPLIERS = [
 {
  "img": "img/pls-logo.jpg",
  "name": "Pretty Little Something",
  "desc": "Design | Cut | Emboss | Print Invitations | Giveaways",
  "links": [
   [
    "https://www.facebook.com/PrettyLilSomething",
    "Facebook"
   ],
   [
    "https://www.instagram.com/pretty_little_something/",
    "Instagram"
   ],
   [
    "https://www.youtube.com/channel/UCeuX-BN7Jz7luG4sgXSsiLQ",
    "YouTube"
   ]
  ],
  "phone": "+63977 185 7825"
 },
 {
  "img": "img/thumbmarklogo.png",
  "name": "Thumbmark Photography and Films",
  "desc": "We capture heartwarming moments.",
  "links": [
   [
    "https://www.facebook.com/thumbmarkphotographyandfilms/",
    "Facebook"
   ],
   [
    "http://thumbmark.weebly.com/",
    "Website"
   ],
   [
    "mailto:micahlumaad@gmail.com",
    "Email"
   ]
  ],
  "phone": "+63966 200 9809"
 },
 {
  "img": "img/chefm.jpg",
  "name": "10:31 by Chef M",
  "desc": "Artisan breads. Specialty Cakes. Decadent Pastries. Gourmet Meals Fusion of style, flavor, and ambiance.",
  "links": [
   [
    "https://www.facebook.com/1031bychefm",
    "Facebook"
   ],
   [
    "https://www.instagram.com/ten31bychefm/",
    "Instagram"
   ],
   [
    "mailto:1031bychefm@gmail.com",
    "Email"
   ]
  ],
  "phone": "+63917 650 5880"
 },
 {
  "img": "img/bpc.jpg",
  "name": "Blue Plate Catering",
  "desc": "Blue Plate Catering is a perfect solution for any occasion such as Weddings, Birthdays, Fiestas, Reunions, Graduations, Christmas Parties, and other. We make sure that every occasion is Seasoned with Perfect Cooking and Garnished with Service in Style.",
  "links": [
   [
    "https://www.facebook.com/blueplatebohol/",
    "Facebook"
   ],
   [
    "mailto:blueplatebohol@gmail.com",
    "Email"
   ]
  ],
  "phone": "+63929 215 6333 | +63917 322 9992"
 },
 {
  "img": "img/mithi.png",
  "name": "Mithi Resort & Spa",
  "desc": "Escape to a slice of paradise and experience Bohol's celebrated sights and sounds in the island's most luxurious beach resort.",
  "links": [
   [
    "https://www.facebook.com/mithiresortandspa",
    "Facebook"
   ],
   [
    "https://mithiresort.com",
    "Website"
   ],
   [
    "mailto:info@mithiresort.com",
    "Email"
   ]
  ],
  "phone": "+63917 3040222"
 },
 {
  "img": "img/roms.jpg",
  "name": "CONCEPT & STYLE BY ROM'S NET",
  "desc": "Your Bohol Based Prenup Stylist, Pre-Debut Stylist, Maternity Photoshoot Stylist and Event Venue Stylist.",
  "links": [
   [
    "https://www.facebook.com/BoholBasedStylist",
    "Facebook"
   ]
  ],
  "phone": "0919 949 8603"
 },
 {
  "img": "img/lrj.jpg",
  "name": "LRJ Pro Lights and Sound Concept",
  "desc": "Lights&Sound Service",
  "links": [
   [
    "https://www.facebook.com/LRJ-Pro-Lights-Sounds-Concept-133384652257261/",
    "Facebook"
   ]
  ],
  "phone": "+63910 811 1782"
 },
 {
  "img": "img/milags.jpg",
  "name": "Milag's Floral Design",
  "desc": "Florist",
  "links": [
   [
    "https://www.facebook.com/Milags-Floral-Design-592560814530758/",
    "Facebook"
   ]
  ],
  "phone": ""
 },
 {
  "img": "img/liz.jpg",
  "name": "Liz's In Style Boutique Wedding and Events",
  "desc": "Your One Stop Shop Package Cover Everything You Need For A Perfect Wedding Ceremony.",
  "links": [
   [
    "https://www.facebook.com/Lizs-In-Style-Boutique-Wedding-and-Events-335133090690075",
    "Facebook"
   ]
  ],
  "phone": "+63956 839 3868"
 }
];
