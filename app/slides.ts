// Text is copied verbatim from the source PDF (typos included).
export type Slide = {
  nav: string;
  place: string;
  title: string;
  caption: string;
  alt: string;
  text: string[];
  listTitle?: string;
  list?: [term: string, definition: string][];
  note?: string;
};

export const slides: Slide[] = [
  {
    nav: 'Opening',
    place: 'Overview',
    title: 'Fetish: Language Limitation and the Silence of Human Experience',
    caption: 'Afifa Islam',
    alt: 'A seated figure whose words scatter into the dark, facing a floating key',
    text: ['How Social Pressure Convert Taboo Desire into Somantic and Behavioral Symptoms'],
  },
  {
    nav: 'Symbolic shield',
    place: 'Dhaka',
    title: 'Language Barriers, Social Pressure, and Symbolic Shield',
    caption: 'The symbolic shield allows a hidden desire to appear in an indirect form.',
    alt: 'A silhouette under a glass dome holding a light behind bars',
    text: [
      'This project reflects a research of the manifestations of socially stigmatized desires in indirect behavior, symbolic performance and bodily symptoms. If someone is unable to state what they want, due to shame, fear, or social constraint, then the symbolic replacement acts as a substitute for the expression.',
      'The project is aware of the “fetish” as a symbolic shield. It\'s not just a weird want, it\'s a misplaced expression of communication that someone wishes to display, but society doesn\'t allow them to say.',
    ],
  },
  {
    nav: 'Jinn possession',
    place: 'Rajshahi',
    title: 'Case Study 1: Jinn Possession and Stigmatized Desire for Marriage',
    caption: 'The jinn becomes a symbolic explanation that can represent an expressed desire that is socially judged.',
    alt: 'A hooded shadow beside a closed door, light from the keyhole and a golden key',
    text: [
      'In this situation, a person could experience or practice “jinn possession” to enable them to get a marriage. Family and/or society may strongly evaluate the desire for marriage, emotional fulfillment, or sexual connection.',
      'Ascribing the cause to a jinn can help to deflect personal responsibility and blame. Society can criticize the supernatural entity instead of directly criticizing the desire of the person. Consequently, the desired marriage can happen without the person feeling open to being shamed for their desire to do so.',
    ],
    listTitle: 'Analysis',
    list: [
      ['Prohibited compulsion', 'Desire to marry or desire for emotional fulfillment'],
      ['Social pressure', 'Family judgment and social expectations.'],
      ['A symbolic substitute', 'demonic possession of jinn.'],
      ['', 'The marriage can proceed without the person taking personal responsibility'],
    ],
  },
  {
    nav: 'Academic failure',
    place: 'Natore',
    title: 'Case Study 2: Academic Failure, Crying and Hidden Pleasure',
    caption: 'Crying can outwardly show disappointment and at the same time be a sign of a deeper emotional reaction to educational pressure.',
    alt: 'A marked exam paper under a spotlight with falling tears',
    text: [
      'In this case, a pupil has become very upset when he/she has not done as well as he/she had hoped on the exam. In public, the crying can convey concern, disappointment and dedication to success in school.',
      'But there is a potential hidden conflict in the situation. The student may be under pressure to succeed, lacking interest in the subject, wanting relief from expectations, or wanting to feel sorry for him or herself and have attention paid to him or her as a failure. Thus crying can be a social barrier, telling others, “I\'m working on my studies, don\'t worry about me.”',
    ],
    listTitle: 'Analysis',
    list: [
      ['', 'The social expectation is that high performance in school is required for validation.'],
      ['Conflict', 'The student might feel exhausted, unmotivated, or relieved of failure'],
      ['', 'Public crying may be a way for the student to avoid criticism.'],
      ['', 'Emotional reaction to vulnerability and failure can be symbolic—attracts care and attention to failure'],
    ],
  },
  {
    nav: 'Hidden abscess',
    place: 'Natore',
    title: 'Case Study 3: The Hidden Abscess and Somatic Symbolism',
    caption: 'The fever can manifest as a physical sign, and the hidden abscess is an unspoken emotional struggle.',
    alt: 'A glowing human figure with a red spot on the chest beside a thermometer',
    text: [
      'In this context, it could be an obvious symptom that enables an individual to cease conforming to social norms. The fever becomes an acceptable outer shell, the deeper emotional conflict remains hidden.',
      'A hidden abscess or poisonous sore is called “পেছনে বিষফোড়া” in the Bengali language. Reflects metaphorically a conflict which mounts quietly under the surface. There may be a fever as well as one can see, but no one is saying the emotional cause.',
    ],
    listTitle: 'Freudian interpretation',
    list: [
      ['Id', 'Raw impulses, power, control, escape, forbidden desire'],
      ['Superego', 'The Superego encompasses family, religious, academic, and social expectations'],
      ['Ego', 'Establishes a balance between desire and prohibition; sometimes does it symbolically or through bodily expression'],
    ],
    note: 'This project metaphorically employs the illness. It does not make a diagnosis of any actual persons nor is it telling people that all sickness is psychological.',
  },
  {
    nav: 'Game of silence',
    place: 'Bengal region',
    title: 'Game of Silence, Taboo and the Language of Desire',
    caption: 'Learning starts when the unseen experiences are put into a safe language and social environment.',
    alt: 'Hands opening a locked chest full of light',
    text: [
      'Society\'s “deviant fetish” can often be simply a normal human need which has been denied a healthy expression. Desires can become unspoken owing to fear of judgment, and then manifest themselves in symbols, performance or body complaints.',
      'The more the desire is repressed, the more indirect or unusual it may manifest. Healing means allowing people to share their experience without shame, fear and judgement.',
      'This isn\'t silence that\'s empty. It can have symbolic symptoms, performances and hidden forms of communication.',
    ],
  },
  {
    nav: 'Silent language',
    place: 'Bangladesh',
    title: 'The Silent Language of the Soul',
    caption: 'The project asks viewers to hear the "silent language" under what they see.',
    alt: 'A face breathing out golden light beside an open chest and a key',
    text: [
      'There is no barrenness in the silence of human experience. It is packed with symbolizing signs, social enactments and bodily displays which can convey meanings that are not explicitly representable.',
      'The first step to understanding human behavior is to see beyond the action itself, the jinn and the tears, or the fever, to the social pressures that made it so hard for him or her to express their feeling. The project helps the viewer to be more empathetic in the understanding of silence, desire, and distress.',
      'Many of the symptoms that are visible, there is a hidden wanting, a need to be recognized, safe, and to speak.',
    ],
  },
];

// Side-by-side view of the three case studies, condensed from the text above.
export const comparison = {
  columns: ['Jinn possession', 'Academic failure', 'Hidden abscess'],
  rows: [
    ['What stays unsaid', 'Desire to marry or for emotional fulfillment', 'Exhaustion, lack of motivation, or relief at failing', 'A deeper emotional conflict'],
    ['Pressure', 'Family judgment and social expectations', 'High performance is required for validation', 'Social norms'],
    ['Visible symbol', 'Possession by a jinn', 'Public crying', 'Fever'],
    ['What it makes possible', 'Marriage without personal responsibility', 'Avoiding criticism, receiving care', 'Ceasing to conform'],
  ],
};
