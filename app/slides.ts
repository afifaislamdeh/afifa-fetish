// Text is copied verbatim from the author's PDF and revision document (typos included).
export type Slide = {
  nav: string;
  place: string;
  title: string;
  caption: string;
  alt: string;
  text?: string[];
  sections?: Section[];
};

export type Section = {
  heading?: string;
  text?: string[];
  list?: string[][]; // [term, definition]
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
    sections: [
      {
        text: [
          "In such cases, one of the persons suffers or practices “jinn possession” to enable a desired marriage to take place. There are strong judgments placed by family and society on the desire for marriage, emotional fulfillment or a sexual relationship.",
          "The use of the term “jinn” can be used to avoid taking any responsibility or blame. In society, often times you see criticism against the cause of the supernatural instead of the desire of the person. This makes it easier to talk about the desired marriage, and for the person not to be visibly embarrassed about it.",
        ],
      },
      {
        heading: "Context",
        text: [
          "The one above is most clearly understood in a real-life context. This is an informal discussion with friends while at university. One young woman (who is also anonymous) tells us in private just what she's been wanting to say, but never quite dared: She wants to marry.",
          "What is striking is the wish and its very first manifestation. Even before anyone complains, it manifests in the person's behaviour which is interpreted by others as jinn possession. An account that is second-hand and unverified, this project does not pretend to know her inner state. It takes the story as a glimpse into the socialization of a stigmatized desire into an \"acceptable\" language.",
        ],
      },
      {
        heading: "Scenario",
        text: [
          "A female youth who wants to marry but is unable to express her desire openly. Her family isn't ready for her marriage and a direct conversation, may result in judgment or conflict. She hatches a plan to keep her wish to herself and practices it in her everyday life and in her private lessons.",
          "In one lesson she gets in the mood with a trusted adult as though a jinn is attached to her. The adult does not argue with the behavior or blame her. Instead, the adult asks gently whether she wants to get married.",
          "The question affects the way in which the wish can be uttered. Her desire doesn't have to be stated, as it is stated for her. The jinn gets some of the blame, and a discussion of marriage starts off without the direct shame. This project does not consider real or performed possession. It is a cultural language in which an unspoken desire becomes manifest.",
        ],
        note: "This scenario is anonymized and is an informal account. Details are generalized, and it is used as a cultural illustration, not as a diagnosis of any individual.",
      },
      {
        heading: "Analysis",
        list: [
          ["Too strong a desire", "Marriage or emotional satisfaction."],
          ["Social pressure", "The assessment of the family and expectations of the society"],
          ["Supplement", "Jinn possession"],
          ["Social outcome", "The desire is expressed by someone else and the question of marriage isn't personal blame but can be discussed."],
        ],
      },
    ],
  },
  {
    nav: 'Academic failure',
    place: 'Natore',
    title: 'Case Study 2: Academic Failure, Crying and Hidden Pleasure',
    caption: 'Crying can outwardly show disappointment and at the same time be a sign of a deeper emotional reaction to educational pressure.',
    alt: 'A marked exam paper under a spotlight with falling tears',
    sections: [
      {
        text: [
          "For example, a student may be very upset if he/she does not do as well on an exam as he/she had expected to. Crying is usually a sign of concern, disappointment and commitment to success in university in public.",
          "However, there is often a subtextual struggle that goes on in the background. Student is under pressure to perform well, bored with the class, desires to be let down, desires sympathy and attention following a failure. So crying is a sort of social armor to say to the others: “I'm busy studying don't worry about me.”",
        ],
      },
      {
        heading: "Context",
        text: [
          "The above idea can be best understood in a typical University environment. This scenario is based on an informal classmate observation. Students have just taken an exam they did not find easy and they go to the corridor to compare their answers. There is a lot of noise in the room, and everyone is nervous.",
          "At this very moment, one student (who is not named) starts crying. The observation is unstructured and unconfirmed. This project is not a claim to the knowledge of the student's inner feelings. It investigates the interpretation of tears by others and the way that tears are a socially recognized signal.",
        ],
      },
      {
        heading: "Scenario",
        text: [
          "A university student is given an exam paper and is quietly sitting and crying after taking the exam. The crying is not loud, some classmates can hear the children's crying. One person says \"he's getting water\" another says \"that paper was difficult\" and a third says that \"people get difficult sometimes. Student nods, little words spoken.",
          "The tears have multiple layers of meaning. They are frustrated and demonstrate the student's concern for the outcome. They also conceal what they cannot easily communicate: fatigue, strain from family and/or teacher, uncertainty about the subject and/or desire for rest from expectations. The student doesn't need to explain any of this as crying is a normal means of expressing distress.",
          "The group's reaction to the message is the tears in action. Comfort replaces criticism. The student is cared for and the need to explain, or perform, abates for a few moments. No one asks what lies underneath and the student does not give it.",
          "The project should NOT attempt to know what the student feels. It reads as an instance of a complex and unnamed but recognized and responded to with sympathy.",
        ],
        note: "This scenario has been anonymised and is informal observation. Details are abstracted and used as an illustration of the culture, not as an expression of the feelings or motives of any given individual.",
      },
      {
        heading: "Analysis",
        list: [
          ["Social expectation", "If they aren't performing well in school they won't be validated socially"],
          ["Conflict", "The student may feel exhausted, unmotivated or feel a sense of relief from failure."],
          ["Public crying", "Often helps the student avoid criticism"],
          ["", "Vulnerability & failure elicit emotional response (symbolic reaction) that stimulates care and attention."],
        ],
      },
    ],
  },
  {
    nav: 'Hidden abscess',
    place: 'Natore',
    title: 'Case Study 3: The Hidden Abscess and Somatic Symbolism',
    caption: 'The fever can manifest as a physical sign, and the hidden abscess is an unspoken emotional struggle.',
    alt: 'A glowing human figure with a red spot on the chest beside a thermometer',
    sections: [
      {
        text: [
          "In this situation, one of the visible symptoms may allow one to withdraw from society's expectations. The emotional fight is kept within and the fever is made an acceptable outer shell.",
          "Poisonous sore/abscess in the hand is known as “বিষফোড়া” in Bengali. It is a metaphor for “subtle conflict” which emerges on the surface. There's a fever, but no one mentions that there could be a possible emotional reason.",
        ],
      },
      {
        heading: "Context",
        text: [
          "The concept above comes into view best in a common urban context. The following account is from an informal observation in a big city. A young person, who, for confidentiality reasons, has been anonymized, carries a heavy burden of family and study; he or she carries them quietly.",
          "This account is informal and unverified and this project does not assert any knowledge of this person's inner state. It also doesn't imply an \"imagined\" or \"all in your head\" disease. A fever is a true physical phenomenon and here, so are its causes. The project moves to a smaller question: how is an illness understood in a community and how can that understanding also have an unsaid undertone?",
        ],
      },
      {
        heading: "Scenario",
        text: [
          "A young person lives in an anonymous way in a big city. Study requires long hours, whereas Family expects good results. The person feels overwhelmed, but will not say so because to openly refuse a duty seems to imply that he is lazy and untrustworthy.",
          "There is also a fever. The household is responsive: There is a response with medicine, there is a response with light food, the asking is interrupted. The person rests. No one questions the responsibility as a fever is accepted as a reason.",
          "The heat does the work of a sentence that nobody says in his or her actual head: \"I can't carry this right now. It sounds like a sickness, not a refusal, so no-one feels blamed. As the fever clears away, the hidden pressure doesn't get louder, either, as in the metaphor “বিষফোড়া,” the hidden thing becomes more intense only when the fever has gone away.",
          "This project does not presume that the fever is a result of feelings. It sees this episode as a cultural pattern or practice that when it appears also provides a socially safe means of stopping when stressed.",
        ],
        note: "The person in this scenario is anonymous. This is a generalisation to protect privacy of an informal report from an urban location. It is not used as a medical or psychological diagnosis of a person, but as a cultural symbol.",
      },
      {
        heading: "Analysis",
        list: [
          ["Hidden strain", "\"The burden of expectations that are difficult and uncomfortable to admit openly, both academic and family."],
          ["Social pressure", "if you decline a task you will be perceived as being lazy or disrespectful"],
          ["Symbolic form", "A fever, a metaphor in the form of the “বিষফোড়া”"],
          ["Social outcome", "The household behaves responsibly and demands are not continued but blame is not placed."],
        ],
      },
    ],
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
    ['What stays unsaid', 'The wish to marry', 'Fatigue, uncertainty, a desire for rest', 'Academic and family strain'],
    ['Pressure', 'Family assessment and social expectations', 'Performing well is needed for validation', 'Declining a task looks lazy or disrespectful'],
    ['Visible symbol', 'Jinn possession', 'Public crying', 'A fever'],
    ['What it makes possible', 'Marriage can be discussed without personal blame', 'Comfort replaces criticism', 'Demands stop and no blame is placed'],
  ],
};

export const discussion = {
  title: 'Discussion: A Freudian Reading Across Three Scenarios',
  caption: "Freud's three aspects of the mind as a lens, rather than a diagnosis.",
  layers: [
    ['Superego', 'Rules & Morality'],
    ['Ego', 'Balance & Compromise'],
    ['Id', 'Desires & Instincts'],
  ],
  summary: [
    "Freud's id, ego and superego offer one way to read the three scenarios together. In each, a wish meets a rule, stays unspoken, takes symbolic form, and returns in a way society can recognize.",
    'This is an interpretive lens from the humanities. It does not diagnose anyone or prove why any event happened.',
  ],
  intro: "One interpretation of the three scenarios is provided by Freud's id, ego and superego. In each, a desire is met by a rule, which is unspoken, symbolized and comes back in a way that is acknowledged by society. This is a humanities' interpretive lens. It does not make any diagnosis, do not establish the cause of any event.",
  cases: [
    { heading: 'Case 1: Jinn possession', list: [['Id', 'Marriage, emotional fulfillment'], ['Superego', 'Family judgment, social expectations'], ['Ego', 'Possession behavior that speaks the wish.']] },
    { heading: 'Case 2: Crying after failure', list: [['Id', 'Relief, rest, attention'], ['Superego', 'Pressure to succeed academically'], ['Ego', 'Tears that show distress and invite care']] },
    { heading: 'Case 3: Fever and “বিষফোড়া”', list: [['Id', 'Escape, control, freedom'], ['Superego', 'Family, religious and academic duties'], ['Ego', 'A bodily symptom that justifies stepping back']] },
  ],
};
