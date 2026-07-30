// Cilantro — question topic metadata: hashtags + associated gardens, keyed by exact text.
// Drafted by AI on Jul 14, 2026; shown in the fine print panel. Pending Joey's review.

// Batch bake Jul 15, 2026: entries below the "Baked from batch run" marker were added by scripts/bake-fine-print.mjs.
// Garden bake Jul 19, 2026: entries below the "Garden AI drafts baked" marker were added by scripts/bake-garden-questions.mjs.
// Garden bake Jul 29, 2026: entries below the "Pitch-garden banks baked" marker were added by scripts/integrate-pitch-gardens.mjs.
export const questionMeta = {
  'Did you feel at peace today?':
    { tags: ['peace', 'emotions', 'mindfulness'], gardens: ['still'] },
  'Are you proud of who you\'re becoming?':
    { tags: ['self-growth', 'identity', 'pride'], gardens: ['mirrors'] },
  'Did you listen to your intuition recently?':
    { tags: ['intuition', 'decision-making', 'self-trust'], gardens: [] },
  'Is there something you need to forgive yourself for?':
    { tags: ['forgiveness', 'self-compassion', 'guilt'], gardens: ['shadows'] },
  'Are you being honest with yourself?':
    { tags: ['honesty', 'self-awareness', 'truth'], gardens: ['mirrors', 'shadows'] },
  'Did you make time for silence today?':
    { tags: ['silence', 'solitude', 'mindfulness'], gardens: ['still'] },
  'Are you holding onto something you should let go?':
    { tags: ['letting-go', 'attachment', 'release'], gardens: ['shadows'] },
  'Did you feel grateful for something small?':
    { tags: ['gratitude', 'small-joys', 'appreciation'], gardens: [] },
  'Are you where you thought you\'d be at this point in life?':
    { tags: ['expectations', 'life-path', 'perspective'], gardens: ['crossroads'] },
  'Did you choose kindness over being right?':
    { tags: ['kindness', 'ego', 'relationships'], gardens: [] },
  'Is your heart lighter than it was yesterday?':
    { tags: ['emotions', 'healing', 'mood'], gardens: [] },
  'Did you do something that scared you?':
    { tags: ['fear', 'courage', 'risk'], gardens: [] },
  'Have you been avoiding a truth about yourself?':
    { tags: ['truth', 'denial', 'self-awareness'], gardens: ['shadows', 'mirrors'] },
  'Did you spend time with your thoughts today?':
    { tags: ['solitude', 'reflection', 'inner-life'], gardens: ['still'] },
  'Are you living with intention?':
    { tags: ['intention', 'purpose', 'mindfulness'], gardens: ['compass'] },
  'Have you outgrown a version of yourself recently?':
    { tags: ['growth', 'change', 'identity'], gardens: ['mirrors'] },
  'Did you notice something beautiful that others missed?':
    { tags: ['beauty', 'attention', 'noticing'], gardens: [] },
  'Are you carrying a burden that isn\'t yours to carry?':
    { tags: ['boundaries', 'burden', 'responsibility'], gardens: ['shadows'] },
  'Did you honor a boundary today?':
    { tags: ['boundaries', 'self-respect'], gardens: [] },
  'Have you been gentle with yourself lately?':
    { tags: ['self-compassion', 'gentleness', 'kindness'], gardens: [] },
  'Is there a wound you keep reopening?':
    { tags: ['wounds', 'pain', 'healing'], gardens: ['shadows'] },
  'Did you feel truly seen by someone today?':
    { tags: ['connection', 'being-seen', 'relationships'], gardens: [] },
  'Are you becoming more yourself or less?':
    { tags: ['identity', 'authenticity', 'change'], gardens: ['mirrors'] },
  'Have you sat with an uncomfortable emotion recently?':
    { tags: ['discomfort', 'emotions', 'resilience'], gardens: [] },
  'Did you give yourself permission to feel today?':
    { tags: ['permission', 'emotions', 'self-acceptance'], gardens: [] },
  'Did you laugh out loud today?':
    { tags: ['laughter', 'humor', 'joy'], gardens: [] },
  'Have you danced when nobody was watching?':
    { tags: ['dancing', 'spontaneity', 'play'], gardens: [] },
  'Did you eat something delicious?':
    { tags: ['food', 'pleasure', 'everyday-life'], gardens: [] },
  'Have you taken a really good nap recently?':
    { tags: ['rest', 'sleep', 'comfort'], gardens: [] },
  'Did you sing in the shower?':
    { tags: ['singing', 'playfulness', 'music'], gardens: [] },
  'Have you worn your favorite outfit this week?':
    { tags: ['style', 'self-expression', 'joy'], gardens: [] },
  'Did you pet a dog or cat today?':
    { tags: ['pets', 'animals', 'warmth'], gardens: [] },
  'Have you watched the clouds go by?':
    { tags: ['nature', 'daydreaming', 'peace'], gardens: ['still'] },
  'Did you treat yourself to something nice?':
    { tags: ['self-care', 'indulgence', 'treats'], gardens: [] },
  'Have you stayed in pajamas all day (unapologetically)?':
    { tags: ['rest', 'carefree', 'comfort'], gardens: [] },
  'Did you take a photo of something beautiful?':
    { tags: ['photography', 'beauty', 'noticing'], gardens: [] },
  'Have you had breakfast for dinner?':
    { tags: ['food', 'playfulness', 'routine-breaking'], gardens: [] },
  'Did you try a new food recently?':
    { tags: ['food', 'curiosity', 'novelty'], gardens: [] },
  'Have you done something silly today?':
    { tags: ['silliness', 'playfulness', 'fun'], gardens: [] },
  'Did you say something that made yourself laugh?':
    { tags: ['humor', 'laughter', 'self-amusement'], gardens: [] },
  'Have you splashed in a puddle as an adult?':
    { tags: ['whimsy', 'play', 'childlike-joy'], gardens: [] },
  'Did you make a wish on something today?':
    { tags: ['wishes', 'whimsy', 'hope'], gardens: [] },
  'Have you worn mismatched socks on purpose?':
    { tags: ['silliness', 'fashion', 'fun'], gardens: [] },
  'Did you doodle or draw something just for fun?':
    { tags: ['drawing', 'creativity', 'play'], gardens: [] },
  'Have you had an entire conversation with a pet?':
    { tags: ['pets', 'playfulness', 'solitude'], gardens: [] },
  'Did you eat dessert first?':
    { tags: ['food', 'spontaneity', 'indulgence'], gardens: [] },
  'Have you made a blanket fort as an adult?':
    { tags: ['whimsy', 'play', 'nostalgia'], gardens: [] },
  'Did you wave at a baby today?':
    { tags: ['kindness', 'strangers', 'warmth'], gardens: [] },
  'Have you used a silly voice for no reason?':
    { tags: ['silliness', 'play', 'humor'], gardens: [] },
  'Did you find money in an old pocket?':
    { tags: ['small-joys', 'luck', 'surprise'], gardens: [] },
  'Did you tell someone you appreciate them?':
    { tags: ['appreciation', 'gratitude', 'relationships'], gardens: [] },
  'Have you called a friend just to chat?':
    { tags: ['friendship', 'connection', 'communication'], gardens: [] },
  'Did you make someone smile today?':
    { tags: ['kindness', 'relationships', 'warmth'], gardens: [] },
  'Have you hugged someone you love?':
    { tags: ['love', 'affection', 'touch'], gardens: ['embers'] },
  'Did you really listen when someone talked to you?':
    { tags: ['listening', 'attention', 'relationships'], gardens: [] },
  'Have you reconnected with an old friend?':
    { tags: ['friendship', 'reconnection', 'nostalgia'], gardens: [] },
  'Did you ask someone how they\'re really doing?':
    { tags: ['empathy', 'care', 'relationships'], gardens: [] },
  'Have you shared a meal with someone?':
    { tags: ['food', 'connection', 'togetherness'], gardens: [] },
  'Did you compliment a stranger?':
    { tags: ['kindness', 'strangers', 'generosity'], gardens: [] },
  'Have you sent a thinking-of-you text?':
    { tags: ['friendship', 'communication', 'thoughtfulness'], gardens: [] },
  'Did you forgive someone today?':
    { tags: ['forgiveness', 'relationships', 'letting-go'], gardens: [] },
  'Have you made plans to see someone you miss?':
    { tags: ['connection', 'longing', 'relationships'], gardens: [] },
  'Did you let someone help you today?':
    { tags: ['vulnerability', 'asking-for-help', 'trust'], gardens: [] },
  'Have you told someone they inspire you?':
    { tags: ['appreciation', 'inspiration', 'relationships'], gardens: [] },
  'Did you hold space for someone\'s feelings?':
    { tags: ['empathy', 'listening', 'support'], gardens: [] },
  'Have you said sorry when you were wrong?':
    { tags: ['apology', 'accountability', 'honesty'], gardens: ['mirrors'] },
  'Did you celebrate someone else\'s win today?':
    { tags: ['celebration', 'support', 'generosity'], gardens: [] },
  'Have you had a deep conversation recently?':
    { tags: ['vulnerability', 'conversation', 'depth'], gardens: [] },
  'Did you introduce two people who should know each other?':
    { tags: ['generosity', 'networking', 'relationships'], gardens: [] },
  'Have you checked in on someone who went quiet?':
    { tags: ['empathy', 'care', 'friendship'], gardens: [] },
  'Did you let someone go first today?':
    { tags: ['kindness', 'patience', 'everyday-life'], gardens: [] },
  'Have you thanked someone who\'s always there?':
    { tags: ['gratitude', 'appreciation', 'relationships'], gardens: [] },
  'Did you share something vulnerable with someone?':
    { tags: ['vulnerability', 'trust', 'openness'], gardens: [] },
  'Have you laughed with someone until it hurt?':
    { tags: ['laughter', 'friendship', 'joy'], gardens: [] },
  'Did you put your phone away during a conversation?':
    { tags: ['presence', 'attention', 'technology'], gardens: [] },
  'Have you watched a movie that made you cry?':
    { tags: ['movies', 'emotions', 'storytelling'], gardens: [] },
  'Do you know all the words to a Taylor Swift song?':
    { tags: ['music', 'fandom', 'pop-culture'], gardens: [] },
  'Have you binged an entire series in one sitting?':
    { tags: ['tv', 'binge-watching', 'entertainment'], gardens: [] },
  'Did you get emotionally attached to a fictional character?':
    { tags: ['fiction', 'emotions', 'storytelling'], gardens: [] },
  'Have you ever dressed up for a movie premiere?':
    { tags: ['movies', 'fandom', 'costume'], gardens: [] },
  'Do you have a celebrity crush?':
    { tags: ['celebrities', 'pop-culture', 'attraction'], gardens: [] },
  'Have you cried during an animated movie?':
    { tags: ['movies', 'emotions', 'animation'], gardens: [] },
  'Did you rewatch a comfort show recently?':
    { tags: ['tv', 'comfort', 'nostalgia'], gardens: [] },
  'Have you listened to a song on repeat for hours?':
    { tags: ['music', 'obsession', 'mood'], gardens: [] },
  'Do you know more about a fictional universe than real history?':
    { tags: ['fiction', 'escapism', 'fandom'], gardens: [] },
  'Have you quoted a movie in a real conversation?':
    { tags: ['movies', 'humor', 'pop-culture'], gardens: [] },
  'Did you discover a new artist you love?':
    { tags: ['music', 'discovery', 'passion'], gardens: [] },
  'Have you had a song stuck in your head all day?':
    { tags: ['music', 'everyday-life', 'mind'], gardens: [] },
  'Did a TV show change your perspective on something?':
    { tags: ['tv', 'perspective', 'storytelling'], gardens: [] },
  'Have you stayed up too late finishing a book?':
    { tags: ['books', 'reading', 'passion'], gardens: [] },
  'Do you have a comfort movie you\'ve seen 10+ times?':
    { tags: ['movies', 'comfort', 'nostalgia'], gardens: [] },
  'Have you cried at a song in public?':
    { tags: ['music', 'emotions', 'vulnerability'], gardens: [] },
  'Did you learn something real from a fictional story?':
    { tags: ['fiction', 'learning', 'storytelling'], gardens: [] },
  'Have you recommended a show to everyone you know?':
    { tags: ['tv', 'enthusiasm', 'sharing'], gardens: [] },
  'Do you have a playlist for your current mood?':
    { tags: ['music', 'mood', 'self-expression'], gardens: [] },
  'Have you cosplayed or wanted to?':
    { tags: ['cosplay', 'fandom', 'costume'], gardens: [] },
  'Did a podcast make you rethink something?':
    { tags: ['podcasts', 'perspective', 'learning'], gardens: [] },
  'Have you felt understood by a song lyric?':
    { tags: ['music', 'emotions', 'connection'], gardens: [] },
  'Do you judge a person by their taste in music?':
    { tags: ['music', 'judgment', 'taste'], gardens: [] },
  'Have you written fan fiction or wanted to?':
    { tags: ['writing', 'fandom', 'creativity'], gardens: [] },
  'Can you name all the planets in order?':
    { tags: ['space', 'trivia', 'knowledge'], gardens: [] },
  'Do you know your blood type?':
    { tags: ['health', 'trivia', 'self-knowledge'], gardens: [] },
  'Have you ever seen a shooting star?':
    { tags: ['nature', 'wonder', 'sky'], gardens: [] },
  'Can you fold a paper crane?':
    { tags: ['origami', 'skill', 'craft'], gardens: [] },
  'Do you know how to read a map without GPS?':
    { tags: ['navigation', 'skill', 'resourcefulness'], gardens: [] },
  'Have you ever grown something from a seed?':
    { tags: ['gardening', 'patience', 'nature'], gardens: [] },
  'Can you name a constellation in the night sky?':
    { tags: ['astronomy', 'trivia', 'knowledge'], gardens: [] },
  'Do you remember your childhood phone number?':
    { tags: ['memory', 'childhood', 'nostalgia'], gardens: [] },
  'Have you ever been to a different continent?':
    { tags: ['travel', 'adventure', 'world'], gardens: [] },
  'Can you cook a meal without a recipe?':
    { tags: ['cooking', 'skill', 'resourcefulness'], gardens: [] },
  'Do you know the capital of Australia?':
    { tags: ['geography', 'trivia', 'knowledge'], gardens: [] },
  'Have you ever written a letter by hand?':
    { tags: ['writing', 'tradition', 'craft'], gardens: [] },
  'Can you name five countries that start with \'M\'?':
    { tags: ['geography', 'trivia', 'knowledge'], gardens: [] },
  'Do you know what your name means?':
    { tags: ['identity', 'names', 'self-knowledge'], gardens: [] },
  'Have you ever been awake for more than 24 hours?':
    { tags: ['endurance', 'sleep', 'grit'], gardens: [] },
  'Can you ride a bicycle with no hands?':
    { tags: ['skill', 'bicycling', 'balance'], gardens: [] },
  'Do you know how to change a tire?':
    { tags: ['practical-skills', 'cars', 'resourcefulness'], gardens: [] },
  'Have you ever seen the Northern Lights?':
    { tags: ['nature', 'wonder', 'travel'], gardens: [] },
  'Can you whistle a full melody?':
    { tags: ['music', 'skill', 'whistling'], gardens: [] },
  'Do you know how to swim?':
    { tags: ['swimming', 'skill', 'water'], gardens: [] },
  'Have you ever caught a fish?':
    { tags: ['fishing', 'outdoors', 'adventure'], gardens: [] },
  'Can you do mental math faster than your phone?':
    { tags: ['math', 'skill', 'technology'], gardens: [] },
  'Do you know your Wi-Fi password by heart?':
    { tags: ['memory', 'technology', 'everyday-life'], gardens: [] },
  'Have you ever built something with your hands?':
    { tags: ['craft', 'building', 'skill'], gardens: [] },
  'Can you type without looking at the keyboard?':
    { tags: ['typing', 'skill', 'technology'], gardens: [] },
  'Did you drink enough water today?':
    { tags: ['hydration', 'health', 'habits'], gardens: [] },
  'Have you stretched your body?':
    { tags: ['exercise', 'body', 'health'], gardens: [] },
  'Did you get some fresh air?':
    { tags: ['nature', 'outdoors', 'fresh-air'], gardens: [] },
  'Have you taken a deep breath on purpose?':
    { tags: ['breathing', 'mindfulness', 'calm'], gardens: ['still'] },
  'Did you put your phone down for an hour?':
    { tags: ['technology', 'balance', 'attention'], gardens: [] },
  'Have you done something just for yourself?':
    { tags: ['self-care', 'priorities', 'rest'], gardens: [] },
  'Did you go to bed at a reasonable time?':
    { tags: ['sleep', 'discipline', 'routine'], gardens: [] },
  'Have you moved your body today?':
    { tags: ['exercise', 'body', 'health'], gardens: [] },
  'Did you eat a vegetable?':
    { tags: ['food', 'nutrition', 'health'], gardens: [] },
  'Have you looked up from your screen at the sky?':
    { tags: ['nature', 'technology', 'attention'], gardens: [] },
  'Did you wake up feeling rested?':
    { tags: ['sleep', 'rest', 'energy'], gardens: [] },
  'Have you taken a walk outside today?':
    { tags: ['walking', 'nature', 'exercise'], gardens: [] },
  'Did you eat a home-cooked meal?':
    { tags: ['food', 'cooking', 'nourishment'], gardens: [] },
  'Have you said no to something that drains you?':
    { tags: ['boundaries', 'energy', 'self-protection'], gardens: [] },
  'Did you spend less than an hour on social media?':
    { tags: ['social-media', 'balance', 'technology'], gardens: [] },
  'Have you cleaned or organized a space today?':
    { tags: ['organization', 'home', 'discipline'], gardens: [] },
  'Did you take your medication or vitamins?':
    { tags: ['health', 'routine', 'self-care'], gardens: [] },
  'Have you listened to your body\'s signals?':
    { tags: ['body', 'mindfulness', 'health'], gardens: [] },
  'Did you do something that made you feel strong?':
    { tags: ['strength', 'confidence', 'body'], gardens: [] },
  'Have you journaled or reflected in writing?':
    { tags: ['journaling', 'reflection', 'writing'], gardens: ['mirrors'] },
  'Did you avoid comparing yourself to others today?':
    { tags: ['comparison', 'self-acceptance', 'honesty'], gardens: ['mirrors'] },
  'Have you created something today?':
    { tags: ['creativity', 'making', 'expression'], gardens: [] },
  'Did you rest without guilt?':
    { tags: ['rest', 'guilt', 'self-care'], gardens: ['still'] },
  'Have you spent time in nature this week?':
    { tags: ['nature', 'outdoors', 'wellbeing'], gardens: [] },
  'Did you set a healthy boundary today?':
    { tags: ['boundaries', 'self-respect', 'relationships'], gardens: [] },
  'Did you have a vivid dream last night?':
    { tags: ['dreams', 'sleep', 'imagination'], gardens: [] },
  'Have you written something creative recently?':
    { tags: ['writing', 'creativity', 'expression'], gardens: [] },
  'Did you make something with your hands today?':
    { tags: ['craft', 'making', 'creativity'], gardens: [] },
  'Have you had a new idea that excited you?':
    { tags: ['ideas', 'inspiration', 'excitement'], gardens: [] },
  'Did you daydream today?':
    { tags: ['daydreaming', 'imagination', 'mind-wandering'], gardens: [] },
  'Have you tried a new creative medium?':
    { tags: ['creativity', 'experimentation', 'art'], gardens: [] },
  'Did you take a photo that tells a story?':
    { tags: ['photography', 'storytelling', 'expression'], gardens: [] },
  'Have you been inspired by something unexpected?':
    { tags: ['inspiration', 'surprise', 'creativity'], gardens: [] },
  'Did you solve a problem in a creative way?':
    { tags: ['problem-solving', 'creativity', 'resourcefulness'], gardens: [] },
  'Have you shared your creative work with someone?':
    { tags: ['creativity', 'vulnerability', 'sharing'], gardens: [] },
  'Did you play music or make a sound today?':
    { tags: ['music', 'expression', 'creativity'], gardens: [] },
  'Have you reimagined something ordinary?':
    { tags: ['imagination', 'perspective', 'creativity'], gardens: [] },
  'Did you let yourself be a beginner at something?':
    { tags: ['beginner', 'humility', 'learning'], gardens: [] },
  'Have you written down a dream or idea?':
    { tags: ['dreams', 'ideas', 'writing'], gardens: [] },
  'Did you color, paint, or sketch today?':
    { tags: ['art', 'drawing', 'creativity'], gardens: [] },
  'Have you arranged something beautifully?':
    { tags: ['beauty', 'aesthetics', 'arrangement'], gardens: [] },
  'Did you make up a story or scenario?':
    { tags: ['storytelling', 'imagination', 'play'], gardens: [] },
  'Have you experimented in the kitchen?':
    { tags: ['cooking', 'experimentation', 'creativity'], gardens: [] },
  'Did you see art that moved you?':
    { tags: ['art', 'emotions', 'beauty'], gardens: [] },
  'Have you imagined your ideal day in detail?':
    { tags: ['daydreaming', 'imagination', 'desire'], gardens: ['compass'] },
  'Did you express yourself in a new way?':
    { tags: ['self-expression', 'creativity', 'growth'], gardens: [] },
  'Have you built or fixed something recently?':
    { tags: ['building', 'repair', 'craft'], gardens: [] },
  'Did you find beauty in something broken?':
    { tags: ['beauty', 'imperfection', 'perspective'], gardens: [] },
  'Have you thought about what you\'d create with unlimited time?':
    { tags: ['imagination', 'time', 'creativity'], gardens: ['compass'] },
  'Did creativity bring you joy today?':
    { tags: ['creativity', 'joy', 'expression'], gardens: [] },
  'Did you learn something new today?':
    { tags: ['learning', 'curiosity', 'growth'], gardens: [] },
  'Have you taken a step toward a goal this week?':
    { tags: ['goals', 'ambition', 'progress'], gardens: ['compass'] },
  'Did you step outside your comfort zone?':
    { tags: ['comfort-zone', 'courage', 'growth'], gardens: [] },
  'Have you asked for feedback recently?':
    { tags: ['feedback', 'growth', 'vulnerability'], gardens: [] },
  'Did you fail at something and try again?':
    { tags: ['failure', 'perseverance', 'grit'], gardens: [] },
  'Have you read something that challenged your thinking?':
    { tags: ['reading', 'perspective', 'learning'], gardens: [] },
  'Did you practice a skill you\'re developing?':
    { tags: ['practice', 'skill', 'discipline'], gardens: [] },
  'Have you invested in your future self?':
    { tags: ['future', 'ambition', 'investment'], gardens: ['compass'] },
  'Did you have a productive day?':
    { tags: ['productivity', 'discipline', 'work'], gardens: [] },
  'Have you mentored or taught someone?':
    { tags: ['mentorship', 'teaching', 'generosity'], gardens: [] },
  'Did you start something you\'ve been putting off?':
    { tags: ['procrastination', 'action', 'grit'], gardens: [] },
  'Have you celebrated a small win?':
    { tags: ['celebration', 'progress', 'gratitude'], gardens: [] },
  'Did you choose progress over perfection?':
    { tags: ['perfectionism', 'progress', 'growth'], gardens: [] },
  'Have you written down your goals?':
    { tags: ['goals', 'intention', 'planning'], gardens: ['compass'] },
  'Did you resist the urge to quit something hard?':
    { tags: ['persistence', 'perseverance', 'challenge'], gardens: [] },
  'Have you changed your mind about something important?':
    { tags: ['beliefs', 'open-mindedness', 'honesty'], gardens: ['mirrors'] },
  'Did you prioritize what matters over what\'s urgent?':
    { tags: ['priorities', 'time', 'focus'], gardens: [] },
  'Have you sought out a new perspective?':
    { tags: ['perspective', 'curiosity', 'growth'], gardens: [] },
  'Did you show up for yourself today?':
    { tags: ['self-discipline', 'commitment', 'self-respect'], gardens: [] },
  'Have you been patient with your own progress?':
    { tags: ['patience', 'progress', 'self-compassion'], gardens: [] },
  'Did you make a decision you\'d been avoiding?':
    { tags: ['decisions', 'avoidance', 'courage'], gardens: ['crossroads'] },
  'Have you thought about your purpose lately?':
    { tags: ['purpose', 'meaning', 'reflection'], gardens: ['compass', 'depths'] },
  'Did you do the hard thing instead of the easy thing?':
    { tags: ['discipline', 'grit', 'choices'], gardens: [] },
  'Have you acknowledged how far you\'ve come?':
    { tags: ['progress', 'gratitude', 'growth'], gardens: [] },
  'Did you invest time in something meaningful today?':
    { tags: ['meaning', 'purpose', 'time'], gardens: ['compass'] },
  'Are you running from something you should face?':
    { tags: ['avoidance', 'fear', 'self-confrontation'], gardens: [] },
  'One does not become enlightened by imagining figures of light, but by making the darkness conscious.':
    { tags: ['shadow-self', 'enlightenment', 'psychology'], gardens: [] },
  'Do you judge others for traits you see in yourself?':
    { tags: ['projection', 'judgment', 'self-awareness'], gardens: [] },
  'Have you been lying to yourself about something important?':
    { tags: ['self-deception', 'denial', 'truth'], gardens: [] },
  'Sit with the version of yourself you don\'t show anyone.':
    { tags: ['shadow-self', 'authenticity', 'privacy'], gardens: [] },
  'Are you the villain in someone else\'s story?':
    { tags: ['perspective', 'accountability', 'relationships'], gardens: [] },
  'Do you self-sabotage when things are going well?':
    { tags: ['self-sabotage', 'patterns', 'fear'], gardens: [] },
  'The wound is the place where the light enters you.':
    { tags: ['healing', 'pain', 'wounds'], gardens: [] },
  'Do you secretly enjoy other people\'s failures?':
    { tags: ['schadenfreude', 'envy', 'honesty'], gardens: [] },
  'Are you pretending to be someone you\'re not?':
    { tags: ['authenticity', 'identity', 'pretending'], gardens: [] },
  'Would you want to be friends with yourself?':
    { tags: ['self-reflection', 'friendship', 'identity'], gardens: [] },
  'Do people know the real you?':
    { tags: ['authenticity', 'identity', 'masks'], gardens: [] },
  'Look at yourself without any labels. Just you.':
    { tags: ['identity', 'labels', 'self-perception'], gardens: [] },
  'If you met yourself, would you trust you?':
    { tags: ['self-trust', 'integrity', 'reflection'], gardens: [] },
  'Are your values actually reflected in your actions?':
    { tags: ['values', 'integrity', 'alignment'], gardens: [] },
  'We don\'t see things as they are, we see them as we are.':
    { tags: ['perception', 'self-awareness', 'philosophy'], gardens: [] },
  'Are you the same person in private as in public?':
    { tags: ['integrity', 'authenticity', 'consistency'], gardens: [] },
  'Would your younger self be disappointed in you?':
    { tags: ['past-self', 'expectations', 'growth'], gardens: [] },
  'Are you kind when no one is watching?':
    { tags: ['integrity', 'kindness', 'character'], gardens: [] },
  'Do you take more than you give?':
    { tags: ['generosity', 'balance', 'relationships'], gardens: [] },
  'Is there a decision you\'ve been avoiding?':
    { tags: ['decisions', 'avoidance', 'choices'], gardens: [] },
  'Are you staying somewhere out of fear, not love?':
    { tags: ['fear', 'relationships', 'staying-vs-leaving'], gardens: [] },
  'In any moment of decision, the best thing you can do is the right thing. The worst thing you can do is nothing.':
    { tags: ['decision-making', 'action', 'courage'], gardens: [] },
  'Are you in the right career for your soul?':
    { tags: ['career', 'purpose', 'alignment'], gardens: ['compass'] },
  'Imagine standing at a fork in the road. One path is familiar. One is not.':
    { tags: ['choices', 'uncertainty', 'paths'], gardens: [] },
  'Are you choosing comfort over growth?':
    { tags: ['comfort-zone', 'growth', 'choices'], gardens: [] },
  'Would you make the same choices if you could start over?':
    { tags: ['regret', 'choices', 'reflection'], gardens: [] },
  'Are you waiting for permission to live your life?':
    { tags: ['permission', 'fear', 'autonomy'], gardens: [] },
  'Is fear making your decisions for you?':
    { tags: ['fear', 'decisions', 'control'], gardens: [] },
  'The only way to make sense out of change is to plunge into it, move with it, and join the dance.':
    { tags: ['change', 'acceptance', 'philosophy'], gardens: [] },
  'Have you forgiven your parents for their mistakes?':
    { tags: ['parents', 'forgiveness', 'family'], gardens: [] },
  'Are you repeating patterns from your childhood?':
    { tags: ['childhood', 'patterns', 'family'], gardens: [] },
  'Think of the place that first felt like home.':
    { tags: ['home', 'belonging', 'memory'], gardens: [] },
  'Are there family wounds you haven\'t healed?':
    { tags: ['family', 'healing', 'wounds'], gardens: [] },
  'The apple doesn\'t fall far from the tree, but it can roll.':
    { tags: ['family', 'inheritance', 'identity'], gardens: [] },
  'Have you become what your family expected?':
    { tags: ['family', 'expectations', 'identity'], gardens: [] },
  'Is there a conversation with family you need to have?':
    { tags: ['family', 'communication', 'courage'], gardens: [] },
  'Do you know where you come from?':
    { tags: ['origin', 'heritage', 'belonging'], gardens: [] },
  'Are you running toward something or away from your past?':
    { tags: ['past', 'motivation', 'self-awareness'], gardens: [] },
  'Have you made peace with your upbringing?':
    { tags: ['upbringing', 'acceptance', 'family'], gardens: [] },
  'Are you afraid of dying?':
    { tags: ['death', 'fear', 'mortality'], gardens: [] },
  'Do you know what you\'re living for?':
    { tags: ['purpose', 'meaning', 'existence'], gardens: ['compass'] },
  'The meaning of life is to find your gift. The purpose of life is to give it away.':
    { tags: ['meaning', 'purpose', 'gifts'], gardens: [] },
  'Have you accepted that you won\'t live forever?':
    { tags: ['mortality', 'acceptance', 'death'], gardens: [] },
  'Close your eyes. Imagine looking at Earth from space. You are here.':
    { tags: ['perspective', 'universe', 'wonder'], gardens: [] },
  'Do you believe you matter in the grand scheme?':
    { tags: ['meaning', 'existence', 'significance'], gardens: [] },
  'Have you found something worth suffering for?':
    { tags: ['purpose', 'sacrifice', 'meaning'], gardens: [] },
  'Are you running out of time for what matters most?':
    { tags: ['time', 'mortality', 'priorities'], gardens: [] },
  'We are not human beings having a spiritual experience. We are spiritual beings having a human experience.':
    { tags: ['spirituality', 'existence', 'philosophy'], gardens: [] },
  'Have you truly lived, or just existed?':
    { tags: ['existence', 'meaning', 'life'], gardens: [] },
  'Are you in love right now?':
    { tags: ['love', 'romance', 'emotions'], gardens: [] },
  'Have you lost someone you still think about?':
    { tags: ['loss', 'love', 'grief'], gardens: [] },
  'Remember the last time someone made your chest feel warm.':
    { tags: ['love', 'memory', 'affection'], gardens: [] },
  'Are you afraid of being truly known by someone?':
    { tags: ['intimacy', 'vulnerability', 'fear'], gardens: [] },
  'We accept the love we think we deserve.':
    { tags: ['self-worth', 'love', 'relationships'], gardens: [] },
  'Do you express love the way your people need it?':
    { tags: ['love-languages', 'empathy', 'relationships'], gardens: [] },
  'Are you holding onto a love that\'s already gone?':
    { tags: ['heartbreak', 'letting-go', 'love'], gardens: [] },
  'Have you let someone love you fully?':
    { tags: ['intimacy', 'vulnerability', 'love'], gardens: [] },
  'Do you believe you deserve the love you want?':
    { tags: ['self-worth', 'desire', 'love'], gardens: [] },
  'To love and be loved is to feel the sun from both sides.':
    { tags: ['love', 'reciprocity', 'connection'], gardens: [] },
  'Do you know what you\'d do if money didn\'t matter?':
    { tags: ['purpose', 'freedom', 'direction'], gardens: [] },
  'Are you building someone else\'s dream?':
    { tags: ['autonomy', 'purpose', 'career'], gardens: [] },
  'Your work is to discover your world and then with all your heart give yourself to it.':
    { tags: ['purpose', 'calling', 'philosophy'], gardens: [] },
  'Do you feel like you\'re on the right path?':
    { tags: ['path', 'direction', 'alignment'], gardens: [] },
  'Picture where you want to be in five years. Not what — where.':
    { tags: ['future', 'vision', 'direction'], gardens: [] },
  'Have you sacrificed passion for stability?':
    { tags: ['passion', 'stability', 'sacrifice'], gardens: ['crossroads'] },
  'Do you wake up excited about your life?':
    { tags: ['purpose', 'enthusiasm', 'life'], gardens: [] },
  'Are you living by someone else\'s definition of success?':
    { tags: ['success', 'autonomy', 'expectations'], gardens: [] },
  'Have you followed your curiosity to somewhere unexpected?':
    { tags: ['curiosity', 'exploration', 'direction'], gardens: [] },
  'Not all those who wander are lost.':
    { tags: ['wandering', 'exploration', 'direction'], gardens: [] },
  'Can you sit in silence without reaching for your phone?':
    { tags: ['silence', 'technology', 'attention'], gardens: [] },
  'Take three slow breaths before continuing.':
    { tags: ['breathing', 'calm', 'mindfulness'], gardens: [] },
  'Have you found a place where you feel completely calm?':
    { tags: ['calm', 'peace', 'place'], gardens: [] },
  'Are you comfortable being alone?':
    { tags: ['solitude', 'comfort', 'independence'], gardens: [] },
  'Almost everything will work again if you unplug it for a few minutes, including you.':
    { tags: ['rest', 'self-care', 'renewal'], gardens: [] },
  'Do you know what peace feels like in your body?':
    { tags: ['peace', 'body', 'mindfulness'], gardens: [] },
  'Are you always running from silence?':
    { tags: ['silence', 'avoidance', 'stillness'], gardens: [] },
  'Listen to the quietest sound you can hear right now.':
    { tags: ['listening', 'silence', 'presence'], gardens: [] },
  'Do you give yourself permission to do nothing?':
    { tags: ['rest', 'permission', 'productivity'], gardens: [] },
  'Is your inner voice kind or critical?':
    { tags: ['self-talk', 'inner-critic', 'honesty'], gardens: ['mirrors'] },
  // ── Baked from batch run (Jul 15, 2026) ──
  'Did you make something today, even something small?':
    { tags: ['creativity', 'making', 'daily'], gardens: [] },
  'Have you finished a creative project recently?':
    { tags: ['creativity', 'projects', 'completion'], gardens: [] },
  'Is there a half-finished project waiting patiently for you?':
    { tags: ['projects', 'creativity', 'craft'], gardens: [] },
  'Do you keep a notebook for stray ideas?':
    { tags: ['creativity', 'ideas', 'habits'], gardens: [] },
  'Has making something ever kept you up too late?':
    { tags: ['creation', 'flow', 'making'], gardens: [] },
  'Did you doodle in a margin this week?':
    { tags: ['playful', 'creativity', 'habits'], gardens: [] },
  'Do you think of yourself as a creative person?':
    { tags: ['creativity', 'identity', 'self-image'], gardens: [] },
  'Could you make a gift by hand this year?':
    { tags: ['gifts', 'handmade', 'craft'], gardens: [] },
  'Did you cook something today just because it sounded good?':
    { tags: ['cooking', 'experimentation', 'daily'], gardens: [] },
  'Could you cook a meal inspired by a memory?':
    { tags: ['experimentation', 'cooking', 'memory'], gardens: [] },
  'Is there a tool you genuinely love using?':
    { tags: ['craft', 'tools', 'creativity'], gardens: [] },
  'Did you rearrange a space to make it feel new?':
    { tags: ['creativity', 'home', 'space'], gardens: [] },
  'Is there something growing because you planted it?':
    { tags: ['nature', 'growth', 'wonder'], gardens: [] },
  'Would you say yes to a pottery class with a friend?':
    { tags: ['hobbies', 'openness', 'friendship'], gardens: [] },
  'Can you sew on a button?':
    { tags: ['craft', 'sewing', 'skills'], gardens: [] },
  'Did you hum or whistle a tune today?':
    { tags: ['music', 'joy', 'everyday'], gardens: [] },
  'Would you try writing a poem, even a silly one?':
    { tags: ['creativity', 'writing', 'expression'], gardens: [] },
  'Do you sing when no one is listening?':
    { tags: ['music', 'expression', 'solitude'], gardens: [] },
  'Could you make up a song on the spot?':
    { tags: ['playful', 'music', 'spontaneity'], gardens: [] },
  'Did you build something this week, even something tiny?':
    { tags: ['creativity', 'making', 'weekly'], gardens: [] },
  'Is there an instrument you dream of learning?':
    { tags: ['music', 'dreams', 'learning'], gardens: [] },
  'Did you move to music today, even a little?':
    { tags: ['music', 'movement', 'joy'], gardens: [] },
  'Do you remember your dreams most mornings?':
    { tags: ['dreams', 'sleep', 'memory'], gardens: [] },
  'Do you ever fly in your dreams?':
    { tags: ['dreams', 'imagination', 'sleep'], gardens: [] },
  'Has a dream ever helped you solve a problem?':
    { tags: ['dreams', 'creativity', 'problem-solving'], gardens: [] },
  'Would you keep a dream journal?':
    { tags: ['dreams', 'journaling', 'habits'], gardens: [] },
  'Do you have a recurring dream?':
    { tags: ['dreams', 'sleep', 'reflection'], gardens: [] },
  'Has a dream ever felt more real than waking life?':
    { tags: ['dreams', 'perception', 'memory'], gardens: [] },
  'Would you want to know what your dreams mean?':
    { tags: ['dreams', 'curiosity', 'self-knowledge'], gardens: [] },
  'Has an idea ever arrived while you slept?':
    { tags: ['ideas', 'sleep', 'inspiration'], gardens: [] },
  'Did you drift into a daydream during something boring today?':
    { tags: ['imagination', 'daydreaming', 'mind-wandering'], gardens: [] },
  'Can you picture your childhood bedroom in detail?':
    { tags: ['memory', 'imagination', 'childhood'], gardens: [] },
  'Do you invent little backstories for strangers?':
    { tags: ['imagination', 'people-watching', 'storytelling'], gardens: [] },
  'Can you imagine your life ten years from now?':
    { tags: ['dreams', 'future', 'imagination'], gardens: [] },
  'Did you see a shape in the clouds recently?':
    { tags: ['wonder', 'clouds', 'noticing'], gardens: [] },
  'Could you dream up a world that doesn\'t exist?':
    { tags: ['imagination', 'creativity', 'play'], gardens: [] },
  'Would you visit a world you invented?':
    { tags: ['imagination', 'creativity', 'worldbuilding'], gardens: [] },
  'Were you a playing-pretend kind of kid?':
    { tags: ['childhood', 'imagination', 'play'], gardens: [] },
  'Can you still play pretend?':
    { tags: ['imagination', 'play', 'childhood'], gardens: [] },
  'Do you rehearse imaginary conversations?':
    { tags: ['imagination', 'inner-life', 'thought'], gardens: [] },
  'Can you picture your perfect home down to the doorknobs?':
    { tags: ['imagination', 'home', 'dreams'], gardens: [] },
  'Is there a fictional place you wish were real?':
    { tags: ['imagination', 'fiction', 'daydreaming'], gardens: [] },
  'Did something ordinary spark an idea today?':
    { tags: ['inspiration', 'creativity', 'daily'], gardens: [] },
  'Has a stranger\'s work ever inspired you?':
    { tags: ['inspiration', 'creativity', 'art'], gardens: [] },
  'Do you collect things that inspire you?':
    { tags: ['inspiration', 'creativity', 'habits'], gardens: [] },
  'Has a walk ever untangled a creative knot for you?':
    { tags: ['inspiration', 'creativity', 'movement'], gardens: [] },
  'Have you felt the pull to make something this week?':
    { tags: ['creativity', 'making', 'inspiration'], gardens: [] },
  'Does music ever make you want to create?':
    { tags: ['inspiration', 'music', 'creativity'], gardens: [] },
  'Is your camera roll full of little sparks of inspiration?':
    { tags: ['photography', 'inspiration', 'creativity'], gardens: [] },
  'Did nature hand you an idea recently?':
    { tags: ['nature', 'inspiration', 'ideas'], gardens: [] },
  'Do your best ideas arrive in the shower?':
    { tags: ['creativity', 'ideas', 'play'], gardens: [] },
  'When an idea arrives, do you chase it right away?':
    { tags: ['creativity', 'ideas', 'action'], gardens: [] },
  'Have you ever abandoned a project you loved?':
    { tags: ['creativity', 'letting-go', 'projects'], gardens: [] },
  'Does a blank page excite you?':
    { tags: ['creativity', 'writing', 'beginnings'], gardens: [] },
  'Did you ever start something you feared wouldn\'t be good?':
    { tags: ['creativity', 'fear', 'beginnings'], gardens: [] },
  'Do you compare your work to others\' more than you\'d like?':
    { tags: ['creativity', 'comparison', 'humility'], gardens: [] },
  'Is there something you made that no one has ever seen?':
    { tags: ['creativity', 'vulnerability', 'private-work'], gardens: [] },
  'Is there a creative dream you\'ve never said out loud?':
    { tags: ['dreams', 'creativity', 'self-expression'], gardens: [] },
  'Has fear ever stopped you from sharing something?':
    { tags: ['fear', 'creativity', 'self-expression'], gardens: [] },
  'Have you forgiven yourself for the projects you let go?':
    { tags: ['creativity', 'self-forgiveness', 'unfinished-work'], gardens: [] },
  'Do you let yourself write bad first drafts?':
    { tags: ['permission', 'writing', 'process'], gardens: [] },
  'Did you ever delete something before anyone could see it?':
    { tags: ['creativity', 'vulnerability', 'self-doubt'], gardens: [] },
  'Would you keep creating even if no one ever saw it?':
    { tags: ['creation', 'motivation', 'self-expression'], gardens: [] },
  'Did you work through a creative block recently?':
    { tags: ['creativity', 'persistence', 'self-growth'], gardens: [] },
  'Have you grieved a creative season that ended?':
    { tags: ['creativity', 'grief', 'change'], gardens: [] },
  'Is perfectionism quieting something you want to make?':
    { tags: ['perfectionism', 'creativity', 'fear'], gardens: [] },
  'Have you ever felt like an impostor while creating?':
    { tags: ['creativity', 'self-doubt', 'humility'], gardens: [] },
  'Can you enjoy making something you\'re not good at yet?':
    { tags: ['creativity', 'humility', 'learning'], gardens: [] },
  'Did you give yourself permission to play today?':
    { tags: ['play', 'creativity', 'permission'], gardens: [] },
  'Would you return to a project you once abandoned?':
    { tags: ['projects', 'creativity', 'persistence'], gardens: [] },
  'Have you let someone watch you work?':
    { tags: ['creativity', 'vulnerability', 'sharing'], gardens: [] },
  'Has sharing your work ever started a friendship?':
    { tags: ['creativity', 'friendship', 'sharing'], gardens: [] },
  'Would you read your writing aloud to a room?':
    { tags: ['writing', 'vulnerability', 'sharing'], gardens: [] },
  'Can you ask for honest feedback on your work?':
    { tags: ['feedback', 'creativity', 'vulnerability'], gardens: [] },
  'Is praise for your work hard to accept?':
    { tags: ['praise', 'self-worth', 'humility'], gardens: [] },
  'Did you cheer on someone else\'s creation lately?':
    { tags: ['creativity', 'support', 'community'], gardens: [] },
  'Would you share something you made online today?':
    { tags: ['creativity', 'vulnerability', 'sharing'], gardens: [] },
  'Have you taught someone how to make something?':
    { tags: ['teaching', 'craft', 'skills'], gardens: [] },
  'Would you collaborate on something creative?':
    { tags: ['collaboration', 'creativity', 'openness'], gardens: [] },
  'Is there someone who believes in your creative side?':
    { tags: ['creativity', 'support', 'relationships'], gardens: [] },
  'Did you stop to watch a sunset recently?':
    { tags: ['nature', 'beauty', 'mindfulness'], gardens: [] },
  'Was the light lovely somewhere today?':
    { tags: ['beauty', 'noticing', 'light'], gardens: [] },
  'Did a color catch your eye today?':
    { tags: ['color', 'beauty', 'attention'], gardens: [] },
  'Has the light ever made you reach for your camera?':
    { tags: ['photography', 'beauty', 'noticing'], gardens: [] },
  'Do you notice small beauty that others walk past?':
    { tags: ['wonder', 'attention', 'creativity'], gardens: [] },
  'Did a piece of music give you chills recently?':
    { tags: ['music', 'emotions', 'resonance'], gardens: [] },
  'Has something beautiful ever moved you to tears?':
    { tags: ['beauty', 'emotion', 'resonance'], gardens: [] },
  'Is there beauty hiding along your daily route?':
    { tags: ['beauty', 'attention', 'everyday'], gardens: [] },
  'Did you pick up a pretty leaf or stone recently?':
    { tags: ['wonder', 'nature', 'noticing'], gardens: [] },
  'Did you slow down just to look at something today?':
    { tags: ['beauty', 'attention', 'presence'], gardens: [] },
  'Do handwritten letters feel beautiful to you?':
    { tags: ['beauty', 'writing', 'aesthetics'], gardens: [] },
  'Did a scent stop you in your tracks today?':
    { tags: ['senses', 'wonder', 'present-moment'], gardens: [] },
  'Can something unfinished still be beautiful to you?':
    { tags: ['beauty', 'creativity', 'perspective'], gardens: [] },
  'Do you have strong opinions about fonts?':
    { tags: ['taste', 'design', 'aesthetics'], gardens: [] },
  'Are your creative tastes still changing?':
    { tags: ['creativity', 'taste', 'self-growth'], gardens: [] },
  'Can you tell when something was made with care?':
    { tags: ['taste', 'craft', 'perception'], gardens: [] },
  'Do you trust your own taste?':
    { tags: ['taste', 'confidence', 'creativity'], gardens: [] },
  'Have you ever loved something everyone else overlooked?':
    { tags: ['resonance', 'taste', 'appreciation'], gardens: [] },
  'Is your home starting to look like you?':
    { tags: ['home', 'self-expression', 'identity'], gardens: [] },
  'Did you dress with intention today?':
    { tags: ['style', 'self-expression', 'daily-life'], gardens: [] },
  'Is there an artist whose work feels like home?':
    { tags: ['art', 'resonance', 'belonging'], gardens: [] },
  'Did you catch an idea before it slipped away today?':
    { tags: ['ideas', 'creativity', 'attention'], gardens: [] },
  'Is there an idea you\'ve carried for years?':
    { tags: ['imagination', 'ideas', 'creativity'], gardens: [] },
  'Do ideas find you at inconvenient times?':
    { tags: ['ideas', 'creativity', 'timing'], gardens: [] },
  'Have you told anyone about your latest idea?':
    { tags: ['creativity', 'sharing', 'vulnerability'], gardens: [] },
  'Is there an idea you\'re quietly nurturing right now?':
    { tags: ['creativity', 'ideas', 'inspiration'], gardens: [] },
  'Did two unrelated thoughts combine into something new today?':
    { tags: ['curiosity', 'creativity', 'ideas'], gardens: [] },
  'Would you act on a midnight idea?':
    { tags: ['creativity', 'impulse', 'ideas'], gardens: [] },
  'Do you trust that more ideas will always come?':
    { tags: ['creativity', 'trust', 'mindset'], gardens: [] },
  'Is there a handwritten letter you\'ve been meaning to send?':
    { tags: ['writing', 'connection', 'intentions'], gardens: [] },
  'Do you keep a journal?':
    { tags: ['journaling', 'writing', 'habits'], gardens: [] },
  'Have you ever started writing a story?':
    { tags: ['writing', 'creativity', 'storytelling'], gardens: [] },
  'Would you write a book if time were no object?':
    { tags: ['dreams', 'writing', 'aspiration'], gardens: [] },
  'Do words come to you easier than pictures?':
    { tags: ['expression', 'communication', 'creativity'], gardens: [] },
  'Have you ever rewritten a sentence until it sang?':
    { tags: ['writing', 'craft', 'revision'], gardens: [] },
  'Can you draw better than you give yourself credit for?':
    { tags: ['creativity', 'self-perception', 'drawing'], gardens: [] },
  'Have you sketched something from real life lately?':
    { tags: ['drawing', 'craft', 'observation'], gardens: [] },
  'Did you ever fill a whole sketchbook?':
    { tags: ['art', 'sketchbook', 'creative-habits'], gardens: [] },
  'Would you let a child teach you how to draw?':
    { tags: ['creativity', 'learning', 'openness'], gardens: [] },
  'Can you make art with no plan at all?':
    { tags: ['creativity', 'experimentation', 'art'], gardens: [] },
  'Is there a song that always makes you want to move?':
    { tags: ['music', 'joy', 'movement'], gardens: [] },
  'Would you make someone a playlist as a gift?':
    { tags: ['music', 'gifts', 'expression'], gardens: [] },
  'Did you discover new music this week?':
    { tags: ['music', 'curiosity', 'discovery'], gardens: [] },
  'Can you learn a song by ear?':
    { tags: ['music', 'skill', 'craft'], gardens: [] },
  'Would you sing karaoke tonight if asked?':
    { tags: ['playful', 'music', 'spontaneity'], gardens: [] },
  'Did you take a photo today just for yourself?':
    { tags: ['photography', 'expression', 'creativity'], gardens: [] },
  'Is there a photo you love enough to print?':
    { tags: ['photography', 'beauty', 'keepsakes'], gardens: [] },
  'Do you see possible photographs everywhere you look?':
    { tags: ['wonder', 'photography', 'perception'], gardens: [] },
  'Have you captured a moment you never want to forget?':
    { tags: ['memory', 'creativity', 'moments'], gardens: [] },
  'Did you plate your food nicely today, just because?':
    { tags: ['food', 'beauty', 'everyday'], gardens: [] },
  'Have you cooked something just to see if you could?':
    { tags: ['cooking', 'experimentation', 'curiosity'], gardens: [] },
  'Do you taste and adjust as you cook?':
    { tags: ['cooking', 'craft', 'habits'], gardens: [] },
  'Are you the type to bake from scratch?':
    { tags: ['craft', 'cooking', 'hobbies'], gardens: [] },
  'Would you trust yourself to cook without a recipe?':
    { tags: ['cooking', 'confidence', 'experimentation'], gardens: [] },
  'Did you get your hands in soil recently?':
    { tags: ['wonder', 'nature', 'hands-on'], gardens: [] },
  'Have you ever designed a garden in your head?':
    { tags: ['imagination', 'gardening', 'creativity'], gardens: [] },
  'Does watching something grow feel like magic to you?':
    { tags: ['wonder', 'nature', 'growth'], gardens: [] },
  'Have you ever followed a craft tutorial late at night?':
    { tags: ['crafts', 'curiosity', 'hobbies'], gardens: [] },
  'Have you repaired something instead of replacing it?':
    { tags: ['craft', 'repair', 'resourcefulness'], gardens: [] },
  'Have you ever built furniture, even a wobbly shelf?':
    { tags: ['building', 'craft', 'hands-on'], gardens: [] },
  'Would you spend a whole weekend on one project?':
    { tags: ['creation', 'focus', 'projects'], gardens: [] },
  'Do you save scraps because they might become something?':
    { tags: ['imagination', 'making', 'collecting'], gardens: [] },
  'Has a piece of code ever felt elegant to you?':
    { tags: ['coding', 'craft', 'aesthetics'], gardens: [] },
  'Have you ever built a little tool just for yourself?':
    { tags: ['creation', 'diy', 'problem-solving'], gardens: [] },
  'Does solving a tricky problem feel like art to you?':
    { tags: ['problem-solving', 'creativity', 'craft'], gardens: [] },
  'Is there something new on your walls lately?':
    { tags: ['home', 'expression', 'decor'], gardens: [] },
  'Did you light a candle just for the atmosphere?':
    { tags: ['home', 'ambiance', 'simple-pleasures'], gardens: [] },
  'Have you made a space feel more like you lately?':
    { tags: ['expression', 'home', 'self-growth'], gardens: [] },
  'Do you believe everyone is creative?':
    { tags: ['creativity', 'beliefs', 'human-nature'], gardens: [] },
  'Would you call yourself an artist out loud?':
    { tags: ['creativity', 'identity', 'self-expression'], gardens: [] },
  'Were you the kid who was always making things?':
    { tags: ['childhood', 'creativity', 'play'], gardens: [] },
  'Do you protect time for creating?':
    { tags: ['creativity', 'time', 'priorities'], gardens: [] },
  'Is creating part of who you are?':
    { tags: ['creativity', 'identity', 'self-growth'], gardens: [] },
  'Are you proud of something you made recently?':
    { tags: ['creativity', 'pride', 'making'], gardens: [] },
  'Does making things calm you?':
    { tags: ['creativity', 'calm', 'making'], gardens: [] },
  'Did you lose track of time while making something recently?':
    { tags: ['creativity', 'flow', 'joy'], gardens: [] },
  'Have you ever surprised yourself with what you made?':
    { tags: ['creativity', 'making', 'wonder'], gardens: [] },
  'Do you finish more projects than you start?':
    { tags: ['projects', 'follow-through', 'creativity'], gardens: [] },
  'Is there a creative skill you\'d love to learn this year?':
    { tags: ['creativity', 'learning', 'curiosity'], gardens: [] },
  'Does watching a skilled maker at work fill you with awe?':
    { tags: ['awe', 'craft', 'wonder'], gardens: [] },
  'Did you try a new technique recently?':
    { tags: ['creativity', 'learning', 'experimentation'], gardens: [] },
  'Would you take a class just for the fun of it?':
    { tags: ['curiosity', 'learning', 'play'], gardens: [] },
  'Have you ever copied a master to learn their moves?':
    { tags: ['creativity', 'craft', 'learning'], gardens: [] },
  'Do you practice anything creative regularly?':
    { tags: ['creativity', 'habits', 'craft'], gardens: [] },
  'Did you make a glorious mess in the name of creativity recently?':
    { tags: ['creativity', 'play', 'self-expression'], gardens: [] },
  'Can you make something out of whatever\'s lying around?':
    { tags: ['creativity', 'resourcefulness', 'making'], gardens: [] },
  'Have you ever rescued something headed for the trash?':
    { tags: ['upcycling', 'resourcefulness', 'sustainability'], gardens: [] },
  'Could you decorate today\'s to-do list?':
    { tags: ['creativity', 'playful', 'self-expression'], gardens: [] },
  'Do you name the things you make?':
    { tags: ['creativity', 'making', 'play'], gardens: [] },
  'Do you talk to your works in progress?':
    { tags: ['creativity', 'process', 'play'], gardens: [] },
  'Is there a creation of yours you still feel tender about?':
    { tags: ['creativity', 'resonance', 'reflection'], gardens: [] },
  'Do you still have something you made as a child?':
    { tags: ['childhood', 'keepsakes', 'making'], gardens: [] },
  'Would your childhood self be delighted by what you make now?':
    { tags: ['creativity', 'wonder', 'childhood'], gardens: [] },
  'Can you imagine the sounds of a place you\'ve never been?':
    { tags: ['imagination', 'senses', 'daydreaming'], gardens: [] },
  'Have you ever given a cloud or car a personality?':
    { tags: ['imagination', 'play', 'creativity'], gardens: [] },
  'Do you wonder where ideas come from?':
    { tags: ['wonder', 'creativity', 'curiosity'], gardens: [] },
  'Has an idea ever felt like it chose you?':
    { tags: ['creativity', 'inspiration', 'ideas'], gardens: [] },
  'Did a conversation spark something you want to make?':
    { tags: ['creativity', 'conversation', 'inspiration'], gardens: [] },
  'Have you borrowed an idea and made it your own?':
    { tags: ['creativity', 'inspiration', 'originality'], gardens: [] },
  'Do museums make you want to go home and create?':
    { tags: ['inspiration', 'art', 'creativity'], gardens: [] },
  'Could you stand in front of one painting for an hour?':
    { tags: ['art', 'attention', 'patience'], gardens: [] },
  'Has someone else\'s courage inspired you to create?':
    { tags: ['inspiration', 'courage', 'creativity'], gardens: [] },
  'Did you ever leave a gallery buzzing with ideas?':
    { tags: ['art', 'inspiration', 'creativity'], gardens: [] },
  'Do you keep pictures of things you\'d love to make someday?':
    { tags: ['dreams', 'making', 'inspiration'], gardens: [] },
  'Is there something you\'ve been meaning to make for someone?':
    { tags: ['creation', 'giving', 'intention'], gardens: [] },
  'Have you made anything to mark a memory?':
    { tags: ['memory', 'creativity', 'keepsakes'], gardens: [] },
  'Did you draw or write your feelings instead of saying them recently?':
    { tags: ['creativity', 'emotions', 'expression'], gardens: [] },
  'Have you ever made something out of heartbreak?':
    { tags: ['expression', 'heartbreak', 'creativity'], gardens: [] },
  'Can making something change your whole mood?':
    { tags: ['creativity', 'mood', 'making'], gardens: [] },
  'Has creating ever helped you through a hard season?':
    { tags: ['creativity', 'coping', 'resilience'], gardens: [] },
  'Can you laugh at your own work, kindly?':
    { tags: ['creativity', 'humility', 'self-compassion'], gardens: [] },
  'Do you keep your early attempts somewhere safe?':
    { tags: ['creativity', 'keepsakes', 'beginnings'], gardens: [] },
  'Would you show a stranger your sketchbook?':
    { tags: ['creativity', 'vulnerability', 'art'], gardens: [] },
  'Is there a song you wish you had written?':
    { tags: ['music', 'resonance', 'creativity'], gardens: [] },
  'Do you ever wish you could paint what you feel?':
    { tags: ['art', 'emotions', 'self-expression'], gardens: [] },
  'Do you imagine the lives behind lit windows at night?':
    { tags: ['imagination', 'observation', 'curiosity'], gardens: [] },
  'Have you stargazed and let your mind wander lately?':
    { tags: ['wonder', 'nature', 'reflection'], gardens: [] },
  'Did the moon make you stop and look recently?':
    { tags: ['wonder', 'nature', 'attention'], gardens: [] },
  'Has rain ever put you in a creative mood?':
    { tags: ['inspiration', 'weather', 'creativity'], gardens: [] },
  'Does quiet help your imagination stretch?':
    { tags: ['imagination', 'quiet', 'creativity'], gardens: [] },
  'Has boredom ever gifted you a good idea?':
    { tags: ['boredom', 'ideas', 'creativity'], gardens: [] },
  'Can you sit with an idea without rushing it?':
    { tags: ['ideas', 'patience', 'creative-process'], gardens: [] },
  'Is there an invention living in your head?':
    { tags: ['invention', 'ideas', 'dreams'], gardens: [] },
  'Would you fill a whole free day with making things?':
    { tags: ['creativity', 'dreams', 'free-time'], gardens: [] },
  'Is there a creative life you sometimes imagine living?':
    { tags: ['dreams', 'creativity', 'aspirations'], gardens: [] },
  'Have you pictured your name on a book spine or gallery wall?':
    { tags: ['dreams', 'ambition', 'creativity'], gardens: [] },
  'Do you wish you played make-believe more often?':
    { tags: ['imagination', 'play', 'self-growth'], gardens: [] },
  'Did you follow a curious thread just to see where it led?':
    { tags: ['curiosity', 'exploration', 'creativity'], gardens: [] },
  'Have you asked \'what if\' about something today?':
    { tags: ['curiosity', 'imagination', 'creativity'], gardens: [] },
  'Do questions excite you more than answers?':
    { tags: ['curiosity', 'creativity', 'mindset'], gardens: [] },
  'Have you ever taken something apart to see how it works?':
    { tags: ['curiosity', 'tinkering', 'childhood'], gardens: [] },
  'Did you wonder how something was made today?':
    { tags: ['curiosity', 'wonder', 'making'], gardens: [] },
  'Is there a craft you\'ve stayed curious about for years?':
    { tags: ['creativity', 'curiosity', 'hobbies'], gardens: [] },
  'Would you apprentice yourself to a craftsperson for a summer?':
    { tags: ['craft', 'learning', 'hypothetical'], gardens: [] },
  'Have you simplified something until it felt just right?':
    { tags: ['craft', 'simplicity', 'creativity'], gardens: [] },
  'Do you notice the design of everyday objects?':
    { tags: ['beauty', 'attention', 'design'], gardens: [] },
  'Did you ever make something twice just to get it right?':
    { tags: ['craft', 'practice', 'creativity'], gardens: [] },
  'Did you add a personal touch to something ordinary today?':
    { tags: ['creativity', 'expression', 'daily'], gardens: [] },
  'Have you left a little creativity somewhere only you will see?':
    { tags: ['creativity', 'play', 'self-expression'], gardens: [] },
  'Would you make art with a friend this weekend?':
    { tags: ['joy', 'creativity', 'friendship'], gardens: [] },
  'Did you encourage a beginner recently?':
    { tags: ['encouragement', 'mentoring', 'kindness'], gardens: [] },
  'Would you still wish on a star?':
    { tags: ['dreams', 'hope', 'imagination'], gardens: [] },
  'Is your imagination kind to you?':
    { tags: ['imagination', 'self-talk', 'inner-world'], gardens: [] },
  'Have you made peace with creating slowly?':
    { tags: ['creativity', 'self-acceptance', 'patience'], gardens: [] },
  'Did you let yourself wonder today?':
    { tags: ['wonder', 'curiosity', 'imagination'], gardens: [] },
  'Is your mind quieter than it was a year ago?':
    { tags: ['peace', 'mind', 'self-growth'], gardens: [] },
  'Did you find a calm moment in the middle of a busy day?':
    { tags: ['peace', 'calm', 'daily'], gardens: [] },
  'Can you sit with yourself without reaching for a distraction?':
    { tags: ['stillness', 'solitude', 'self-awareness'], gardens: [] },
  'Do you feel settled in your life right now?':
    { tags: ['peace', 'contentment', 'self-reflection'], gardens: [] },
  'Was there a moment today when nothing felt urgent?':
    { tags: ['peace', 'calm', 'daily-life'], gardens: [] },
  'Have you stopped fighting a battle that was never yours?':
    { tags: ['letting-go', 'peace', 'boundaries'], gardens: [] },
  'Is there ease in your body when you think about tomorrow?':
    { tags: ['peace', 'body', 'anxiety'], gardens: [] },
  'Did you breathe slowly on purpose at some point today?':
    { tags: ['peace', 'breathing', 'self-care'], gardens: [] },
  'Are you closer to yourself than you were last year?':
    { tags: ['self-growth', 'becoming', 'reflection'], gardens: [] },
  'Would the younger you recognize who you are now?':
    { tags: ['identity', 'change', 'reflection'], gardens: [] },
  'Is there a version of you waiting for permission to exist?':
    { tags: ['becoming', 'self-growth', 'authenticity'], gardens: [] },
  'Do you like the direction you\'re quietly heading?':
    { tags: ['direction', 'becoming', 'reflection'], gardens: [] },
  'Have you noticed yourself changing in a way no one else has?':
    { tags: ['change', 'self-awareness', 'becoming'], gardens: [] },
  'Have you settled before you were finished?':
    { tags: ['self-growth', 'ambition', 'reflection'], gardens: [] },
  'Did you act like the person you want to be today?':
    { tags: ['identity', 'self-growth', 'daily-reflection'], gardens: [] },
  'Did your gut tell you something today that you ignored?':
    { tags: ['intuition', 'instinct', 'self-awareness'], gardens: [] },
  'Do you trust your first instinct?':
    { tags: ['intuition', 'decisions', 'self-trust'], gardens: [] },
  'Have you second-guessed yourself out of something good?':
    { tags: ['intuition', 'self-doubt', 'decisions'], gardens: [] },
  'Is there a quiet knowing you\'ve been talking yourself out of?':
    { tags: ['intuition', 'self-trust', 'reflection'], gardens: [] },
  'Can you tell the difference between fear and intuition?':
    { tags: ['intuition', 'fear', 'self-awareness'], gardens: [] },
  'Did you follow a hunch recently?':
    { tags: ['intuition', 'decisions', 'instinct'], gardens: [] },
  'Does your body know things before your mind catches up?':
    { tags: ['intuition', 'body', 'awareness'], gardens: [] },
  'Is there an apology you\'re still waiting for?':
    { tags: ['forgiveness', 'relationships', 'hurt'], gardens: [] },
  'Have you forgiven someone who never said sorry?':
    { tags: ['forgiveness', 'relationships', 'letting-go'], gardens: [] },
  'Would you forgive a friend for the things you blame yourself for?':
    { tags: ['forgiveness', 'self-compassion', 'friendship'], gardens: [] },
  'Are you softer on others than you are on yourself?':
    { tags: ['self-compassion', 'forgiveness', 'self-growth'], gardens: [] },
  'Did you let a small grievance go today?':
    { tags: ['forgiveness', 'letting-go', 'daily'], gardens: [] },
  'Is there a grudge that\'s grown heavier than the hurt itself?':
    { tags: ['forgiveness', 'resentment', 'letting-go'], gardens: [] },
  'Have you made peace with a past mistake this year?':
    { tags: ['forgiveness', 'self-acceptance', 'reflection'], gardens: [] },
  'Did you say what you actually meant today?':
    { tags: ['honesty', 'communication', 'self-expression'], gardens: [] },
  'Do you soften your opinions to keep the peace?':
    { tags: ['honesty', 'conflict', 'authenticity'], gardens: [] },
  'Have you told yourself a comforting story that isn\'t quite true?':
    { tags: ['honesty', 'self-awareness', 'comfort'], gardens: [] },
  'Did you say \'fine\' this week when it wasn\'t true?':
    { tags: ['honesty', 'emotions', 'self-awareness'], gardens: [] },
  'Can you admit when you want something?':
    { tags: ['honesty', 'desire', 'self-awareness'], gardens: [] },
  'Are your reasons the real reasons?':
    { tags: ['honesty', 'self-awareness', 'motivation'], gardens: [] },
  'Were you honest with someone even when it was awkward?':
    { tags: ['honesty', 'relationships', 'courage'], gardens: [] },
  'Did you let yourself do nothing today, even briefly?':
    { tags: ['stillness', 'rest', 'self-care'], gardens: [] },
  'Can you be still without feeling guilty?':
    { tags: ['stillness', 'rest', 'guilt'], gardens: [] },
  'Have you watched the sky for no reason lately?':
    { tags: ['stillness', 'nature', 'presence'], gardens: [] },
  'Is quiet comfortable for you?':
    { tags: ['solitude', 'stillness', 'comfort'], gardens: [] },
  'Did you pause before reacting at any point today?':
    { tags: ['stillness', 'reaction', 'mindfulness'], gardens: [] },
  'Do you give your thoughts room to finish?':
    { tags: ['stillness', 'attention', 'reflection'], gardens: [] },
  'Was there a moment this week when time slowed down?':
    { tags: ['presence', 'stillness', 'time'], gardens: [] },
  'Is there a plan you\'re holding too tightly?':
    { tags: ['letting-go', 'plans', 'flexibility'], gardens: [] },
  'Have you released an expectation that kept disappointing you?':
    { tags: ['letting-go', 'expectations', 'acceptance'], gardens: [] },
  'Could you let an old story about yourself end?':
    { tags: ['identity', 'letting-go', 'self-growth'], gardens: [] },
  'Did you put something down today that wasn\'t worth carrying?':
    { tags: ['letting-go', 'stress', 'mindfulness'], gardens: [] },
  'Are you keeping something only because you\'ve kept it so long?':
    { tags: ['letting-go', 'attachment', 'habits'], gardens: [] },
  'Would your days feel lighter if you stopped keeping score?':
    { tags: ['letting-go', 'resentment', 'peace'], gardens: [] },
  'Is there a goodbye you\'ve been postponing?':
    { tags: ['letting-go', 'closure', 'relationships'], gardens: [] },
  'Was the ordinary enough for you today?':
    { tags: ['gratitude', 'contentment', 'everyday'], gardens: [] },
  'Are you thankful for a hard thing that taught you something?':
    { tags: ['gratitude', 'hardship', 'growth'], gardens: [] },
  'Did you thank someone silently today?':
    { tags: ['gratitude', 'reflection', 'daily'], gardens: [] },
  'Do you notice what\'s working more than what\'s broken?':
    { tags: ['gratitude', 'mindset', 'perspective'], gardens: [] },
  'Was there a moment today you\'d want to keep?':
    { tags: ['gratitude', 'daily-life', 'memory'], gardens: [] },
  'Have you appreciated your own effort lately?':
    { tags: ['gratitude', 'self-worth', 'reflection'], gardens: [] },
  'Is there an old kindness you still think about?':
    { tags: ['gratitude', 'memory', 'kindness'], gardens: [] },
  'Do you think today\'s worry will matter in five years?':
    { tags: ['worry', 'perspective', 'time'], gardens: [] },
  'Does zooming out help when the day feels heavy?':
    { tags: ['perspective', 'coping', 'reflection'], gardens: [] },
  'Do your problems shrink when you step outside?':
    { tags: ['perspective', 'nature', 'mindset'], gardens: [] },
  'Are you measuring your life with someone else\'s ruler?':
    { tags: ['comparison', 'perspective', 'values'], gardens: [] },
  'Has a hard chapter of yours ever turned into a beginning?':
    { tags: ['perspective', 'resilience', 'growth'], gardens: [] },
  'Can you see how far you\'ve come?':
    { tags: ['perspective', 'growth', 'reflection'], gardens: [] },
  'Would your troubles look smaller through a stranger\'s eyes?':
    { tags: ['perspective', 'worry', 'reframing'], gardens: [] },
  'Were you kind to yourself in a small way today?':
    { tags: ['self-compassion', 'kindness', 'daily-life'], gardens: [] },
  'Did you soften toward someone who was struggling?':
    { tags: ['kindness', 'compassion', 'empathy'], gardens: [] },
  'Did you offer warmth without expecting anything back?':
    { tags: ['kindness', 'generosity', 'selflessness'], gardens: [] },
  'Have you been patient with someone who tested you this week?':
    { tags: ['kindness', 'patience', 'relationships'], gardens: [] },
  'Did you let someone off the hook today?':
    { tags: ['kindness', 'forgiveness', 'grace'], gardens: [] },
  'Is your inner voice gentler than it used to be?':
    { tags: ['self-talk', 'kindness', 'self-growth'], gardens: [] },
  'Would you be friends with someone who spoke to you the way you speak to yourself?':
    { tags: ['kindness', 'self-talk', 'self-compassion'], gardens: [] },
  'Did you name what you were feeling today?':
    { tags: ['emotions', 'self-awareness', 'reflection'], gardens: [] },
  'Can you cry without apologizing for it?':
    { tags: ['emotion', 'vulnerability', 'self-acceptance'], gardens: [] },
  'Do you let joy in as easily as worry?':
    { tags: ['joy', 'emotion', 'self-awareness'], gardens: [] },
  'Have you felt something fully this week instead of pushing it down?':
    { tags: ['emotion', 'self-awareness', 'mental-health'], gardens: [] },
  'Is there a feeling waiting for you to finally feel it?':
    { tags: ['emotion', 'avoidance', 'self-awareness'], gardens: [] },
  'Has a small thing moved you recently?':
    { tags: ['emotions', 'noticing', 'reflection'], gardens: [] },
  'Are you tired in a way that rest doesn\'t reach?':
    { tags: ['emotion', 'rest', 'burnout'], gardens: [] },
  'Are you afraid of being ordinary?':
    { tags: ['fear', 'identity', 'self-worth'], gardens: [] },
  'Is fear making a decision for you right now?':
    { tags: ['fear', 'decisions', 'self-awareness'], gardens: [] },
  'Did you name a fear out loud recently?':
    { tags: ['fear', 'vulnerability', 'honesty'], gardens: [] },
  'Have you mistaken comfort for safety?':
    { tags: ['fear', 'self-awareness', 'habits'], gardens: [] },
  'Did worry steal a moment from you today?':
    { tags: ['worry', 'anxiety', 'presence'], gardens: [] },
  'Are you scared of wanting too much?':
    { tags: ['fear', 'desire', 'self-worth'], gardens: [] },
  'Would you still choose the safe path if no one was watching?':
    { tags: ['authenticity', 'fear', 'values'], gardens: [] },
  'Is there a conversation you keep rehearsing but never having?':
    { tags: ['truth', 'avoidance', 'relationships'], gardens: [] },
  'Do you know what you actually want right now?':
    { tags: ['truth', 'desire', 'clarity'], gardens: [] },
  'Have you admitted to yourself what isn\'t working?':
    { tags: ['honesty', 'self-awareness', 'truth'], gardens: [] },
  'Can you hear a hard truth without flinching?':
    { tags: ['truth', 'feedback', 'self-awareness'], gardens: [] },
  'Is there something true you\'re not ready to say out loud?':
    { tags: ['truth', 'self-honesty', 'vulnerability'], gardens: [] },
  'Did you stop pretending about something recently?':
    { tags: ['honesty', 'self-reflection', 'truth'], gardens: [] },
  'Do your actions match the story you tell about yourself?':
    { tags: ['truth', 'integrity', 'self-awareness'], gardens: [] },
  'Do you enjoy your own company?':
    { tags: ['solitude', 'self-worth', 'introspection'], gardens: [] },
  'Were you alone today without filling the silence?':
    { tags: ['solitude', 'stillness', 'presence'], gardens: [] },
  'Does being alone feel like rest to you?':
    { tags: ['solitude', 'rest', 'self-awareness'], gardens: [] },
  'Have you taken yourself somewhere alone recently?':
    { tags: ['solitude', 'self-care', 'independence'], gardens: [] },
  'Can you tell loneliness apart from solitude?':
    { tags: ['solitude', 'loneliness', 'self-awareness'], gardens: [] },
  'Do you need more alone time than you\'re getting?':
    { tags: ['solitude', 'needs', 'self-awareness'], gardens: [] },
  'Were you okay with having no plans this week?':
    { tags: ['solitude', 'rest', 'reflection'], gardens: [] },
  'Did you choose how today went, even a little?':
    { tags: ['intention', 'agency', 'daily-life'], gardens: [] },
  'Are your days adding up to the life you want?':
    { tags: ['intention', 'purpose', 'life-direction'], gardens: [] },
  'Did you start your morning on purpose?':
    { tags: ['intention', 'morning', 'routine'], gardens: [] },
  'Do you say yes out of habit?':
    { tags: ['boundaries', 'self-awareness', 'habits'], gardens: [] },
  'Is your time going where you say it matters?':
    { tags: ['time', 'priorities', 'intention'], gardens: [] },
  'Have you decided what this season of your life is for?':
    { tags: ['intention', 'purpose', 'life-stage'], gardens: [] },
  'Would you live today the same way if you got it again?':
    { tags: ['intention', 'reflection', 'daily-living'], gardens: [] },
  'Have you changed your mind about something important this year?':
    { tags: ['self-growth', 'beliefs', 'reflection'], gardens: [] },
  'Are you still teachable?':
    { tags: ['growth', 'openness', 'learning'], gardens: [] },
  'Has a mistake taught you something recently?':
    { tags: ['mistakes', 'learning', 'self-growth'], gardens: [] },
  'Is the hard thing you\'re in shaping you into someone steadier?':
    { tags: ['adversity', 'growth', 'resilience'], gardens: [] },
  'Were you a beginner at something recently?':
    { tags: ['growth', 'learning', 'new-things'], gardens: [] },
  'Do you give yourself credit for invisible progress?':
    { tags: ['self-growth', 'self-recognition', 'reflection'], gardens: [] },
  'Are you growing in a direction you chose?':
    { tags: ['self-growth', 'direction', 'autonomy'], gardens: [] },
  'Did you catch the light doing something lovely today?':
    { tags: ['beauty', 'noticing', 'present-moment'], gardens: [] },
  'Have you slowed down for something beautiful this week?':
    { tags: ['beauty', 'presence', 'mindfulness'], gardens: [] },
  'Do you let small beauty interrupt your day?':
    { tags: ['beauty', 'mindfulness', 'attention'], gardens: [] },
  'Did a piece of music reach you recently?':
    { tags: ['beauty', 'music', 'emotion'], gardens: [] },
  'Can you find beauty in your ordinary routine?':
    { tags: ['beauty', 'mindfulness', 'everyday'], gardens: [] },
  'Was the world quietly beautiful at some point today?':
    { tags: ['beauty', 'presence', 'everyday'], gardens: [] },
  'Have you noticed your own life being beautiful lately?':
    { tags: ['beauty', 'gratitude', 'reflection'], gardens: [] },
  'Did you say no without explaining yourself?':
    { tags: ['boundaries', 'self-respect', 'communication'], gardens: [] },
  'Is there a line you let people cross too often?':
    { tags: ['boundaries', 'relationships', 'self-respect'], gardens: [] },
  'Do you rest before you\'re forced to?':
    { tags: ['boundaries', 'rest', 'self-care'], gardens: [] },
  'Have you protected your time this week?':
    { tags: ['boundaries', 'time', 'self-care'], gardens: [] },
  'Can you disappoint someone without abandoning yourself?':
    { tags: ['boundaries', 'self-worth', 'relationships'], gardens: [] },
  'Did you keep a promise to yourself today?':
    { tags: ['self-trust', 'boundaries', 'integrity'], gardens: [] },
  'Are you available to everyone except yourself?':
    { tags: ['boundaries', 'self-care', 'people-pleasing'], gardens: [] },
  'Did you lower the bar for yourself on a hard day?':
    { tags: ['self-compassion', 'rest', 'expectations'], gardens: [] },
  'Are you in a season that calls for softness?':
    { tags: ['self-compassion', 'seasons', 'gentleness'], gardens: [] },
  'Did you speak to yourself kindly after a mistake today?':
    { tags: ['self-compassion', 'mistakes', 'inner-voice'], gardens: [] },
  'Can you be soft without feeling weak?':
    { tags: ['gentleness', 'vulnerability', 'self-image'], gardens: [] },
  'Have you given yourself a slow morning recently?':
    { tags: ['gentleness', 'rest', 'routine'], gardens: [] },
  'Do you demand more of yourself on days when you have less?':
    { tags: ['self-compassion', 'expectations', 'gentleness'], gardens: [] },
  'Did anything get to be easy today?':
    { tags: ['ease', 'daily-life', 'gentleness'], gardens: [] },
  'Is an old hurt still steering your choices?':
    { tags: ['healing', 'past', 'self-awareness'], gardens: [] },
  'Is a tender spot finally starting to heal?':
    { tags: ['healing', 'wounds', 'self-growth'], gardens: [] },
  'Do certain words still sting more than they should?':
    { tags: ['wounds', 'sensitivity', 'self-awareness'], gardens: [] },
  'Is there a memory you can hold more gently now?':
    { tags: ['memory', 'healing', 'self-growth'], gardens: [] },
  'Have you stopped pressing on a bruise just to check it still hurts?':
    { tags: ['healing', 'self-awareness', 'emotional-patterns'], gardens: [] },
  'Has an old ache surfaced and passed on its own this week?':
    { tags: ['healing', 'emotions', 'letting-go'], gardens: [] },
  'Are you healing in ways nobody can see yet?':
    { tags: ['healing', 'self-growth', 'emotions'], gardens: [] },
  'Did you reach out to someone first today?':
    { tags: ['connection', 'initiative', 'relationships'], gardens: [] },
  'Do you let people see the unpolished version of you?':
    { tags: ['vulnerability', 'authenticity', 'connection'], gardens: [] },
  'Is there someone you miss but haven\'t told?':
    { tags: ['connection', 'longing', 'unspoken'], gardens: [] },
  'Have you felt understood without explaining yourself lately?':
    { tags: ['connection', 'being-understood', 'relationships'], gardens: [] },
  'Did you really listen to someone today?':
    { tags: ['connection', 'listening', 'relationships'], gardens: [] },
  'Are you lonely in a room full of people sometimes?':
    { tags: ['loneliness', 'connection', 'belonging'], gardens: [] },
  'Would the people close to you say they really know you?':
    { tags: ['relationships', 'intimacy', 'authenticity'], gardens: [] },
  'Did you stay in an awkward moment instead of escaping it?':
    { tags: ['discomfort', 'courage', 'presence'], gardens: [] },
  'Can you let a question stay unanswered?':
    { tags: ['uncertainty', 'patience', 'discomfort'], gardens: [] },
  'Have you grown from something you\'d never want to repeat?':
    { tags: ['growth', 'hardship', 'self-growth'], gardens: [] },
  'Do you reach for your phone the second you feel uneasy?':
    { tags: ['phone-habits', 'discomfort', 'avoidance'], gardens: [] },
  'Did you tolerate not knowing today?':
    { tags: ['uncertainty', 'patience', 'mindfulness'], gardens: [] },
  'Is there a tension you\'re finally ready to face?':
    { tags: ['conflict', 'self-growth', 'discomfort'], gardens: [] },
  'Were you okay being bad at something recently?':
    { tags: ['learning', 'discomfort', 'growth'], gardens: [] },
  'Have you let yourself want what you actually want?':
    { tags: ['desire', 'self-honesty', 'permission'], gardens: [] },
  'Did you take up space today without apologizing?':
    { tags: ['self-worth', 'boundaries', 'confidence'], gardens: [] },
  'Can you rest before everything is finished?':
    { tags: ['rest', 'permission', 'self-care'], gardens: [] },
  'Do you wait for someone to tell you it\'s okay?':
    { tags: ['permission', 'autonomy', 'self-trust'], gardens: [] },
  'Did you allow yourself a small joy today?':
    { tags: ['permission', 'joy', 'self-care'], gardens: [] },
  'Have you given yourself the okay to change your mind?':
    { tags: ['self-growth', 'permission', 'flexibility'], gardens: [] },
  'Do you let yourself be unfinished?':
    { tags: ['self-acceptance', 'permission', 'growth'], gardens: [] },
  'Do you know who you are when no one needs you?':
    { tags: ['identity', 'self-worth', 'solitude'], gardens: [] },
  'Are you the same person in every room?':
    { tags: ['identity', 'authenticity', 'self-awareness'], gardens: [] },
  'Have you kept a part of yourself the world tried to edit?':
    { tags: ['identity', 'authenticity', 'self-growth'], gardens: [] },
  'Is the role you play starting to feel like a costume?':
    { tags: ['identity', 'authenticity', 'self-growth'], gardens: [] },
  'Do you like yourself without your achievements?':
    { tags: ['identity', 'self-worth', 'self-acceptance'], gardens: [] },
  'Did you feel like yourself today?':
    { tags: ['identity', 'self-awareness', 'daily'], gardens: [] },
  'Are there parts of you only you have ever met?':
    { tags: ['identity', 'self-knowledge', 'privacy'], gardens: [] },
  'Did you look back on this week with honest eyes?':
    { tags: ['self-reflection', 'honesty', 'weekly-review'], gardens: [] },
  'Do you notice your own patterns repeating?':
    { tags: ['self-awareness', 'patterns', 'reflection'], gardens: [] },
  'Have you asked yourself why you reacted that way recently?':
    { tags: ['reflection', 'self-awareness', 'emotions'], gardens: [] },
  'Is there a lesson this year keeps trying to teach you?':
    { tags: ['reflection', 'lessons', 'self-growth'], gardens: [] },
  'Did you catch yourself mid-habit today?':
    { tags: ['awareness', 'habits', 'reflection'], gardens: [] },
  'Can you watch your thoughts without believing every one?':
    { tags: ['mindfulness', 'reflection', 'mental-health'], gardens: [] },
  'Have you checked in with yourself about how you\'re really doing?':
    { tags: ['self-awareness', 'reflection', 'wellbeing'], gardens: [] },
  'Can you accept the things this year refused to change?':
    { tags: ['acceptance', 'reflection', 'year-review'], gardens: [] },
  'Could you love a flaw you used to fight?':
    { tags: ['acceptance', 'self-love', 'growth'], gardens: [] },
  'Are you done arguing with the past?':
    { tags: ['acceptance', 'past', 'peace'], gardens: [] },
  'Did you accept help without feeling smaller for it?':
    { tags: ['acceptance', 'help', 'self-worth'], gardens: [] },
  'Can you let today be enough?':
    { tags: ['acceptance', 'contentment', 'mindfulness'], gardens: [] },
  'Is there a no you\'ve finally accepted?':
    { tags: ['acceptance', 'letting-go', 'self-growth'], gardens: [] },
  'Have you stopped waiting for a different ending?':
    { tags: ['acceptance', 'letting-go', 'closure'], gardens: [] },
  'Did you loosen your grip on an outcome today?':
    { tags: ['surrender', 'control', 'letting-go'], gardens: [] },
  'Can you trust what you can\'t control?':
    { tags: ['surrender', 'control', 'trust'], gardens: [] },
  'Have you stopped forcing something that wants to unfold slowly?':
    { tags: ['surrender', 'patience', 'self-growth'], gardens: [] },
  'Is there a current you could stop swimming against?':
    { tags: ['surrender', 'acceptance', 'letting-go'], gardens: [] },
  'Have you let someone carry part of the load this week?':
    { tags: ['surrender', 'support', 'trust'], gardens: [] },
  'Would it be okay if things didn\'t go to plan tomorrow?':
    { tags: ['surrender', 'acceptance', 'control'], gardens: [] },
  'Have you handed back a problem you were never meant to fix?':
    { tags: ['surrender', 'boundaries', 'letting-go'], gardens: [] },
  'Do you know what matters most to you right now?':
    { tags: ['values', 'clarity', 'self-awareness'], gardens: [] },
  'Has a fog lifted on something this week?':
    { tags: ['clarity', 'insight', 'understanding'], gardens: [] },
  'Can you name the thing that\'s been draining you?':
    { tags: ['clarity', 'self-awareness', 'energy'], gardens: [] },
  'Is your next step clearer than it was a month ago?':
    { tags: ['clarity', 'direction', 'reflection'], gardens: [] },
  'Have you written your thoughts down lately to see them clearly?':
    { tags: ['journaling', 'clarity', 'reflection'], gardens: [] },
  'Do you know what you\'d keep if you had to simplify your life?':
    { tags: ['clarity', 'priorities', 'minimalism'], gardens: [] },
  'Did stepping away from a problem bring an answer recently?':
    { tags: ['problem-solving', 'clarity', 'rest'], gardens: [] },
  'Is there a part of yourself you keep in the dark?':
    { tags: ['shadow', 'self-awareness', 'secrets'], gardens: [] },
  'Do you judge in others what you hide in yourself?':
    { tags: ['shadow', 'projection', 'self-awareness'], gardens: [] },
  'Have you met the version of you that shows up when you\'re exhausted?':
    { tags: ['self-awareness', 'exhaustion', 'shadow'], gardens: [] },
  'Can you admit envy when it visits?':
    { tags: ['envy', 'self-honesty', 'shadow'], gardens: [] },
  'Is there a feeling you pretend you\'ve outgrown?':
    { tags: ['emotions', 'self-honesty', 'shadow'], gardens: [] },
  'Did your harsher side show up today?':
    { tags: ['shadow', 'self-awareness', 'emotions'], gardens: [] },
  'Do you know what your anger is protecting?':
    { tags: ['anger', 'shadow-work', 'self-awareness'], gardens: [] },
  'Are you spending your time like it\'s precious?':
    { tags: ['mortality', 'time', 'priorities'], gardens: [] },
  'Did you treat today like it counted?':
    { tags: ['mortality', 'reflection', 'presence'], gardens: [] },
  'Is there something you\'d regret never trying?':
    { tags: ['mortality', 'regret', 'reflection'], gardens: [] },
  'Do you think about what you\'ll be remembered for?':
    { tags: ['mortality', 'legacy', 'reflection'], gardens: [] },
  'Have you told the people who matter what they mean to you?':
    { tags: ['mortality', 'relationships', 'expression'], gardens: [] },
  'Does knowing life is short make you gentler?':
    { tags: ['mortality', 'compassion', 'perspective'], gardens: [] },
  'Are you saving your best for a someday that may never come?':
    { tags: ['mortality', 'present', 'self-worth'], gardens: [] },
  'Did you admit you were wrong recently?':
    { tags: ['humility', 'honesty', 'self-growth'], gardens: [] },
  'Can you be corrected without crumbling?':
    { tags: ['humility', 'feedback', 'resilience'], gardens: [] },
  'Have you asked a question you were embarrassed not to know?':
    { tags: ['humility', 'learning', 'vulnerability'], gardens: [] },
  'Do you let others teach you things you thought you knew?':
    { tags: ['humility', 'learning', 'open-mindedness'], gardens: [] },
  'Did you give credit away easily this week?':
    { tags: ['humility', 'recognition', 'generosity'], gardens: [] },
  'Are you okay not being the most interesting person in the room?':
    { tags: ['humility', 'ego', 'self-awareness'], gardens: [] },
  'Have you laughed at yourself kindly lately?':
    { tags: ['self-compassion', 'humility', 'self-growth'], gardens: [] },
  'Did you speak up when staying quiet was easier?':
    { tags: ['courage', 'honesty', 'self-expression'], gardens: [] },
  'Have you done one small brave thing this week?':
    { tags: ['courage', 'weekly', 'action'], gardens: [] },
  'Would you start over if you knew it was right?':
    { tags: ['courage', 'change', 'new-beginnings'], gardens: [] },
  'Is there a leap you keep walking up to the edge of?':
    { tags: ['courage', 'change', 'self-growth'], gardens: [] },
  'Did you ask for what you needed today?':
    { tags: ['courage', 'needs', 'communication'], gardens: [] },
  'Can you stand by an unpopular choice you believe in?':
    { tags: ['courage', 'conviction', 'integrity'], gardens: [] },
  'Have you faced something this month instead of going around it?':
    { tags: ['courage', 'avoidance', 'challenges'], gardens: [] },
  'Did you keep a promise you made to yourself today?':
    { tags: ['discipline', 'self-trust', 'habits'], gardens: [] },
  'Have you let go of a goal that no longer fits you?':
    { tags: ['growth', 'letting-go', 'clarity'], gardens: [] },
  'Are you proud of how you spent your time this week?':
    { tags: ['time', 'priorities', 'reflection'], gardens: [] },
  'Do you finish what you start?':
    { tags: ['habits', 'persistence', 'follow-through'], gardens: [] },
  'Is there a skill you\'ve been meaning to learn?':
    { tags: ['learning', 'skills', 'self-growth'], gardens: [] },
  'Would you try again if no one was watching?':
    { tags: ['perseverance', 'motivation', 'self-growth'], gardens: [] },
  'Did you say no to something so you could say yes to what matters?':
    { tags: ['boundaries', 'priorities', 'self-growth'], gardens: [] },
  'Have you practiced something badly on purpose, just to begin?':
    { tags: ['courage', 'beginnings', 'self-growth'], gardens: [] },
  'Are you afraid of looking like a beginner?':
    { tags: ['fear', 'learning', 'self-growth'], gardens: [] },
  'Do you give yourself credit for trying?':
    { tags: ['self-growth', 'self-compassion', 'effort'], gardens: [] },
  'Did you take one small step today, even a tiny one?':
    { tags: ['progress', 'self-growth', 'daily-habits'], gardens: [] },
  'Have you asked someone how you could improve?':
    { tags: ['feedback', 'self-growth', 'humility'], gardens: [] },
  'Are you working toward something that excites you?':
    { tags: ['goals', 'motivation', 'ambition'], gardens: [] },
  'Do you know what your next step is?':
    { tags: ['clarity', 'direction', 'growth'], gardens: [] },
  'Is there a habit you\'re quietly proud of?':
    { tags: ['habits', 'discipline', 'self-growth'], gardens: [] },
  'Did you protect time for deep focus today?':
    { tags: ['focus', 'intention', 'productivity'], gardens: [] },
  'Have you forgiven yourself for an old failure?':
    { tags: ['humility', 'forgiveness', 'self-growth'], gardens: [] },
  'Are you comparing your chapter one to someone\'s chapter ten?':
    { tags: ['comparison', 'self-growth', 'fear'], gardens: [] },
  'Do you rest without guilt when you need to?':
    { tags: ['rest', 'self-compassion', 'patience'], gardens: [] },
  'Did you ask a question you were embarrassed not to know?':
    { tags: ['courage', 'learning', 'vulnerability'], gardens: [] },
  'Have you outgrown a version of yourself this year?':
    { tags: ['self-growth', 'change', 'identity'], gardens: [] },
  'Are you building something your future self will thank you for?':
    { tags: ['self-growth', 'future-self', 'legacy'], gardens: [] },
  'Do you treat mistakes as information?':
    { tags: ['mistakes', 'growth', 'mindset'], gardens: [] },
  'Is there a goal you keep pushing to someday?':
    { tags: ['goals', 'intention', 'procrastination'], gardens: [] },
  'Would you start over if you knew it was the right move?':
    { tags: ['courage', 'change', 'decisions'], gardens: [] },
  'Did you spend time on your most important task before anything else?':
    { tags: ['productivity', 'priorities', 'focus'], gardens: [] },
  'Have you taught yourself something this month?':
    { tags: ['learning', 'self-growth', 'curiosity'], gardens: [] },
  'Are you clear on why you want what you want?':
    { tags: ['purpose', 'self-awareness', 'motivation'], gardens: [] },
  'Do you keep going when progress feels invisible?':
    { tags: ['persistence', 'growth', 'patience'], gardens: [] },
  'Did you choose rest today because you needed it?':
    { tags: ['rest', 'self-care', 'patience'], gardens: [] },
  'Have you quit something that was draining you?':
    { tags: ['decision', 'boundaries', 'self-growth'], gardens: [] },
  'Is there feedback you\'ve been avoiding hearing?':
    { tags: ['feedback', 'self-growth', 'honesty'], gardens: [] },
  'Are you learning at a pace that feels kind?':
    { tags: ['learning', 'patience', 'self-growth'], gardens: [] },
  'Do you believe you can get better at hard things?':
    { tags: ['growth', 'self-belief', 'learning'], gardens: [] },
  'Did you write down one thing you want to improve?':
    { tags: ['intention', 'self-growth', 'goals'], gardens: [] },
  'Have you taken a risk on yourself lately?':
    { tags: ['courage', 'risk', 'self-growth'], gardens: [] },
  'Are you doing work that feels meaningful to you?':
    { tags: ['purpose', 'work', 'fulfillment'], gardens: [] },
  'Do you know what you\'d do with one free hour today?':
    { tags: ['clarity', 'free-time', 'self-growth'], gardens: [] },
  'Is there a fear that\'s been making your decisions for you?':
    { tags: ['fear', 'decisions', 'self-growth'], gardens: [] },
  'Did you show patience with a skill that\'s still clumsy?':
    { tags: ['patience', 'learning', 'self-growth'], gardens: [] },
  'Have you revisited a goal to see if it still matters?':
    { tags: ['goals', 'self-reflection', 'direction'], gardens: [] },
  'Would you ask for help if you were stuck?':
    { tags: ['help', 'humility', 'self-awareness'], gardens: [] },
  'Are you closer to your goal than you were a month ago?':
    { tags: ['progress', 'goals', 'self-growth'], gardens: [] },
  'Do you celebrate effort, not just results?':
    { tags: ['growth', 'effort', 'self-compassion'], gardens: [] },
  'Did you trade a distraction for the thing you meant to do?':
    { tags: ['focus', 'discipline', 'habits'], gardens: [] },
  'Have you let a small setback stay small?':
    { tags: ['resilience', 'perspective', 'emotions'], gardens: [] },
  'Are you honest with yourself about what\'s not working?':
    { tags: ['self-honesty', 'self-awareness', 'growth'], gardens: [] },
  'Do you make time to practice, even briefly?':
    { tags: ['discipline', 'practice', 'self-growth'], gardens: [] },
  'Is there something you\'d attempt if failure were impossible?':
    { tags: ['courage', 'dreams', 'ambition'], gardens: [] },
  'Did you follow through on a plan you made this week?':
    { tags: ['intention', 'follow-through', 'habits'], gardens: [] },
  'Have you noticed yourself improving at something lately?':
    { tags: ['progress', 'self-growth', 'skills'], gardens: [] },
  'Are you waiting for permission someone else can\'t give you?':
    { tags: ['courage', 'self-growth', 'autonomy'], gardens: [] },
  'Do you know what season you\'re in — building, resting, or deciding?':
    { tags: ['direction', 'self-awareness', 'seasons'], gardens: [] },
  'Did you do a boring rep of something that matters?':
    { tags: ['grit', 'discipline', 'consistency'], gardens: [] },
  'Have you protected your focus from someone else\'s urgency?':
    { tags: ['focus', 'boundaries', 'priorities'], gardens: [] },
  'Would you bet on your own consistency?':
    { tags: ['discipline', 'habits', 'self-trust'], gardens: [] },
  'Are you chasing a goal because it\'s yours, not because it looks good?':
    { tags: ['purpose', 'motivation', 'self-growth'], gardens: [] },
  'Do you give new things a fair chance before deciding you\'re bad at them?':
    { tags: ['patience', 'self-growth', 'learning'], gardens: [] },
  'Is there a project you abandoned that still calls to you?':
    { tags: ['projects', 'direction', 'self-growth'], gardens: [] },
  'Did you ask what you could learn after something went sideways?':
    { tags: ['learning', 'reflection', 'setbacks'], gardens: [] },
  'Have you set a goal small enough to actually start?':
    { tags: ['intention', 'goals', 'self-growth'], gardens: [] },
  'Are you okay being average at something while you learn?':
    { tags: ['humility', 'learning', 'self-growth'], gardens: [] },
  'Do you check in with your goals, not just set them?':
    { tags: ['goals', 'self-growth', 'habits'], gardens: [] },
  'Did you make your future a little easier today?':
    { tags: ['growth', 'future-self', 'legacy'], gardens: [] },
  'Have you spent money on learning something this year?':
    { tags: ['learning', 'self-growth', 'money'], gardens: [] },
  'Would you speak up about wanting more from your work?':
    { tags: ['work', 'courage', 'self-advocacy'], gardens: [] },
  'Are you doing the work, or just planning the work?':
    { tags: ['discipline', 'action', 'self-growth'], gardens: [] },
  'Do you trust yourself to figure things out?':
    { tags: ['growth', 'self-trust', 'confidence'], gardens: [] },
  'Is there one small thing that, done daily, would change a lot for you?':
    { tags: ['clarity', 'habits', 'self-growth'], gardens: [] },
  'Did you stay curious when you wanted to give up?':
    { tags: ['curiosity', 'perseverance', 'self-growth'], gardens: [] },
  'Have you asked a mentor or friend for honest advice this month?':
    { tags: ['self-growth', 'feedback', 'relationships'], gardens: [] },
  'Are you afraid to be seen trying?':
    { tags: ['fear', 'vulnerability', 'self-growth'], gardens: [] },
  'Do you let yourself be a beginner without apology?':
    { tags: ['humility', 'learning', 'self-growth'], gardens: [] },
  'Did you choose depth over busyness today?':
    { tags: ['focus', 'priorities', 'self-growth'], gardens: [] },
  'Have you defined what enough looks like for you?':
    { tags: ['contentment', 'clarity', 'self-growth'], gardens: [] },
  'Would you keep going if results took twice as long?':
    { tags: ['persistence', 'patience', 'motivation'], gardens: [] },
  'Are your habits pointed where you want to go?':
    { tags: ['habits', 'direction', 'self-growth'], gardens: [] },
  'Do you take breaks before you burn out, not after?':
    { tags: ['rest', 'self-care', 'patience'], gardens: [] },
  'Is there a hard conversation that would unlock your next step?':
    { tags: ['courage', 'communication', 'self-growth'], gardens: [] },
  'Did you read or listen to something that taught you today?':
    { tags: ['learning', 'curiosity', 'daily-reflection'], gardens: [] },
  'Have you tracked a habit long enough to see a pattern?':
    { tags: ['habits', 'discipline', 'self-growth'], gardens: [] },
  'Are you becoming someone you respect?':
    { tags: ['self-growth', 'values', 'identity'], gardens: [] },
  'Do you finish the last ten percent, the unglamorous part?':
    { tags: ['persistence', 'follow-through', 'habits'], gardens: [] },
  'Did you start before you felt ready?':
    { tags: ['courage', 'action', 'self-growth'], gardens: [] },
  'Have you given yourself a deadline that helps instead of hurts?':
    { tags: ['intention', 'goals', 'self-growth'], gardens: [] },
  'Would you rather try and stumble than always wonder?':
    { tags: ['courage', 'risk', 'self-growth'], gardens: [] },
  'Are you still curious about the thing you\'re working on?':
    { tags: ['curiosity', 'motivation', 'self-growth'], gardens: [] },
  'Do you know which task scares you most right now?':
    { tags: ['fear', 'self-awareness', 'growth'], gardens: [] },
  'Is there a skill from your past worth dusting off?':
    { tags: ['skills', 'learning', 'self-growth'], gardens: [] },
  'Did you spend more time creating than consuming today?':
    { tags: ['creativity', 'productivity', 'habits'], gardens: [] },
  'Have you forgiven a plan for not surviving reality?':
    { tags: ['patience', 'acceptance', 'planning'], gardens: [] },
  'Are you measuring yourself by your own yardstick?':
    { tags: ['self-growth', 'comparison', 'values'], gardens: [] },
  'Do you ask why before you ask how?':
    { tags: ['purpose', 'decision-making', 'self-growth'], gardens: [] },
  'Did you let feedback land before defending yourself?':
    { tags: ['feedback', 'self-growth', 'listening'], gardens: [] },
  'Have you acted today like the person you\'re becoming?':
    { tags: ['growth', 'identity', 'daily'], gardens: [] },
  'Would you take the smaller paycheck for the bigger life?':
    { tags: ['work', 'values', 'purpose'], gardens: [] },
  'Are you as kind to yourself as you\'d be to a student?':
    { tags: ['self-compassion', 'humility', 'self-growth'], gardens: [] },
  'Do you review your week before starting the next one?':
    { tags: ['reflection', 'planning', 'routine'], gardens: [] },
  'Is there an old dream that deserves a second look?':
    { tags: ['dreams', 'direction', 'reflection'], gardens: [] },
  'Did you tackle the hardest task while your energy was fresh?':
    { tags: ['productivity', 'discipline', 'focus'], gardens: [] },
  'Have you outlasted a plateau before?':
    { tags: ['persistence', 'growth', 'perseverance'], gardens: [] },
  'Are you willing to be bad at something for a long time?':
    { tags: ['grit', 'patience', 'self-growth'], gardens: [] },
  'Do you separate your worth from your output?':
    { tags: ['self-worth', 'purpose', 'self-growth'], gardens: [] },
  'Did you turn a vague wish into a concrete next step?':
    { tags: ['decision', 'goals', 'action'], gardens: [] },
  'Have you noticed what time of day you do your best work?':
    { tags: ['clarity', 'productivity', 'self-awareness'], gardens: [] },
  'Would you defend your free time like you defend a meeting?':
    { tags: ['boundaries', 'priorities', 'time'], gardens: [] },
  'Are you growing in private, even if no one is clapping?':
    { tags: ['self-growth', 'perseverance', 'reflection'], gardens: [] },
  'Is there a commitment to others crowding out a commitment to yourself?':
    { tags: ['priority', 'self-care', 'balance'], gardens: [] },
  'Did you let something build slowly today instead of forcing it?':
    { tags: ['patience', 'growth', 'process'], gardens: [] },
  'Have you found a teacher in an unlikely place?':
    { tags: ['learning', 'mentorship', 'self-growth'], gardens: [] },
  'Are you afraid of succeeding and what it might change?':
    { tags: ['fear', 'success', 'self-growth'], gardens: [] },
  'Do you write things down so your head can rest?':
    { tags: ['clarity', 'journaling', 'mental-load'], gardens: [] },
  'Is there a small experiment you could run this week?':
    { tags: ['curiosity', 'self-growth', 'habits'], gardens: [] },
  'Did you choose your top priority before the day chose it for you?':
    { tags: ['intention', 'priorities', 'planning'], gardens: [] },
  'Have you stopped doing something just because you\'d always done it?':
    { tags: ['habits', 'change', 'self-growth'], gardens: [] },
  'Would you teach what you\'re learning to make it stick?':
    { tags: ['learning', 'teaching', 'memory'], gardens: [] },
  'Are you satisfied with your effort today, win or lose?':
    { tags: ['effort', 'self-growth', 'mindset'], gardens: [] },
  'Do you have a goal that scares you a little?':
    { tags: ['ambition', 'goals', 'self-growth'], gardens: [] },
  'Did you thank someone for telling you a hard truth?':
    { tags: ['feedback', 'gratitude', 'growth'], gardens: [] },
  'Have you trimmed a commitment that didn\'t earn its place?':
    { tags: ['priorities', 'boundaries', 'self-growth'], gardens: [] },
  'Are you running your race at your own pace?':
    { tags: ['patience', 'self-growth', 'comparison'], gardens: [] },
  'Do you believe slow progress is still progress?':
    { tags: ['progress', 'mindset', 'self-growth'], gardens: [] },
  'Is there a question about your future you\'ve been avoiding?':
    { tags: ['future', 'avoidance', 'self-reflection'], gardens: [] },
  'Did you do the next right thing, even without a full plan?':
    { tags: ['decision', 'courage', 'self-growth'], gardens: [] },
  'Have you backed your intentions with action this week?':
    { tags: ['intention', 'action', 'self-growth'], gardens: [] },
  'Would you start the five-year project, knowing the years pass anyway?':
    { tags: ['long-term', 'commitment', 'self-growth'], gardens: [] },
  'Are you learning from people who are where you want to be?':
    { tags: ['growth', 'mentorship', 'ambition'], gardens: [] },
  'Do you give your goals room to evolve as you do?':
    { tags: ['goals', 'self-growth', 'flexibility'], gardens: [] },
  'Did you resist perfecting something that was already good enough?':
    { tags: ['self-growth', 'perfectionism', 'letting-go'], gardens: [] },
  'Have you noticed a fear shrinking the more you face it?':
    { tags: ['fear', 'self-growth', 'courage'], gardens: [] },
  'Are you closer to knowing what you want next?':
    { tags: ['clarity', 'direction', 'self-growth'], gardens: [] },
  'Do you let small wins count?':
    { tags: ['progress', 'self-growth', 'mindset'], gardens: [] },
  'Is there a course, book, or class waiting for your yes?':
    { tags: ['learning', 'growth', 'self-growth'], gardens: [] },
  'Did you show up today even though motivation didn\'t?':
    { tags: ['grit', 'motivation', 'habits'], gardens: [] },
  'Have you named what matters most to you right now?':
    { tags: ['values', 'direction', 'self-growth'], gardens: [] },
  'Would you respect your own no?':
    { tags: ['boundaries', 'courage', 'self-growth'], gardens: [] },
  'Are you saving some energy for your own dreams?':
    { tags: ['ambition', 'energy', 'self-growth'], gardens: [] },
  'Do you focus more on the work than the scoreboard?':
    { tags: ['discipline', 'process', 'focus'], gardens: [] },
  'Did you spend ten focused minutes on something that matters?':
    { tags: ['focus', 'progress', 'self-growth'], gardens: [] },
  'Have you let yourself want something big?':
    { tags: ['ambition', 'desire', 'self-growth'], gardens: [] },
  'Are you avoiding a task because it might reveal your limits?':
    { tags: ['fear', 'avoidance', 'self-growth'], gardens: [] },
  'Do you trust the process you\'ve built?':
    { tags: ['persistence', 'trust', 'systems'], gardens: [] },
  'Is there a goal you\'d pursue even if you might fail publicly?':
    { tags: ['goals', 'courage', 'risk'], gardens: [] },
  'Were you decisive about something small today?':
    { tags: ['decision-making', 'confidence', 'daily-life'], gardens: [] },
  'Have you given a new habit at least two honest weeks?':
    { tags: ['habits', 'patience', 'self-growth'], gardens: [] },
  'Would you tell a friend the goal you\'re scared to say out loud?':
    { tags: ['ambition', 'vulnerability', 'goals'], gardens: [] },
  'Do you plan rest the way you plan work?':
    { tags: ['rest', 'intention', 'self-care'], gardens: [] },
  'Did you notice resistance and move toward it anyway?':
    { tags: ['growth', 'courage', 'discomfort'], gardens: [] },
  'Have you earned your own trust lately?':
    { tags: ['discipline', 'self-trust', 'self-growth'], gardens: [] },
  'Are you doing fewer things, better?':
    { tags: ['priorities', 'focus', 'simplicity'], gardens: [] },
  'Do you ask for the stretch assignment?':
    { tags: ['ambition', 'career', 'self-growth'], gardens: [] },
  'Is there a voice of doubt you\'ve stopped believing?':
    { tags: ['self-doubt', 'growth', 'fear'], gardens: [] },
  'Did you end today knowing what tomorrow starts with?':
    { tags: ['intention', 'planning', 'clarity'], gardens: [] },
  'Has your own ability ever surprised you?':
    { tags: ['self-growth', 'confidence', 'surprise'], gardens: [] },
  'Would you keep learning even if no one ever tested you?':
    { tags: ['learning', 'curiosity', 'self-growth'], gardens: [] },
  'Are you willing to start from zero more than once?':
    { tags: ['courage', 'self-growth', 'resilience'], gardens: [] },
  'Do you leave room in your plans for being human?':
    { tags: ['self-compassion', 'planning', 'humility'], gardens: [] },
  'Did you single-task something important today?':
    { tags: ['focus', 'discipline', 'productivity'], gardens: [] },
  'Have you found meaning in the maintenance, not just the milestones?':
    { tags: ['purpose', 'routine', 'meaning'], gardens: [] },
  'Are you waiting to feel confident before you act?':
    { tags: ['fear', 'action', 'self-growth'], gardens: [] },
  'Do you know the difference between quitting and choosing?':
    { tags: ['decision', 'self-awareness', 'growth'], gardens: [] },
  'Is there a milestone you passed without celebrating?':
    { tags: ['milestones', 'self-growth', 'progress'], gardens: [] },
  'Did you turn envy into information about what you want?':
    { tags: ['envy', 'self-awareness', 'desire'], gardens: [] },
  'Have you built a habit that survives a bad day?':
    { tags: ['habits', 'discipline', 'consistency'], gardens: [] },
  'Would you still do your work if every job paid the same?':
    { tags: ['purpose', 'work', 'motivation'], gardens: [] },
  'Are you going deep on a few things instead of wide on everything?':
    { tags: ['focus', 'priorities', 'self-growth'], gardens: [] },
  'Do you end your day with one thing truly done?':
    { tags: ['productivity', 'completion', 'daily-habits'], gardens: [] },
  'Did you ask better questions today than yesterday?':
    { tags: ['curiosity', 'self-growth', 'reflection'], gardens: [] },
  'Have you released a goal that belonged to someone else\'s dream?':
    { tags: ['purpose', 'letting-go', 'self-growth'], gardens: [] },
  'Are you patient with the parts of growth you can\'t rush?':
    { tags: ['patience', 'self-growth', 'acceptance'], gardens: [] },
  'Do you act on feedback, or just collect it?':
    { tags: ['growth', 'feedback', 'self-growth'], gardens: [] },
  'Is there one bold ask you could make this month?':
    { tags: ['ambition', 'courage', 'goals'], gardens: [] },
  'Did you let go of how it should look and just begin?':
    { tags: ['progress', 'perfectionism', 'creativity'], gardens: [] },
  'Have you noticed your routines getting quieter and steadier?':
    { tags: ['discipline', 'habits', 'self-growth'], gardens: [] },
  'Would you forgive yourself quickly if a setback came today?':
    { tags: ['self-forgiveness', 'resilience', 'setbacks'], gardens: [] },
  'Is your busyness building anything?':
    { tags: ['purpose', 'productivity', 'direction'], gardens: [] },
  'Do you choose courage in small doses every day?':
    { tags: ['courage', 'habits', 'self-growth'], gardens: [] },
  'Was part of today spent on a long game?':
    { tags: ['legacy', 'patience', 'goals'], gardens: [] },
  'Have you checked whether your ladder leans on the right wall?':
    { tags: ['direction', 'purpose', 'self-reflection'], gardens: [] },
  'Are you okay not being the smartest person in the room?':
    { tags: ['humility', 'ego', 'self-growth'], gardens: [] },
  'Do you root for the version of you that\'s still learning?':
    { tags: ['self-growth', 'humility', 'self-compassion'], gardens: [] },
  'Is there a recent stumble that taught you something useful?':
    { tags: ['learning', 'self-growth', 'mistakes'], gardens: [] },
  'Did you choose consistency over intensity this week?':
    { tags: ['discipline', 'habits', 'self-growth'], gardens: [] },
  'Have you said yes to an opportunity that scared you?':
    { tags: ['courage', 'opportunity', 'self-growth'], gardens: [] },
  'Would you ship the imperfect thing tomorrow?':
    { tags: ['progress', 'creativity', 'perfectionism'], gardens: [] },
  'Are you steering your life, not just drifting through it?':
    { tags: ['direction', 'agency', 'self-growth'], gardens: [] },
  'Do you give hard problems a second sitting before quitting?':
    { tags: ['persistence', 'problem-solving', 'self-growth'], gardens: [] },
  'Did you notice a limiting story you tell about yourself?':
    { tags: ['growth', 'self-awareness', 'mindset'], gardens: [] },
  'Have you put a date on a dream?':
    { tags: ['dreams', 'intention', 'planning'], gardens: [] },
  'Are you energized by your goals more days than not?':
    { tags: ['ambition', 'goals', 'motivation'], gardens: [] },
  'Do you keep a record of what you\'ve learned the hard way?':
    { tags: ['learning', 'reflection', 'habits'], gardens: [] },
  'Is there a plateau you\'re mistaking for a dead end?':
    { tags: ['persistence', 'self-growth', 'progress'], gardens: [] },
  'Did you choose one priority and let the rest wait?':
    { tags: ['priorities', 'focus', 'time-management'], gardens: [] },
  'Have you defined success on your own terms?':
    { tags: ['success', 'clarity', 'values'], gardens: [] },
  'Would you try it knowing you\'d grow either way?':
    { tags: ['growth', 'risk', 'learning'], gardens: [] },
  'Are you afraid your best effort won\'t be enough?':
    { tags: ['fear', 'self-doubt', 'effort'], gardens: [] },
  'Do you start small enough that starting is easy?':
    { tags: ['habits', 'motivation', 'self-growth'], gardens: [] },
  'Did you trade comparison for curiosity today?':
    { tags: ['comparison', 'curiosity', 'mindset'], gardens: [] },
  'Has anything held your commitment for a full year?':
    { tags: ['persistence', 'commitment', 'self-growth'], gardens: [] },
  'Are you proud of a quiet improvement no one else noticed?':
    { tags: ['self-growth', 'progress', 'pride'], gardens: [] },
  'Do you know which habit you want to build next?':
    { tags: ['habits', 'clarity', 'self-growth'], gardens: [] },
  'Is there a tool or skill that would unlock your next chapter?':
    { tags: ['ambition', 'skills', 'self-growth'], gardens: [] },
  'Did you leave something better than you found it today?':
    { tags: ['legacy', 'contribution', 'daily-life'], gardens: [] },
  'Have you practiced saying no without a long apology?':
    { tags: ['boundaries', 'courage', 'self-growth'], gardens: [] },
  'Would you keep your goal if it took five more years?':
    { tags: ['goals', 'patience', 'commitment'], gardens: [] },
  'Are you mistaking motion for progress?':
    { tags: ['self-growth', 'clarity', 'productivity'], gardens: [] },
  'Did you pause at a finish line before chasing the next one?':
    { tags: ['patience', 'achievement', 'reflection'], gardens: [] },
  'Have you found your why for your hardest habit?':
    { tags: ['purpose', 'habits', 'motivation'], gardens: [] },
  'Do you coach yourself more than you criticize yourself?':
    { tags: ['humility', 'self-talk', 'self-growth'], gardens: [] },
  'Is there an excuse you\'ve outgrown?':
    { tags: ['self-growth', 'excuses', 'change'], gardens: [] },
  'Did you make progress on something with no deadline?':
    { tags: ['intention', 'self-growth', 'motivation'], gardens: [] },
  'Have you made a money choice lately that backs your future?':
    { tags: ['money', 'future-planning', 'legacy'], gardens: [] },
  'Would you rather grow slowly than not at all?':
    { tags: ['self-growth', 'patience', 'progress'], gardens: [] },
  'Are you finishing more than you\'re starting these days?':
    { tags: ['persistence', 'follow-through', 'self-growth'], gardens: [] },
  'Do you know what you\'d drop first if life got busy?':
    { tags: ['priorities', 'clarity', 'self-knowledge'], gardens: [] },
  'Did you meet yourself with grace after missing a target?':
    { tags: ['self-compassion', 'goals', 'humility'], gardens: [] },
  'Have you picked the next thing you want to learn?':
    { tags: ['learning', 'goals', 'self-growth'], gardens: [] },
  'Are you sticking with something long enough to get good?':
    { tags: ['grit', 'persistence', 'self-growth'], gardens: [] },
  'Do you trust that effort adds up, even on flat days?':
    { tags: ['persistence', 'effort', 'mindset'], gardens: [] },
  'Is there a brave email, ask, or application you could send?':
    { tags: ['courage', 'opportunity', 'action'], gardens: [] },
  'Did you water something today that blooms later?':
    { tags: ['patience', 'effort', 'growth'], gardens: [] },
  'Have you let curiosity choose one of your goals?':
    { tags: ['goals', 'curiosity', 'self-growth'], gardens: [] },
  'Are you willing to be wrong on the way to being good?':
    { tags: ['humility', 'self-growth', 'learning'], gardens: [] },
  'Do you end most weeks a little wiser than you started?':
    { tags: ['learning', 'self-growth', 'reflection'], gardens: [] },
  'Did you keep showing up for the person you\'re becoming?':
    { tags: ['growth', 'consistency', 'self-becoming'], gardens: [] },
  'Do you lick the batter spoon when you bake?':
    { tags: ['baking', 'food', 'habits'], gardens: [] },
  'Did you enjoy a snack you didn\'t really need today?':
    { tags: ['food', 'indulgence', 'daily-life'], gardens: [] },
  'Do you have a favorite mug you quietly guard?':
    { tags: ['comfort', 'home', 'habits'], gardens: [] },
  'Have you ever eaten cereal for dinner?':
    { tags: ['food', 'carefree', 'fun'], gardens: [] },
  'Did you sip something warm and cozy this week?':
    { tags: ['comfort', 'cozy', 'small-joys'], gardens: [] },
  'Would you say yes to sprinkles on almost anything?':
    { tags: ['playful', 'food', 'whimsy'], gardens: [] },
  'Has the bigger half ever mysteriously ended up on your plate?':
    { tags: ['indulgence', 'humor', 'habits'], gardens: [] },
  'Do you save the best bite for last?':
    { tags: ['food', 'delight', 'habits'], gardens: [] },
  'Do you eat ice cream straight from the tub sometimes?':
    { tags: ['indulgence', 'food', 'habits'], gardens: [] },
  'Have you smiled at the smell of fresh bread or coffee recently?':
    { tags: ['delight', 'senses', 'everyday-joy'], gardens: [] },
  'Have you ever made a snack plate feel like a tiny feast?':
    { tags: ['food', 'play', 'whimsy'], gardens: [] },
  'Do you get extra happy when the fries are crispy?':
    { tags: ['joy', 'food', 'small-pleasures'], gardens: [] },
  'Would you order the same meal twice in one day?':
    { tags: ['food', 'indulgence', 'preference'], gardens: [] },
  'Would you eat birthday cake for breakfast?':
    { tags: ['food', 'fun', 'carefree'], gardens: [] },
  'Do you still blow bubbles in your drink through a straw?':
    { tags: ['silly', 'playful', 'childhood'], gardens: [] },
  'Did you try a weird-but-wonderful food combo recently?':
    { tags: ['food', 'curiosity', 'experiments'], gardens: [] },
  'Do you sneak a taste while cooking?':
    { tags: ['cooking', 'playful', 'food'], gardens: [] },
  'Have you ever blamed the dog for something you did?':
    { tags: ['pets', 'honesty', 'humor'], gardens: [] },
  'Do you have a secret snack stash?':
    { tags: ['food', 'indulgence', 'habits'], gardens: [] },
  'Has a perfect strawberry ever made your whole day?':
    { tags: ['delight', 'food', 'small-joys'], gardens: [] },
  'Would you pick the booth over the table every time?':
    { tags: ['preferences', 'comfort', 'dining'], gardens: [] },
  'Did you get cozy under a blanket this week?':
    { tags: ['comfort', 'coziness', 'home'], gardens: [] },
  'Did you linger in bed an extra hour just because recently?':
    { tags: ['rest', 'leisure', 'self-care'], gardens: [] },
  'Do you have a favorite cozy corner at home?':
    { tags: ['comfort', 'home', 'space'], gardens: [] },
  'Do you love falling asleep to the sound of rain?':
    { tags: ['peace', 'sleep', 'comfort'], gardens: [] },
  'Have you slid into fresh sheets recently and loved it?':
    { tags: ['comfort', 'small-joys', 'rest'], gardens: [] },
  'Do you own a hoodie that feels like a hug?':
    { tags: ['comfort', 'clothing', 'coziness'], gardens: [] },
  'Could you happily nap in a sunbeam like a cat?':
    { tags: ['rest', 'comfort', 'simple-pleasures'], gardens: [] },
  'Did you light a candle just for the mood recently?':
    { tags: ['ambiance', 'small-joys', 'home'], gardens: [] },
  'Can you make hot chocolate from scratch?':
    { tags: ['food', 'skills', 'warmth'], gardens: [] },
  'Do you keep special socks just for lounging?':
    { tags: ['comfort', 'home', 'small-joys'], gardens: [] },
  'Would you call a rainy afternoon indoors a perfect day?':
    { tags: ['peace', 'rest', 'contentment'], gardens: [] },
  'Did you wrap your hands around a warm mug today?':
    { tags: ['warmth', 'comfort', 'small-moments'], gardens: [] },
  'Did you snooze your alarm and enjoy every minute this week?':
    { tags: ['rest', 'mornings', 'carefree'], gardens: [] },
  'Can you toast a marshmallow to golden perfection?':
    { tags: ['food', 'skills', 'outdoors'], gardens: [] },
  'Did you say hi to a stranger\'s dog this week?':
    { tags: ['animals', 'warmth', 'small-joys'], gardens: [] },
  'Has any pet of yours had a long, dramatic full name?':
    { tags: ['pets', 'names', 'humor'], gardens: [] },
  'Do you watch funny animal videos more often than you would admit?':
    { tags: ['delight', 'humor', 'habits'], gardens: [] },
  'Do you stop to watch squirrels do their thing?':
    { tags: ['curiosity', 'nature', 'presence'], gardens: [] },
  'Do you narrate your pet\'s inner thoughts out loud?':
    { tags: ['humor', 'pets', 'play'], gardens: [] },
  'Would you cross the street to pet a fluffy dog?':
    { tags: ['dogs', 'warmth', 'impulse'], gardens: [] },
  'Has a cat ever decided where you get to sit?':
    { tags: ['cats', 'warmth', 'everyday'], gardens: [] },
  'Have you stopped to listen to birdsong recently?':
    { tags: ['peace', 'nature', 'mindfulness'], gardens: [] },
  'Do you apologize to pets when you move them?':
    { tags: ['pets', 'playfulness', 'habits'], gardens: [] },
  'Do you greet animals before greeting their humans?':
    { tags: ['animals', 'habits', 'humor'], gardens: [] },
  'Have you caught snowflakes on your tongue as an adult?':
    { tags: ['whimsy', 'play', 'seasons'], gardens: [] },
  'Did you step outside just to feel the sun this week?':
    { tags: ['peace', 'outdoors', 'self-care'], gardens: [] },
  'Can you smell rain coming before it arrives?':
    { tags: ['senses', 'weather', 'wonder'], gardens: [] },
  'Do you aim for the crunchiest leaf on the sidewalk?':
    { tags: ['autumn', 'walking', 'small-joys'], gardens: [] },
  'Have you ever watched a sunset until the very end?':
    { tags: ['beauty', 'nature', 'presence'], gardens: [] },
  'Have you ever chased a rainbow to get a better look?':
    { tags: ['wonder', 'nature', 'memory'], gardens: [] },
  'Would you walk barefoot on warm grass right now?':
    { tags: ['nature', 'spontaneity', 'small-joys'], gardens: [] },
  'Did you pocket a cool rock or shell recently?':
    { tags: ['curiosity', 'nature', 'play'], gardens: [] },
  'Did you open a window just for the breeze today?':
    { tags: ['home', 'small-joys', 'fresh-air'], gardens: [] },
  'Have you spun around until dizzy in the past year?':
    { tags: ['silly', 'play', 'fun'], gardens: [] },
  'Do you smile at the smell of fresh-cut grass?':
    { tags: ['nostalgia', 'senses', 'simple-joys'], gardens: [] },
  'Were you ever up past bedtime just to look at the stars?':
    { tags: ['wonder', 'stars', 'night'], gardens: [] },
  'Did you stop to smell a flower recently?':
    { tags: ['beauty', 'presence', 'small-moments'], gardens: [] },
  'Did you hum a tune without noticing today?':
    { tags: ['joy', 'music', 'everyday'], gardens: [] },
  'Do you make up your own words to songs?':
    { tags: ['music', 'play', 'creation'], gardens: [] },
  'Do you have a song that instantly lifts your mood?':
    { tags: ['music', 'joy', 'mood'], gardens: [] },
  'Have you played air guitar or air drums this year?':
    { tags: ['play', 'music', 'fun'], gardens: [] },
  'Did you turn up the volume for a favorite song this week?':
    { tags: ['music', 'joy', 'small-moments'], gardens: [] },
  'Do you hold full concerts in your car sometimes?':
    { tags: ['music', 'humor', 'joy'], gardens: [] },
  'Would you dance in the kitchen while dinner cooks?':
    { tags: ['play', 'joy', 'spontaneity'], gardens: [] },
  'Do you replay songs just to hear the best part again?':
    { tags: ['music', 'delight', 'habits'], gardens: [] },
  'Do you whistle when you\'re in a good mood?':
    { tags: ['mood', 'habits', 'joy'], gardens: [] },
  'Did you grin at a song from your childhood recently?':
    { tags: ['nostalgia', 'music', 'joy'], gardens: [] },
  'Was a hairbrush ever your microphone?':
    { tags: ['silly', 'childhood', 'music'], gardens: [] },
  'Have you ever gone down a slide as an adult?':
    { tags: ['play', 'whimsy', 'childhood'], gardens: [] },
  'Do you sometimes skip a few steps instead of walking?':
    { tags: ['movement', 'play', 'habits'], gardens: [] },
  'Have you blown dandelion fluff into the wind lately?':
    { tags: ['whimsy', 'nature', 'play'], gardens: [] },
  'Have you popped bubble wrap just for the joy of it?':
    { tags: ['play', 'small-joys', 'sensory'], gardens: [] },
  'Would you race someone to the car just for fun?':
    { tags: ['spontaneous', 'play', 'fun'], gardens: [] },
  'Would you join a game of tag if invited right now?':
    { tags: ['play', 'spontaneity', 'fun'], gardens: [] },
  'Have you been on a swing in the past year?':
    { tags: ['nostalgia', 'play', 'childhood'], gardens: [] },
  'Did you rewatch a cartoon from your childhood recently?':
    { tags: ['nostalgia', 'childhood', 'tv'], gardens: [] },
  'Have you ever drawn a face on a foggy window?':
    { tags: ['childhood', 'play', 'small-joys'], gardens: [] },
  'Do you still avoid stepping on sidewalk cracks sometimes?':
    { tags: ['habits', 'play', 'childhood'], gardens: [] },
  'Have you ever played the-floor-is-lava as an adult, even mentally?':
    { tags: ['play', 'silly', 'childhood'], gardens: [] },
  'Did you build a sandcastle in the last few years?':
    { tags: ['play', 'creation', 'memories'], gardens: [] },
  'Have you flown a kite since childhood?':
    { tags: ['nostalgia', 'play', 'outdoors'], gardens: [] },
  'Would you still order off the kids\' menu if you could?':
    { tags: ['playful', 'food', 'preferences'], gardens: [] },
  'Have you ever kept a balloon long after the party?':
    { tags: ['whimsy', 'memory', 'keepsakes'], gardens: [] },
  'Do you remember your favorite childhood snack with a smile?':
    { tags: ['nostalgia', 'childhood', 'food'], gardens: [] },
  'Have you colored in a coloring book as an adult?':
    { tags: ['coloring', 'play', 'creativity'], gardens: [] },
  'Have you ever hopscotched across a chalk grid you found?':
    { tags: ['play', 'spontaneity', 'childhood'], gardens: [] },
  'Did you blow bubbles outdoors in the past year?':
    { tags: ['play', 'whimsy', 'outdoors'], gardens: [] },
  'Do you still get excited the night before your birthday?':
    { tags: ['joy', 'birthday', 'anticipation'], gardens: [] },
  'Have you ever caught fireflies on a summer night?':
    { tags: ['childhood', 'nature', 'summer'], gardens: [] },
  'Have you pretended not to see someone to avoid small talk?':
    { tags: ['humor', 'social', 'avoidance'], gardens: [] },
  'Can you still do a cartwheel?':
    { tags: ['play', 'movement', 'body'], gardens: [] },
  'Did you take the long way home just to finish a song?':
    { tags: ['spontaneity', 'music', 'small-joys'], gardens: [] },
  'Have you said \'one more episode\' and meant three?':
    { tags: ['humor', 'habits', 'leisure'], gardens: [] },
  'Do you sometimes \'not see\' a chore until tomorrow?':
    { tags: ['chores', 'procrastination', 'everyday'], gardens: [] },
  'Have you ever snuck snacks into a movie theater?':
    { tags: ['movies', 'rule-breaking', 'fun'], gardens: [] },
  'Did you stay up way too late having fun this week?':
    { tags: ['carefree', 'fun', 'sleep'], gardens: [] },
  'Can you still recite a jingle from your childhood?':
    { tags: ['childhood', 'memory', 'music'], gardens: [] },
  'Do you shake presents to guess what is inside?':
    { tags: ['playful', 'curiosity', 'habits'], gardens: [] },
  'Have you eaten frosting straight from the container?':
    { tags: ['food', 'indulgence', 'confessions'], gardens: [] },
  'Would a big red button labeled \'do not press\' tempt you?':
    { tags: ['humor', 'curiosity', 'impulse'], gardens: [] },
  'Did you skip making the bed and feel fine about it today?':
    { tags: ['carefree', 'chores', 'mood'], gardens: [] },
  'Can you raise just one eyebrow on command?':
    { tags: ['quirks', 'body', 'curiosity'], gardens: [] },
  'Have you ever peeked at the last page of a book first?':
    { tags: ['reading', 'habits', 'curiosity'], gardens: [] },
  'Have you worn the same comfy outfit two days in a row?':
    { tags: ['comfort', 'clothing', 'everyday'], gardens: [] },
  'Have you ever danced a little in an empty elevator?':
    { tags: ['playfulness', 'spontaneous', 'fun'], gardens: [] },
  'Have you ever laughed so hard you snorted?':
    { tags: ['laughter', 'humor', 'memory'], gardens: [] },
  'Have you ever practiced an award speech in the mirror?':
    { tags: ['daydreams', 'playful', 'self'], gardens: [] },
  'Have you ever argued with a GPS out loud?':
    { tags: ['driving', 'technology', 'humor'], gardens: [] },
  'Have you waved back at a wave meant for someone behind you?':
    { tags: ['humor', 'everyday', 'awkward-moments'], gardens: [] },
  'Did you catch something before it hit the floor today?':
    { tags: ['reflexes', 'everyday', 'small-wins'], gardens: [] },
  'Can you stop the microwave with exactly one second left?':
    { tags: ['reflexes', 'kitchen', 'games'], gardens: [] },
  'Have you hit every green light on a drive recently?':
    { tags: ['driving', 'luck', 'everyday'], gardens: [] },
  'Have you ever nailed a parallel park on the first try?':
    { tags: ['driving', 'small-wins', 'delight'], gardens: [] },
  'Did you find the perfect parking spot this week?':
    { tags: ['luck', 'everyday', 'delight'], gardens: [] },
  'Have you ever caught a tossed snack in your mouth first try?':
    { tags: ['food', 'fun', 'coordination'], gardens: [] },
  'Has a package ever arrived early and made you feel like a winner?':
    { tags: ['delight', 'small-wins', 'surprise'], gardens: [] },
  'Did you untangle a stubborn knot and feel victorious?':
    { tags: ['small-wins', 'delight', 'everyday'], gardens: [] },
  'Can you flip a pancake without losing it?':
    { tags: ['cooking', 'kitchen-skills', 'fun'], gardens: [] },
  'Did you wake up before your alarm and feel great today?':
    { tags: ['mornings', 'energy', 'sleep'], gardens: [] },
  'Have you ever folded a fitted sheet correctly and felt smug?':
    { tags: ['delight', 'chores', 'small-wins'], gardens: [] },
  'Did you remember why you walked into the room today?':
    { tags: ['memory', 'everyday', 'humor'], gardens: [] },
  'Did you nail a high-five today?':
    { tags: ['fun', 'small-wins', 'everyday'], gardens: [] },
  'Has the shopping cart with perfect wheels ever found you?':
    { tags: ['everyday', 'small-joys', 'luck'], gardens: [] },
  'Did you find your keys on the first try today?':
    { tags: ['everyday', 'small-wins', 'luck'], gardens: [] },
  'Have you opened a jar nobody else could?':
    { tags: ['delight', 'everyday-wins', 'lighthearted'], gardens: [] },
  'Have you ever guessed the time exactly without looking?':
    { tags: ['curiosity', 'time', 'instinct'], gardens: [] },
  'Have you made it home on one percent battery and felt lucky?':
    { tags: ['luck', 'near-miss', 'everyday-life'], gardens: [] },
  'Have you peeled a sticker off in one perfect piece?':
    { tags: ['delight', 'small-joys'], gardens: [] },
  'Did you make a funny face at yourself in the mirror today?':
    { tags: ['silly', 'play', 'self'], gardens: [] },
  'Do you give inanimate objects little personalities?':
    { tags: ['whimsy', 'imagination', 'play'], gardens: [] },
  'Have you ever thanked an appliance for doing its job?':
    { tags: ['humor', 'everyday', 'gratitude'], gardens: [] },
  'Did you wear a fun accessory just because today?':
    { tags: ['joy', 'self-expression', 'play'], gardens: [] },
  'Have you ever raced the microwave to finish a small task?':
    { tags: ['habits', 'play', 'kitchen'], gardens: [] },
  'Would you wear a costume with zero occasion?':
    { tags: ['fun', 'costumes', 'silliness'], gardens: [] },
  'Have you balanced something on your head just to see?':
    { tags: ['playfulness', 'curiosity', 'whimsy'], gardens: [] },
  'Do you add sound effects to everyday actions?':
    { tags: ['silly', 'play', 'habits'], gardens: [] },
  'Have you ever slid across the floor in socks?':
    { tags: ['childhood', 'fun', 'memory'], gardens: [] },
  'Did you make someone laugh today?':
    { tags: ['humor', 'connection', 'joy'], gardens: [] },
  'Do you know from experience that you cannot lick your elbow?':
    { tags: ['silly', 'body', 'experience'], gardens: [] },
  'Have you pushed a pull door and laughed at yourself?':
    { tags: ['humor', 'everyday', 'lightness'], gardens: [] },
  'Have you ever had a staring contest with a pet?':
    { tags: ['pets', 'playful', 'fun'], gardens: [] },
  'Would you jump into a ball pit right now if offered?':
    { tags: ['play', 'spontaneity', 'fun'], gardens: [] },
  'Did you do a little victory dance recently?':
    { tags: ['joy', 'celebration', 'play'], gardens: [] },
  'Have you ever ridden a shopping cart like a scooter?':
    { tags: ['fun', 'playfulness', 'memories'], gardens: [] },
  'Have you given yourself a gold star, literal or imaginary?':
    { tags: ['self-kindness', 'playful', 'celebration'], gardens: [] },
  'Can you make at least one convincing animal noise?':
    { tags: ['humor', 'play', 'skills'], gardens: [] },
  'Have you ever named a houseplant?':
    { tags: ['whimsy', 'plants', 'play'], gardens: [] },
  'Have you ever followed a butterfly to see where it goes?':
    { tags: ['curiosity', 'nature', 'childhood'], gardens: [] },
  'Did something tiny fill you with wonder today?':
    { tags: ['wonder', 'noticing', 'everyday'], gardens: [] },
  'Have you ever searched for a four-leaf clover?':
    { tags: ['childhood', 'nature', 'play'], gardens: [] },
  'Would you pick the colorful umbrella over the black one?':
    { tags: ['color', 'preferences', 'playful'], gardens: [] },
  'Have you watched a bee bumble around flowers lately?':
    { tags: ['nature', 'wonder', 'observation'], gardens: [] },
  'Would you stop to watch a street performer?':
    { tags: ['curiosity', 'everyday', 'presence'], gardens: [] },
  'Have you ever waved at a passing train or boat?':
    { tags: ['warmth', 'play', 'memories'], gardens: [] },
  'Did you notice something new on a familiar street recently?':
    { tags: ['observation', 'curiosity', 'everyday'], gardens: [] },
  'Have you ever built a tiny snowman on a car hood?':
    { tags: ['whimsy', 'winter', 'play'], gardens: [] },
  'Do you chat with your plants sometimes?':
    { tags: ['plants', 'whimsy', 'habits'], gardens: [] },
  'Have you watched popcorn pop through the microwave window?':
    { tags: ['curiosity', 'small-moments', 'observation'], gardens: [] },
  'Have you ever watched a thunderstorm from somewhere cozy?':
    { tags: ['wonder', 'memory', 'weather'], gardens: [] },
  'Do you sniff old books on purpose?':
    { tags: ['books', 'senses', 'small-joys'], gardens: [] },
  'Have you left a kind note for a stranger to find?':
    { tags: ['kindness', 'strangers', 'warmth'], gardens: [] },
  'Would you take the scenic route with no schedule today?':
    { tags: ['spontaneity', 'leisure', 'freedom'], gardens: [] },
  'Have you ever watched a candle flame just because?':
    { tags: ['stillness', 'peace', 'attention'], gardens: [] },
  'Did you get a really good stretch in today?':
    { tags: ['body', 'movement', 'comfort'], gardens: [] },
  'Have you laughed at a meme so hard you saved it?':
    { tags: ['humor', 'internet', 'joy'], gardens: [] },
  'Do you keep a funny photo that always cheers you up?':
    { tags: ['comfort', 'joy', 'memories'], gardens: [] },
  'Have you ever gotten the giggles at the worst possible time?':
    { tags: ['humor', 'embarrassment', 'memories'], gardens: [] },
  'Did you enjoy doing absolutely nothing for a while today?':
    { tags: ['rest', 'peace', 'stillness'], gardens: [] },
  'Did you trade smiles with a stranger this week?':
    { tags: ['connection', 'kindness', 'strangers'], gardens: [] },
  'Do you celebrate tiny wins with snacks?':
    { tags: ['treats', 'rewards', 'small-wins'], gardens: [] },
  'Have you ever saved a voicemail just because it was funny?':
    { tags: ['memory', 'humor', 'nostalgia'], gardens: [] },
  'Did you wear sunglasses indoors just to feel cool?':
    { tags: ['playful', 'silly', 'style'], gardens: [] },
  'Have you cheered out loud when your food arrived?':
    { tags: ['delight', 'food', 'joy'], gardens: [] },
  'Have you ever fist-pumped alone after good news?':
    { tags: ['joy', 'celebration', 'solo'], gardens: [] },
  'Do you take the stairs two at a time when you are happy?':
    { tags: ['joy', 'body', 'habits'], gardens: [] },
  'Have you bought yourself flowers just because?':
    { tags: ['self-care', 'joy', 'small-treats'], gardens: [] },
  'Do you save greeting cards that made you laugh?':
    { tags: ['nostalgia', 'keepsakes', 'humour'], gardens: [] },
  'Have you toasted to something tiny, like it being Tuesday?':
    { tags: ['whimsy', 'celebration', 'everyday-joy'], gardens: [] },
  'Has one of your own dreams ever woken you up laughing?':
    { tags: ['dreams', 'humor', 'sleep'], gardens: [] },
  'Have you ever cheered for total strangers at a race?':
    { tags: ['warmth', 'kindness', 'community'], gardens: [] },
  'Did you reread a comfort book or comic recently?':
    { tags: ['reading', 'comfort', 'habits'], gardens: [] },
  'Have you ever applauded at the end of a movie at home?':
    { tags: ['silly', 'movies', 'habits'], gardens: [] },
  'Is your laugh louder than you mean it to be?':
    { tags: ['laughter', 'joy', 'self-image'], gardens: [] },
  'Have you ever made a meal entirely of appetizers?':
    { tags: ['food', 'indulgence', 'memories'], gardens: [] },
  'Have you ever laughed in a quiet place and made it worse?':
    { tags: ['humor', 'memories', 'laughter'], gardens: [] },
  'Do you keep one drawer full of delightful junk?':
    { tags: ['home', 'clutter', 'light'], gardens: [] },
  'Is there fun cereal in your pantry right now?':
    { tags: ['food', 'indulgence', 'playful'], gardens: [] },
  'Have you ever given yourself a bubble-bath beard?':
    { tags: ['play', 'childhood', 'fun'], gardens: [] },
  'Have you played with your food as an adult?':
    { tags: ['food', 'play', 'fun'], gardens: [] },
  'Have you posed for a goofy photo with a statue?':
    { tags: ['photos', 'fun', 'travel'], gardens: [] },
  'Would you pick the window seat just for the view?':
    { tags: ['beauty', 'travel', 'small-pleasures'], gardens: [] },
  'Did you deliver a truly terrible pun today?':
    { tags: ['humor', 'wordplay', 'everyday'], gardens: [] },
  'Have you kept laughing at a joke days after hearing it?':
    { tags: ['joy', 'humor', 'memory'], gardens: [] },
  'Has a vending machine ever dropped two and made your day?':
    { tags: ['delight', 'small-joys', 'luck'], gardens: [] },
  'Have you done a cannonball into a pool as an adult?':
    { tags: ['fun', 'carefree', 'play'], gardens: [] },
  'Would you make a goofy face in a serious photo on purpose?':
    { tags: ['playfulness', 'humor', 'spontaneity'], gardens: [] },
  'Have you ever tidied one tiny drawer and felt unstoppable?':
    { tags: ['tidying', 'small-wins', 'delight'], gardens: [] },
  'Would you celebrate a half-birthday?':
    { tags: ['celebration', 'whimsy', 'milestones'], gardens: [] },
  'Have you ridden a carousel as an adult?':
    { tags: ['nostalgia', 'play', 'childhood'], gardens: [] },
  'Did you catch a sunrise just because you were awake?':
    { tags: ['sunrise', 'beauty', 'moments'], gardens: [] },
  'Have you ever skipped stones across the water?':
    { tags: ['play', 'outdoors', 'memory'], gardens: [] },
  'Would you pick the fun bandage over the plain one?':
    { tags: ['fun', 'choices', 'playful'], gardens: [] },
  'Have you ever held a door dramatically like a fancy doorman?':
    { tags: ['silly', 'humor', 'everyday'], gardens: [] },
  'Have you bought a toy \'for a kid\' that was really for you?':
    { tags: ['toys', 'self-indulgence', 'play'], gardens: [] },
  'Do you still get a little excited seeing a fire truck go by?':
    { tags: ['wonder', 'childhood', 'joy'], gardens: [] },
  'Have you finished the popcorn before the movie even started?':
    { tags: ['snacks', 'movies', 'indulgence'], gardens: [] },
  'Did you give a stranger a compliment recently?':
    { tags: ['kindness', 'strangers', 'warmth'], gardens: [] },
  'Have you giggled at your own autocorrect fail?':
    { tags: ['humor', 'texting', 'everyday'], gardens: [] },
  'Would you go barefoot all summer if you could?':
    { tags: ['summer', 'carefree', 'comfort'], gardens: [] },
  'Have you worn a paper crown from a party or kids\' meal?':
    { tags: ['whimsy', 'play', 'memories'], gardens: [] },
  'Did you share a snack with a pet today?':
    { tags: ['pets', 'warmth', 'daily'], gardens: [] },
  'Have you ever kept a fortune-cookie fortune in your wallet?':
    { tags: ['keepsakes', 'whimsy', 'habits'], gardens: [] },
  'Have you ever rated your own sneeze out of ten?':
    { tags: ['silly', 'everyday', 'humour'], gardens: [] },
  'Did you learn a fun new word and use it immediately?':
    { tags: ['language', 'learning', 'words'], gardens: [] },
  'Have you ever turned a cardboard box into something fun?':
    { tags: ['creativity', 'play', 'childhood'], gardens: [] },
  'Do you save special stickers for the \'perfect spot\'?':
    { tags: ['whimsy', 'habits', 'play'], gardens: [] },
  'Have you caught yourself smiling for no reason recently?':
    { tags: ['joy', 'mood', 'present-moment'], gardens: [] },
  'Did you bury your face in laundry warm from the dryer recently?':
    { tags: ['comfort', 'small-joys', 'senses'], gardens: [] },
  'Have you ever settled something real with rock-paper-scissors?':
    { tags: ['playful', 'decisions', 'games'], gardens: [] },
  'Do you do the little thank-you run when someone holds a door?':
    { tags: ['humor', 'everyday', 'manners'], gardens: [] },
  'Can you fold a paper airplane that actually flies?':
    { tags: ['creation', 'skills', 'play'], gardens: [] },
  'Would you stop for a kid\'s lemonade stand every time?':
    { tags: ['kindness', 'warmth', 'community'], gardens: [] },
  'Have you laughed until your cheeks hurt this month?':
    { tags: ['laughter', 'joy', 'fun'], gardens: [] },
  'Did today include at least one tiny moment of fun?':
    { tags: ['joy', 'daily-life', 'fun'], gardens: [] },
  'Have you ever clapped at the end of a movie?':
    { tags: ['joy', 'movies', 'habits'], gardens: [] },
  'Do you stay through the credits hoping for one more scene?':
    { tags: ['movies', 'fandom', 'habits'], gardens: [] },
  'Have you walked out of a theater feeling like a different person?':
    { tags: ['movies', 'art', 'transformation'], gardens: [] },
  'Did you ever pretend to like a movie because everyone else did?':
    { tags: ['taste', 'conformity', 'honesty'], gardens: [] },
  'Is there a movie you love that the critics hated?':
    { tags: ['movies', 'taste', 'opinions'], gardens: [] },
  'Have you watched a film alone in an empty theater?':
    { tags: ['escapism', 'movies', 'solitude'], gardens: [] },
  'Would you rather rewatch an old favorite than risk something new?':
    { tags: ['comfort', 'habits', 'preferences'], gardens: [] },
  'Did a movie villain ever make more sense to you than the hero?':
    { tags: ['movies', 'curiosity', 'perspective'], gardens: [] },
  'Have you ever covered your eyes during a scary scene?':
    { tags: ['movies', 'fear', 'habits'], gardens: [] },
  'Are you someone who checks reviews before pressing play?':
    { tags: ['taste', 'media', 'habits'], gardens: [] },
  'Did a documentary ever send you down a research spiral?':
    { tags: ['documentaries', 'curiosity', 'learning'], gardens: [] },
  'Have you ever cried at a movie trailer?':
    { tags: ['movies', 'emotions', 'resonance'], gardens: [] },
  'Do you talk back to the screen when characters make bad choices?':
    { tags: ['tv', 'humor', 'habits'], gardens: [] },
  'Would you watch a three-hour movie without checking your phone?':
    { tags: ['focus', 'attention', 'entertainment'], gardens: [] },
  'Have you fallen asleep during a movie you swore you\'d finish?':
    { tags: ['movies', 'sleep', 'humor'], gardens: [] },
  'Did you ever see the same movie twice in theaters?':
    { tags: ['movies', 'fandom', 'memories'], gardens: [] },
  'Do you remember the first movie that ever scared you?':
    { tags: ['memory', 'movies', 'childhood'], gardens: [] },
  'Has a film score ever given you chills?':
    { tags: ['music', 'film', 'wonder'], gardens: [] },
  'Is the book usually better than the movie, in your heart?':
    { tags: ['taste', 'books', 'movies'], gardens: [] },
  'Have you ever defended a sequel nobody else liked?':
    { tags: ['fandom', 'movies', 'opinions'], gardens: [] },
  'Have you promised yourself just one more episode, then lied?':
    { tags: ['habits', 'entertainment', 'self-honesty'], gardens: [] },
  'Did a season finale ever leave you staring at the ceiling?':
    { tags: ['tv', 'emotion', 'immersion'], gardens: [] },
  'Do you save the last episodes because you don\'t want a show to end?':
    { tags: ['tv', 'habits', 'attachment'], gardens: [] },
  'Have you ever grieved a canceled show?':
    { tags: ['pop-culture', 'loss', 'attachment'], gardens: [] },
  'Would you spoil a twist for someone who annoyed you?':
    { tags: ['playful', 'spoilers', 'mischief'], gardens: [] },
  'Do you skip the intro, every single time?':
    { tags: ['habits', 'streaming', 'playful'], gardens: [] },
  'Have you rewatched a series finale just to feel it again?':
    { tags: ['nostalgia', 'tv', 'rewatching'], gardens: [] },
  'Did you ever fall for a show everyone said you\'d hate?':
    { tags: ['taste', 'tv', 'preferences'], gardens: [] },
  'Is there a show you only watch when you\'re sad?':
    { tags: ['comfort', 'tv', 'emotions'], gardens: [] },
  'Have you ever watched a show just to talk about it with someone?':
    { tags: ['tv', 'fandom', 'connection'], gardens: [] },
  'Did a plot twist ever make you gasp out loud?':
    { tags: ['stories', 'surprise', 'entertainment'], gardens: [] },
  'Are you secretly fluent in reality TV?':
    { tags: ['tv', 'pop-culture', 'humor'], gardens: [] },
  'Have you ever finished a show out of pure stubbornness?':
    { tags: ['tv', 'habits', 'humor'], gardens: [] },
  'Would you cancel plans to watch a new episode the night it drops?':
    { tags: ['fandom', 'tv', 'priorities'], gardens: [] },
  'Do you trust a friend\'s recommendation over an algorithm\'s?':
    { tags: ['recommendations', 'trust', 'friendship'], gardens: [] },
  'Has a TV character ever felt like a friend?':
    { tags: ['television', 'comfort', 'connection'], gardens: [] },
  'Did you ever watch an entire season in a weekend?':
    { tags: ['tv', 'binge-watching', 'leisure'], gardens: [] },
  'Have you rewound a scene three times because it was perfect?':
    { tags: ['movies', 'tv', 'enjoyment'], gardens: [] },
  'Have you kept watching a show long after it stopped being good?':
    { tags: ['tv', 'habits', 'fandom'], gardens: [] },
  'After an episode ends, do you go read the recaps too?':
    { tags: ['curiosity', 'tv', 'habits'], gardens: [] },
  'Have you ever made a playlist for someone you cared about?':
    { tags: ['music', 'relationships', 'expression'], gardens: [] },
  'Do you sing in the car like no one\'s watching?':
    { tags: ['joy', 'music', 'spontaneity'], gardens: [] },
  'Has a song ever brought back a memory you\'d forgotten?':
    { tags: ['music', 'memory', 'nostalgia'], gardens: [] },
  'Does it feel like betrayal when a favorite band changes sound?':
    { tags: ['music', 'fandom', 'change'], gardens: [] },
  'Have you ever danced alone in your kitchen?':
    { tags: ['joy', 'play', 'spontaneity'], gardens: [] },
  'Did you ever buy an album just for the cover art?':
    { tags: ['music', 'taste', 'aesthetics'], gardens: [] },
  'Is there a song you avoid because of who it reminds you of?':
    { tags: ['memory', 'music', 'relationships'], gardens: [] },
  'Have you ever air-guitared a solo with full commitment?':
    { tags: ['music', 'play', 'self-expression'], gardens: [] },
  'Would you defend your guilty-pleasure song in public?':
    { tags: ['music', 'taste', 'authenticity'], gardens: [] },
  'Can you name the first album you ever owned?':
    { tags: ['music', 'nostalgia', 'memory'], gardens: [] },
  'Has a live version ever ruined the studio version for you?':
    { tags: ['music', 'taste', 'listening'], gardens: [] },
  'Have you lost your voice from singing at a concert?':
    { tags: ['music', 'joy', 'concerts'], gardens: [] },
  'Do you make playlists for moments that haven\'t happened yet?':
    { tags: ['creation', 'music', 'imagination'], gardens: [] },
  'Did your music taste come from someone you loved?':
    { tags: ['nostalgia', 'music', 'relationships'], gardens: [] },
  'Can a great soundtrack save a mediocre movie for you?':
    { tags: ['music', 'movies', 'taste'], gardens: [] },
  'Have you ever learned every word to a song in another language?':
    { tags: ['music', 'language', 'immersion'], gardens: [] },
  'Would you let a stranger scroll through your playlists?':
    { tags: ['music', 'privacy', 'self-expression'], gardens: [] },
  'Have you recognized a song from its very first second?':
    { tags: ['memory', 'music', 'recognition'], gardens: [] },
  'Do you still listen to the music you loved at fifteen?':
    { tags: ['nostalgia', 'music', 'identity'], gardens: [] },
  'Have you found a new favorite song through a movie scene?':
    { tags: ['music', 'film', 'discovery'], gardens: [] },
  'Did you ever wear out a CD or cassette from replaying it?':
    { tags: ['nostalgia', 'music', 'memories'], gardens: [] },
  'Can you still recite commercials from your childhood?':
    { tags: ['memory', 'nostalgia', 'childhood'], gardens: [] },
  'Do you put on sad songs when you want to feel sad on purpose?':
    { tags: ['music', 'emotions', 'self-soothing'], gardens: [] },
  'Would you give up podcasts forever to keep your music?':
    { tags: ['passion', 'music', 'choices'], gardens: [] },
  'Does a perfect album with no skips exist?':
    { tags: ['music', 'taste', 'opinion'], gardens: [] },
  'Have you ever hugged a book after finishing it?':
    { tags: ['reading', 'passion', 'books'], gardens: [] },
  'Is smelling old books part of the reading experience?':
    { tags: ['books', 'senses', 'reading'], gardens: [] },
  'Has a book ever changed how you see yourself?':
    { tags: ['books', 'self-growth', 'reflection'], gardens: [] },
  'Have you ever reread a childhood favorite as an adult?':
    { tags: ['reading', 'nostalgia', 'childhood'], gardens: [] },
  'Do you judge books by their covers anyway?':
    { tags: ['judgment', 'first-impressions', 'honesty'], gardens: [] },
  'Did you ever sit in a parked car to finish an audiobook chapter?':
    { tags: ['audiobooks', 'immersion', 'habits'], gardens: [] },
  'Have you bought more books than you could ever read?':
    { tags: ['books', 'passion', 'collecting'], gardens: [] },
  'Do you mourn finishing a really good book?':
    { tags: ['reading', 'emotion', 'stories'], gardens: [] },
  'Would you lend your favorite book knowing it might not come back?':
    { tags: ['books', 'generosity', 'passion'], gardens: [] },
  'Have you ever skipped ahead to see if a character survives?':
    { tags: ['curiosity', 'reading', 'habits'], gardens: [] },
  'Do you keep books you\'ll never reread because they\'re part of you?':
    { tags: ['memory', 'books', 'identity'], gardens: [] },
  'Did a fictional place ever feel more like home than a real one?':
    { tags: ['fiction', 'belonging', 'escapism'], gardens: [] },
  'Have you ever read a book in a single day?':
    { tags: ['reading', 'immersion', 'books'], gardens: [] },
  'Do you dog-ear pages, guilt-free?':
    { tags: ['books', 'habits', 'playful'], gardens: [] },
  'Has an audiobook narrator ever become a character\'s voice forever?':
    { tags: ['audiobooks', 'immersion', 'memory'], gardens: [] },
  'Would you read the last page first?':
    { tags: ['curiosity', 'reading', 'habits'], gardens: [] },
  'Have you finished a book and immediately needed to tell someone?':
    { tags: ['reading', 'enthusiasm', 'sharing'], gardens: [] },
  'Do you give books as gifts and hope for a full report?':
    { tags: ['books', 'gifts', 'passion'], gardens: [] },
  'Did you ever pretend to have read a classic?':
    { tags: ['books', 'humor', 'confession'], gardens: [] },
  'Have you abandoned a book without a shred of guilt?':
    { tags: ['reading', 'taste', 'choices'], gardens: [] },
  'Have you lost a whole weekend to a new game?':
    { tags: ['gaming', 'immersion', 'hobbies'], gardens: [] },
  'Do video game soundtracks make it into your regular rotation?':
    { tags: ['music', 'gaming', 'taste'], gardens: [] },
  'Has a video game ever made you cry?':
    { tags: ['gaming', 'emotion', 'resonance'], gardens: [] },
  'Did you ever blow on a game cartridge like it was science?':
    { tags: ['nostalgia', 'gaming', 'childhood'], gardens: [] },
  'Have you rage-quit a game and come back five minutes later?':
    { tags: ['gaming', 'frustration', 'habits'], gardens: [] },
  'Is there one character you pick every single time?':
    { tags: ['comfort', 'habits', 'media'], gardens: [] },
  'Would you rather explore a game\'s world than finish its story?':
    { tags: ['gaming', 'escapism', 'preferences'], gardens: [] },
  'Have you ever played a game until sunrise?':
    { tags: ['games', 'immersion', 'late-nights'], gardens: [] },
  'Did a game ever teach you something school never did?':
    { tags: ['curiosity', 'games', 'learning'], gardens: [] },
  'Do you still remember cheat codes from decades ago?':
    { tags: ['gaming', 'memory', 'nostalgia'], gardens: [] },
  'Have you felt real grief when a game character died?':
    { tags: ['gaming', 'grief', 'emotions'], gardens: [] },
  'Would you replay a beloved game knowing every twist already?':
    { tags: ['gaming', 'nostalgia', 'replay'], gardens: [] },
  'Do you read the lore entries nobody else reads?':
    { tags: ['gaming', 'immersion', 'stories'], gardens: [] },
  'Have you ever kept playing a game purely for the scenery?':
    { tags: ['gaming', 'wonder', 'beauty'], gardens: [] },
  'Did losing a save file ever genuinely hurt?':
    { tags: ['gaming', 'memory', 'nostalgia'], gardens: [] },
  'Are cozy games your way of winding down?':
    { tags: ['comfort', 'games', 'relaxation'], gardens: [] },
  'Have you made a real friend through an online game?':
    { tags: ['friendship', 'gaming', 'connection'], gardens: [] },
  'Have you watched someone else play a game and loved it?':
    { tags: ['games', 'spectating', 'joy'], gardens: [] },
  'Do you name game characters after yourself?':
    { tags: ['gaming', 'identity', 'play'], gardens: [] },
  'Has a puzzle game ever followed you into your dreams?':
    { tags: ['gaming', 'dreams', 'immersion'], gardens: [] },
  'Is there a podcast voice that feels like a friend\'s?':
    { tags: ['podcasts', 'comfort', 'voices'], gardens: [] },
  'Have you ever taken the long way home to finish a podcast?':
    { tags: ['immersion', 'podcasts', 'habits'], gardens: [] },
  'Did a true-crime podcast ever make you double-check your locks?':
    { tags: ['true-crime', 'humor', 'habits'], gardens: [] },
  'Do you listen at double speed and feel quietly superior?':
    { tags: ['podcasts', 'habits', 'playful'], gardens: [] },
  'Have you quoted a podcast like you did the research yourself?':
    { tags: ['humor', 'habits', 'honesty'], gardens: [] },
  'Would you start a podcast if a friend asked you to?':
    { tags: ['podcasting', 'creation', 'hypothetical'], gardens: [] },
  'Do you fall asleep to the same episode every night?':
    { tags: ['comfort', 'sleep', 'habits'], gardens: [] },
  'Has a podcast ever made you laugh alone in public?':
    { tags: ['podcasts', 'laughter', 'joy'], gardens: [] },
  'Are your unplayed episodes becoming a guilt pile?':
    { tags: ['podcasts', 'backlog', 'humor'], gardens: [] },
  'Have you ever binged a podcast\'s entire back catalog?':
    { tags: ['immersion', 'podcasts', 'listening'], gardens: [] },
  'Have you ever felt a bass drop in your chest and loved it?':
    { tags: ['music', 'joy', 'sensation'], gardens: [] },
  'Did you ever wait in line for hours just to be near the stage?':
    { tags: ['fandom', 'music', 'memories'], gardens: [] },
  'Are ticket stubs tiny trophies to you?':
    { tags: ['nostalgia', 'keepsakes', 'memory'], gardens: [] },
  'Have you sung with thousands of strangers and felt less alone?':
    { tags: ['music', 'connection', 'crowds'], gardens: [] },
  'Would you go to a concert alone?':
    { tags: ['passion', 'independence', 'music'], gardens: [] },
  'Have you wished an encore could last forever?':
    { tags: ['music', 'live-performance', 'joy'], gardens: [] },
  'Did live theater ever give you goosebumps?':
    { tags: ['theater', 'wonder', 'art'], gardens: [] },
  'Do you watch concerts through your phone screen?':
    { tags: ['concerts', 'phones', 'presence'], gardens: [] },
  'Have you ever met someone famous and completely blanked?':
    { tags: ['celebrity', 'awkward-moments', 'memory'], gardens: [] },
  'Would you travel to another city for one night of music?':
    { tags: ['music', 'fandom', 'travel'], gardens: [] },
  'Has a festival weekend ever felt like a separate lifetime?':
    { tags: ['escapism', 'memory', 'experiences'], gardens: [] },
  'Do the post-concert blues hit you the morning after?':
    { tags: ['music', 'emotions', 'concerts'], gardens: [] },
  'Have you bought merch you knew you\'d never wear?':
    { tags: ['fandom', 'collecting', 'spending'], gardens: [] },
  'Did a street performer ever stop you in your tracks?':
    { tags: ['wonder', 'art', 'public-life'], gardens: [] },
  'Have you danced at a wedding to a song you claim to hate?':
    { tags: ['dancing', 'weddings', 'music'], gardens: [] },
  'Do you send memes instead of saying you miss someone?':
    { tags: ['expression', 'connection', 'communication'], gardens: [] },
  'Have you fallen down a 2 a.m. video rabbit hole?':
    { tags: ['screens', 'late-night', 'attention'], gardens: [] },
  'Did you ever join a fandom because of one viral clip?':
    { tags: ['fandom', 'internet', 'pop-culture'], gardens: [] },
  'Can you resist reading the comments?':
    { tags: ['internet', 'self-control', 'humor'], gardens: [] },
  'Have you laughed at a meme days after seeing it?':
    { tags: ['humor', 'memes', 'joy'], gardens: [] },
  'Would you defend your favorite creator in a comment section?':
    { tags: ['fandom', 'loyalty', 'online'], gardens: [] },
  'Do you save videos to watch later and never watch them?':
    { tags: ['humor', 'habits', 'procrastination'], gardens: [] },
  'Have you learned a real skill from online tutorials?':
    { tags: ['learning', 'skills', 'online'], gardens: [] },
  'Did an online community ever feel like a hometown?':
    { tags: ['online-community', 'belonging', 'escapism'], gardens: [] },
  'Can you hold a conversation in reaction GIFs alone?':
    { tags: ['humor', 'communication', 'internet-culture'], gardens: [] },
  'Have you ever gone viral, even a little?':
    { tags: ['internet', 'social-media', 'attention'], gardens: [] },
  'Do you mourn deleted videos you used to love?':
    { tags: ['nostalgia', 'media', 'loss'], gardens: [] },
  'Have you binged videos of a hobby you\'ll never actually try?':
    { tags: ['escapism', 'hobbies', 'screen-time'], gardens: [] },
  'Did you ever stay in a fan forum long after the show ended?':
    { tags: ['fandom', 'community', 'nostalgia'], gardens: [] },
  'Has an internet inside joke leaked into your real life?':
    { tags: ['internet-culture', 'humor', 'habits'], gardens: [] },
  'Have you typed a hot take and deleted it before posting?':
    { tags: ['expression', 'online', 'self-restraint'], gardens: [] },
  'Would you survive a week without streaming anything?':
    { tags: ['habits', 'media', 'challenge'], gardens: [] },
  'Do you know a creator\'s whole life story but not your neighbor\'s name?':
    { tags: ['media', 'attention', 'connection'], gardens: [] },
  'Have you watched a video essay longer than a movie?':
    { tags: ['video-essays', 'media', 'entertainment'], gardens: [] },
  'Did a fan theory ever convince you completely?':
    { tags: ['fandom', 'theories', 'pop-culture'], gardens: [] },
  'Do you hide what you actually enjoy to seem cooler?':
    { tags: ['taste', 'authenticity', 'self-image'], gardens: [] },
  'Have you ever judged a date by their favorite movie?':
    { tags: ['dating', 'taste', 'first-impressions'], gardens: [] },
  'Do you trust someone more if you share music taste?':
    { tags: ['music', 'trust', 'taste'], gardens: [] },
  'Would you end a friendship over a spoiler?':
    { tags: ['friendship', 'boundaries', 'pop-culture'], gardens: [] },
  'Has loving something too much ever embarrassed you?':
    { tags: ['taste', 'fandom', 'self-consciousness'], gardens: [] },
  'Do you secretly worry your taste is just an algorithm\'s?':
    { tags: ['taste', 'identity', 'technology'], gardens: [] },
  'Have you kept loving something after the internet turned on it?':
    { tags: ['fandom', 'loyalty', 'taste'], gardens: [] },
  'Did a story ever say something you couldn\'t say yourself?':
    { tags: ['stories', 'resonance', 'expression'], gardens: [] },
  'Do you feel instantly seen when someone shares your niche obsession?':
    { tags: ['connection', 'interests', 'belonging'], gardens: [] },
  'Have you ever felt homesick for a fictional world?':
    { tags: ['escapism', 'fiction', 'nostalgia'], gardens: [] },
  'Would you erase your memory of a favorite story to feel it fresh again?':
    { tags: ['memory', 'stories', 'hypothetical'], gardens: [] },
  'Do you use stories to avoid feelings you don\'t want to feel?':
    { tags: ['escapism', 'emotions', 'habits'], gardens: [] },
  'Has fandom ever given you your closest friends?':
    { tags: ['fandom', 'friendship', 'community'], gardens: [] },
  'Do you pause the show when the secondhand embarrassment gets too real?':
    { tags: ['tv', 'embarrassment', 'habits'], gardens: [] },
  'Have you defended a bad movie because it found you at the right time?':
    { tags: ['movies', 'comfort', 'nostalgia'], gardens: [] },
  'Did your comfort watch carry you through something hard?':
    { tags: ['comfort', 'media', 'coping'], gardens: [] },
  'Do you remember exactly where you first heard a favorite song?':
    { tags: ['memory', 'music', 'nostalgia'], gardens: [] },
  'Have you ever felt old when a favorite album turned twenty?':
    { tags: ['nostalgia', 'music', 'aging'], gardens: [] },
  'Are there DVDs on your shelf you could stream anytime?':
    { tags: ['media', 'home', 'nostalgia'], gardens: [] },
  'Would you live inside a story for a day if you could?':
    { tags: ['escapism', 'imagination', 'stories'], gardens: [] },
  'Has a story ever kept you company through a lonely stretch?':
    { tags: ['stories', 'loneliness', 'comfort'], gardens: [] },
  'Do you cry more at fiction than at real life?':
    { tags: ['emotions', 'stories', 'empathy'], gardens: [] },
  'Have you turned your taste into your whole personality?':
    { tags: ['identity', 'taste', 'humor'], gardens: [] },
  'Did a character ever show you who you wanted to become?':
    { tags: ['fiction', 'role-models', 'self-growth'], gardens: [] },
  'Is there a franchise you collect things from?':
    { tags: ['fandom', 'collecting', 'hobbies'], gardens: [] },
  'Have you ever explained lore to someone who didn\'t ask?':
    { tags: ['humor', 'fandom', 'conversation'], gardens: [] },
  'Do you trust a movie more when it\'s under two hours?':
    { tags: ['movies', 'preferences', 'playful'], gardens: [] },
  'Have you forgotten you were reading subtitles?':
    { tags: ['immersion', 'film', 'focus'], gardens: [] },
  'Did you love a band before they got big and never let anyone forget it?':
    { tags: ['music', 'fandom', 'humor'], gardens: [] },
  'Are you keeping a list of everything you\'ve watched?':
    { tags: ['habits', 'media', 'tracking'], gardens: [] },
  'Have you ever applauded alone on your couch?':
    { tags: ['joy', 'solitude', 'fun'], gardens: [] },
  'Would you rather be in the audience than on the stage?':
    { tags: ['comfort', 'preferences', 'personality'], gardens: [] },
  'Do you have a karaoke song you secretly trained for?':
    { tags: ['music', 'karaoke', 'fun'], gardens: [] },
  'Have you ever sung "Bohemian Rhapsody" badly and proudly?':
    { tags: ['music', 'joy', 'memory'], gardens: [] },
  'Did a Studio Ghibli film ever make you crave a quieter life?':
    { tags: ['ghibli', 'film', 'longing'], gardens: [] },
  'Would you move to the Shire tomorrow if you could?':
    { tags: ['escapism', 'fantasy', 'simplicity'], gardens: [] },
  'Do you still know your Hogwarts house without checking?':
    { tags: ['harry-potter', 'fandom', 'identity'], gardens: [] },
  'Have you ever hummed the Star Wars theme during a boring task?':
    { tags: ['playful', 'music', 'everyday'], gardens: [] },
  'Did Disney movies teach you about loss before life did?':
    { tags: ['movies', 'childhood', 'loss'], gardens: [] },
  'Do you know the Mario theme better than your national anthem?':
    { tags: ['gaming', 'music', 'humor'], gardens: [] },
  'Would you defend the Beatles to someone who calls them overrated?':
    { tags: ['music', 'taste', 'opinions'], gardens: [] },
  'Have you ever planned a trip around a filming location?':
    { tags: ['fandom', 'travel', 'film'], gardens: [] },
  'Do you return to the same poem when life gets loud?':
    { tags: ['poetry', 'comfort', 'ritual'], gardens: [] },
  'Has a single image from a film stayed with you for years?':
    { tags: ['film', 'wonder', 'memory'], gardens: [] },
  'Have you stood in front of a painting longer than felt normal?':
    { tags: ['art', 'wonder', 'attention'], gardens: [] },
  'Can you people-watch without inventing little backstories?':
    { tags: ['observation', 'imagination', 'attention'], gardens: [] },
  'Have you written a song, even just in your head?':
    { tags: ['music', 'creation', 'self-expression'], gardens: [] },
  'Did you and your friends ever almost start a band?':
    { tags: ['friends', 'music', 'memories'], gardens: [] },
  'Have you edited a silly video just for the fun of it?':
    { tags: ['creativity', 'play', 'video'], gardens: [] },
  'Would you share your secret creative project if no one could laugh?':
    { tags: ['creation', 'vulnerability', 'sharing'], gardens: [] },
  'Have you kept a fan theory to yourself because it felt too precious?':
    { tags: ['fandom', 'fan-theory', 'sharing'], gardens: [] },
  'Do you feel protective of the things you loved first?':
    { tags: ['fandom', 'nostalgia', 'attachment'], gardens: [] },
  'Has a rewatch ever hit different because you had changed?':
    { tags: ['nostalgia', 'movies', 'perspective'], gardens: [] },
  'Can you date the eras of your life by what you were watching?':
    { tags: ['memory', 'television', 'nostalgia'], gardens: [] },
  'Have you watched someone\'s face while they watched your favorite?':
    { tags: ['sharing', 'connection', 'joy'], gardens: [] },
  'Did someone hating your favorite ever sting more than it should?':
    { tags: ['taste', 'emotions', 'identity'], gardens: [] },
  'Do you get nervous showing someone a song you love?':
    { tags: ['music', 'vulnerability', 'expression'], gardens: [] },
  'Have you ever loved a cover more than the original?':
    { tags: ['music', 'taste', 'preferences'], gardens: [] },
  'Are there albums you believe must be heard in order?':
    { tags: ['music', 'taste', 'albums'], gardens: [] },
  'Have you ever wanted to applaud a perfect sentence?':
    { tags: ['language', 'wonder', 'writing'], gardens: [] },
  'Did a comedy special ever rescue a bad week?':
    { tags: ['comedy', 'comfort', 'entertainment'], gardens: [] },
  'Do you laugh at jokes you\'ve heard a hundred times?':
    { tags: ['humor', 'joy', 'familiarity'], gardens: [] },
  'Have you memorized a comedy bit without even trying?':
    { tags: ['memory', 'comedy', 'nostalgia'], gardens: [] },
  'Would you watch your favorite movie with the director commentary?':
    { tags: ['movies', 'curiosity', 'preferences'], gardens: [] },
  'Do you love behind-the-scenes footage more than the thing itself?':
    { tags: ['curiosity', 'movies', 'process'], gardens: [] },
  'Have you ever read every interview an artist gave?':
    { tags: ['fandom', 'music', 'dedication'], gardens: [] },
  'Did you ever pick up an instrument because of one song?':
    { tags: ['music', 'passion', 'inspiration'], gardens: [] },
  'Are record stores and library corners sacred to you?':
    { tags: ['music', 'books', 'nostalgia'], gardens: [] },
  'Have you kept a concert wristband until it fell apart?':
    { tags: ['nostalgia', 'keepsakes', 'music'], gardens: [] },
  'Would you read your favorite author\'s grocery list?':
    { tags: ['humor', 'reading', 'fandom'], gardens: [] },
  'Do you feel a small grief when the credits roll on something great?':
    { tags: ['media', 'emotions', 'endings'], gardens: [] },
  'Have you paused a movie because it was too good to rush?':
    { tags: ['movies', 'immersion', 'attention'], gardens: [] },
  'Do you believe some stories find you when you\'re ready?':
    { tags: ['wonder', 'stories', 'timing'], gardens: [] },
  'Would you sit through a four-hour epic for the right story?':
    { tags: ['immersion', 'film', 'attention'], gardens: [] },
  'Have you found pieces of yourself in things other people made?':
    { tags: ['resonance', 'art', 'identity'], gardens: [] },
  'Does your coworker know their work makes yours easier?':
    { tags: ['work', 'gratitude', 'relationships'], gardens: [] },
  'Did you notice something kind someone did without being asked?':
    { tags: ['kindness', 'noticing', 'gratitude'], gardens: [] },
  'Do you tell people what you like about them while they\'re around?':
    { tags: ['appreciation', 'relationships', 'communication'], gardens: [] },
  'Would you thank an old teacher if you crossed paths today?':
    { tags: ['gratitude', 'teachers', 'connection'], gardens: [] },
  'Is there someone whose effort you\'ve noticed but never mentioned?':
    { tags: ['appreciation', 'relationships', 'gratitude'], gardens: [] },
  'Are you quick to say it when someone does something well?':
    { tags: ['appreciation', 'communication', 'relationships'], gardens: [] },
  'Does your sibling know what you admire about them?':
    { tags: ['family', 'appreciation', 'communication'], gardens: [] },
  'Would you leave a kind review for a small business you love?':
    { tags: ['appreciation', 'community', 'support'], gardens: [] },
  'Did you tell someone their advice stuck with you?':
    { tags: ['appreciation', 'relationships', 'gratitude'], gardens: [] },
  'Do you let your parents know they got some things right?':
    { tags: ['parents', 'appreciation', 'family'], gardens: [] },
  'Will you tell a friend you\'re proud of them today?':
    { tags: ['friendship', 'appreciation', 'connection'], gardens: [] },
  'Has someone\'s quiet effort caught your eye this week?':
    { tags: ['appreciation', 'noticing', 'others'], gardens: [] },
  'Do you have a friend you can sit with in silence?':
    { tags: ['friendship', 'connection', 'comfort'], gardens: [] },
  'Have you made a new friend this year?':
    { tags: ['friendship', 'connection', 'social'], gardens: [] },
  'Did you reply to the friend you\'d been meaning to answer?':
    { tags: ['friendship', 'communication', 'follow-through'], gardens: [] },
  'Is there an old friend you could reach out to this week?':
    { tags: ['friendship', 'connection', 'reaching-out'], gardens: [] },
  'Are you usually the one who reaches out first?':
    { tags: ['friendship', 'connection', 'communication'], gardens: [] },
  'Was there a laugh over an old memory with a friend recently?':
    { tags: ['friendship', 'laughter', 'memories'], gardens: [] },
  'Did you show up for a friend who needed you this month?':
    { tags: ['friendship', 'support', 'connection'], gardens: [] },
  'Do you let your friends see you on your bad days?':
    { tags: ['friendship', 'vulnerability', 'connection'], gardens: [] },
  'Would you drop your plans if a close friend needed you tonight?':
    { tags: ['friendship', 'priorities', 'support'], gardens: [] },
  'Is there a friendship you\'ve been quietly letting fade?':
    { tags: ['friendship', 'drifting-apart', 'connection'], gardens: [] },
  'Has a friendship deepened for you this year?':
    { tags: ['friendship', 'connection', 'growth'], gardens: [] },
  'Could you name a friend who knows the real you?':
    { tags: ['friendship', 'authenticity', 'connection'], gardens: [] },
  'Did you greet someone by name today?':
    { tags: ['connection', 'kindness', 'daily-life'], gardens: [] },
  'Have you smiled at a stranger this week?':
    { tags: ['warmth', 'strangers', 'kindness'], gardens: [] },
  'Do you make people feel welcome in your home?':
    { tags: ['warmth', 'hospitality', 'home'], gardens: [] },
  'Is your door an easy one to knock on?':
    { tags: ['warmth', 'friendship', 'approachability'], gardens: [] },
  'Were you a friendly face in someone\'s hard day?':
    { tags: ['kindness', 'connection', 'warmth'], gardens: [] },
  'Are you gentle with people having a rough moment?':
    { tags: ['kindness', 'relationships', 'empathy'], gardens: [] },
  'Would you wave first to a neighbor you barely know?':
    { tags: ['neighbors', 'warmth', 'connection'], gardens: [] },
  'Does small talk with you ever turn into real talk?':
    { tags: ['conversation', 'connection', 'warmth'], gardens: [] },
  'Do you try to put nervous people at ease?':
    { tags: ['kindness', 'social', 'warmth'], gardens: [] },
  'Has your home been a soft place to land for someone?':
    { tags: ['warmth', 'home', 'hospitality'], gardens: [] },
  'Were you the one who said hello first today?':
    { tags: ['warmth', 'social', 'connection'], gardens: [] },
  'Have you told someone \'it\'s good to see you\' and meant it?':
    { tags: ['warmth', 'connection', 'honesty'], gardens: [] },
  'Did you let someone finish their story without jumping in?':
    { tags: ['listening', 'relationships', 'conversation'], gardens: [] },
  'Have you asked a follow-up question instead of changing the subject?':
    { tags: ['listening', 'conversation', 'connection'], gardens: [] },
  'Do you listen to understand rather than to reply?':
    { tags: ['listening', 'communication', 'relationships'], gardens: [] },
  'Did you remember a small detail someone shared last week?':
    { tags: ['listening', 'friendship', 'memory'], gardens: [] },
  'Can you let someone vent without trying to fix it?':
    { tags: ['listening', 'empathy', 'relationships'], gardens: [] },
  'Are you fully there when someone shares good news?':
    { tags: ['listening', 'relationships', 'presence'], gardens: [] },
  'Were you able to hear what someone wasn\'t quite saying?':
    { tags: ['listening', 'empathy', 'connection'], gardens: [] },
  'Would you ask an elder to tell you their stories?':
    { tags: ['listening', 'family', 'connection'], gardens: [] },
  'Do you notice when someone\'s \'I\'m fine\' isn\'t?':
    { tags: ['listening', 'empathy', 'relationships'], gardens: [] },
  'Can you stay quiet long enough for someone to keep going?':
    { tags: ['listening', 'conversation', 'patience'], gardens: [] },
  'Would you set everything down if someone said \'can we talk\'?':
    { tags: ['listening', 'relationships', 'presence'], gardens: [] },
  'Have you heard out an opinion you disagreed with, all the way?':
    { tags: ['listening', 'disagreement', 'conversation'], gardens: [] },
  'Have you told a friend you\'ve been struggling lately?':
    { tags: ['friendship', 'vulnerability', 'support'], gardens: [] },
  'Did you admit you didn\'t know something today?':
    { tags: ['vulnerability', 'honesty', 'humility'], gardens: [] },
  'Do you find it hard to ask for help?':
    { tags: ['help', 'vulnerability', 'relationships'], gardens: [] },
  'Have you cried in front of someone you trust?':
    { tags: ['vulnerability', 'trust', 'emotions'], gardens: [] },
  'Were you the first to say \'I miss you\' recently?':
    { tags: ['relationships', 'vulnerability', 'connection'], gardens: [] },
  'Are you honest when someone asks how you\'re doing?':
    { tags: ['vulnerability', 'honesty', 'connection'], gardens: [] },
  'Could you ask for help with something you usually carry alone?':
    { tags: ['help', 'vulnerability', 'connection'], gardens: [] },
  'Would you let a friend see your home on its messiest day?':
    { tags: ['friendship', 'vulnerability', 'home'], gardens: [] },
  'Is there someone who\'s seen you at your lowest and stayed?':
    { tags: ['relationships', 'vulnerability', 'support'], gardens: [] },
  'Did you speak a fear out loud instead of hiding it?':
    { tags: ['vulnerability', 'fear', 'communication'], gardens: [] },
  'Do you let people comfort you when you\'re hurting?':
    { tags: ['vulnerability', 'support', 'connection'], gardens: [] },
  'Is there a rift you\'d like to mend this year?':
    { tags: ['relationships', 'reconciliation', 'forgiveness'], gardens: [] },
  'Were you the first to reach out after a falling-out?':
    { tags: ['conflict', 'reconciliation', 'relationships'], gardens: [] },
  'Did you cool down before responding to someone who upset you?':
    { tags: ['conflict', 'patience', 'relationships'], gardens: [] },
  'Would you pick up if someone you fell out with called tonight?':
    { tags: ['relationships', 'reconciliation', 'conflict'], gardens: [] },
  'Has something once broken with a sibling started to heal?':
    { tags: ['family', 'reconciliation', 'siblings'], gardens: [] },
  'Can you stay in a conversation when it gets uncomfortable?':
    { tags: ['communication', 'conflict', 'relationships'], gardens: [] },
  'Is there an apology you\'re still hoping to give?':
    { tags: ['apology', 'relationships', 'reconciliation'], gardens: [] },
  'Have you let a small grudge go this week?':
    { tags: ['forgiveness', 'grudges', 'reconciliation'], gardens: [] },
  'Was there a moment you asked \'are we okay?\' instead of guessing?':
    { tags: ['reconciliation', 'communication', 'relationships'], gardens: [] },
  'Do you make peace quickly after a tense moment at work?':
    { tags: ['reconciliation', 'work', 'conflict'], gardens: [] },
  'Has being right ever mattered less to you than the relationship?':
    { tags: ['reconciliation', 'relationships', 'ego'], gardens: [] },
  'Would you meet someone halfway if they reached out today?':
    { tags: ['reconciliation', 'relationships', 'forgiveness'], gardens: [] },
  'Did you share something today without being asked?':
    { tags: ['generosity', 'giving', 'daily-life'], gardens: [] },
  'Have you given your time to someone who needed it this week?':
    { tags: ['generosity', 'time', 'support'], gardens: [] },
  'Did you tip a little extra just because you could?':
    { tags: ['generosity', 'money', 'kindness'], gardens: [] },
  'Do you pass along the kind things people say about each other?':
    { tags: ['generosity', 'kindness', 'relationships'], gardens: [] },
  'Could you lend a friend something you really love?':
    { tags: ['generosity', 'friendship', 'possessions'], gardens: [] },
  'Do you offer help before people have to ask?':
    { tags: ['generosity', 'helping', 'attentiveness'], gardens: [] },
  'Is there something you gave away this month?':
    { tags: ['generosity', 'giving', 'possessions'], gardens: [] },
  'Are you generous with credit when things go well?':
    { tags: ['generosity', 'teamwork', 'acknowledgement'], gardens: [] },
  'Do you give without keeping score?':
    { tags: ['generosity', 'giving', 'relationships'], gardens: [] },
  'Was there someone you cooked for recently?':
    { tags: ['generosity', 'cooking', 'relationships'], gardens: [] },
  'Would you cover for a coworker so they could catch a break?':
    { tags: ['work', 'generosity', 'support'], gardens: [] },
  'Would you give up your seat without thinking twice?':
    { tags: ['generosity', 'kindness', 'everyday'], gardens: [] },
  'Is there someone you\'d call at 3 a.m. without hesitating?':
    { tags: ['trust', 'friendship', 'support'], gardens: [] },
  'Do you keep the secrets friends trust you with?':
    { tags: ['trust', 'friendship', 'loyalty'], gardens: [] },
  'Would you hand a stranger your phone to make a call?':
    { tags: ['trust', 'strangers', 'generosity'], gardens: [] },
  'Did you give someone the benefit of the doubt today?':
    { tags: ['trust', 'kindness', 'relationships'], gardens: [] },
  'Are you rebuilding trust with someone, one small step at a time?':
    { tags: ['trust', 'relationships', 'repair'], gardens: [] },
  'Do you trust people until they give you a reason not to?':
    { tags: ['trust', 'relationships', 'first-impressions'], gardens: [] },
  'Have you told a friend something you\'ve never told anyone?':
    { tags: ['trust', 'friendship', 'vulnerability'], gardens: [] },
  'Would you let a friend plan a whole day for you, no questions asked?':
    { tags: ['trust', 'friendship', 'control'], gardens: [] },
  'Were you able to believe someone\'s apology recently?':
    { tags: ['trust', 'forgiveness', 'relationships'], gardens: [] },
  'Have you trusted someone with a job you usually do yourself?':
    { tags: ['trust', 'delegation', 'relationships'], gardens: [] },
  'Is it easy for you to let new people in?':
    { tags: ['trust', 'relationships', 'vulnerability'], gardens: [] },
  'Did you follow through on something someone was counting on?':
    { tags: ['trust', 'reliability', 'relationships'], gardens: [] },
  'Has trust grown back after you let someone down?':
    { tags: ['trust', 'relationships', 'repair'], gardens: [] },
  'Would you cheer louder for a friend than for yourself?':
    { tags: ['celebration', 'friendship', 'self-worth'], gardens: [] },
  'Have you celebrated a small win with someone this week?':
    { tags: ['celebration', 'friendship', 'wins'], gardens: [] },
  'Are birthdays something you remember without a reminder?':
    { tags: ['relationships', 'memory', 'celebration'], gardens: [] },
  'Have you planned a little celebration for someone?':
    { tags: ['celebration', 'relationships', 'planning'], gardens: [] },
  'Would you make a fuss over a friend\'s good news today?':
    { tags: ['friendship', 'celebration', 'support'], gardens: [] },
  'Do you make ordinary days feel like occasions with people?':
    { tags: ['celebration', 'relationships', 'everyday'], gardens: [] },
  'Could you cheer for a friend who got the thing you wanted?':
    { tags: ['friendship', 'envy', 'generosity'], gardens: [] },
  'Did you tell someone \'you did it!\' like you meant it?':
    { tags: ['celebration', 'encouragement', 'relationships'], gardens: [] },
  'Did you mark a faraway friend\'s milestone somehow?':
    { tags: ['friendship', 'celebration', 'connection'], gardens: [] },
  'Do you celebrate the people who celebrate you?':
    { tags: ['relationships', 'reciprocity', 'celebration'], gardens: [] },
  'Is there a win in your circle worth celebrating this week?':
    { tags: ['celebration', 'relationships', 'community'], gardens: [] },
  'Were you fully there at dinner tonight?':
    { tags: ['presence', 'connection', 'mealtime'], gardens: [] },
  'Did you give someone your eyes, not just your ears, today?':
    { tags: ['presence', 'attention', 'connection'], gardens: [] },
  'Have you kept someone company with nowhere else to be?':
    { tags: ['presence', 'friendship', 'connection'], gardens: [] },
  'Do you show up on time for the people you love?':
    { tags: ['reliability', 'relationships', 'presence'], gardens: [] },
  'Did you stay a little longer than you had to with someone?':
    { tags: ['presence', 'connection', 'relationships'], gardens: [] },
  'Are you all the way there when family is talking to you?':
    { tags: ['presence', 'family', 'attention'], gardens: [] },
  'Was there a walk with someone just for the company?':
    { tags: ['friendship', 'presence', 'connection'], gardens: [] },
  'Would you sit through a hard conversation without checking out?':
    { tags: ['presence', 'conflict', 'communication'], gardens: [] },
  'Is your full attention something people can count on?':
    { tags: ['presence', 'relationships', 'reliability'], gardens: [] },
  'Would you tag along just to be near someone you love?':
    { tags: ['love', 'presence', 'togetherness'], gardens: [] },
  'Did you slow your pace to match someone else\'s today?':
    { tags: ['presence', 'patience', 'connection'], gardens: [] },
  'Do you give people the unhurried version of you?':
    { tags: ['presence', 'relationships', 'attention'], gardens: [] },
  'Did you imagine someone\'s day before judging their mood?':
    { tags: ['empathy', 'judgment', 'perspective'], gardens: [] },
  'Have you sat with someone in their sadness without rushing them?':
    { tags: ['empathy', 'support', 'presence'], gardens: [] },
  'Does it register when someone\'s being left out?':
    { tags: ['empathy', 'awareness', 'belonging'], gardens: [] },
  'Do you wonder what strangers might be carrying?':
    { tags: ['empathy', 'strangers', 'curiosity'], gardens: [] },
  'Have you offered company to someone who\'s been alone a lot?':
    { tags: ['loneliness', 'connection', 'empathy'], gardens: [] },
  'Did you soften when someone snapped at you?':
    { tags: ['empathy', 'conflict', 'patience'], gardens: [] },
  'Has someone\'s joy felt like your own this week?':
    { tags: ['empathy', 'joy', 'connection'], gardens: [] },
  'Are you patient with people who move slower than you?':
    { tags: ['patience', 'empathy', 'relationships'], gardens: [] },
  'Did you ask what someone needed instead of guessing?':
    { tags: ['empathy', 'communication', 'relationships'], gardens: [] },
  'Would you keep a struggling coworker company at lunch?':
    { tags: ['coworkers', 'support', 'kindness'], gardens: [] },
  'Can you give someone room to have a bad day?':
    { tags: ['empathy', 'relationships', 'patience'], gardens: [] },
  'Do you notice when a friend\'s energy changes?':
    { tags: ['empathy', 'friendship', 'awareness'], gardens: [] },
  'Did you hold a door for someone today?':
    { tags: ['kindness', 'courtesy', 'daily-life'], gardens: [] },
  'Have you done something kind that no one saw?':
    { tags: ['kindness', 'anonymous', 'generosity'], gardens: [] },
  'Are you the driver who lets people merge?':
    { tags: ['kindness', 'driving', 'everyday'], gardens: [] },
  'Have you left a note that made someone\'s day?':
    { tags: ['kindness', 'notes', 'gestures'], gardens: [] },
  'Do you speak kindly about people who aren\'t in the room?':
    { tags: ['kindness', 'integrity', 'relationships'], gardens: [] },
  'Would you help a stranger carry something heavy?':
    { tags: ['kindness', 'strangers', 'helping'], gardens: [] },
  'Were you gentle with someone who made a mistake?':
    { tags: ['kindness', 'patience', 'relationships'], gardens: [] },
  'Would you knock to check on an elderly neighbor?':
    { tags: ['kindness', 'neighbours', 'community'], gardens: [] },
  'Were you kind to someone who could never repay you?':
    { tags: ['kindness', 'generosity', 'empathy'], gardens: [] },
  'Did you offer your umbrella to someone in the rain?':
    { tags: ['kindness', 'generosity', 'strangers'], gardens: [] },
  'Do you treat service workers like people you know?':
    { tags: ['kindness', 'respect', 'everyday-interactions'], gardens: [] },
  'Could you soften a hard message with kindness today?':
    { tags: ['kindness', 'communication', 'relationships'], gardens: [] },
  'Did you have a real conversation with a neighbor recently?':
    { tags: ['neighbors', 'conversation', 'community'], gardens: [] },
  'Have you eaten lunch with someone instead of at your desk?':
    { tags: ['connection', 'meals', 'routine'], gardens: [] },
  'Did you learn something new about someone you\'ve known forever?':
    { tags: ['relationships', 'connection', 'discovery'], gardens: [] },
  'Have you found common ground with someone unlikely?':
    { tags: ['connection', 'empathy', 'relationships'], gardens: [] },
  'Is there someone you feel instantly at ease with?':
    { tags: ['connection', 'friendship', 'comfort'], gardens: [] },
  'Was there a hello today with real eye contact behind it?':
    { tags: ['connection', 'daily-life', 'presence'], gardens: [] },
  'Are you still in touch with someone who moved away?':
    { tags: ['friendship', 'connection', 'distance'], gardens: [] },
  'Would you join the conversation instead of watching from the edge?':
    { tags: ['connection', 'social', 'participation'], gardens: [] },
  'Do you reach out to relatives outside the holidays?':
    { tags: ['family', 'connection', 'relationships'], gardens: [] },
  'Are you close to the people you see every day?':
    { tags: ['relationships', 'connection', 'daily-life'], gardens: [] },
  'Has a stranger become an acquaintance this month?':
    { tags: ['strangers', 'connection', 'new-people'], gardens: [] },
  'Would you strike up a chat in a waiting room?':
    { tags: ['connection', 'strangers', 'conversation'], gardens: [] },
  'Did you say \'I love you\' out loud today?':
    { tags: ['love', 'expression', 'relationships'], gardens: [] },
  'Have you written someone a letter they could keep?':
    { tags: ['love', 'letters', 'connection'], gardens: [] },
  'Do you show love in the way the other person receives it best?':
    { tags: ['love', 'relationships', 'empathy'], gardens: [] },
  'Was there a chore you did so someone wouldn\'t have to?':
    { tags: ['love', 'kindness', 'care'], gardens: [] },
  'Have you told your parents you love them lately?':
    { tags: ['family', 'love', 'connection'], gardens: [] },
  'Were you visibly glad to see someone you love today?':
    { tags: ['love', 'connection', 'expression'], gardens: [] },
  'Would you save the last bite for someone you love?':
    { tags: ['love', 'generosity', 'relationships'], gardens: [] },
  'Is there a laugh that feels like home to you?':
    { tags: ['love', 'belonging', 'relationships'], gardens: [] },
  'Did you love someone patiently when it was hard today?':
    { tags: ['love', 'patience', 'relationships'], gardens: [] },
  'Can you let yourself be loved without earning it?':
    { tags: ['love', 'self-worth', 'relationships'], gardens: [] },
  'Do you plan little surprises for the people you love?':
    { tags: ['love', 'relationships', 'thoughtfulness'], gardens: [] },
  'Would you say the loving thing now instead of waiting?':
    { tags: ['love', 'honesty', 'relationships'], gardens: [] },
  'Have you let go of a small slight this week?':
    { tags: ['forgiveness', 'relationships', 'letting-go'], gardens: [] },
  'Could you forgive someone who never said sorry?':
    { tags: ['forgiveness', 'relationships', 'letting-go'], gardens: [] },
  'Will you give someone a fresh start today?':
    { tags: ['forgiveness', 'relationships', 'letting-go'], gardens: [] },
  'Have you stopped retelling a story that keeps a hurt alive?':
    { tags: ['forgiveness', 'letting-go', 'healing'], gardens: [] },
  'Is there someone you\'ve already forgiven in your heart?':
    { tags: ['forgiveness', 'relationships', 'letting-go'], gardens: [] },
  'Did you accept an apology without adding a jab?':
    { tags: ['forgiveness', 'relationships', 'communication'], gardens: [] },
  'Have you forgiven a parent for being human?':
    { tags: ['forgiveness', 'family', 'letting-go'], gardens: [] },
  'Would you want to be forgiven the way you forgive?':
    { tags: ['forgiveness', 'empathy', 'self-reflection'], gardens: [] },
  'Did an old argument finally get to rest this year?':
    { tags: ['forgiveness', 'conflict', 'relationships'], gardens: [] },
  'Has an old resentment loosened its grip on you?':
    { tags: ['forgiveness', 'resentment', 'letting-go'], gardens: [] },
  'Do you forgive yourself when you let a friend down?':
    { tags: ['forgiveness', 'friendship', 'self-compassion'], gardens: [] },
  'Did you thank someone who served you today?':
    { tags: ['gratitude', 'kindness', 'daily-life'], gardens: [] },
  'Have you told a friend what their friendship means to you?':
    { tags: ['friendship', 'gratitude', 'connection'], gardens: [] },
  'Was there a moment today you felt lucky to know someone?':
    { tags: ['gratitude', 'connection', 'relationships'], gardens: [] },
  'Have you thanked someone for advice that aged well?':
    { tags: ['gratitude', 'relationships', 'advice'], gardens: [] },
  'Is there a thank-you you finally sent this week?':
    { tags: ['gratitude', 'relationships', 'communication'], gardens: [] },
  'Are you grateful for someone who challenged you kindly?':
    { tags: ['gratitude', 'relationships', 'growth'], gardens: [] },
  'Does the person who keeps your household running hear your thanks?':
    { tags: ['gratitude', 'household', 'appreciation'], gardens: [] },
  'Do you notice the people who make your day run smoothly?':
    { tags: ['gratitude', 'relationships', 'awareness'], gardens: [] },
  'Would you write a thank-you letter to someone from your past?':
    { tags: ['gratitude', 'relationships', 'reconnection'], gardens: [] },
  'Is there someone whose presence you quietly count on?':
    { tags: ['gratitude', 'relationships', 'support'], gardens: [] },
  'Did you say thanks for something small that wasn\'t owed to you?':
    { tags: ['gratitude', 'connection', 'kindness'], gardens: [] },
  'Has a stranger\'s small kindness warmed you lately?':
    { tags: ['gratitude', 'kindness', 'strangers'], gardens: [] },
  'Do you feel at home with the people around you?':
    { tags: ['belonging', 'relationships', 'comfort'], gardens: [] },
  'Have you shown up to something in your community this month?':
    { tags: ['community', 'belonging', 'local'], gardens: [] },
  'Did you make someone feel like they belonged today?':
    { tags: ['belonging', 'connection', 'kindness'], gardens: [] },
  'Are there people who\'d notice if you skipped a week?':
    { tags: ['belonging', 'community', 'connection'], gardens: [] },
  'Have you found your people, even just a few?':
    { tags: ['belonging', 'friendship', 'community'], gardens: [] },
  'Was there an invitation you said yes to this week?':
    { tags: ['belonging', 'connection', 'social'], gardens: [] },
  'Do you feel missed when you\'re away?':
    { tags: ['belonging', 'relationships', 'connection'], gardens: [] },
  'Have you helped a newcomer find their footing?':
    { tags: ['belonging', 'kindness', 'community'], gardens: [] },
  'Is there a group where you can be fully yourself?':
    { tags: ['belonging', 'friendship', 'authenticity'], gardens: [] },
  'Would you pull up a chair for the person on the edge of the group?':
    { tags: ['belonging', 'social', 'kindness'], gardens: [] },
  'Will you say hi to the new person next time you see them?':
    { tags: ['belonging', 'kindness', 'connection'], gardens: [] },
  'Are you still connected to where you come from?':
    { tags: ['roots', 'belonging', 'identity'], gardens: [] },
  'Did you tell a kind truth instead of an easy lie?':
    { tags: ['honesty', 'kindness', 'communication'], gardens: [] },
  'Have you been honest about what you need from someone?':
    { tags: ['honesty', 'relationships', 'communication'], gardens: [] },
  'Did you clear up a misunderstanding before it grew?':
    { tags: ['honesty', 'communication', 'relationships'], gardens: [] },
  'Do you soften your opinions depending on who\'s listening?':
    { tags: ['honesty', 'social-dynamics', 'opinions'], gardens: [] },
  'Have you told a friend a hard truth gently?':
    { tags: ['friendship', 'honesty', 'communication'], gardens: [] },
  'Would you own a mistake even if no one would find out?':
    { tags: ['honesty', 'integrity', 'accountability'], gardens: [] },
  'Were you honest when someone asked for your real opinion?':
    { tags: ['honesty', 'communication', 'relationships'], gardens: [] },
  'Do you keep your word even when it\'s inconvenient?':
    { tags: ['honesty', 'integrity', 'reliability'], gardens: [] },
  'Would you tell a friend if something was bothering you about them?':
    { tags: ['honesty', 'friendship', 'communication'], gardens: [] },
  'Have you said a true no instead of a maybe you didn\'t mean?':
    { tags: ['honesty', 'boundaries', 'communication'], gardens: [] },
  'Could you speak up kindly when something doesn\'t sit right?':
    { tags: ['honesty', 'assertiveness', 'communication'], gardens: [] },
  'Did you say no to protect time with the people you love?':
    { tags: ['boundaries', 'relationships', 'time'], gardens: [] },
  'Have you told someone what you\'re not okay with?':
    { tags: ['boundaries', 'communication', 'relationships'], gardens: [] },
  'Do you leave gatherings when you\'re ready, without guilt?':
    { tags: ['boundaries', 'social', 'self-respect'], gardens: [] },
  'Did you wrap up a call kindly when you needed to go?':
    { tags: ['boundaries', 'communication', 'social'], gardens: [] },
  'Have you asked for space kindly when you needed it?':
    { tags: ['boundaries', 'communication', 'space'], gardens: [] },
  'Are you okay letting calls wait until you can really talk?':
    { tags: ['boundaries', 'communication', 'self-care'], gardens: [] },
  'Do you respect a no without pushing?':
    { tags: ['boundaries', 'respect', 'relationships'], gardens: [] },
  'Have you stepped back from someone who drains you?':
    { tags: ['boundaries', 'relationships', 'self-care'], gardens: [] },
  'Would you speak up if a joke went too far?':
    { tags: ['boundaries', 'courage', 'social'], gardens: [] },
  'Would you end a conversation that turned unkind?':
    { tags: ['boundaries', 'conversation', 'self-respect'], gardens: [] },
  'Are you able to be in a group without losing yourself?':
    { tags: ['boundaries', 'social', 'identity'], gardens: [] },
  'Did you choose rest over one more social yes this week?':
    { tags: ['boundaries', 'rest', 'social-life'], gardens: [] },
  'Can you crack an egg with one hand?':
    { tags: ['cooking', 'skill', 'dexterity'], gardens: [] },
  'Can you sew a button back on?':
    { tags: ['skills', 'craft', 'practical'], gardens: [] },
  'Do you know how to sharpen a kitchen knife?':
    { tags: ['cooking', 'skills', 'home'], gardens: [] },
  'Can you make rice without burning it?':
    { tags: ['cooking', 'kitchen-skills', 'food'], gardens: [] },
  'Could you parallel park on the first try?':
    { tags: ['skill', 'driving', 'confidence'], gardens: [] },
  'Do you know how to jump-start a car?':
    { tags: ['practical-skills', 'cars', 'resourcefulness'], gardens: [] },
  'Can you unclog a drain yourself?':
    { tags: ['home-skills', 'resourcefulness', 'diy'], gardens: [] },
  'Do you know how to reset a circuit breaker?':
    { tags: ['home-skills', 'practical-knowledge', 'diy'], gardens: [] },
  'Could you iron a shirt properly?':
    { tags: ['skill', 'household', 'practical'], gardens: [] },
  'Can you bake bread from scratch?':
    { tags: ['baking', 'cooking', 'skills'], gardens: [] },
  'Do you know how to use a sewing machine?':
    { tags: ['craft', 'sewing', 'skills'], gardens: [] },
  'Could you fillet a fish?':
    { tags: ['skill', 'cooking', 'hands-on'], gardens: [] },
  'Could you carve a turkey?':
    { tags: ['cooking', 'skills', 'kitchen'], gardens: [] },
  'Do you know how to fix a running toilet?':
    { tags: ['home-repair', 'skills', 'resourcefulness'], gardens: [] },
  'Could you hang a picture frame level on the first try?':
    { tags: ['skill', 'household', 'hands-on'], gardens: [] },
  'Can you make a proper cup of coffee without a machine?':
    { tags: ['coffee', 'skills', 'craft'], gardens: [] },
  'Do you know how to check your car\'s oil?':
    { tags: ['cars', 'practical-skills', 'diy'], gardens: [] },
  'Can you drive a manual transmission?':
    { tags: ['skill', 'driving', 'ability'], gardens: [] },
  'Could you patch a hole in drywall?':
    { tags: ['resourcefulness', 'diy', 'skills'], gardens: [] },
  'Do you know how to get a stain out of a white shirt?':
    { tags: ['household', 'skills', 'practical'], gardens: [] },
  'Can you wrap a gift with crisp corners?':
    { tags: ['craft', 'gift-wrapping', 'skills'], gardens: [] },
  'Can you shuffle a deck of cards like a dealer?':
    { tags: ['skill', 'cards', 'dexterity'], gardens: [] },
  'Can you make pancakes from scratch?':
    { tags: ['skill', 'cooking', 'food'], gardens: [] },
  'Do you know how to season a cast-iron pan?':
    { tags: ['cooking', 'knowledge', 'skills'], gardens: [] },
  'Could you open a stubborn jar without help?':
    { tags: ['strength', 'self-reliance', 'everyday'], gardens: [] },
  'Can you tie a knot besides your shoelaces?':
    { tags: ['skills', 'trivia', 'hands-on'], gardens: [] },
  'Could you start a fire without a lighter?':
    { tags: ['survival', 'skills', 'resourcefulness'], gardens: [] },
  'Do you know which direction north is right now?':
    { tags: ['direction', 'awareness', 'nature'], gardens: [] },
  'Could you pitch a tent by yourself?':
    { tags: ['camping', 'outdoors', 'skills'], gardens: [] },
  'Do you know how to purify water in the wild?':
    { tags: ['resourcefulness', 'survival', 'knowledge'], gardens: [] },
  'Have you ever slept under the stars?':
    { tags: ['camping', 'nature', 'memories'], gardens: [] },
  'Could you identify poison ivy?':
    { tags: ['nature', 'plants', 'knowledge'], gardens: [] },
  'Do you know what to do if you meet a bear?':
    { tags: ['nature', 'safety', 'wildlife'], gardens: [] },
  'Can you guess the time from the sun\'s position?':
    { tags: ['nature', 'observation', 'time'], gardens: [] },
  'Did you ever forage for wild berries?':
    { tags: ['nature', 'foraging', 'memory'], gardens: [] },
  'Can you skip a stone across water?':
    { tags: ['skill', 'outdoors', 'play'], gardens: [] },
  'Have you ever hiked to a summit?':
    { tags: ['adventure', 'hiking', 'outdoors'], gardens: [] },
  'Could you survive a weekend without electricity?':
    { tags: ['resourcefulness', 'survival', 'self-reliance'], gardens: [] },
  'Do you know how to treat a bee sting?':
    { tags: ['first-aid', 'bee-sting', 'medical-consensus', 'home-remedies'], gardens: [] },
  'Could you set up a hammock between two trees?':
    { tags: ['practical-skills', 'outdoors', 'resourcefulness'], gardens: [] },
  'Have you ever paddled a canoe or kayak?':
    { tags: ['outdoors', 'adventure', 'water'], gardens: [] },
  'Do you know which plants in your area are edible?':
    { tags: ['nature', 'foraging', 'knowledge'], gardens: [] },
  'Could you build a decent sandcastle?':
    { tags: ['craft', 'play', 'skills'], gardens: [] },
  'Have you ever camped in the rain?':
    { tags: ['outdoors', 'experience', 'grit'], gardens: [] },
  'Can you climb a tree?':
    { tags: ['adventure', 'physical', 'play'], gardens: [] },
  'Do you know why the sky is blue?':
    { tags: ['science', 'knowledge', 'curiosity'], gardens: [] },
  'Can you tell a crow from a raven?':
    { tags: ['birds', 'nature', 'knowledge'], gardens: [] },
  'Could you name three types of clouds?':
    { tags: ['nature', 'weather', 'knowledge'], gardens: [] },
  'Do you know what phase the moon is in tonight?':
    { tags: ['moon', 'nature', 'astronomy'], gardens: [] },
  'Could you identify five trees by their leaves?':
    { tags: ['nature', 'trees', 'knowledge'], gardens: [] },
  'Do you know how to tell how far away a storm is?':
    { tags: ['weather', 'knowledge', 'nature'], gardens: [] },
  'Have you ever watched a full lunar eclipse?':
    { tags: ['astronomy', 'wonder', 'experiences'], gardens: [] },
  'Do you know what a group of crows is called?':
    { tags: ['trivia', 'animals', 'knowledge'], gardens: [] },
  'Could you name the four states of matter?':
    { tags: ['science', 'trivia', 'knowledge'], gardens: [] },
  'Have you ever held a snake?':
    { tags: ['animals', 'experiences', 'adventure'], gardens: [] },
  'Do you know which planet is closest to the sun?':
    { tags: ['astronomy', 'knowledge', 'space'], gardens: [] },
  'Have you ever seen a whale in the wild?':
    { tags: ['nature', 'wildlife', 'travel'], gardens: [] },
  'Can you recognize at least one bird by its song?':
    { tags: ['nature', 'birds', 'knowledge'], gardens: [] },
  'Do you know what makes fireflies glow?':
    { tags: ['fireflies', 'bioluminescence', 'chemistry', 'biology'], gardens: [] },
  'Did you ever touch a starfish?':
    { tags: ['nature', 'ocean', 'memory'], gardens: [] },
  'Have you ever watched a meteor shower at its peak?':
    { tags: ['wonder', 'nature', 'night-sky'], gardens: [] },
  'Could you find the North Star?':
    { tags: ['wonder', 'stars', 'skills'], gardens: [] },
  'Did you ever watch a caterpillar become a butterfly?':
    { tags: ['wonder', 'nature', 'childhood'], gardens: [] },
  'Can you keep a houseplant alive for more than a year?':
    { tags: ['plants', 'home', 'patience'], gardens: [] },
  'Have you ever planted a tree?':
    { tags: ['nature', 'memory', 'gardening'], gardens: [] },
  'Can you name all seven continents in under ten seconds?':
    { tags: ['geography', 'knowledge', 'recall'], gardens: [] },
  'Do you know the capital of Canada?':
    { tags: ['geography', 'trivia', 'knowledge'], gardens: [] },
  'Could you point to Mongolia on an unlabeled map?':
    { tags: ['geography', 'trivia', 'maps'], gardens: [] },
  'Can you say hello in five languages?':
    { tags: ['languages', 'trivia', 'skills'], gardens: [] },
  'Can you count to ten in a language you never studied?':
    { tags: ['language', 'learning', 'curiosity'], gardens: [] },
  'Do you know which ocean is the largest?':
    { tags: ['geography', 'trivia', 'oceans'], gardens: [] },
  'Could you name a country with no coastline?':
    { tags: ['geography', 'trivia', 'knowledge'], gardens: [] },
  'Have you ever ordered food in a foreign language?':
    { tags: ['travel', 'language', 'food'], gardens: [] },
  'Could you hold a conversation in a second language?':
    { tags: ['language', 'learning', 'skills'], gardens: [] },
  'Do you know what time zone you\'re in without checking?':
    { tags: ['geography', 'awareness', 'travel'], gardens: [] },
  'Could you sketch your country\'s outline from memory?':
    { tags: ['geography', 'memory', 'recall'], gardens: [] },
  'Do you know which river is the longest in the world?':
    { tags: ['geography', 'trivia', 'knowledge'], gardens: [] },
  'Have you ever swum in two different oceans?':
    { tags: ['adventure', 'travel', 'ocean'], gardens: [] },
  'Can you read any words in a non-Latin alphabet?':
    { tags: ['languages', 'reading', 'learning'], gardens: [] },
  'Do you remember the zip code from two homes ago?':
    { tags: ['memory', 'home', 'recall'], gardens: [] },
  'Could you name the tallest mountain on Earth?':
    { tags: ['geography', 'trivia', 'knowledge'], gardens: [] },
  'Have you ever crossed a border on foot?':
    { tags: ['adventure', 'travel', 'milestones'], gardens: [] },
  'Can you use chopsticks properly?':
    { tags: ['skill', 'food', 'dexterity'], gardens: [] },
  'Have you ever gone a full day with no cell signal?':
    { tags: ['adventure', 'travel', 'disconnection'], gardens: [] },
  'Do you know your own height in centimeters and feet?':
    { tags: ['self-knowledge', 'measurement', 'trivia'], gardens: [] },
  'Do you remember your first teacher\'s name?':
    { tags: ['memory', 'childhood', 'recall'], gardens: [] },
  'Do you remember the first movie you saw in a theater?':
    { tags: ['memory', 'childhood', 'movies'], gardens: [] },
  'Could you still name the kids from your childhood street?':
    { tags: ['memory', 'childhood', 'neighbours'], gardens: [] },
  'Do you remember your first concert?':
    { tags: ['memory', 'music', 'milestones'], gardens: [] },
  'Do you remember what you wore on your first day of school?':
    { tags: ['memory', 'childhood', 'nostalgia'], gardens: [] },
  'Do you remember your childhood best friend\'s birthday?':
    { tags: ['childhood', 'friendship', 'memory'], gardens: [] },
  'Do you remember the smell of your childhood home?':
    { tags: ['memory', 'childhood', 'senses'], gardens: [] },
  'Do you remember your first email address?':
    { tags: ['memory', 'technology', 'nostalgia'], gardens: [] },
  'Do you remember the name of your first stuffed animal?':
    { tags: ['memory', 'childhood', 'nostalgia'], gardens: [] },
  'Can you still recite a poem you learned as a kid?':
    { tags: ['memory', 'poetry', 'childhood'], gardens: [] },
  'Do you remember your school locker combination?':
    { tags: ['memory', 'school', 'recall'], gardens: [] },
  'Do you remember the first thing you bought with your own money?':
    { tags: ['memory', 'childhood', 'money'], gardens: [] },
  'Do you remember your childhood address?':
    { tags: ['memory', 'childhood', 'nostalgia'], gardens: [] },
  'Can you name every home you\'ve ever lived in?':
    { tags: ['memory', 'home', 'places'], gardens: [] },
  'Do you remember who gave you your nickname?':
    { tags: ['identity', 'memory', 'names'], gardens: [] },
  'Do you remember the plot of your favorite childhood book?':
    { tags: ['memory', 'books', 'childhood'], gardens: [] },
  'Can you still sing a song from elementary school?':
    { tags: ['memory', 'childhood', 'music'], gardens: [] },
  'Do you remember learning to ride a bike?':
    { tags: ['memory', 'childhood', 'milestones'], gardens: [] },
  'Do you remember your very first password?':
    { tags: ['memory', 'nostalgia', 'tech'], gardens: [] },
  'Can you name all your cousins without pausing?':
    { tags: ['family', 'memory', 'relatives'], gardens: [] },
  'Do you know anyone\'s phone number by heart besides your own?':
    { tags: ['memory', 'habits', 'everyday'], gardens: [] },
  'Do you remember the street where you learned to drive?':
    { tags: ['driving', 'memory', 'milestones'], gardens: [] },
  'Could you describe your childhood bedroom in detail?':
    { tags: ['memory', 'childhood', 'nostalgia'], gardens: [] },
  'Do you remember your first paycheck amount?':
    { tags: ['memory', 'work', 'money'], gardens: [] },
  'Do you know what your first word as a baby was?':
    { tags: ['childhood', 'memory', 'identity'], gardens: [] },
  'Have you ever been on a road trip longer than ten hours?':
    { tags: ['travel', 'adventure', 'road-trip'], gardens: [] },
  'Have you ever jumped off a high dive?':
    { tags: ['adventure', 'swimming', 'memory'], gardens: [] },
  'Have you ever ridden a horse?':
    { tags: ['adventure', 'experiences', 'animals'], gardens: [] },
  'Did you ever fly a kite successfully?':
    { tags: ['kites', 'childhood', 'outdoors'], gardens: [] },
  'Did you ever milk a cow?':
    { tags: ['adventure', 'farm', 'memories'], gardens: [] },
  'Have you ever explored a cave?':
    { tags: ['adventure', 'nature', 'exploration'], gardens: [] },
  'Have you ever stayed up all night to watch the sunrise?':
    { tags: ['sunrise', 'memories', 'milestones'], gardens: [] },
  'Have you ever navigated a city using only a paper map?':
    { tags: ['travel', 'navigation', 'memory'], gardens: [] },
  'Have you ever ridden a zip line?':
    { tags: ['adventure', 'experiences', 'outdoors'], gardens: [] },
  'Did you ever win a trophy or medal?':
    { tags: ['achievement', 'memory', 'milestones'], gardens: [] },
  'Have you ever eaten something you caught or grew yourself?':
    { tags: ['food', 'nature', 'self-sufficiency'], gardens: [] },
  'Have you ever ridden a motorcycle?':
    { tags: ['adventure', 'experiences', 'travel'], gardens: [] },
  'Have you ever been snorkeling or scuba diving?':
    { tags: ['adventure', 'travel', 'water'], gardens: [] },
  'Have you ever seen a volcano in person?':
    { tags: ['travel', 'nature', 'experiences'], gardens: [] },
  'Have you ever ridden in a hot air balloon?':
    { tags: ['adventure', 'travel', 'experiences'], gardens: [] },
  'Have you ever skied or snowboarded down a real mountain?':
    { tags: ['adventure', 'sports', 'travel'], gardens: [] },
  'Have you ever swum somewhere you couldn\'t see the bottom?':
    { tags: ['adventure', 'water', 'memory'], gardens: [] },
  'Have you ever found your way back without your phone after getting lost?':
    { tags: ['navigation', 'resourcefulness', 'memory'], gardens: [] },
  'Have you ever finished a marathon or long-distance race?':
    { tags: ['running', 'endurance', 'milestones'], gardens: [] },
  'Have you ever pulled an all-nighter to finish something?':
    { tags: ['grit', 'effort', 'memory'], gardens: [] },
  'Have you ever haggled a price down?':
    { tags: ['negotiation', 'money', 'resourcefulness'], gardens: [] },
  'Have you ever changed a diaper?':
    { tags: ['caregiving', 'experience', 'milestones'], gardens: [] },
  'Have you ever given a speech to more than fifty people?':
    { tags: ['public-speaking', 'milestones', 'nerves'], gardens: [] },
  'Have you ever assembled flat-pack furniture with no leftover screws?':
    { tags: ['diy', 'home', 'craft'], gardens: [] },
  'Have you ever traveled somewhere completely alone?':
    { tags: ['travel', 'adventure', 'solitude'], gardens: [] },
  'Have you ever eaten an insect on purpose?':
    { tags: ['adventure', 'food', 'experiences'], gardens: [] },
  'Have you ever fixed something instead of replacing it?':
    { tags: ['resourcefulness', 'repair', 'habits'], gardens: [] },
  'Have you ever hitchhiked?':
    { tags: ['adventure', 'travel', 'experiences'], gardens: [] },
  'Have you ever watched the sunrise from a mountaintop?':
    { tags: ['nature', 'memory', 'experiences'], gardens: [] },
  'Have you ever held a job that required a uniform?':
    { tags: ['identity', 'work', 'memory'], gardens: [] },
  'Have you ever donated blood?':
    { tags: ['giving', 'health', 'milestones'], gardens: [] },
  'Did you ever hold a baby chick?':
    { tags: ['animals', 'nature', 'memory'], gardens: [] },
  'Have you ever slept on an overnight train?':
    { tags: ['travel', 'adventure', 'sleep'], gardens: [] },
  'Have you ever jumped into cold water on purpose?':
    { tags: ['cold-water', 'challenge', 'experiences'], gardens: [] },
  'Have you ever gone a whole week without spending money?':
    { tags: ['money', 'resourcefulness', 'frugality'], gardens: [] },
  'Can you set up a printer without losing your patience?':
    { tags: ['patience', 'technology', 'temperament'], gardens: [] },
  'Do you know what HTTPS stands for?':
    { tags: ['technology', 'trivia', 'knowledge'], gardens: [] },
  'Do you know how to take a screenshot on your computer?':
    { tags: ['tech', 'skills', 'computers'], gardens: [] },
  'Could you fix a frozen computer with more than a restart?':
    { tags: ['tech', 'troubleshooting', 'skills'], gardens: [] },
  'Do you know how to use a film camera?':
    { tags: ['photography', 'skills', 'analog'], gardens: [] },
  'Can you spot a phishing email instantly?':
    { tags: ['security', 'technology', 'skills'], gardens: [] },
  'Do you know how to set up a Wi-Fi router yourself?':
    { tags: ['resourcefulness', 'tech', 'skills'], gardens: [] },
  'Can you edit a photo beyond slapping on a filter?':
    { tags: ['skill', 'photography', 'editing'], gardens: [] },
  'Do you know what to do when your phone gets wet?':
    { tags: ['knowledge', 'practical', 'tech'], gardens: [] },
  'Can you use a spreadsheet formula fancier than SUM?':
    { tags: ['spreadsheets', 'skill', 'tech'], gardens: [] },
  'Have you ever built your own computer?':
    { tags: ['technology', 'diy', 'skills'], gardens: [] },
  'Could you dial a rotary phone?':
    { tags: ['memory', 'skills', 'nostalgia'], gardens: [] },
  'Do you know how to use a compass?':
    { tags: ['navigation', 'skills', 'outdoors'], gardens: [] },
  'Have you ever fixed a gadget by watching one video?':
    { tags: ['diy', 'resourcefulness', 'repair'], gardens: [] },
  'Do you know how a QR code works?':
    { tags: ['curiosity', 'technology', 'knowledge'], gardens: [] },
  'Can you touch your toes without bending your knees?':
    { tags: ['body', 'flexibility', 'curiosity'], gardens: [] },
  'Can you do ten push-ups right now?':
    { tags: ['fitness', 'physical', 'challenge'], gardens: [] },
  'Can you hold your breath for a full minute?':
    { tags: ['body', 'challenge', 'physical'], gardens: [] },
  'Could you still do a cartwheel?':
    { tags: ['body', 'play', 'skill'], gardens: [] },
  'Could you juggle three objects?':
    { tags: ['skill', 'juggling', 'coordination'], gardens: [] },
  'Could you stand on one leg with your eyes closed for ten seconds?':
    { tags: ['balance', 'body', 'physical'], gardens: [] },
  'Can you do a handstand?':
    { tags: ['fitness', 'body', 'skills'], gardens: [] },
  'Can you snap your fingers on both hands?':
    { tags: ['curiosity', 'body', 'quirks'], gardens: [] },
  'Can you roll your tongue?':
    { tags: ['trivia', 'body', 'curiosity'], gardens: [] },
  'Can you raise just one eyebrow?':
    { tags: ['quirks', 'body', 'fun'], gardens: [] },
  'Can you wiggle your ears?':
    { tags: ['body', 'quirks', 'fun'], gardens: [] },
  'Could you climb a rope?':
    { tags: ['strength', 'fitness', 'body'], gardens: [] },
  'Can you dive into a pool headfirst?':
    { tags: ['adventure', 'swimming', 'confidence'], gardens: [] },
  'Can you walk a straight line with your eyes closed?':
    { tags: ['balance', 'body', 'curiosity'], gardens: [] },
  'Could you run a mile without stopping?':
    { tags: ['fitness', 'physical-ability', 'health'], gardens: [] },
  'Can you catch a ball behind your back?':
    { tags: ['coordination', 'physical', 'play'], gardens: [] },
  'Can you do a split?':
    { tags: ['flexibility', 'body', 'fitness'], gardens: [] },
  'Can you balance a spoon on your nose?':
    { tags: ['curiosity', 'party-trick', 'balance'], gardens: [] },
  'Can you hula hoop for more than a minute?':
    { tags: ['skill', 'play', 'coordination'], gardens: [] },
  'Can you solve a Rubik\'s cube?':
    { tags: ['puzzles', 'skill', 'dexterity'], gardens: [] },
  'Do you know how to play chess?':
    { tags: ['chess', 'skills', 'games'], gardens: [] },
  'Do you know all the words to your national anthem?':
    { tags: ['identity', 'memory', 'trivia'], gardens: [] },
  'Do you know how many bones are in the human body?':
    { tags: ['trivia', 'anatomy', 'knowledge'], gardens: [] },
  'Do you know how to perform CPR?':
    { tags: ['first-aid', 'skills', 'health'], gardens: [] },
  'Do you know the Heimlich maneuver?':
    { tags: ['first-aid', 'knowledge', 'safety'], gardens: [] },
  'Can you tie a necktie without a tutorial?':
    { tags: ['skill', 'practical', 'self-reliance'], gardens: [] },
  'Do you know how to braid hair?':
    { tags: ['skills', 'hair', 'craft'], gardens: [] },
  'Can you read Roman numerals past twenty?':
    { tags: ['knowledge', 'numbers', 'trivia'], gardens: [] },
  'Do you know your shoe size in another country\'s sizing?':
    { tags: ['knowledge', 'trivia', 'fashion'], gardens: [] },
  'Could you convert miles to kilometers in your head?':
    { tags: ['math', 'measurement', 'mental-skills'], gardens: [] },
  'Do you know which fork to use at a fancy dinner?':
    { tags: ['etiquette', 'dining', 'knowledge'], gardens: [] },
  'Could you keep score in bowling without the screen?':
    { tags: ['bowling', 'math', 'skills'], gardens: [] },
  'Do you know your resting heart rate?':
    { tags: ['health', 'body', 'knowledge'], gardens: [] },
  'Do you know Morse code for SOS?':
    { tags: ['trivia', 'knowledge', 'morse-code'], gardens: [] },
  'Can you write legibly with your non-dominant hand?':
    { tags: ['skills', 'hands', 'curiosity'], gardens: [] },
  'Do you know the difference between baking soda and baking powder?':
    { tags: ['baking', 'cooking', 'knowledge'], gardens: [] },
  'Can you light a match on the first strike?':
    { tags: ['skills', 'everyday', 'trivia'], gardens: [] },
  'Do you know how to fold a fitted sheet?':
    { tags: ['skill', 'home', 'practical'], gardens: [] },
  'Can you make a paper airplane that actually flies far?':
    { tags: ['craft', 'paper', 'skill'], gardens: [] },
  'Do you know the rules of a card game by heart?':
    { tags: ['games', 'memory', 'skills'], gardens: [] },
  'Can you finish a crossword without cheating?':
    { tags: ['trivia', 'puzzles', 'learning'], gardens: [] },
  'Do you know what year your home was built?':
    { tags: ['home', 'knowledge', 'facts'], gardens: [] },
  'Can you tell when a minute has passed without counting?':
    { tags: ['time', 'perception', 'curiosity'], gardens: [] },
  'Do you know all four of your grandparents\' first names?':
    { tags: ['family', 'identity', 'memory'], gardens: [] },
  'Do you know where your great-grandparents were born?':
    { tags: ['family-history', 'identity', 'heritage'], gardens: [] },
  'Can you cook your family\'s signature dish?':
    { tags: ['identity', 'family', 'cooking'], gardens: [] },
  'Could you recite pi past 3.14?':
    { tags: ['math', 'memory', 'recall'], gardens: [] },
  'Do you know how to waltz or do any formal dance?':
    { tags: ['learning', 'dance', 'skills'], gardens: [] },
  'Can you read sheet music?':
    { tags: ['music', 'skills', 'learning'], gardens: [] },
  'Do you know any sign language?':
    { tags: ['sign-language', 'learning', 'skills'], gardens: [] },
  'Have you ever taught someone a skill from scratch?':
    { tags: ['teaching', 'skills', 'mentoring'], gardens: [] },
  'Have you ever taken something apart just to see how it works?':
    { tags: ['curiosity', 'tinkering', 'childhood'], gardens: [] },
  'Have you ever read an entire book in one sitting?':
    { tags: ['reading', 'books', 'learning'], gardens: [] },
  'Have you ever finished a thousand-piece puzzle?':
    { tags: ['puzzles', 'patience', 'accomplishment'], gardens: [] },
  'Have you ever whittled or carved something from wood?':
    { tags: ['craft', 'woodwork', 'hobbies'], gardens: [] },
  'Have you ever made jam, pickles, or preserves?':
    { tags: ['craft', 'cooking', 'hobbies'], gardens: [] },
  'Have you ever knitted or crocheted anything wearable?':
    { tags: ['knitting', 'crafts', 'hobbies'], gardens: [] },
  'Have you ever brewed your own beer or kombucha?':
    { tags: ['brewing', 'hobbies', 'craft'], gardens: [] },
  'Can you write in cursive?':
    { tags: ['handwriting', 'skills', 'trivia'], gardens: [] },
  'Could you wait in a long line without checking your phone?':
    { tags: ['patience', 'habits', 'attention'], gardens: [] },
  'Do you remember how to do long division by hand?':
    { tags: ['memory', 'math', 'skills'], gardens: [] },
  'Could you give a stranger directions in your town without a map?':
    { tags: ['local-knowledge', 'memory', 'navigation'], gardens: [] },
  'Have you ever memorized a speech word for word?':
    { tags: ['memory', 'learning', 'recall'], gardens: [] },
  'Could you name ten countries in Africa?':
    { tags: ['geography', 'knowledge', 'trivia'], gardens: [] },
  'Have you ever composted?':
    { tags: ['nature', 'sustainability', 'habits'], gardens: [] },
  'Did you sleep at least seven hours last night?':
    { tags: ['rest', 'sleep', 'health'], gardens: [] },
  'Have you kept your phone out of bed this week?':
    { tags: ['rest', 'phone-habits', 'sleep'], gardens: [] },
  'Did you wind down before bed instead of scrolling?':
    { tags: ['sleep', 'screens', 'rest'], gardens: [] },
  'Have you gone to sleep around the same time most nights this week?':
    { tags: ['sleep', 'routine', 'wellness'], gardens: [] },
  'Did you wake up without hitting snooze?':
    { tags: ['rest', 'sleep', 'morning'], gardens: [] },
  'Have you napped when your body asked for one?':
    { tags: ['rest', 'sleep', 'body'], gardens: [] },
  'Did you avoid caffeine late in the day?':
    { tags: ['caffeine', 'sleep', 'health'], gardens: [] },
  'Have you made your bedroom a calm place to sleep?':
    { tags: ['sleep', 'environment', 'rest'], gardens: [] },
  'Are you going to bed earlier than you used to?':
    { tags: ['sleep', 'rest', 'habits'], gardens: [] },
  'Did you dream last night?':
    { tags: ['sleep', 'dreams', 'rest'], gardens: [] },
  'Have you been honest with yourself about how tired you are?':
    { tags: ['honesty', 'rest', 'self-awareness'], gardens: [] },
  'Did you stay up too late doing nothing in particular?':
    { tags: ['sleep', 'honesty', 'habits'], gardens: [] },
  'Have you let yourself sleep in without feeling bad about it?':
    { tags: ['rest', 'self-permission', 'sleep'], gardens: [] },
  'Did you get some morning light soon after waking up?':
    { tags: ['health', 'morning', 'sleep'], gardens: [] },
  'Have you noticed what time of night you naturally get sleepy?':
    { tags: ['sleep', 'mindfulness', 'self-awareness'], gardens: [] },
  'Did you wake up before your alarm today?':
    { tags: ['rest', 'sleep', 'mornings'], gardens: [] },
  'Are you using sleep as an escape more than as rest?':
    { tags: ['sleep', 'avoidance', 'self-awareness'], gardens: [] },
  'Have you given yourself a real bedtime this week?':
    { tags: ['sleep', 'routine', 'discipline'], gardens: [] },
  'Did you change your sheets recently?':
    { tags: ['selfcare', 'home', 'routine'], gardens: [] },
  'Have you slept well most nights this week?':
    { tags: ['sleep', 'rest', 'wellness'], gardens: [] },
  'Did you break a sweat today?':
    { tags: ['health', 'exercise', 'daily'], gardens: [] },
  'Have you taken the stairs instead of the elevator recently?':
    { tags: ['health', 'movement', 'habits'], gardens: [] },
  'Did you stand up and move after sitting for a long stretch?':
    { tags: ['health', 'movement', 'habits'], gardens: [] },
  'Have you exercised at least three times this week?':
    { tags: ['exercise', 'discipline', 'fitness'], gardens: [] },
  'Did you stretch before getting out of bed this morning?':
    { tags: ['health', 'morning-routine', 'body'], gardens: [] },
  'Have you danced around just because you felt like it?':
    { tags: ['movement', 'joy', 'spontaneity'], gardens: [] },
  'Did you move in a way that felt good rather than punishing?':
    { tags: ['movement', 'self-care', 'body'], gardens: [] },
  'Have you been moving less than you\'d like to admit?':
    { tags: ['wellness', 'movement', 'honesty'], gardens: [] },
  'Did you go for a jog or a bike ride recently?':
    { tags: ['exercise', 'health', 'movement'], gardens: [] },
  'Have you tried a new way of moving your body this month?':
    { tags: ['movement', 'health', 'novelty'], gardens: [] },
  'Did you carry something heavy and feel capable doing it?':
    { tags: ['strength', 'body', 'capability'], gardens: [] },
  'Have you noticed your body getting stronger lately?':
    { tags: ['fitness', 'body', 'progress'], gardens: [] },
  'Did you loosen up your shoulders or neck today?':
    { tags: ['health', 'body', 'tension'], gardens: [] },
  'Have you walked somewhere you\'d normally drive?':
    { tags: ['balance', 'movement', 'habits'], gardens: [] },
  'Did you get your heart rate up today?':
    { tags: ['health', 'exercise', 'body'], gardens: [] },
  'Have you kept a promise to yourself about exercise this week?':
    { tags: ['discipline', 'exercise', 'commitment'], gardens: [] },
  'Did you skip a workout you knew you needed?':
    { tags: ['fitness', 'honesty', 'self-care'], gardens: [] },
  'Have you stretched your back today?':
    { tags: ['health', 'body', 'daily-habits'], gardens: [] },
  'Did you play a sport or game that got you moving?':
    { tags: ['health', 'movement', 'play'], gardens: [] },
  'Are you kind to your body when it can\'t do what it used to?':
    { tags: ['self-compassion', 'body', 'aging'], gardens: [] },
  'Did you eat breakfast today?':
    { tags: ['food', 'morning', 'nourishment'], gardens: [] },
  'Have you eaten any fruit today?':
    { tags: ['nutrition', 'food', 'daily-habits'], gardens: [] },
  'Did you sit down to eat without a screen?':
    { tags: ['mindfulness', 'eating', 'screen-time'], gardens: [] },
  'Have you cooked something from scratch this week?':
    { tags: ['cooking', 'food', 'self-care'], gardens: [] },
  'Did you stop eating when you felt full?':
    { tags: ['eating', 'mindfulness', 'body-awareness'], gardens: [] },
  'Have you eaten something green today?':
    { tags: ['nutrition', 'food', 'health'], gardens: [] },
  'Did you plan any meals ahead this week?':
    { tags: ['meal-planning', 'habits', 'food'], gardens: [] },
  'Have you eaten out of boredom rather than hunger today?':
    { tags: ['eating', 'honesty', 'habits'], gardens: [] },
  'Did you enjoy your food today instead of rushing through it?':
    { tags: ['mindfulness', 'food', 'presence'], gardens: [] },
  'Have you kept healthy snacks within easy reach?':
    { tags: ['nutrition', 'habits', 'self-care'], gardens: [] },
  'Did you eat a real lunch instead of grazing?':
    { tags: ['food', 'habits', 'self-care'], gardens: [] },
  'Have you had a meal at an actual table today?':
    { tags: ['balance', 'meals', 'routine'], gardens: [] },
  'Did you try a new healthy recipe recently?':
    { tags: ['cooking', 'nutrition', 'habits'], gardens: [] },
  'Have you noticed how certain foods change your energy?':
    { tags: ['mindfulness', 'food', 'body'], gardens: [] },
  'Did you choose the healthier option when you had the chance today?':
    { tags: ['health', 'discipline', 'choices'], gardens: [] },
  'Have you been eating too quickly to taste your food lately?':
    { tags: ['eating', 'mindfulness', 'habits'], gardens: [] },
  'Did you have a treat today and actually savor it?':
    { tags: ['selfcare', 'treats', 'mindfulness'], gardens: [] },
  'Have you been skipping meals when you get busy?':
    { tags: ['health', 'honesty', 'habits'], gardens: [] },
  'Did you prepare tomorrow\'s lunch tonight?':
    { tags: ['food', 'routine', 'planning'], gardens: [] },
  'Have you eaten enough protein today?':
    { tags: ['nourishment', 'food', 'health'], gardens: [] },
  'Did you keep your caffeine to a reasonable amount today?':
    { tags: ['caffeine', 'balance', 'habits'], gardens: [] },
  'Are you eating to nourish yourself or just to cope?':
    { tags: ['food', 'emotions', 'self-awareness'], gardens: [] },
  'Did you start your day with a glass of water?':
    { tags: ['health', 'hydration', 'morning'], gardens: [] },
  'Have you kept a water bottle nearby today?':
    { tags: ['health', 'hydration', 'habits'], gardens: [] },
  'Did you choose water over a sugary drink today?':
    { tags: ['hydration', 'habits', 'daily-choices'], gardens: [] },
  'Have you learned to tell thirst apart from hunger?':
    { tags: ['mindfulness', 'body', 'wellness'], gardens: [] },
  'Did you drink water with every meal today?':
    { tags: ['hydration', 'health', 'daily-habits'], gardens: [] },
  'Have you had more water than coffee today?':
    { tags: ['hydration', 'health', 'balance'], gardens: [] },
  'Did you rehydrate after moving your body?':
    { tags: ['hydration', 'exercise', 'self-care'], gardens: [] },
  'Have you gone most of the day without any water?':
    { tags: ['hydration', 'health', 'self-care'], gardens: [] },
  'Did you check your phone first thing this morning?':
    { tags: ['phone', 'habits', 'mornings'], gardens: [] },
  'Have you eaten a meal without your phone today?':
    { tags: ['mindfulness', 'food', 'screen-time'], gardens: [] },
  'Did you give your eyes a break from screens before bed?':
    { tags: ['sleep', 'screens', 'rest'], gardens: [] },
  'Have you turned off notifications that don\'t matter?':
    { tags: ['boundaries', 'digital-wellbeing', 'focus'], gardens: [] },
  'Did you lose an hour to scrolling without meaning to?':
    { tags: ['honesty', 'screen-time', 'habits'], gardens: [] },
  'Have you left your phone in another room for a while today?':
    { tags: ['wellness', 'boundaries', 'technology'], gardens: [] },
  'Did you watch something because you loved it, not just by default?':
    { tags: ['balance', 'habits', 'attention'], gardens: [] },
  'Have you noticed how you feel after a long scroll?':
    { tags: ['screen-time', 'mindfulness', 'self-awareness'], gardens: [] },
  'Did you reach for your phone the moment you felt bored today?':
    { tags: ['phone', 'habits', 'honesty'], gardens: [] },
  'Have you set any limits on your screen time?':
    { tags: ['screen-time', 'boundaries', 'habits'], gardens: [] },
  'Did you spend more time outside than online today?':
    { tags: ['outdoors', 'screen-time', 'balance'], gardens: [] },
  'Have you unfollowed accounts that make you feel worse?':
    { tags: ['boundaries', 'social-media', 'wellness'], gardens: [] },
  'Did you take a walk without your phone?':
    { tags: ['balance', 'movement', 'digital-wellness'], gardens: [] },
  'Have you charged your phone outside your bedroom?':
    { tags: ['sleep', 'phone-habits', 'rest'], gardens: [] },
  'Did you resist checking your phone during a quiet moment today?':
    { tags: ['discipline', 'phone', 'presence'], gardens: [] },
  'Have you been using screens to avoid something?':
    { tags: ['honesty', 'habits', 'screens'], gardens: [] },
  'Have you had a screen-free hour today?':
    { tags: ['screen-time', 'rest', 'balance'], gardens: [] },
  'Did you close the laptop at a reasonable hour tonight?':
    { tags: ['boundaries', 'work-life', 'evening'], gardens: [] },
  'Did you take a real break today, not just a phone break?':
    { tags: ['rest', 'self-care', 'boundaries'], gardens: [] },
  'Have you done nothing at all for a few minutes today?':
    { tags: ['rest', 'stillness', 'downtime'], gardens: [] },
  'Did you notice tension in your body and let it go?':
    { tags: ['mindfulness', 'body', 'stress-relief'], gardens: [] },
  'Have you felt stressed more days than not this week?':
    { tags: ['stress', 'wellbeing', 'weekly-check'], gardens: [] },
  'Did you give yourself a slow morning recently?':
    { tags: ['rest', 'mornings', 'self-care'], gardens: [] },
  'Have you taken a day off without filling it with chores?':
    { tags: ['rest', 'self-care', 'time-off'], gardens: [] },
  'Did you ask for help instead of pushing through alone?':
    { tags: ['help', 'strength', 'self-care'], gardens: [] },
  'Have you noticed where stress shows up in your body?':
    { tags: ['mindfulness', 'body', 'stress'], gardens: [] },
  'Did you take a few slow breaths when things got hectic?':
    { tags: ['calm', 'breathing', 'stress'], gardens: [] },
  'Have you let yourself be unproductive without spiraling about it?':
    { tags: ['rest', 'self-permission', 'productivity'], gardens: [] },
  'Did you step away from a stressful situation to cool down?':
    { tags: ['calm', 'stress', 'self-regulation'], gardens: [] },
  'Have you scheduled any downtime this week on purpose?':
    { tags: ['rest', 'self-care', 'planning'], gardens: [] },
  'Did you finish the day with some energy left over?':
    { tags: ['energy', 'balance', 'rest'], gardens: [] },
  'Have you been running on empty lately?':
    { tags: ['burnout', 'energy', 'self-care'], gardens: [] },
  'Did you take a bath or a long shower to unwind?':
    { tags: ['self-care', 'rest', 'wellness'], gardens: [] },
  'Did you sit quietly with a warm drink today?':
    { tags: ['calm', 'rest', 'self-care'], gardens: [] },
  'Have you put off resting because there\'s always more to do?':
    { tags: ['rest', 'burnout', 'honesty'], gardens: [] },
  'Did you do one thing at a time today instead of multitasking?':
    { tags: ['mindfulness', 'focus', 'daily-habits'], gardens: [] },
  'Have you given your mind a break from the news?':
    { tags: ['news', 'rest', 'boundaries'], gardens: [] },
  'Did you pause before saying yes to something new this week?':
    { tags: ['boundaries', 'commitments', 'self-awareness'], gardens: [] },
  'Have you caught yourself clenching your jaw or shoulders today?':
    { tags: ['mindfulness', 'body', 'tension'], gardens: [] },
  'Did you let a small annoyance go instead of carrying it around?':
    { tags: ['calm', 'letting-go', 'daily-life'], gardens: [] },
  'Have you taken a vacation day or break you\'ve been putting off?':
    { tags: ['rest', 'self-care', 'boundaries'], gardens: [] },
  'Did you end work at the time you said you would?':
    { tags: ['work-life-balance', 'boundaries', 'time'], gardens: [] },
  'Have you protected your lunch break today?':
    { tags: ['boundaries', 'work', 'rest'], gardens: [] },
  'Did you stick to your morning routine today?':
    { tags: ['routine', 'discipline', 'habits'], gardens: [] },
  'Have you kept up a small daily habit this week?':
    { tags: ['habits', 'discipline', 'routine'], gardens: [] },
  'Did you make your bed this morning?':
    { tags: ['routine', 'discipline', 'morning'], gardens: [] },
  'Have you done tomorrow-you a favor today?':
    { tags: ['self-care', 'planning', 'wellbeing'], gardens: [] },
  'Did you start the day with something other than your to-do list?':
    { tags: ['morning-routine', 'balance', 'habits'], gardens: [] },
  'Have you built a new healthy habit this month?':
    { tags: ['habits', 'discipline', 'health'], gardens: [] },
  'Did you follow through on what you promised yourself last night?':
    { tags: ['discipline', 'follow-through', 'self-trust'], gardens: [] },
  'Have you noticed which daily habit quietly drains you?':
    { tags: ['habits', 'energy', 'reflection'], gardens: [] },
  'Did you do the small boring task before it became a big one?':
    { tags: ['discipline', 'habits', 'procrastination'], gardens: [] },
  'Have you laid out what you need for tomorrow morning?':
    { tags: ['routine', 'discipline', 'planning'], gardens: [] },
  'Did you keep your evening routine simple tonight?':
    { tags: ['rest', 'routine', 'wellness'], gardens: [] },
  'Have you let go of a habit that wasn\'t serving you?':
    { tags: ['habits', 'letting-go', 'self-growth'], gardens: [] },
  'Did you write things down instead of holding them in your head?':
    { tags: ['mindfulness', 'journaling', 'clarity'], gardens: [] },
  'Have you checked in with yourself before checking your messages?':
    { tags: ['mindfulness', 'morning-routine', 'technology'], gardens: [] },
  'Did your day follow a rhythm that felt good?':
    { tags: ['balance', 'daily-life', 'wellbeing'], gardens: [] },
  'Have you repeated a tiny habit enough that it feels automatic now?':
    { tags: ['habits', 'discipline', 'routine'], gardens: [] },
  'Did you give yourself a consistent wake-up time this week?':
    { tags: ['discipline', 'sleep', 'routine'], gardens: [] },
  'Have you been honest about which routine you\'ve let slide?':
    { tags: ['honesty', 'self-awareness', 'habits'], gardens: [] },
  'Have you done a small reset after a chaotic week?':
    { tags: ['self-care', 'routine', 'recovery'], gardens: [] },
  'Did you celebrate sticking with a habit, even a tiny one?':
    { tags: ['habits', 'self-care', 'acknowledgement'], gardens: [] },
  'Have you tracked anything about your health lately?':
    { tags: ['health', 'habits', 'self-monitoring'], gardens: [] },
  'Did you keep one promise to your body today?':
    { tags: ['wellness', 'self-care', 'habits'], gardens: [] },
  'Did you notice your posture today and adjust it?':
    { tags: ['posture', 'mindfulness', 'body'], gardens: [] },
  'Have you checked in with how your body feels right now?':
    { tags: ['mindfulness', 'body', 'awareness'], gardens: [] },
  'Did you rest your eyes away from the screen today?':
    { tags: ['eye-health', 'rest', 'screen-time'], gardens: [] },
  'Have you noticed your breathing slow down when you relax?':
    { tags: ['breathing', 'mindfulness', 'body-awareness'], gardens: [] },
  'Did you change your plans because your body needed something different?':
    { tags: ['mindfulness', 'body', 'self-care'], gardens: [] },
  'Have you thanked your body for carrying you today?':
    { tags: ['gratitude', 'body', 'wellness'], gardens: [] },
  'Did you push through pain you should have listened to?':
    { tags: ['wellness', 'honesty', 'self-care'], gardens: [] },
  'Have you scheduled that checkup you\'ve been putting off?':
    { tags: ['health', 'self-care', 'follow-through'], gardens: [] },
  'Did you notice your energy dip this afternoon?':
    { tags: ['mindfulness', 'energy', 'body-awareness'], gardens: [] },
  'Have you been gentle with yourself on a low-energy day?':
    { tags: ['gentleness', 'self-care', 'rest'], gardens: [] },
  'Did you warm up before pushing your body hard?':
    { tags: ['exercise', 'injury-prevention', 'fitness'], gardens: [] },
  'Have you noticed what your body does when you\'re anxious?':
    { tags: ['mindfulness', 'anxiety', 'body-awareness'], gardens: [] },
  'Did you take a sick day when you were actually sick?':
    { tags: ['boundaries', 'health', 'rest'], gardens: [] },
  'Have you looked in the mirror today with kindness?':
    { tags: ['gentleness', 'self-image', 'self-care'], gardens: [] },
  'Did you wear something that felt comfortable in your body today?':
    { tags: ['comfort', 'body', 'daily-life'], gardens: [] },
  'Have you been ignoring a small ache for too long?':
    { tags: ['health', 'self-care', 'honesty'], gardens: [] },
  'Did you catch yourself before saying something harsh about yourself?':
    { tags: ['honesty', 'self-talk', 'self-awareness'], gardens: [] },
  'Have you done one small thing today just because it felt nice?':
    { tags: ['selfcare', 'pleasure', 'small-moments'], gardens: [] },
  'Did you forgive yourself for a small slip-up today?':
    { tags: ['self-forgiveness', 'gentleness', 'self-compassion'], gardens: [] },
  'Have you taken care of your skin today?':
    { tags: ['skincare', 'self-care', 'routine'], gardens: [] },
  'Did you give yourself time to get ready without rushing this morning?':
    { tags: ['selfcare', 'mornings', 'routine'], gardens: [] },
  'Have you booked something to look forward to?':
    { tags: ['self-care', 'planning', 'anticipation'], gardens: [] },
  'Did you let yourself enjoy something without earning it first?':
    { tags: ['self-compassion', 'rest', 'permission'], gardens: [] },
  'Have you treated yourself the way you\'d treat a good friend today?':
    { tags: ['self-compassion', 'gentleness', 'wellbeing'], gardens: [] },
  'Did you put on clothes that made you feel good today?':
    { tags: ['clothing', 'selfcare', 'confidence'], gardens: [] },
  'Have you given yourself credit for something small today?':
    { tags: ['self-compassion', 'gentleness', 'daily-life'], gardens: [] },
  'Did you take five minutes today that were completely yours?':
    { tags: ['selfcare', 'rest', 'daily'], gardens: [] },
  'Have you asked yourself what you actually need today?':
    { tags: ['mindfulness', 'self-care', 'needs'], gardens: [] },
  'Did you say something kind about yourself out loud?':
    { tags: ['self-kindness', 'gentleness', 'self-talk'], gardens: [] },
  'Have you let someone take care of you lately?':
    { tags: ['self-care', 'receiving', 'relationships'], gardens: [] },
  'Did you do your laundry before you ran out of clean clothes?':
    { tags: ['discipline', 'chores', 'routine'], gardens: [] },
  'Have you pampered yourself a little this week?':
    { tags: ['self-care', 'wellness', 'rest'], gardens: [] },
  'Did you light a candle or play music to make your space feel nice?':
    { tags: ['comfort', 'home', 'selfcare'], gardens: [] },
  'Have you put your own needs first at least once today?':
    { tags: ['boundaries', 'self-care', 'needs'], gardens: [] },
  'Did you skip self-care this week because you felt you hadn\'t earned it?':
    { tags: ['self-care', 'honesty', 'self-worth'], gardens: [] },
  'Did you make one small corner of your home tidier today?':
    { tags: ['home', 'tidying', 'daily-habits'], gardens: [] },
  'Have you cleared your desk or workspace recently?':
    { tags: ['organization', 'discipline', 'workspace'], gardens: [] },
  'Did you open a window for fresh air today?':
    { tags: ['wellness', 'nature', 'home'], gardens: [] },
  'Have you watered your plants this week?':
    { tags: ['nature', 'plants', 'routine'], gardens: [] },
  'Did you wash the dishes before they piled up?':
    { tags: ['discipline', 'chores', 'habits'], gardens: [] },
  'Have you let go of something cluttering your space?':
    { tags: ['decluttering', 'letting-go', 'space'], gardens: [] },
  'Did you tidy up a little before going to bed last night?':
    { tags: ['discipline', 'home', 'routine'], gardens: [] },
  'Have you made your space somewhere you actually like being?':
    { tags: ['comfort', 'home', 'environment'], gardens: [] },
  'Did you finally deal with that pile you\'ve been walking past?':
    { tags: ['clutter', 'procrastination', 'home'], gardens: [] },
  'Have you taken out the trash before it overflowed?':
    { tags: ['chores', 'routine', 'home'], gardens: [] },
  'Did you put things back where they belong today?':
    { tags: ['tidiness', 'habits', 'discipline'], gardens: [] },
  'Have you brightened your space with something living or green?':
    { tags: ['nature', 'home', 'wellness'], gardens: [] },
  'Did you clean something that\'s been quietly bothering you?':
    { tags: ['cleaning', 'discipline', 'home'], gardens: [] },
  'Have you noticed how a tidy room changes your mood?':
    { tags: ['environment', 'mood', 'habits'], gardens: [] },
  'Did you sort through your mail or paperwork this week?':
    { tags: ['organization', 'admin', 'routine'], gardens: [] },
  'Has clutter been building up as a sign you\'re overwhelmed?':
    { tags: ['mental-health', 'home', 'self-awareness'], gardens: [] },
  'Did you feel sunshine on your face today?':
    { tags: ['nature', 'sunlight', 'daily-life'], gardens: [] },
  'Have you watched a sunrise or sunset this week?':
    { tags: ['nature', 'outdoors', 'routine'], gardens: [] },
  'Did you spend at least twenty minutes outside today?':
    { tags: ['nature', 'outdoors', 'daily-habits'], gardens: [] },
  'Have you walked barefoot on grass or sand recently?':
    { tags: ['nature', 'outdoors', 'senses'], gardens: [] },
  'Did you notice the weather today instead of just enduring it?':
    { tags: ['mindfulness', 'presence', 'daily-life'], gardens: [] },
  'Have you listened to birds, wind, or rain today?':
    { tags: ['nature', 'mindfulness', 'senses'], gardens: [] },
  'Did you eat or drink something outside today?':
    { tags: ['nature', 'food', 'outdoors'], gardens: [] },
  'Have you planned any time in nature this weekend?':
    { tags: ['nature', 'outdoors', 'weekend'], gardens: [] },
  'Did you take a different route just to see something new?':
    { tags: ['nature', 'curiosity', 'exploration'], gardens: [] },
  'Have you touched a tree, leaf, or flower today?':
    { tags: ['nature', 'mindfulness', 'outdoors'], gardens: [] },
  'Did you go outside even though the weather wasn\'t perfect?':
    { tags: ['wellness', 'outdoors', 'weather'], gardens: [] },
  'Have you looked at the stars or the moon lately?':
    { tags: ['nature', 'night-sky', 'noticing'], gardens: [] },
  'Did you choose a walk over another episode today?':
    { tags: ['exercise', 'choices', 'self-discipline'], gardens: [] },
  'Have you been outside enough this week, honestly?':
    { tags: ['outdoors', 'wellness', 'honesty'], gardens: [] },
  'Did being outside lift your mood today?':
    { tags: ['nature', 'mood', 'wellbeing'], gardens: [] },
  'Have you made outdoor time a regular part of your routine?':
    { tags: ['nature', 'routine', 'outdoors'], gardens: [] },
  'Did you have steady energy for most of today?':
    { tags: ['health', 'energy', 'daily-life'], gardens: [] },
  'Have you noticed what time of day you feel sharpest?':
    { tags: ['energy', 'self-awareness', 'routine'], gardens: [] },
  'Did you save your hardest task for when you had the most energy?':
    { tags: ['energy', 'productivity', 'planning'], gardens: [] },
  'Have you figured out what reliably recharges you?':
    { tags: ['rest', 'self-awareness', 'energy'], gardens: [] },
  'Did you push through exhaustion when you should have stopped?':
    { tags: ['rest', 'exhaustion', 'honesty'], gardens: [] },
  'Have you protected your energy from things that drain it?':
    { tags: ['boundaries', 'energy', 'self-care'], gardens: [] },
  'Did you feel more awake after moving your body?':
    { tags: ['health', 'exercise', 'energy'], gardens: [] },
  'Have you noticed which tasks leave you the most tired?':
    { tags: ['reflection', 'energy', 'self-awareness'], gardens: [] },
  'Did you take a short rest instead of another coffee today?':
    { tags: ['rest', 'balance', 'self-care'], gardens: [] },
  'Have you had more good-energy days than bad ones this week?':
    { tags: ['energy', 'wellbeing', 'reflection'], gardens: [] },
  'Did you stop working before you hit the wall today?':
    { tags: ['boundaries', 'burnout', 'rest'], gardens: [] },
  'Have you been borrowing energy from tomorrow to get through today?':
    { tags: ['honesty', 'energy', 'burnout', 'self-care'], gardens: [] },
  'Did you take a moment to enjoy your first sip of coffee or tea?':
    { tags: ['mindfulness', 'small-pleasures', 'present-moment'], gardens: [] },
  'Have you hummed or sung while doing chores today?':
    { tags: ['comfort', 'daily-life', 'music'], gardens: [] },
  'Did you pet an animal today?':
    { tags: ['animals', 'comfort', 'touch'], gardens: [] },
  'Have you stepped outside first thing in the morning?':
    { tags: ['morning', 'routine', 'nature'], gardens: [] },
  'Did you wash your face before bed last night?':
    { tags: ['skincare', 'routine', 'selfcare'], gardens: [] },
  'Have you given your feet a rest after a long day?':
    { tags: ['rest', 'self-care', 'wellness'], gardens: [] },
  'Did you let yourself move slowly today without rushing?':
    { tags: ['calm', 'pacing', 'self-care'], gardens: [] },
  'Have you noticed one small comfort in your day and appreciated it?':
    { tags: ['gratitude', 'mindfulness', 'everyday-joy'], gardens: [] },
  'Did you stretch your wrists or hands after typing today?':
    { tags: ['health', 'body-care', 'habits'], gardens: [] },
  'Have you done one tiny kindness for your body today?':
    { tags: ['selfcare', 'body', 'daily-habits'], gardens: [] },
  'Did you end today feeling cared for by yourself?':
    { tags: ['self-care', 'reflection', 'well-being'], gardens: [] },

  // ── Garden AI drafts baked (Jul 19, 2026) ──
  'Do you still know anyone\'s phone number by heart?':
    { tags: ['ai', 'daily', 'phone', 'memory'], gardens: [] },
  'When maps reroutes you, do you follow it without checking if it\'s right?':
    { tags: ['ai', 'daily', 'maps', 'navigation'], gardens: [] },
  'Could you go a whole day without asking a search box something you used to just wonder about?':
    { tags: ['ai', 'daily', 'search', 'curiosity'], gardens: [] },
  'Do you let autocomplete finish your sentences even when the words aren\'t quite yours?':
    { tags: ['ai', 'daily', 'autocomplete', 'words'], gardens: [] },
  'Can you tell when the feed is choosing what you see?':
    { tags: ['ai', 'daily', 'feed', 'attention'], gardens: [] },
  'Have you ever thanked a voice assistant like it could hear that you meant it?':
    { tags: ['ai', 'daily', 'assistant', 'habit'], gardens: [] },
  'If every recommendation vanished tomorrow, would you actually know what you like?':
    { tags: ['ai', 'daily', 'recommendations', 'taste'], gardens: [] },
  'Do you double-check an AI summary before you take its word?':
    { tags: ['ai', 'daily', 'summary', 'trust'], gardens: [] },
  'Has a small automatic convenience ever made you feel a little more useless?':
    { tags: ['ai', 'daily', 'convenience', 'worth'], gardens: [] },
  'Would your ordinary day feel harder or just quieter without any of it?':
    { tags: ['ai', 'daily', 'routine', 'dependence'], gardens: [] },
  'Do you reach for a chatbot now instead of asking a friend the quick questions you used to?':
    { tags: ['ai', 'daily', 'chatbot', 'friends'], gardens: [] },
  'Have you let an app pick what you\'ll eat for dinner more than once this week?':
    { tags: ['ai', 'daily', 'food', 'recommendations'], gardens: [] },
  'Would you notice if your email quietly started drafting replies in your voice?':
    { tags: ['ai', 'daily', 'email', 'voice'], gardens: [] },
  'When your phone fixes a word, do you still remember how you spelled it?':
    { tags: ['ai', 'daily', 'autocorrect', 'memory'], gardens: [] },
  'Do you lean on translation apps to talk to people you couldn\'t otherwise reach?':
    { tags: ['ai', 'daily', 'translation', 'connection'], gardens: [] },
  'Would you feel exposed if someone read everything you\'ve typed into a search bar this month?':
    { tags: ['ai', 'daily', 'search', 'privacy'], gardens: [] },
  'Has your calendar\'s suggestions ever known your day better than you did?':
    { tags: ['ai', 'daily', 'calendar', 'control'], gardens: [] },
  'If your playlists stopped guessing your mood, would you miss being understood by a machine?':
    { tags: ['ai', 'daily', 'music', 'mood'], gardens: [] },
  'Would you let AI write the first draft of something you\'d normally sweat over?':
    { tags: ['ai', 'work', 'writing'], gardens: [] },
  'If AI did your job twice as fast, would you use the saved time for better work or just more of it?':
    { tags: ['ai', 'work', 'time'], gardens: [] },
  'Do you feel a little proud when you finish something hard without any AI help?':
    { tags: ['ai', 'work', 'pride'], gardens: [] },
  'Would you tell a client or boss that AI did most of the work you\'re taking credit for?':
    { tags: ['ai', 'work', 'credit'], gardens: [] },
  'Is there a skill you spent years earning that AI can now fake in seconds?':
    { tags: ['ai', 'work', 'skill'], gardens: [] },
  'Would you hire someone who openly leans on AI for the parts they\'re weak at?':
    { tags: ['ai', 'work', 'hiring'], gardens: [] },
  'Do you still want to get good at things a machine already does better?':
    { tags: ['ai', 'work', 'mastery'], gardens: [] },
  'Would you rather your work be a little slower but entirely your own?':
    { tags: ['ai', 'work', 'ownership'], gardens: [] },
  'Has AI made you value the messy, human parts of your job more?':
    { tags: ['ai', 'work', 'humanity'], gardens: [] },
  'If AI could do your whole job tomorrow, would part of you be relieved?':
    { tags: ['ai', 'work', 'relief'], gardens: [] },
  'Do you keep AI\'s name off the finished work even when it did the heavy lifting?':
    { tags: ['ai', 'work', 'credit'], gardens: [] },
  'Would you feel cheated if a coworker got promoted on work an AI mostly made?':
    { tags: ['ai', 'work', 'fairness'], gardens: [] },
  'Is there a task you secretly hope AI never gets good at, so it stays yours?':
    { tags: ['ai', 'work', 'craft'], gardens: [] },
  'Would you paste a client\'s private details into an AI to get an answer faster?':
    { tags: ['ai', 'work', 'trust'], gardens: [] },
  'When AI drafts it and you just edit, does it still feel like you made it?':
    { tags: ['ai', 'work', 'authorship'], gardens: [] },
  'If AI handled the boring 80 percent, would the 20 percent left still feel worth doing?':
    { tags: ['ai', 'work', 'meaning'], gardens: [] },
  'Would you tell a younger person to still learn the thing AI already does for you?':
    { tags: ['ai', 'work', 'learning'], gardens: [] },
  'Do you check the AI\'s output more carefully than you\'d check your own?':
    { tags: ['ai', 'work', 'verification'], gardens: [] },
  'Would you hang an AI-generated print on your wall if you genuinely loved how it looked?':
    { tags: ['ai', 'art', 'home'], gardens: [] },
  'If a song wrecked you and then you learned AI wrote it, would it still count as a favorite?':
    { tags: ['ai', 'art', 'music'], gardens: [] },
  'Would you use AI to design a tattoo you\'ll wear the rest of your life?':
    { tags: ['ai', 'art', 'tattoo'], gardens: [] },
  'If you prompted an image into existence, would you comfortably call yourself its artist?':
    { tags: ['ai', 'art', 'identity'], gardens: [] },
  'Would you give a friend a slightly clumsy handmade card over a flawless AI-made one?':
    { tags: ['ai', 'art', 'gift'], gardens: [] },
  'Is the effort a person poured into a piece part of why it moves you at all?':
    { tags: ['ai', 'art', 'effort'], gardens: [] },
  'Would you pay a struggling human artist when the AI version costs nothing?':
    { tags: ['ai', 'art', 'money'], gardens: [] },
  'Would it sting to find out your favorite album\'s cover was made by a machine?':
    { tags: ['ai', 'art', 'album'], gardens: [] },
  'If no one could ever tell the difference, would it still matter to you who made it?':
    { tags: ['ai', 'art', 'authenticity'], gardens: [] },
  'Do you think a machine can make something that\'s actually about being alive?':
    { tags: ['ai', 'art', 'meaning'], gardens: [] },
  'Would you use AI to write a poem for someone you love?':
    { tags: ['ai', 'art', 'poem', 'love'], gardens: [] },
  'Would you read a whole novel knowing a machine wrote it?':
    { tags: ['ai', 'art', 'novel', 'reading'], gardens: [] },
  'Would it bother you to hear a dead singer\'s voice revived by AI for a new song?':
    { tags: ['ai', 'art', 'music', 'voice'], gardens: [] },
  'Do you think making art still matters if a machine can make it faster?':
    { tags: ['ai', 'art', 'meaning'], gardens: [] },
  'Would you rather learn to draw yourself than generate the picture in seconds?':
    { tags: ['ai', 'art', 'drawing', 'skill'], gardens: [] },
  'Would you sign your name to something an AI generated?':
    { tags: ['ai', 'art', 'identity', 'credit'], gardens: [] },
  'Would you enter an AI-made piece in a contest against human artists?':
    { tags: ['ai', 'art', 'contest'], gardens: [] },
  'When you make something yourself, is the point the finished thing or the making of it?':
    { tags: ['ai', 'art', 'creation', 'making'], gardens: [] },
  'If a video showed someone you trust saying something ugly, would you believe it now?':
    { tags: ['ai', 'truth', 'deepfake', 'trust'], gardens: [] },
  'Have you ever second-guessed whether a photo you were looking at was even real?':
    { tags: ['ai', 'truth', 'photo', 'reality'], gardens: [] },
  'Would you recognize your own voice if AI cloned it in a scam call to your mom?':
    { tags: ['ai', 'voice', 'deepfake', 'family'], gardens: [] },
  'Do you still trust a phone call from a familiar number to actually be that person?':
    { tags: ['ai', 'voice', 'trust', 'phone'], gardens: [] },
  'When a headline outrages you, do you now check whether a machine wrote it to?':
    { tags: ['ai', 'truth', 'news', 'reality'], gardens: [] },
  'Would it shake you to learn a video that moved you to tears was fake?':
    { tags: ['ai', 'deepfake', 'emotion', 'truth'], gardens: [] },
  'Do you feel more suspicious of everything you see online than you did a year ago?':
    { tags: ['ai', 'truth', 'reality', 'suspicion'], gardens: [] },
  'Would you want a way to prove a photo of you is real, not something someone made?':
    { tags: ['ai', 'deepfake', 'identity', 'proof'], gardens: [] },
  'If you couldn\'t tell real from fake anymore, would you stop trying to?':
    { tags: ['ai', 'truth', 'reality', 'surrender'], gardens: [] },
  'Do you trust your own gut to spot a fake more than you trust a fact-checker?':
    { tags: ['ai', 'truth', 'intuition', 'trust'], gardens: [] },
  'If a friend forwarded you a shocking clip of a politician, would you share it before checking it was real?':
    { tags: ['ai', 'truth', 'deepfake', 'sharing'], gardens: [] },
  'Do you still assume a face on video is proof that person was actually there?':
    { tags: ['ai', 'truth', 'video', 'proof'], gardens: [] },
  'Would you believe a screenshot of a text your partner supposedly sent you?':
    { tags: ['ai', 'truth', 'screenshot', 'trust'], gardens: [] },
  'Have you started trusting people you know in person more because you can\'t trust the screen?':
    { tags: ['ai', 'truth', 'people', 'trust'], gardens: [] },
  'If you could no longer prove what you actually said, would you speak more carefully?':
    { tags: ['ai', 'truth', 'voice', 'proof'], gardens: [] },
  'Do you quietly assume some of the strangers you talk to online aren\'t people at all?':
    { tags: ['ai', 'truth', 'online', 'strangers'], gardens: [] },
  'Would it change how you grieve if someone made a talking AI version of a person you lost?':
    { tags: ['ai', 'truth', 'grief', 'memory'], gardens: [] },
  'When you\'re not sure something\'s real, do you just decide it doesn\'t matter?':
    { tags: ['ai', 'truth', 'doubt', 'meaning'], gardens: [] },
  'Would you let an app remind you to check in on the people you love?':
    { tags: ['ai', 'people', 'care'], gardens: [] },
  'Would you use AI to draft a text breaking up with someone?':
    { tags: ['ai', 'people', 'dating'], gardens: [] },
  'If a lonely parent found company in an AI companion, would you be glad or uneasy?':
    { tags: ['ai', 'people', 'loneliness'], gardens: [] },
  'Would it hurt to learn a friend\'s heartfelt message to you was written by a machine?':
    { tags: ['ai', 'people', 'friendship'], gardens: [] },
  'Would you let AI write the apology you owe someone?':
    { tags: ['ai', 'people', 'apology'], gardens: [] },
  'Would you keep dating someone who talks to an AI more openly than to you?':
    { tags: ['ai', 'people', 'dating'], gardens: [] },
  'If an AI kept an aging relative company through the night, would it ease your guilt?':
    { tags: ['ai', 'people', 'care'], gardens: [] },
  'Would you trust a chatbot to walk your kid through a feeling you weren\'t there for?':
    { tags: ['ai', 'people', 'kids'], gardens: [] },
  'Would you rather feel understood by an AI than misunderstood by a person?':
    { tags: ['ai', 'people', 'connection'], gardens: [] },
  'Is there a part of caring for someone you\'d never hand to a machine?':
    { tags: ['ai', 'people', 'care'], gardens: [] },
  'Would you use AI to write the toast at your best friend\'s wedding?':
    { tags: ['ai', 'people', 'wedding', 'friendship'], gardens: [] },
  'Would you rely on AI to track your friends\' birthdays and what\'s going on in their lives?':
    { tags: ['ai', 'people', 'friends', 'memory'], gardens: [] },
  'If your child confided in an AI before they came to you, would that hurt?':
    { tags: ['ai', 'people', 'kids', 'parenting'], gardens: [] },
  'Would you let AI coach you through a hard conversation before you actually had it?':
    { tags: ['ai', 'people', 'conversation'], gardens: [] },
  'Would you feel genuinely less lonely if an AI checked in on you every night?':
    { tags: ['ai', 'people', 'loneliness', 'companionship'], gardens: [] },
  'Would you let an AI screen your matches and decide who you meet?':
    { tags: ['ai', 'people', 'dating'], gardens: [] },
  'Do you think a machine could ever care about you in a way that actually counts?':
    { tags: ['ai', 'people', 'care', 'companionship'], gardens: [] },
  'Would you rather get a clumsy message a friend wrote than a perfect one AI polished?':
    { tags: ['ai', 'people', 'friendship', 'honesty'], gardens: [] },
  'Do you feel like you had any say in how much AI showed up in your daily life?':
    { tags: ['ai', 'power', 'consent'], gardens: [] },
  'Would you trust a handful of tech companies to decide what AI does with your data?':
    { tags: ['ai', 'power', 'data', 'companies'], gardens: [] },
  'If a company could switch off a tool you depend on tomorrow, does that worry you?':
    { tags: ['ai', 'power', 'control', 'dependence'], gardens: [] },
  'Do you know who profits when you use a free AI app all day?':
    { tags: ['ai', 'power', 'profit'], gardens: [] },
  'Would you pay for AI if it meant your conversations stayed truly private?':
    { tags: ['ai', 'power', 'privacy', 'money'], gardens: [] },
  'Do you believe your vote still matters in a world where AI shapes what you see?':
    { tags: ['ai', 'power', 'democracy', 'influence'], gardens: [] },
  'Would you want the people building AI to have to answer to you personally?':
    { tags: ['ai', 'power', 'accountability'], gardens: [] },
  'If AI decided who got a loan or a job, would you want to see how it chose?':
    { tags: ['ai', 'power', 'decisions', 'fairness'], gardens: [] },
  'Do you quietly assume the biggest winners from AI won\'t be people like you?':
    { tags: ['ai', 'power', 'benefit', 'inequality'], gardens: [] },
  'Would you sign a petition to slow AI down if it cost you a tool you love?':
    { tags: ['ai', 'power', 'choice', 'sacrifice'], gardens: [] },
  'Do you actually read what you\'re agreeing to when an AI app asks for your data?':
    { tags: ['ai', 'power', 'privacy', 'consent'], gardens: [] },
  'Would you trust your government to rein in AI more than the companies building it?':
    { tags: ['ai', 'power', 'regulation', 'government'], gardens: [] },
  'If an AI denied you something that mattered, would you know who to appeal to?':
    { tags: ['ai', 'power', 'accountability', 'decision'], gardens: [] },
  'Would you rather a slower AI you had a say in than a fast one you didn\'t?':
    { tags: ['ai', 'power', 'control', 'say'], gardens: [] },
  'Does it bother you that a handful of people you\'ll never meet are deciding this for everyone?':
    { tags: ['ai', 'power', 'control', 'stakes'], gardens: [] },
  'Would you give up a tool you love to keep AI out of a choice that affects your kid?':
    { tags: ['ai', 'power', 'family', 'boundaries'], gardens: [] },
  'Could you name one person actually on the hook if an AI wrecked your life?':
    { tags: ['ai', 'power', 'accountability'], gardens: [] },
  'If nothing you did could change where AI is headed, would you still want to have tried?':
    { tags: ['ai', 'power', 'agency', 'say'], gardens: [] },
  'Does the speed AI is moving at scare you more than what it can actually do?':
    { tags: ['ai', 'fear', 'speed'], gardens: [] },
  'Do you ever feel like the world is changing faster than you can keep up with?':
    { tags: ['ai', 'fear', 'change'], gardens: [] },
  'If AI could be paused for five years, would you want that?':
    { tags: ['ai', 'fear', 'pause'], gardens: [] },
  'Is there a version of the future with AI that genuinely frightens you?':
    { tags: ['ai', 'fear', 'future'], gardens: [] },
  'Do you worry your kids will inherit a world you don\'t recognize?':
    { tags: ['ai', 'fear', 'children', 'future'], gardens: [] },
  'Have you ever lost sleep over where all this is heading?':
    { tags: ['ai', 'fear', 'worry'], gardens: [] },
  'Do you push the scary AI headlines out of your mind because there\'s nothing you can do?':
    { tags: ['ai', 'fear', 'helplessness'], gardens: [] },
  'Would you feel safer if someone hit the brakes, even if it meant fewer new tools for you?':
    { tags: ['ai', 'fear', 'brakes'], gardens: [] },
  'Is the thing you\'re most afraid of losing something you can even name yet?':
    { tags: ['ai', 'fear', 'loss'], gardens: [] },
  'Do you feel more excited than scared when a new AI thing drops?':
    { tags: ['ai', 'fear', 'excitement'], gardens: [] },
  'When a friend brings up AI wiping out jobs, do you change the subject because it scares you?':
    { tags: ['ai', 'fear', 'jobs'], gardens: [] },
  'Is there a specific person you\'re afraid AI will replace, and is it you?':
    { tags: ['ai', 'fear', 'work'], gardens: [] },
  'Do you feel the ground shifting under a plan you made just a couple years ago?':
    { tags: ['ai', 'fear', 'future'], gardens: [] },
  'Would you actually read a warning label on AI if one existed?':
    { tags: ['ai', 'fear', 'safety'], gardens: [] },
  'Do you catch yourself hoping the scariest predictions are just hype?':
    { tags: ['ai', 'fear', 'hype'], gardens: [] },
  'If AI keeps this pace, do you think you\'ll still recognize your own line of work in ten years?':
    { tags: ['ai', 'fear', 'work'], gardens: [] },
  'Is there something quietly human you\'re scared we\'ll forget how to do?':
    { tags: ['ai', 'fear', 'loss'], gardens: [] },
  'When you imagine your grandkids using AI, does it feel more like a gift or a warning?':
    { tags: ['ai', 'fear', 'legacy'], gardens: [] },
  'Is there a disease you\'d genuinely celebrate if AI helped cure it?':
    { tags: ['ai', 'hope', 'health', 'cure'], gardens: [] },
  'Would you want AI to free up hours so you could spend them with people you love?':
    { tags: ['ai', 'hope', 'time'], gardens: [] },
  'Would you want AI to explain hard things until they finally clicked for you?':
    { tags: ['ai', 'hope', 'learning'], gardens: [] },
  'Would you learn a language you\'ve always wanted if AI tutored you patiently every day?':
    { tags: ['ai', 'hope', 'language', 'learning'], gardens: [] },
  'Would you want AI to take the dangerous jobs no one should risk their life on?':
    { tags: ['ai', 'hope', 'work', 'safety'], gardens: [] },
  'Would you happily let AI plan the trip so you could just enjoy it?':
    { tags: ['ai', 'hope', 'travel'], gardens: [] },
  'Would you want AI to spot the illness in you a year before a doctor could?':
    { tags: ['ai', 'hope', 'health'], gardens: [] },
  'Would you welcome AI handling the paperwork so you could do the work you love?':
    { tags: ['ai', 'hope', 'work'], gardens: [] },
  'Do you have a specific dream AI could actually help you reach?':
    { tags: ['ai', 'hope', 'dreams'], gardens: [] },
  'Would you want AI to help you talk with a grandparent in a language you never learned?':
    { tags: ['ai', 'hope', 'family', 'language'], gardens: [] },
  'If AI cleared the dull parts of your week, do you know what you\'d fill the space with?':
    { tags: ['ai', 'hope', 'time', 'purpose'], gardens: [] },
  'Do you let yourself picture a good future with AI?':
    { tags: ['ai', 'hope', 'future'], gardens: [] },
  'Would you want AI to give a kid anywhere the same great teacher a rich kid gets?':
    { tags: ['ai'], gardens: [] },
  'Would you want AI to handle the forms and taxes so you never dread that week again?':
    { tags: ['ai', 'hope', 'paperwork', 'relief'], gardens: [] },
  'Would you want AI to help you finally make the thing you keep saying you\'ll get to someday?':
    { tags: ['ai', 'hope', 'creation', 'dreams'], gardens: [] },
  'Would you want AI working on a problem too big for any single lifetime to crack?':
    { tags: ['ai', 'hope', 'science', 'future'], gardens: [] },
  'Do you believe the good future they\'re promising is actually meant for someone like you?':
    { tags: ['ai', 'hope', 'future', 'doubt'], gardens: [] },
  'If AI gave you back the hours, do you trust yourself to spend them on what matters?':
    { tags: ['ai', 'hope', 'time', 'priority'], gardens: [] },

  // ── Pitch-garden banks baked (Jul 29, 2026) ──
  'Is the greatest of all time simply whoever won the most?':
    { tags: ['rings', 'winning'], gardens: [] },
  'Can you be the GOAT without being the most talented player?':
    { tags: ['rings', 'talent'], gardens: [] },
  'Would six-for-six in the Finals settle it for you?':
    { tags: ['rings', 'finals'], gardens: [] },
  'Do you dock a player\'s legacy if their title came with a superteam around them?':
    { tags: ['rings', 'superteam', 'legacy'], gardens: [] },
  'Is a Finals loss on the resume worse than never getting there at all?':
    { tags: ['rings', 'finals', 'losing'], gardens: [] },
  'Have you changed your GOAT pick because of a single championship run?':
    { tags: ['rings', 'bias'], gardens: [] },
  'Would one historic collapse erase an otherwise perfect resume for you?':
    { tags: ['rings', 'losing', 'legacy'], gardens: [] },
  'Do you remember a legend\'s losses as vividly as their championships?':
    { tags: ['rings', 'memory'], gardens: [] },
  'Does winning it without a true second star impress you more than winning with one?':
    { tags: ['rings', 'superteam', 'talent'], gardens: [] },
  'Would a player with zero championships still make your personal GOAT list?':
    { tags: ['rings', 'championships'], gardens: [] },
  'Is twenty great years better than five perfect ones?':
    { tags: ['numbers', 'longevity', 'peak'], gardens: [] },
  'Do the stats tell you more than watching ever could?':
    { tags: ['numbers', 'eye-test'], gardens: [] },
  'Do you believe there\'s a record that will never be broken?':
    { tags: ['numbers', 'records'], gardens: [] },
  'Would you adjust a legend\'s stats to account for a slower, easier era?':
    { tags: ['numbers', 'era-adjustment'], gardens: [] },
  'Does a gaudy stat line in garbage time cheapen it for you?':
    { tags: ['numbers', 'stats', 'context'], gardens: [] },
  'Do advanced analytics change your GOAT case more than the classic box score?':
    { tags: ['numbers', 'analytics'], gardens: [] },
  'Have you ever looked up a stat mid-argument to prove your GOAT case?':
    { tags: ['numbers', 'argument'], gardens: [] },
  'Do you discount stats piled up on a bad team with nothing on the line?':
    { tags: ['numbers', 'context'], gardens: [] },
  'Is a career built on showing up for every single game underrated in the numbers?':
    { tags: ['numbers', 'durability'], gardens: [] },
  'Would you trust an advanced stat that contradicted what your eyes saw?':
    { tags: ['numbers', 'analytics', 'eye-test'], gardens: [] },
  'Does dominating a weaker era count for less?':
    { tags: ['eras', 'competition'], gardens: [] },
  'Will someone alive today make this whole debate obsolete?':
    { tags: ['eras', 'future'], gardens: [] },
  'Would your childhood favorite still dominate if they played today?':
    { tags: ['eras', 'nostalgia'], gardens: [] },
  'Do today\'s athletes benefit from training and medicine old legends never had?':
    { tags: ['eras', 'training'], gardens: [] },
  'Should a rule change that favors today\'s style count against the old guard?':
    { tags: ['eras', 'rules'], gardens: [] },
  'Is the league deeper and more competitive today than it was decades ago?':
    { tags: ['eras', 'competition'], gardens: [] },
  'Does nostalgia make the players you grew up on look better than they were?':
    { tags: ['eras', 'nostalgia', 'bias'], gardens: [] },
  'Have you ever caught yourself grading an old highlight on a curve?':
    { tags: ['eras', 'nostalgia'], gardens: [] },
  'Do rule changes that opened up scoring make recent numbers less impressive to you?':
    { tags: ['eras', 'rules', 'scoring'], gardens: [] },
  'Would a dominant player from a rougher, more physical era struggle to adjust to today\'s rules?':
    { tags: ['eras', 'rules', 'adjustment'], gardens: [] },
  'Can the GOAT be someone you\'d never want as a teammate?':
    { tags: ['aura', 'character'], gardens: [] },
  'Does what a player does off the court belong in the conversation?':
    { tags: ['aura', 'character'], gardens: [] },
  'Have you ever gotten chills watching a highlight you\'ve seen a hundred times?':
    { tags: ['aura', 'moments'], gardens: [] },
  'Do you believe some athletes have a gear that only shows up when everything is on the line?':
    { tags: ['aura', 'clutch'], gardens: [] },
  'Did an opponent\'s reputation ever beat them before the game even started?':
    { tags: ['aura', 'intimidation'], gardens: [] },
  'Is there a competitor you wouldn\'t want walking into the room against you?':
    { tags: ['aura', 'intimidation'], gardens: [] },
  'Do you believe killer instinct is something you either have or don\'t?':
    { tags: ['aura', 'killer-instinct'], gardens: [] },
  'Have you ever felt a game was over the moment a certain player touched the ball?':
    { tags: ['aura', 'moments'], gardens: [] },
  'Does a legend\'s trash talk add to their legend for you?':
    { tags: ['aura', 'personality'], gardens: [] },
  'Is there a single moment burned into your memory that alone could justify someone\'s GOAT case?':
    { tags: ['aura', 'moments', 'memory'], gardens: [] },
  'Is your GOAT pick really about who you grew up watching?':
    { tags: ['mirror', 'bias'], gardens: [] },
  'Would you publicly change your GOAT pick if new evidence came out tomorrow?':
    { tags: ['mirror', 'bias'], gardens: [] },
  'Is your pick the same one you\'d have made ten years ago?':
    { tags: ['mirror', 'consistency'], gardens: [] },
  'Would you defend your pick to a room full of people who disagree?':
    { tags: ['mirror', 'loyalty'], gardens: [] },
  'Do you root for your pick\'s highlights more than you actually watch the game itself?':
    { tags: ['mirror', 'fandom'], gardens: [] },
  'Would your pick change if you\'d been born in a different country?':
    { tags: ['mirror', 'bias'], gardens: [] },
  'Is loyalty to the player you grew up with stronger than loyalty to the facts?':
    { tags: ['mirror', 'loyalty', 'bias'], gardens: [] },
  'Do you want the GOAT to be someone you\'d actually enjoy having dinner with?':
    { tags: ['mirror', 'personality'], gardens: [] },
  'Would it bother you if your pick was proven wrong by every objective measure?':
    { tags: ['mirror', 'bias'], gardens: [] },
  'Do you actually want this argument to end?':
    { tags: ['mirror', 'argument'], gardens: [] },
  'Is there really a greatest of all time?':
    { tags: [], gardens: [] },
  'Do you think consciousness is something your brain produces and nothing more?':
    { tags: ['consciousness', 'science', 'mortality'], gardens: [] },
  'Would a complete map of your brain explain everything about who you are?':
    { tags: ['consciousness', 'identity', 'science'], gardens: [] },
  'Do you believe near-death experiences are evidence of something beyond the brain?':
    { tags: ['near-death-experience', 'beliefs', 'science'], gardens: [] },
  'Have you heard a near-death account that changed how you think about death?':
    { tags: ['near-death-experience', 'mortality'], gardens: [] },
  'Do you trust science to eventually explain what happens to consciousness when we die?':
    { tags: ['science', 'consciousness', 'mortality'], gardens: [] },
  'Is \'we don\'t know\' a satisfying enough answer for you about what happens after death?':
    { tags: ['science', 'mortality'], gardens: [] },
  'Would you trust a machine that claimed to detect awareness after the heart stops?':
    { tags: ['science', 'consciousness'], gardens: [] },
  'Has anything you\'ve read about the brain ever changed your beliefs about the afterlife?':
    { tags: ['science', 'beliefs'], gardens: [] },
  'Do you think there are questions about death that science will never be able to answer?':
    { tags: ['science', 'mortality'], gardens: [] },
  'Do you believe some experiences go beyond what any brain scan could capture?':
    { tags: ['consciousness', 'science'], gardens: [] },
  'Do you think a person who\'s had a near-death experience knows something you don\'t?':
    { tags: ['near-death-experience', 'knowledge'], gardens: [] },
  'Do you think \'you\' are really just a pattern in the brain that stops when it stops?':
    { tags: ['identity', 'consciousness', 'mortality'], gardens: [] },
  'Is your belief about the afterlife the one you were raised with?':
    { tags: ['faith', 'upbringing'], gardens: [] },
  'Do you believe in a literal heaven?':
    { tags: ['faith', 'heaven', 'beliefs'], gardens: [] },
  'Do you believe in a literal hell?':
    { tags: ['faith', 'hell', 'beliefs'], gardens: [] },
  'Do you believe people are reincarnated after they die?':
    { tags: ['faith', 'reincarnation', 'beliefs'], gardens: [] },
  'Do you believe death is simply the end, with nothing after?':
    { tags: ['faith', 'beliefs', 'mortality'], gardens: [] },
  'Do you consider yourself spiritual even if you\'re not religious?':
    { tags: ['spirituality', 'identity'], gardens: [] },
  'Do you think good and bad deeds are settled in an afterlife?':
    { tags: ['faith', 'beliefs'], gardens: [] },
  'Would you feel like a hypocrite performing religious rites you don\'t fully believe in?':
    { tags: ['faith', 'honesty'], gardens: [] },
  'Have you kept a belief about the afterlife mostly to yourself?':
    { tags: ['faith', 'honesty'], gardens: [] },
  'Would you want a religious funeral, even if your beliefs don\'t fully match it?':
    { tags: ['faith', 'ritual'], gardens: [] },
  'Have you switched your belief about the afterlife as an adult?':
    { tags: ['faith', 'growth'], gardens: [] },
  'Do you think a person can be good without believing in any afterlife?':
    { tags: ['faith', 'beliefs'], gardens: [] },
  'Have you ever felt the presence of someone who\'s gone?':
    { tags: ['grief', 'presence'], gardens: [] },
  'Do you talk to people you\'ve lost?':
    { tags: ['grief', 'connection'], gardens: [] },
  'Have you ever felt like a loved one who died sent you a sign?':
    { tags: ['grief', 'signs'], gardens: [] },
  'Do you keep something of a person who died as if it still connects you to them?':
    { tags: ['grief', 'memory'], gardens: [] },
  'Have you dreamed about someone after they died in a way that felt like more than a dream?':
    { tags: ['grief', 'dreams'], gardens: [] },
  'Have you asked a person who died for help or guidance since they\'ve been gone?':
    { tags: ['grief', 'solace'], gardens: [] },
  'Do you believe the dead can hear you?':
    { tags: ['grief', 'beliefs'], gardens: [] },
  'Have you talked to someone who\'s gone about something you never got to say?':
    { tags: ['grief', 'solace'], gardens: [] },
  'Would you visit a medium to try to reach someone who\'s died?':
    { tags: ['grief', 'decision'], gardens: [] },
  'Has grief ever felt like the closest thing you\'ve had to proof of an afterlife?':
    { tags: ['grief', 'wonder'], gardens: [] },
  'Have you felt closer to a person after they died than you did before they died?':
    { tags: ['grief', 'connection'], gardens: [] },
  'Do you find it easier to be honest with someone once they\'re gone?':
    { tags: ['grief', 'honesty'], gardens: [] },
  'Would you want to know, for certain, what happens after death?':
    { tags: ['mortality', 'truth'], gardens: [] },
  'Does the idea of simply not existing frighten you?':
    { tags: ['mortality', 'fear'], gardens: [] },
  'Have you made peace with not knowing?':
    { tags: ['mortality', 'acceptance'], gardens: [] },
  'Have you ever chosen not to learn more about death because you were afraid of what you\'d find?':
    { tags: ['mortality', 'fear'], gardens: [] },
  'Is it okay for a belief to be useful even if you can\'t prove it\'s true?':
    { tags: ['beliefs', 'truth'], gardens: [] },
  'Do you avoid thinking about your own death when you can?':
    { tags: ['mortality', 'fear'], gardens: [] },
  'Has fear of death ever stopped you from doing something you wanted to do?':
    { tags: ['mortality', 'fear'], gardens: [] },
  'Would you keep believing something comforting about death even if you learned it wasn\'t true?':
    { tags: ['beliefs', 'comfort'], gardens: [] },
  'Do you think about your own death often?':
    { tags: ['mortality', 'fear'], gardens: [] },
  'Would you take a pill that erased your fear of death, if one existed?':
    { tags: ['mortality', 'fear'], gardens: [] },
  'Do you try to confront the idea of your own death instead of avoiding it?':
    { tags: ['mortality', 'perspective'], gardens: [] },
  'Have you ever felt relief, not fear, when thinking about death?':
    { tags: ['mortality', 'peace'], gardens: [] },
  'Do you live as if this life is the only one you get?':
    { tags: ['mortality', 'intention'], gardens: [] },
  'Would your life change if you knew there was nothing after?':
    { tags: ['mortality', 'decision'], gardens: [] },
  'Have you written down what you want done with your body after you die?':
    { tags: ['mortality', 'planning'], gardens: [] },
  'Have you told someone what kind of funeral you want?':
    { tags: ['mortality', 'ritual'], gardens: [] },
  'Have you put off something important because you assumed you\'d have more time?':
    { tags: ['mortality', 'intention'], gardens: [] },
  'Does thinking about your own death make you want to live differently right now?':
    { tags: ['mortality', 'intention'], gardens: [] },
  'Have you forgiven someone sooner because you knew either of you could die first?':
    { tags: ['mortality', 'forgiveness'], gardens: [] },
  'Do you say \'I love you\' more because you know it won\'t last forever?':
    { tags: ['mortality', 'love'], gardens: [] },
  'Would you take more risks if you were certain something came after this life?':
    { tags: ['mortality', 'decision'], gardens: [] },
  'Have you said goodbye to someone as if it might be the last time, just in case?':
    { tags: ['mortality', 'love'], gardens: [] },
  'Would knowing you had one year left change how you spend today?':
    { tags: ['mortality', 'decision'], gardens: [] },
  'Do your daily habits look like the habits of someone who believes this life is all there is?':
    { tags: ['mortality', 'honesty'], gardens: [] },
  'Is being remembered enough of an afterlife for you?':
    { tags: ['legacy', 'memory'], gardens: [] },
  'Do you want children, or already have them, partly so something of you continues?':
    { tags: ['legacy', 'children'], gardens: [] },
  'Have you created something you hope outlives you?':
    { tags: ['legacy', 'creation'], gardens: [] },
  'Does it matter to you whether you\'re remembered after you\'re gone?':
    { tags: ['legacy', 'memory'], gardens: [] },
  'Would you be at peace being forgotten within a generation?':
    { tags: ['legacy', 'acceptance'], gardens: [] },
  'Do you think about how you\'ll be remembered when you make hard decisions?':
    { tags: ['legacy', 'reflection'], gardens: [] },
  'Have you written or recorded something specifically for people to have after you\'re gone?':
    { tags: ['legacy', 'memory'], gardens: [] },
  'Do you feel like your parents or grandparents live on through you?':
    { tags: ['legacy', 'family'], gardens: [] },
  'Have you done something specifically so you\'d be remembered for it?':
    { tags: ['legacy', 'ambition'], gardens: [] },
  'Do you think about who will keep your photos and belongings after you\'re gone?':
    { tags: ['legacy', 'memory'], gardens: [] },
  'Would knowing you\'ll be completely forgotten change how you\'re living now?':
    { tags: ['legacy', 'decision'], gardens: [] },
  'Do you feel like part of a person continues in the work they left behind?':
    { tags: ['legacy', 'work'], gardens: [] },
  'Do you believe some part of you continues after your body dies?':
    { tags: [], gardens: [] },
  'Do you know enough about this war to defend your opinion of it?':
    { tags: [], gardens: [] },
  'Is "it\'s complicated" an honest answer for you, or an escape?':
    { tags: [], gardens: [] },
  'Could you name when this current war began, without looking it up?':
    { tags: ['timeline', 'dates'], gardens: [] },
  'Have you read a primary document from either side, in its own words, rather than someone else\'s summary of it?':
    { tags: ['primary-sources', 'sourcing'], gardens: [] },
  'Could you find Gaza, Israel, and the West Bank on a blank map?':
    { tags: ['maps', 'geography'], gardens: [] },
  'Do you know how the casualty numbers you\'ve seen in the news are actually counted?':
    { tags: ['casualties', 'methodology'], gardens: [] },
  'Have you compared more than one casualty count and looked at where they disagree?':
    { tags: ['casualties', 'methodology'], gardens: [] },
  'Do you know which group currently controls Gaza day to day?':
    { tags: ['governance'], gardens: [] },
  'Do you know what UNRWA is and what it does?':
    { tags: ['institutions'], gardens: [] },
  'Could you name the political coalition currently in power in Israel?':
    { tags: ['governance'], gardens: [] },
  'Could you name one hostage or one prisoner held in this war, by name?':
    { tags: ['names'], gardens: [] },
  'Do you know what the word "corridor" refers to in coverage of this war?':
    { tags: ['terminology', 'geography'], gardens: [] },
  'Have you sought out a news source that people around you would call biased, just to see what it says?':
    { tags: ['sourcing', 'media-literacy'], gardens: [] },
  'Could you explain what people mean by "the blockade," and roughly when it began?':
    { tags: ['blockade', 'timeline'], gardens: [] },
  'Has any international court or body ruled on part of this war, as far as you know?':
    { tags: ['international-law'], gardens: [] },
  'Have you read the actual text of a resolution or ruling about this conflict, rather than just a headline about it?':
    { tags: ['primary-sources', 'international-law'], gardens: [] },
  'Do you know what year outside powers first proposed dividing this land?':
    { tags: ['history', 'timeline'], gardens: [] },
  'Could you explain what "occupation" means as a legal term, apart from how it gets used in arguments?':
    { tags: ['terminology', 'international-law'], gardens: [] },
  'Have you fact-checked a claim from a source you already agree with, not just ones you don\'t?':
    { tags: ['fact-checking', 'self-honesty'], gardens: [] },
  'Could you describe, in a sentence, what "the Nakba" refers to?':
    { tags: ['history', 'terminology'], gardens: [] },
  'Could you describe, in a sentence, what "October 7" refers to?':
    { tags: ['history', 'terminology'], gardens: [] },
  'Do you know roughly how many hostages were taken on October 7, without looking it up?':
    { tags: ['numbers'], gardens: [] },
  'Do you know roughly how many people have died in this war, without looking it up?':
    { tags: ['numbers', 'casualties'], gardens: [] },
  'Have you watched footage from this war that the outlets you usually follow didn\'t show you?':
    { tags: ['media-literacy'], gardens: [] },
  'Do you know what "proportionality" means in the laws of war?':
    { tags: ['terminology', 'international-law'], gardens: [] },
  'Could you explain, in your own words, what a two-state solution actually proposes?':
    { tags: ['solutions', 'terminology'], gardens: [] },
  'Could you explain, in your own words, what a one-state solution actually proposes?':
    { tags: ['solutions', 'terminology'], gardens: [] },
  'Have you ever changed a factual claim you made about this war after checking it?':
    { tags: ['fact-checking', 'self-honesty'], gardens: [] },
  'Does where you get your news decide what you believe about Gaza?':
    { tags: [], gardens: [] },
  'Can you hold grief for both peoples at once?':
    { tags: [], gardens: [] },
  'Do you separate a people from their government?':
    { tags: [], gardens: [] },
  'Would you feel differently about this war if you knew someone living it?':
    { tags: [], gardens: [] },
  'Have you stayed quiet about this war to keep the peace somewhere in your life?':
    { tags: [], gardens: [] },
  'Does this war belong in your voting decisions?':
    { tags: [], gardens: [] },
  'Have you changed your mind about anything in this war since it began?':
    { tags: [], gardens: [] },
  'Do you believe peace there is possible in your lifetime?':
    { tags: [], gardens: [] },
  'Could anything change your mind about this war?':
    { tags: [], gardens: [] },
  'Is there a specific number that would make you feel truly safe?':
    { tags: ['money', 'security', 'clarity'], gardens: [] },
  'Does the amount you would need to feel safe keep moving as you get closer to it?':
    { tags: ['money', 'desire', 'honesty'], gardens: [] },
  'Could you cover a sudden emergency without panicking?':
    { tags: ['money', 'security', 'resilience'], gardens: [] },
  'Do you check your bank balance more when you\'re anxious?':
    { tags: ['money', 'anxiety', 'habits'], gardens: [] },
  'Have you avoided opening a bill because you were afraid to look?':
    { tags: ['money', 'avoidance', 'fear'], gardens: [] },
  'Has a number in your account ever changed your mood for a whole day?':
    { tags: ['money', 'emotion', 'habits'], gardens: [] },
  'Have you lost sleep over money this year?':
    { tags: ['money', 'fear', 'sleep'], gardens: [] },
  'Do you feel safer with money you can\'t easily touch or spend?':
    { tags: ['money', 'security', 'habits'], gardens: [] },
  'Would learning your exact net worth right now unsettle you?':
    { tags: ['money', 'net-worth', 'honesty'], gardens: [] },
  'Do you trust yourself to handle a financial emergency if one hit tomorrow?':
    { tags: ['money', 'trust', 'security'], gardens: [] },
  'Have you built a cushion of savings you\'ve never actually had to use?':
    { tags: ['money', 'savings', 'patience'], gardens: [] },
  'Do you believe you could lose everything and still be okay?':
    { tags: ['money', 'resilience', 'courage'], gardens: [] },
  'Do you compare your finances to how much other people have?':
    { tags: ['money', 'comparison', 'honesty'], gardens: [] },
  'Have you ever envied someone\'s spending in a way you\'d never admit out loud?':
    { tags: ['money', 'envy', 'self-honesty'], gardens: [] },
  'Does someone else\'s raise or bonus ever sting more than it should?':
    { tags: ['money', 'envy', 'honesty'], gardens: [] },
  'Do you know what your closest friends earn?':
    { tags: ['money', 'friendship', 'curiosity'], gardens: [] },
  'Would you feel proud showing someone your bank balance right now?':
    { tags: ['money', 'vulnerability', 'honesty'], gardens: [] },
  'Have you ever exaggerated your financial situation to seem more successful?':
    { tags: ['money', 'status', 'honesty'], gardens: [] },
  'Does a stranger\'s expensive purchase change how you see them?':
    { tags: ['money', 'status', 'perception'], gardens: [] },
  'Have you ever wanted something mainly because someone else had it?':
    { tags: ['money', 'envy', 'desire'], gardens: [] },
  'Do you feel behind when you see what people your age have?':
    { tags: ['money', 'comparison', 'discomfort'], gardens: [] },
  'Is your self-worth ever tied to your bank balance?':
    { tags: ['money', 'self-worth', 'identity'], gardens: [] },
  'Have you ever downplayed a purchase so you wouldn\'t seem better off than someone?':
    { tags: ['money', 'status', 'vulnerability'], gardens: [] },
  'Would you tell a close friend your exact salary if they asked?':
    { tags: ['money', 'vulnerability', 'honesty'], gardens: [] },
  'Do you believe hard work reliably leads to more money?':
    { tags: ['money', 'work', 'belief'], gardens: [] },
  'Have you ever taken a job mainly for the paycheck, not the work itself?':
    { tags: ['money', 'work', 'honesty'], gardens: [] },
  'Do you think luck plays a bigger role than effort in who ends up rich?':
    { tags: ['money', 'luck', 'perspective'], gardens: [] },
  'Have you ever resented how little your work pays compared to how hard it is?':
    { tags: ['money', 'work', 'shadow'], gardens: [] },
  'Do you believe the wealthiest people you know earned what they have?':
    { tags: ['money', 'perspective', 'wealth'], gardens: [] },
  'Would you take a real risk, with real odds of losing everything, for a shot at much more?':
    { tags: ['money', 'risk', 'courage'], gardens: [] },
  'Have you ever pushed yourself past a healthy limit chasing more money?':
    { tags: ['money', 'work', 'grit'], gardens: [] },
  'Do you think you\'re paid fairly for what you do?':
    { tags: ['money', 'work', 'honesty'], gardens: [] },
  'Have you ever asked for a raise you believed you deserved?':
    { tags: ['money', 'work', 'courage'], gardens: [] },
  'Have you ever done something you weren\'t proud of purely for a paycheck?':
    { tags: ['money', 'work', 'shadow'], gardens: [] },
  'Do you believe you could be significantly richer if you simply tried harder?':
    { tags: ['money', 'belief', 'ambition'], gardens: [] },
  'Would you take money from a source you don\'t respect?':
    { tags: ['money', 'ethics', 'boundaries'], gardens: [] },
  'Have you ever felt guilty after buying something you wanted?':
    { tags: ['money', 'guilt', 'spending'], gardens: [] },
  'Do your purchases say something true about who you are?':
    { tags: ['money', 'identity', 'spending'], gardens: [] },
  'Have you ever bought something specifically because you were sad?':
    { tags: ['money', 'spending', 'shadow'], gardens: [] },
  'Do you spend more freely on others than on yourself?':
    { tags: ['money', 'generosity', 'spending'], gardens: [] },
  'Have you ever hidden a purchase from someone close to you?':
    { tags: ['money', 'honesty', 'spending'], gardens: [] },
  'Have you ever bought something to impress someone who wasn\'t even paying attention?':
    { tags: ['money', 'status', 'spending'], gardens: [] },
  'Do you know roughly how much you spent last month?':
    { tags: ['money', 'awareness', 'spending'], gardens: [] },
  'Have you ever regretted a purchase you couldn\'t return?':
    { tags: ['money', 'regret', 'spending'], gardens: [] },
  'Do you treat yourself without guilt?':
    { tags: ['money', 'permission', 'spending'], gardens: [] },
  'Do you think about what a purchase says about you before you make it?':
    { tags: ['money', 'reflection', 'spending'], gardens: [] },
  'Have you ever spent money you didn\'t have to keep up appearances?':
    { tags: ['money', 'status', 'debt'], gardens: [] },
  'Have you ever talked yourself out of something you could actually afford?':
    { tags: ['money', 'discipline', 'spending'], gardens: [] },
  'Do you tip even when the service was mediocre?':
    { tags: ['money', 'generosity', 'giving'], gardens: [] },
  'Have you ever given money to family out of obligation rather than generosity?':
    { tags: ['money', 'family', 'obligation'], gardens: [] },
  'Do you believe people with more owe something to people with less?':
    { tags: ['money', 'generosity', 'perspective'], gardens: [] },
  'Have you ever lied about being unable to help financially?':
    { tags: ['money', 'honesty', 'giving'], gardens: [] },
  'Do you feel resentful when someone asks to borrow money?':
    { tags: ['money', 'boundaries', 'honesty'], gardens: [] },
  'Have you ever given more than you could comfortably afford?':
    { tags: ['money', 'generosity', 'sacrifice'], gardens: [] },
  'Do you keep track of money you\'ve lent to people you love?':
    { tags: ['money', 'boundaries', 'relationships'], gardens: [] },
  'Have you ever said yes to a request for money when you wanted to say no?':
    { tags: ['money', 'boundaries', 'honesty'], gardens: [] },
  'Do you give differently depending on who\'s watching?':
    { tags: ['money', 'honesty', 'status'], gardens: [] },
  'Do you believe you give enough, given what you have?':
    { tags: ['money', 'generosity', 'truth'], gardens: [] },
  'Would you split a bill evenly even if you ordered less than everyone else?':
    { tags: ['money', 'fairness', 'boundaries'], gardens: [] },
  'Do you feel a duty to support your family financially, whether or not you can?':
    { tags: ['money', 'family', 'obligation'], gardens: [] },
  'Could you ever have enough?':
    { tags: [], gardens: [] },
  'Do you believe there\'s exactly one person who could have made you truly happy?':
    { tags: ['soulmates', 'beliefs'], gardens: [] },
  'Have you ever felt like timing alone kept you from someone right for you?':
    { tags: ['timing', 'near-misses'], gardens: [] },
  'Do you think a dating app could actually find you the right person?':
    { tags: ['dating', 'technology'], gardens: [] },
  'Have you ever settled for someone because you were tired of looking?':
    { tags: ['settling', 'honesty'], gardens: [] },
  'Do you believe the right person appears at the right time, not before?':
    { tags: ['timing', 'beliefs'], gardens: [] },
  'Have you ever walked away from someone who might have been right for you?':
    { tags: ['near-misses', 'regret'], gardens: [] },
  'Do you think finding the right person takes more luck than effort?':
    { tags: ['luck', 'beliefs'], gardens: [] },
  'Have you ever stopped looking for love because you stopped believing you\'d find it?':
    { tags: ['beliefs', 'hope'], gardens: [] },
  'Do you believe two people can be right for each other at the wrong time?':
    { tags: ['timing', 'beliefs'], gardens: [] },
  'Have you ever chased someone who was never going to choose you back?':
    { tags: ['honesty', 'love'], gardens: [] },
  'Do you believe you have to lose the wrong person before you can find the right one?':
    { tags: ['beliefs', 'growth'], gardens: [] },
  'Is looking for the right person something you\'ve quietly given up on?':
    { tags: ['beliefs', 'honesty'], gardens: [] },
  'Do you believe love is a choice you make daily, not just a feeling?':
    { tags: ['beliefs', 'commitment'], gardens: [] },
  'Have you ever kept loving someone after the spark faded?':
    { tags: ['love', 'honesty'], gardens: [] },
  'Do you believe real love is supposed to feel exciting all the time?':
    { tags: ['beliefs', 'expectations'], gardens: [] },
  'Have you ever done the work of loving someone on a day you didn\'t feel like it?':
    { tags: ['commitment', 'patience'], gardens: [] },
  'Do you think boredom in a relationship means something is wrong?':
    { tags: ['beliefs', 'relationships'], gardens: [] },
  'Have you ever fallen out of love with someone slowly, without noticing at first?':
    { tags: ['love', 'honesty'], gardens: [] },
  'Do you believe you can fall back in love with the same person more than once?':
    { tags: ['love', 'beliefs'], gardens: [] },
  'Have you ever stayed with someone past the point you were still actively choosing them?':
    { tags: ['commitment', 'honesty'], gardens: [] },
  'Do you believe wanting out sometimes is normal, even in a good relationship?':
    { tags: ['relationships', 'acceptance'], gardens: [] },
  'Do you believe you owe a relationship your best effort, even on the hard days?':
    { tags: ['commitment', 'discipline'], gardens: [] },
  'Do you believe the right relationship should still take real, ongoing work?':
    { tags: ['beliefs', 'commitment'], gardens: [] },
  'Have you ever worked to become the kind of partner someone needed?':
    { tags: ['growth', 'commitment'], gardens: [] },
  'Do you believe how a couple fights matters more than how often they do?':
    { tags: ['conflict', 'beliefs'], gardens: [] },
  'Have you ever said something in an argument you couldn\'t take back?':
    { tags: ['conflict', 'honesty'], gardens: [] },
  'Have you ever gone to bed angry, on purpose?':
    { tags: ['conflict', 'honesty'], gardens: [] },
  'Is there something you\'ve never told a partner because you were afraid of the fight it would start?':
    { tags: ['honesty', 'conflict'], gardens: [] },
  'Do you believe a relationship with no visible conflict is hiding something?':
    { tags: ['conflict', 'beliefs'], gardens: [] },
  'Have you ever apologized first, even when you weren\'t sure you were wrong?':
    { tags: ['conflict', 'reconciliation'], gardens: [] },
  'Have you ever forgiven something in a relationship you once swore you wouldn\'t?':
    { tags: ['forgiveness', 'conflict'], gardens: [] },
  'Do you believe some arguments are really about something else entirely?':
    { tags: ['conflict', 'beliefs'], gardens: [] },
  'Have you ever broken a dealbreaker for the right person?':
    { tags: ['conflict', 'honesty'], gardens: [] },
  'Is there an argument from years ago that still bothers you when you think about it?':
    { tags: ['conflict', 'memory'], gardens: [] },
  'Have you ever kept score in a relationship, even quietly?':
    { tags: ['conflict', 'honesty'], gardens: [] },
  'Have you ever repaired something in a relationship you once thought was unfixable?':
    { tags: ['reconciliation', 'growth'], gardens: [] },
  'Do you believe you\'re a whole person without a partner?':
    { tags: ['solitude', 'identity'], gardens: [] },
  'Have you ever felt lonelier next to someone than you did alone?':
    { tags: ['solitude', 'honesty'], gardens: [] },
  'Have you ever stayed single because you preferred your own company?':
    { tags: ['solitude', 'honesty'], gardens: [] },
  'Do you believe wanting a partner is different from needing one?':
    { tags: ['solitude', 'beliefs'], gardens: [] },
  'Have you ever been afraid of who you\'d be if someone else stopped defining you?':
    { tags: ['identity', 'fear'], gardens: [] },
  'Do you believe you could build a full life alone, if it came to that?':
    { tags: ['solitude', 'self-belief'], gardens: [] },
  'Do you genuinely enjoy your own company these days?':
    { tags: ['solitude', 'comfort'], gardens: [] },
  'Have you ever used a relationship to avoid being alone with yourself?':
    { tags: ['solitude', 'honesty'], gardens: [] },
  'Do you believe some people are meant to be alone, and that it\'s not a tragedy?':
    { tags: ['solitude', 'acceptance'], gardens: [] },
  'Have you ever grieved a version of your life where you ended up with someone?':
    { tags: ['solitude', 'grief'], gardens: [] },
  'Have you ever felt more like yourself single than you did in a relationship?':
    { tags: ['solitude', 'identity'], gardens: [] },
  'Do you know how to comfort yourself without waiting for someone else to do it?':
    { tags: ['solitude', 'self-care'], gardens: [] },
  'Do you believe staying together long enough becomes its own kind of love?':
    { tags: ['love', 'commitment'], gardens: [] },
  'Have you ever watched a long relationship change into something neither person expected?':
    { tags: ['relationships', 'growth'], gardens: [] },
  'Do you believe you\'ll be a fundamentally different person in twenty years?':
    { tags: ['growth', 'identity'], gardens: [] },
  'Have you ever wondered if you and a partner were growing in different directions?':
    { tags: ['relationships', 'honesty'], gardens: [] },
  'Have you ever imagined who would be there at the very end of your life?':
    { tags: ['mortality', 'love'], gardens: [] },
  'Do you believe love can outlast the reason you first fell into it?':
    { tags: ['love', 'beliefs'], gardens: [] },
  'Do you believe companionship matters more than passion once you\'re older?':
    { tags: ['relationships', 'beliefs'], gardens: [] },
  'Have you ever pictured yourself old, with a specific person still beside you?':
    { tags: ['love', 'mortality'], gardens: [] },
  'Have you ever loved someone longer than you were sure it was working?':
    { tags: ['honesty', 'commitment'], gardens: [] },
  'Have you ever thought about who would grieve you the longest?':
    { tags: ['mortality', 'legacy'], gardens: [] },
  'Have you ever seen a couple decades in and still wanted what they have?':
    { tags: ['relationships', 'wonder'], gardens: [] },
  'Do you believe it\'s possible to know someone completely, even after decades together?':
    { tags: ['relationships', 'beliefs'], gardens: [] },
  'Do you believe in the one?':
    { tags: [], gardens: [] },
  'Were you raised inside a religious tradition, even loosely?':
    { tags: ['upbringing', 'tradition'], gardens: [] },
  'Do you still practice any part of the faith or tradition you were raised in?':
    { tags: ['upbringing', 'practice'], gardens: [] },
  'Have you kept a holiday going more for family than for belief?':
    { tags: ['holidays', 'family'], gardens: [] },
  'Have you told your family what you actually believe now?':
    { tags: ['family', 'honesty'], gardens: [] },
  'Would telling your family your real beliefs about God change how they see you?':
    { tags: ['family', 'fear'], gardens: [] },
  'Do you think your beliefs about God would surprise the person who raised you?':
    { tags: ['upbringing', 'family'], gardens: [] },
  'Did anyone in your childhood make it feel unsafe to say what you actually believed?':
    { tags: ['upbringing', 'safety'], gardens: [] },
  'Have you ever hidden what you truly believe about God to keep peace in a room?':
    { tags: ['honesty', 'family'], gardens: [] },
  'Have you ever rejected something you were taught about God and felt good about it?':
    { tags: ['upbringing', 'courage'], gardens: [] },
  'Do you feel any guilt about how different your beliefs are now from what you were raised with?':
    { tags: ['guilt', 'upbringing'], gardens: [] },
  'Have you gone through a religious rite of passage that didn\'t match what you actually believed at the time?':
    { tags: ['ritual', 'upbringing'], gardens: [] },
  'Do you think where you were born decided what you believe about God more than anything you\'ve reasoned through?':
    { tags: ['upbringing', 'perspective'], gardens: [] },
  'Have you ever lost a belief about God that you once held firmly?':
    { tags: ['doubt', 'loss'], gardens: [] },
  'Have you ever nearly believed something about God that you had always resisted?':
    { tags: ['doubt', 'wonder'], gardens: [] },
  'Have you ever prayed for something and not gotten it?':
    { tags: ['prayer', 'disappointment'], gardens: [] },
  'Does doubt ever visit you even when you feel most certain?':
    { tags: ['doubt', 'certainty'], gardens: [] },
  'Have you ever wanted to believe something about God you couldn\'t make yourself believe?':
    { tags: ['doubt', 'longing'], gardens: [] },
  'Have you ever caught yourself praying, even without being sure anyone was listening?':
    { tags: ['prayer', 'doubt'], gardens: [] },
  'Has a personal crisis ever tested what you believe about God?':
    { tags: ['crisis', 'doubt'], gardens: [] },
  'Have you ever envied someone else\'s certainty about God, whichever direction it pointed?':
    { tags: ['envy', 'certainty'], gardens: [] },
  'Do the questions about God that hit you at 3am feel different from the ones you have in daylight?':
    { tags: ['doubt', 'night'], gardens: [] },
  'Have you ever been afraid of what it would mean if you were wrong about God?':
    { tags: ['fear', 'doubt'], gardens: [] },
  'Has doubt ever felt like it betrayed your family, your community, or yourself?':
    { tags: ['doubt', 'belonging'], gardens: [] },
  'Would you bet money on what you currently believe about God?':
    { tags: ['conviction', 'honesty'], gardens: [] },
  'Do you think belief in evolution and belief in God can coexist in the same mind?':
    { tags: ['science', 'evolution'], gardens: [] },
  'Have you ever needed a scientific explanation before you\'d let yourself accept something as real?':
    { tags: ['science', 'evidence'], gardens: [] },
  'Do you think the universe needs an author to explain why anything exists at all?':
    { tags: ['science', 'origins'], gardens: [] },
  'Have you ever witnessed something you couldn\'t explain, and simply let it stay unexplained?':
    { tags: ['mystery', 'science'], gardens: [] },
  'Would a scientific explanation for something you\'d once called a miracle change how you feel about it?':
    { tags: ['miracles', 'science'], gardens: [] },
  'Is there a piece of evidence that would make you believe in God if you saw it?':
    { tags: ['evidence', 'belief'], gardens: [] },
  'Is there a piece of evidence that would make you stop believing in God if you saw it?':
    { tags: ['evidence', 'doubt'], gardens: [] },
  'Do you think science will ever fully settle the question of God?':
    { tags: ['science', 'unanswerable'], gardens: [] },
  'Have you ever changed your mind about a scientific fact because it clashed with what you believed?':
    { tags: ['science', 'honesty'], gardens: [] },
  'Does staring at the night sky ever change what you believe, even briefly?':
    { tags: ['wonder', 'cosmos'], gardens: [] },
  'Do you think a rigorous scientist can also be a devout believer?':
    { tags: ['science', 'coexistence'], gardens: [] },
  'Do you believe there are real questions science will never be equipped to answer?':
    { tags: ['science', 'limits'], gardens: [] },
  'Do you pray, in any form, on a regular basis?':
    { tags: ['prayer', 'habit'], gardens: [] },
  'Have you ever prayed in a hospital waiting room?':
    { tags: ['prayer', 'crisis'], gardens: [] },
  'Have you ever made a deal with God in a moment of panic?':
    { tags: ['prayer', 'panic'], gardens: [] },
  'Does gratitude feel different to you when you direct it at someone, versus at no one in particular?':
    { tags: ['gratitude', 'prayer'], gardens: [] },
  'Do you have a ritual, religious or not, that steadies you when things fall apart?':
    { tags: ['ritual', 'comfort'], gardens: [] },
  'Have you ever gone through the motions of a practice you didn\'t fully believe in?':
    { tags: ['ritual', 'honesty'], gardens: [] },
  'Do you feel like anyone or anything hears you when you pray?':
    { tags: ['prayer', 'belief'], gardens: [] },
  'Would you keep a spiritual practice even if you were certain no one was listening?':
    { tags: ['ritual', 'intention'], gardens: [] },
  'Have you ever felt most spiritual in a place with no religious symbols at all?':
    { tags: ['spirituality', 'nature'], gardens: [] },
  'Have you ever sat in a religious service that wasn\'t your own and felt something real there?':
    { tags: ['interfaith', 'wonder'], gardens: [] },
  'Have you ever asked for forgiveness from something bigger than yourself?':
    { tags: ['forgiveness', 'prayer'], gardens: [] },
  'Have you ever lit a candle, said a blessing, or performed a small ritual for someone who has died?':
    { tags: ['ritual', 'grief'], gardens: [] },
  'Do you belong to a religious community right now?':
    { tags: ['community', 'belonging'], gardens: [] },
  'Have you ever left a religious community while keeping the beliefs that brought you there?':
    { tags: ['community', 'faith'], gardens: [] },
  'Has a scandal involving religious leaders ever changed how you see faith itself?':
    { tags: ['scandal', 'institution'], gardens: [] },
  'Have you ever lost trust in a religious leader without losing your faith?':
    { tags: ['clergy', 'trust'], gardens: [] },
  'Could you belong to a religious community again after leaving one?':
    { tags: ['community', 'return'], gardens: [] },
  'Do you think organized religion does more good in the world than harm?':
    { tags: ['institution', 'perspective'], gardens: [] },
  'Have you ever found more meaning in a religious community\'s rituals than in its actual doctrine?':
    { tags: ['ritual', 'doctrine'], gardens: [] },
  'Would you raise a child inside a religious community even if you weren\'t sure you believed what it teaches?':
    { tags: ['community', 'parenting'], gardens: [] },
  'Have you ever felt like an outsider inside your own religious community?':
    { tags: ['belonging', 'community'], gardens: [] },
  'Do you think you could keep your faith if you never set foot in a religious building again?':
    { tags: ['faith', 'institution'], gardens: [] },
  'Is there a religious institution you respect even though you don\'t belong to it?':
    { tags: ['respect', 'interfaith'], gardens: [] },
  'Have you ever chosen not to affiliate with any religious institution specifically to protect your own faith?':
    { tags: ['institution', 'faith'], gardens: [] },
  'Do you think morality needs God to be real?':
    { tags: ['morality', 'god'], gardens: [] },
  'Would you behave differently if you knew for certain God existed?':
    { tags: ['morality', 'certainty'], gardens: [] },
  'Would you behave differently if you knew for certain God didn\'t exist?':
    { tags: ['morality', 'certainty'], gardens: [] },
  'Do you think a person\'s morality says more about them than their beliefs about God?':
    { tags: ['morality', 'identity'], gardens: [] },
  'Have you ever done the right thing mainly because you thought God was watching?':
    { tags: ['morality', 'motivation'], gardens: [] },
  'Do you think your conscience is something you were given, rather than something that evolved?':
    { tags: ['conscience', 'origins'], gardens: [] },
  'Have you ever held yourself to a moral standard you can\'t fully explain the origin of?':
    { tags: ['morality', 'reflection'], gardens: [] },
  'Would you still try to be a good person if you were certain no one, human or divine, was ever watching?':
    { tags: ['morality', 'integrity'], gardens: [] },
  'Does suffering in the world make it harder for you to believe what you believe about God?':
    { tags: ['suffering', 'belief'], gardens: [] },
  'Do you think people are basically good, independent of what they believe about God?':
    { tags: ['morality', 'humanity'], gardens: [] },
  'Have you ever judged someone\'s morals based on whether they believed in God?':
    { tags: ['bias', 'morality'], gardens: [] },
  'Do you think a person can find ultimate meaning in their life without believing in God?':
    { tags: ['meaning', 'purpose'], gardens: [] },
  'Do you believe in God?':
    { tags: [], gardens: [] },
  'Is there a job above yours that you actually want?':
    { tags: ['ambition', 'career'], gardens: [] },
  'Would you take a promotion that meant doing less of what you actually enjoy?':
    { tags: ['ambition', 'decision-making', 'work'], gardens: [] },
  'Do you know what winning looks like in the work you do?':
    { tags: ['ambition', 'clarity', 'work'], gardens: [] },
  'Have you ever turned down more responsibility on purpose?':
    { tags: ['boundaries', 'ambition'], gardens: [] },
  'Would you take a smaller role for a calmer life?':
    { tags: ['priority', 'ambition', 'balance'], gardens: [] },
  'Do you compare your progress to people who started where you did?':
    { tags: ['ambition', 'comparison', 'honesty'], gardens: [] },
  'Is there a ceiling you\'ve quietly stopped pushing against?':
    { tags: ['ambition', 'honesty'], gardens: [] },
  'Would you still want to rise if no one ever found out?':
    { tags: ['ambition', 'identity'], gardens: [] },
  'Would you trade a bigger title for more control over your own time?':
    { tags: ['ambition', 'priority', 'time'], gardens: [] },
  'Have you ever felt prouder of a title than of the work behind it?':
    { tags: ['ambition', 'honesty', 'identity'], gardens: [] },
  'Should work have to mean something?':
    { tags: ['purpose', 'meaning', 'work'], gardens: [] },
  'Would you be embarrassed to tell a stranger exactly what you do all day?':
    { tags: ['honesty', 'identity', 'work'], gardens: [] },
  'Do you believe the work itself should matter, not just the outcome?':
    { tags: ['purpose', 'work'], gardens: [] },
  'Would you still feel useful if what you do vanished tomorrow?':
    { tags: ['identity', 'purpose'], gardens: [] },
  'Do you need to believe in what you\'re doing to do it well?':
    { tags: ['purpose', 'work'], gardens: [] },
  'Have you ever felt more like yourself doing unpaid work than paid work?':
    { tags: ['identity', 'purpose', 'work'], gardens: [] },
  'Have you ever lied about what you do because the truth felt small?':
    { tags: ['honesty', 'identity', 'work'], gardens: [] },
  'Is there dignity in work you\'d never choose for yourself?':
    { tags: ['purpose', 'perspective', 'work'], gardens: [] },
  'Have you ever felt worthless on a day you got nothing done?':
    { tags: ['self-worth', 'honesty', 'work'], gardens: [] },
  'Are you proud of how you answer \'what do you do\'?':
    { tags: ['identity', 'purpose'], gardens: [] },
  'Has work taken something from you that you didn\'t agree to give?':
    { tags: ['boundaries', 'burnout', 'work'], gardens: [] },
  'Have you missed something important in someone else\'s life because of work?':
    { tags: ['sacrifice', 'relationships', 'work'], gardens: [] },
  'Has work ever cost you your health and you kept going anyway?':
    { tags: ['burnout', 'health', 'honesty'], gardens: [] },
  'Would the people who love you say work has taken too much of you?':
    { tags: ['burnout', 'relationships', 'truth'], gardens: [] },
  'Have you ever cried about work somewhere no one could see?':
    { tags: ['burnout', 'vulnerability', 'work'], gardens: [] },
  'Is there a relationship that\'s thinner because of what you gave to work?':
    { tags: ['sacrifice', 'relationships', 'work'], gardens: [] },
  'Would you recognize burnout in yourself before someone else pointed it out?':
    { tags: ['burnout', 'clarity', 'self-awareness'], gardens: [] },
  'Has work ever made you a worse partner, parent, or friend for a while?':
    { tags: ['burnout', 'relationships', 'honesty'], gardens: [] },
  'Have you skipped something that mattered to your health for something that didn\'t?':
    { tags: ['health', 'boundaries', 'priority'], gardens: [] },
  'Have you ever kept working past the point it was doing you any good?':
    { tags: ['burnout', 'persistence', 'work'], gardens: [] },
  'Do you believe a dream job actually exists?':
    { tags: ['passion', 'work', 'truth'], gardens: [] },
  'Has turning a hobby into work ever ruined it for you?':
    { tags: ['passion', 'work', 'honesty'], gardens: [] },
  'Would you risk loving something less by making it your job?':
    { tags: ['passion', 'fear', 'work'], gardens: [] },
  'Do you think \'do what you love\' is good advice?':
    { tags: ['passion', 'perspective', 'work'], gardens: [] },
  'Have you ever wished you could unknow how the thing you love actually gets made?':
    { tags: ['passion', 'truth'], gardens: [] },
  'Have you ever turned down paid work to keep something just for yourself?':
    { tags: ['passion', 'boundaries'], gardens: [] },
  'Do you think the perfect job is a myth sold to keep people striving?':
    { tags: ['ambition', 'truth', 'work'], gardens: [] },
  'Has a job ever made you resent something you used to enjoy?':
    { tags: ['passion', 'honesty', 'work'], gardens: [] },
  'Would you take a pay cut to do work you actually loved?':
    { tags: ['passion', 'money', 'decision-making'], gardens: [] },
  'Is there a craft you keep just as play, on purpose?':
    { tags: ['passion', 'boundaries', 'play'], gardens: [] },
  'Have you ever drafted a resignation in your head, word for word?':
    { tags: ['quitting', 'honesty', 'work'], gardens: [] },
  'Do you fantasize about quitting more than you\'d admit out loud?':
    { tags: ['quitting', 'honesty'], gardens: [] },
  'Is there a number that would make you walk away tomorrow?':
    { tags: ['quitting', 'money', 'clarity'], gardens: [] },
  'Have you stayed in a job only because leaving felt scarier than staying?':
    { tags: ['quitting', 'fear', 'work'], gardens: [] },
  'Do you know exactly what would make you finally quit?':
    { tags: ['quitting', 'clarity'], gardens: [] },
  'Have you ever rehearsed the conversation where you tell someone you\'re done?':
    { tags: ['quitting', 'honesty'], gardens: [] },
  'Would you quit today if you knew you\'d land on your feet?':
    { tags: ['quitting', 'fear', 'decision-making'], gardens: [] },
  'Have you ever quit something and immediately known it was right?':
    { tags: ['quitting', 'truth'], gardens: [] },
  'Is there something you\'re waiting for before you\'ll let yourself leave?':
    { tags: ['quitting', 'clarity', 'fear'], gardens: [] },
  'Have you ever talked yourself out of quitting when you probably should have?':
    { tags: ['quitting', 'honesty'], gardens: [] },
  'Would you keep working if you never had to?':
    { tags: [], gardens: [] },
  'Is there a show you rewatch and enjoy every time, snob opinions be damned?':
    { tags: ['television', 'guilty-pleasures', 'comfort'], gardens: [] },
  'Do you think "guilty pleasure" is a real category?':
    { tags: ['taste', 'guilt', 'self-perception'], gardens: [] },
  'Have you ever turned off a song fast because someone walked in?':
    { tags: ['music', 'guilty-pleasures', 'privacy'], gardens: [] },
  'Would you buy a book with an embarrassing cover in public?':
    { tags: ['books', 'guilt', 'self-perception'], gardens: [] },
  'Do you feel the need to justify liking something before you admit you like it?':
    { tags: ['taste', 'self-perception', 'guilt'], gardens: [] },
  'Have you ever lied about loving something popular, just to seem above it?':
    { tags: ['taste', 'identity', 'guilt'], gardens: [] },
  'Is the thing you\'re most embarrassed to love also one of the things you love the most?':
    { tags: ['guilty-pleasures', 'guilt', 'self-perception'], gardens: [] },
  'Would your guilty pleasure survive becoming everyone\'s favorite?':
    { tags: ['guilty-pleasures', 'fandom', 'identity'], gardens: [] },
  'Do you keep any favorite things secret from people whose opinion you care about?':
    { tags: ['privacy', 'guilt', 'identity'], gardens: [] },
  'Have you ever apologized before recommending something you love?':
    { tags: ['taste', 'guilt', 'playful'], gardens: [] },
  'Would you judge a first date by their coffee order?':
    { tags: ['dating', 'food', 'first-impressions'], gardens: [] },
  'Have you side-eyed someone\'s bookshelf or record collection when visiting their home?':
    { tags: ['books', 'music', 'home'], gardens: [] },
  'Do you feel a quiet thrill when someone likes something you introduced them to first?':
    { tags: ['taste', 'self-image', 'connection'], gardens: [] },
  'Have you gone quiet about loving something the moment it got popular?':
    { tags: ['fandom', 'self-image', 'identity'], gardens: [] },
  'Does having no opinion feel safer to you than having a bad one?':
    { tags: ['taste', 'self-perception', 'fear'], gardens: [] },
  'Do you soften your opinion of something once you learn someone you respect loves it?':
    { tags: ['taste', 'self-perception', 'trust'], gardens: [] },
  'Have you ever picked a restaurant to impress someone rather than to actually eat well?':
    { tags: ['dining', 'food', 'self-image'], gardens: [] },
  'Do you perform having good taste more than you actually feel it?':
    { tags: ['taste', 'identity', 'self-image'], gardens: [] },
  'Have you ever lost a little respect for someone over what they ordered?':
    { tags: ['food', 'dining', 'judgment'], gardens: [] },
  'Do you trust your first impression of someone\'s taste more than getting to know them?':
    { tags: ['taste', 'first-impressions', 'judgment'], gardens: [] },
  'Would your taste survive if you deleted every recommendation algorithm you use?':
    { tags: ['taste', 'identity'], gardens: [] },
  'Is there a favorite of yours you can trace directly back to a parent or sibling?':
    { tags: ['inheritance', 'family', 'identity'], gardens: [] },
  'Have you ever adopted a favorite thing just because someone you admired loved it?':
    { tags: ['taste', 'identity', 'self-perception'], gardens: [] },
  'Would you know your own taste if no one was ever going to see it?':
    { tags: ['taste', 'identity', 'privacy'], gardens: [] },
  'Has an algorithm ever introduced you to a new favorite before a person did?':
    { tags: ['taste', 'music', 'movies'], gardens: [] },
  'Do you think most of what you like, you\'d have found on your own eventually?':
    { tags: ['taste', 'identity'], gardens: [] },
  'Have you ever kept liking something specifically to prove it wasn\'t just a phase?':
    { tags: ['taste', 'identity', 'self-perception'], gardens: [] },
  'Would you still call it your taste if a machine predicted it before you felt it?':
    { tags: ['taste', 'identity'], gardens: [] },
  'Do you think the people closest to you shaped more of your taste than you did?':
    { tags: ['taste', 'family', 'identity'], gardens: [] },
  'Is there a taste of yours you\'ve never actually questioned where it came from?':
    { tags: ['taste', 'identity', 'self-perception'], gardens: [] },
  'Would a truly terrible taste in home decor ever be a dealbreaker for you?':
    { tags: ['home', 'decor', 'relationships'], gardens: [] },
  'Have you ever lost interest in someone after learning their favorite book?':
    { tags: ['books', 'dating', 'judgment'], gardens: [] },
  'Does someone\'s taste in food tell you something real about who they are?':
    { tags: ['food', 'character', 'taste'], gardens: [] },
  'Have you ever been more attracted to someone because of what they were reading?':
    { tags: ['books', 'attraction', 'dating'], gardens: [] },
  'Does a person\'s style tell you something true about their character?':
    { tags: ['style', 'character', 'judgment'], gardens: [] },
  'Would finding out someone hates your favorite thing change how you see them?':
    { tags: ['taste', 'relationships', 'identity'], gardens: [] },
  'Have you ever ended things with someone partly over taste, even if you wouldn\'t admit it out loud?':
    { tags: ['relationships', 'taste', 'honesty'], gardens: [] },
  'Do you think you can actually tell someone\'s character from their favorite show?':
    { tags: ['television', 'character', 'judgment'], gardens: [] },
  'Is there a taste difference you know would end a relationship for you?':
    { tags: ['relationships', 'taste', 'decision'], gardens: [] },
  'Does loving the same "bad" thing as someone else make you feel closer to them?':
    { tags: ['connection', 'guilty-pleasures', 'relationships'], gardens: [] },
  'Is there such a thing as bad taste?':
    { tags: [], gardens: [] },

};

const EMPTY = { tags: [], gardens: [] };
export const getQuestionMeta = (text) => questionMeta[text] ?? EMPTY;
