// data_mcqs.js — High-Yield Master Question Bank for CHRIST M.Sc. Psychology (HRDM)
// Candidate: Michelle Josephine E (Application No: 272982079)
// Total Questions: 480 across all 7 Exam Blueprint Units (4x Non-Overlapping Mocks)
// Statistically balanced 25% distribution across A, B, C, D overall & per unit
//
// HOW TO ADD MORE QUESTIONS:
// Simply copy the template below and paste it into the array:
// {
//   "id": "custom_01",
//   "topic": "history_schools", // Must match an ID from data_concepts.js
//   "unit": "Basic Psychology",
//   "part": "A",
//   "difficulty": "moderate", // "moderate" | "hard"
//   "qType": "vignette", // "vignette" | "concept" | "multi_statement" | "assertion_reason" | "matching" | "calculation"
//   "question": "Your question text here?",
//   "options": {
//     "a": "Option A text",
//     "b": "Option B text",
//     "c": "Option C text",
//     "d": "Option D text"
//   },
//   "answer": "c", // One of: a, b, c, d
//   "explanation": "Distractor-aware pedagogical explanation here."
// }

window.SEED_MCQS = [
  {
    "id": "bp_001",
    "topic": "history_schools",
    "unit": "Basic Psychology",
    "part": "A",
    "difficulty": "hard",
    "qType": "multi_statement",
    "question": "Consider the following statements regarding early schools of scientific psychology:\nI. Wilhelm Wundt established the first experimental psychology laboratory at Leipzig in 1879.\nII. William James coined the term 'Structuralism' to describe trained introspection of mental elements.\nIII. Edward Titchener exported Wundtian elemental analysis to Cornell University in the United States.\nIV. Functionalism drew on Darwinian natural selection to study the adaptive utility of consciousness.\nWhich of the above statements are CORRECT?",
    "options": {
      "a": "I, II, and III only",
      "b": "I, II, and IV only",
      "c": "I, III, and IV only",
      "d": "II, III, and IV only"
    },
    "answer": "c",
    "explanation": "Wundt founded the Leipzig lab (1879), Titchener coined and popularized Structuralism in the U.S., and Functionalism (James, Dewey) applied Darwinian adaptation to consciousness. Statement II is incorrect because Titchener—not William James—coined Structuralism, whereas James championed Functionalism."
  },
  {
    "id": "bp_002",
    "topic": "history_schools",
    "unit": "Basic Psychology",
    "part": "A",
    "difficulty": "moderate",
    "qType": "vignette",
    "question": "During a UX lab session, participants view two adjacent LED lights flashing alternately every 60 milliseconds and perceive a single dot gliding smoothly back and forth. Which pioneering observation and theoretical school does this phenomenon directly illustrate?",
    "options": {
      "a": "Dewey's reflex arc critique within Functionalism",
      "b": "Wertheimer's Phi phenomenon within Gestalt Psychology",
      "c": "Titchener's trained introspection within Structuralism",
      "d": "Thorndike's law of effect within Early Behaviorism"
    },
    "answer": "b",
    "explanation": "Max Wertheimer demonstrated the Phi phenomenon (apparent motion from rapid stationary flashes) to argue that perceptual experience forms an irreducible holistic configuration rather than isolated sensory atoms. Structuralism reduced experience to discrete elements, while Thorndike and Dewey studied S-R habits and adaptive motor acts."
  },
  {
    "id": "bp_003",
    "topic": "history_schools",
    "unit": "Basic Psychology",
    "part": "A",
    "difficulty": "hard",
    "qType": "assertion_reason",
    "question": "Assertion (A): John B. Watson's 1913 behaviorist manifesto rejected introspection as a valid scientific method in psychology.\nReason (R): Radical behaviorists such as B.F. Skinner argued that private thoughts and feelings have no causal role and must be explained through genetic instincts.\nChoose the correct option:",
    "options": {
      "a": "Both A and R are true, and R correctly explains A",
      "b": "Both A and R are true, but R fails to explain A",
      "c": "A is true as stated, whereas R is factually false",
      "d": "A is factually false, whereas R is true as stated"
    },
    "answer": "c",
    "explanation": "Assertion (A) is true because Watson argued psychology must rely strictly on publicly observable stimulus-response behavior. Reason (R) is false because Skinner's radical behaviorism rejected genetic instinct determinism and treated covert private events as behaviors shaped by environmental reinforcement contingencies, not instincts."
  },
  {
    "id": "bp_004",
    "topic": "history_schools",
    "unit": "Basic Psychology",
    "part": "A",
    "difficulty": "moderate",
    "qType": "matching",
    "question": "Match the historical landmark (List I) with its chief architect (List II):\nList I: (P) Cognitive Psychology textbook (1967)  (Q) Magical Number 7±2 paper (1956)  (R) Client-Centered Therapy (1951)  (S) Principles of Psychology (1890)\nList II: (1) William James  (2) Carl Rogers  (3) Ulric Neisser  (4) George A. Miller",
    "options": {
      "a": "P-3, Q-4, R-2, S-1",
      "b": "P-1, Q-4, R-2, S-3",
      "c": "P-4, Q-3, R-1, S-2",
      "d": "P-3, Q-2, R-4, S-1"
    },
    "answer": "a",
    "explanation": "Ulric Neisser synthesized the Cognitive Revolution in 'Cognitive Psychology' (1967), George Miller published 'The Magical Number Seven, Plus or Minus Two' (1956), Carl Rogers published 'Client-Centred Therapy' (1951), and William James wrote 'Principles of Psychology' (1890). The other pairings scramble Cognitive Revolution and Humanistic milestones."
  },
  {
    "id": "bp_005",
    "topic": "history_schools",
    "unit": "Basic Psychology",
    "part": "A",
    "difficulty": "moderate",
    "qType": "vignette",
    "question": "An HR researcher rejects employee self-reports about workplace boredom, stating that internal mental states cannot be verified across observers, and instead measures only keystrokes per minute before and after bonus payouts. This methodological stance aligns most closely with:",
    "options": {
      "a": "Methodological behaviorism",
      "b": "Information-processing cognitivism",
      "c": "Classical psychoanalysis",
      "d": "Phenomenological humanism"
    },
    "answer": "a",
    "explanation": "Methodological behaviorism restricts scientific psychology to publicly measurable stimuli and overt motor responses because private conscious reports lack intersubjective reliability. Cognitivism infers internal representations from performance, while humanism and psychoanalysis center subjective awareness or unconscious conflict."
  },
  {
    "id": "bp_006",
    "topic": "history_schools",
    "unit": "Basic Psychology",
    "part": "A",
    "difficulty": "moderate",
    "qType": "concept",
    "question": "Which historical development directly challenged B.F. Skinner's account of language acquisition in 1959 and helped catalyze the Cognitive Revolution?",
    "options": {
      "a": "Abraham Maslow's hierarchy of self-actualization motives",
      "b": "Ivan Pavlov's higher-order salivary conditioning studies",
      "c": "Edward Thorndike's trial-and-error puzzle box experiments",
      "d": "Noam Chomsky's critique arguing for innate generative grammar"
    },
    "answer": "d",
    "explanation": "Noam Chomsky's 1959 review of Skinner's 'Verbal Behavior' showed that children produce novel grammatical sentences without direct reinforcement, pointing to innate mental structures. Thorndike and Pavlov reinforced S-R models, while Maslow led Humanism rather than cognitive linguistics."
  },
  {
    "id": "bp_007",
    "topic": "indian_psychology",
    "unit": "Basic Psychology",
    "part": "A",
    "difficulty": "hard",
    "qType": "multi_statement",
    "question": "Evaluate the following statements on the institutional origin of modern psychology in India:\nI. India's first experimental psychology laboratory was started at Calcutta University in 1915 within the Department of Philosophy.\nII. Dr. N.N. Sengupta, trained in the Wundtian experimental tradition in the USA, shaped Calcutta's early psychology curriculum.\nIII. Professor Girindrasekhar Bose established the Indian Psychoanalytical Association in 1922.\nIV. N.N. Sengupta and Radhakamal Mukerjee co-authored an Indian textbook on clinical neuropsychology in 1928.\nWhich statements are CORRECT?",
    "options": {
      "a": "II, III, and IV only",
      "b": "I, II, and III only",
      "c": "I, II, and IV only",
      "d": "I, III, and IV only"
    },
    "answer": "b",
    "explanation": "Calcutta University established the first lab in 1915, an independent Psychology department in 1916 (with N.N. Sengupta), and G. Bose founded the Indian Psychoanalytical Association in 1922. Statement IV is false because Sengupta and Radhakamal Mukerjee published the first textbook on Social Psychology (1928), not clinical neuropsychology."
  },
  {
    "id": "bp_008",
    "topic": "indian_psychology",
    "unit": "Basic Psychology",
    "part": "A",
    "difficulty": "hard",
    "qType": "matching",
    "question": "In 'Psychology in a Third World Country: The Indian Experience' (1986), Durganand Sinha traced modern Indian psychology across four historical phases. Match each phase (List I) with its primary orientation (List II):\nList I: (P) First phase (till Independence)  (Q) Second phase (till 1960s)  (R) Third phase (post-1960s)  (S) Fourth phase (late 1970s onward)\nList II: (1) Problem-oriented research addressing Indian societal issues  (2) Indigenisation rooted in cultural context and ancient texts  (3) Western experimental, psychoanalytic, and testing replication  (4) Expansion across branches linking Western theory to India",
    "options": {
      "a": "P-3, Q-1, R-4, S-2",
      "b": "P-4, Q-3, R-2, S-1",
      "c": "P-2, Q-4, R-1, S-3",
      "d": "P-3, Q-4, R-1, S-2"
    },
    "answer": "d",
    "explanation": "Durganand Sinha mapped Phase 1 (pre-1947) as experimental/psychoanalytic/testing replication, Phase 2 (until 1960s) as branch expansion linking Western models to India, Phase 3 (post-1960s) as problem-oriented Indian societal research, and Phase 4 (late 1970s onward) as indigenisation drawing on Indian cultural traditions."
  },
  {
    "id": "bp_009",
    "topic": "indian_psychology",
    "unit": "Basic Psychology",
    "part": "A",
    "difficulty": "moderate",
    "qType": "vignette",
    "question": "A developmental researcher studying adolescent cognitive outcomes in rural Bihar analyzes two sets of determinants: (X) household crowding, school quality, and peer interactions; and (Y) village drinking water access, caste-class institutional structure, and geographic population density. In Durganand Sinha's (1977) Ecological Model, (X) and (Y) correspond respectively to:",
    "options": {
      "a": "Genetic transmission script and memetic cultural script",
      "b": "Microsystemic ego layer and unconscious archetypal layer",
      "c": "Visible upper layer and pervasive surrounding layer",
      "d": "Surrounding institutional layer and immediate familial layer"
    },
    "answer": "c",
    "explanation": "Durganand Sinha's (1977) concentric ecological model places home conditions, schooling, and peer interactions in the 'upper and more visible layer,' while geography, caste/class structures, and civic amenities belong to the 'surrounding layers.' Reversing those two layers confuses proximal family/school settings with macro surrounding contexts."
  },
  {
    "id": "bp_010",
    "topic": "indian_psychology",
    "unit": "Basic Psychology",
    "part": "A",
    "difficulty": "moderate",
    "qType": "vignette",
    "question": "An Indian HR assessment center penalizes an applicant for taking deliberate pauses to consult team stakeholders rather than racing through timed abstract puzzles individually. From NCERT's cross-cultural framework on intelligence, this test privileges ________ over ________:",
    "options": {
      "a": "Naturalistic competence; contextual intelligence",
      "b": "Technological intelligence; integral intelligence",
      "c": "Fluid reasoning; associative level-I learning",
      "d": "Integral intelligence; technological intelligence"
    },
    "answer": "b",
    "explanation": "NCERT Class 12 contrasts Western 'technological intelligence' (speed, abstraction, individual achievement orientation) with the Indian tradition of 'integral intelligence' (buddhi), which integrates cognitive skills with social connectivity, self-reflection, and emotional competence. Inverting the two constructs reverses which tradition prioritizes individual speed versus social connectivity."
  },
  {
    "id": "bp_011",
    "topic": "indian_psychology",
    "unit": "Basic Psychology",
    "part": "A",
    "difficulty": "hard",
    "qType": "assertion_reason",
    "question": "Assertion (A): In the Indian cultural perspective, the boundary between the self and others is conceptualized as shifting rather than fixed.\nReason (R): Traditional Indian worldviews maintain a strict dichotomy between subjective consciousness and the objective natural world, separating individual identity from the social group.\nChoose the correct option:",
    "options": {
      "a": "Both A and R are true, and R correctly explains A",
      "b": "Both A and R are true, but R fails to explain A",
      "c": "A is true as stated, whereas R is factually false",
      "d": "A is factually false, whereas R is true as stated"
    },
    "answer": "c",
    "explanation": "Assertion (A) is true: NCERT Class 12 describes the Indian self-boundary as shifting—expanding to fuse with family or cosmos and withdrawing to individual needs at other times. Reason (R) is false because it describes the Western perspective, which draws fixed dichotomies between self/other and human/nature."
  },
  {
    "id": "bp_012",
    "topic": "indian_psychology",
    "unit": "Basic Psychology",
    "part": "A",
    "difficulty": "moderate",
    "qType": "vignette",
    "question": "An executive exhibits intense restlessness, competitive envy, relentless pursuit of material status, and chronic dissatisfaction with milestones achieved. According to the classical Samkhya typology of Trigunas described in Indian psychology, which guna predominates in this executive's personality?",
    "options": {
      "a": "Kapha prakriti",
      "b": "Tamas guna",
      "c": "Sattva guna",
      "d": "Rajas guna"
    },
    "answer": "d",
    "explanation": "In the Triguna framework, Rajas guna reflects intensive activity, desire for sense gratification, envy, and materialistic striving. Sattva reflects truthfulness, detachment, and discipline; Tamas reflects inertia, depression, and anger; Kapha belongs to Ayurveda's humoral Tridosha system rather than Trigunas."
  },
  {
    "id": "bp_013",
    "topic": "indian_psychology",
    "unit": "Basic Psychology",
    "part": "A",
    "difficulty": "moderate",
    "qType": "concept",
    "question": "In Ayurvedic personality typology from the Charak Samhita, the humoral categories of vata, pitta, and kapha together define an individual's basic constitutional temperament known as:",
    "options": {
      "a": "Buddhi",
      "b": "Prakriti",
      "c": "Ahamkara",
      "d": "Sattva"
    },
    "answer": "b",
    "explanation": "The Charak Samhita classifies people into vata, pitta, and kapha based on three humoral elements (tridosha), each denoting a constitutional temperament called prakriti. Buddhi refers to holistic intelligence, Sattva is one of the three gunas, and Ahamkara refers to ego-sense."
  },
  {
    "id": "bp_014",
    "topic": "indian_psychology",
    "unit": "Basic Psychology",
    "part": "A",
    "difficulty": "moderate",
    "qType": "vignette",
    "question": "Meera relocates from Chennai to Munich for an HRDM posting. She actively participates in German workplace clubs and builds cross-cultural friendships while preserving her Tamil culinary traditions, festivals, and family language at home. According to John Berry's acculturation framework, Meera is using:",
    "options": {
      "a": "Separation",
      "b": "Assimilation",
      "c": "Marginalisation",
      "d": "Integration"
    },
    "answer": "d",
    "explanation": "Berry's Integration strategy combines high desire for cultural heritage maintenance with high daily engagement with the host culture. Assimilation abandons heritage identity, Separation avoids host-group interaction, and Marginalisation loses heritage ties while remaining detached from the host society."
  },
  {
    "id": "bp_015",
    "topic": "indian_psychology",
    "unit": "Basic Psychology",
    "part": "A",
    "difficulty": "hard",
    "qType": "vignette",
    "question": "A migrant worker in a rapidly urbanizing metropolis feels disconnected from his ancestral rural customs yet faces social exclusion and refuses contact with city coworkers, experiencing severe psychological distress. Under Berry's two-dimensional acculturation model, which strategy produces this highest level of acculturative stress?",
    "options": {
      "a": "Separation",
      "b": "Marginalisation",
      "c": "Assimilation",
      "d": "Enculturation"
    },
    "answer": "b",
    "explanation": "Marginalisation occurs when there is neither cultural maintenance nor intergroup participation, leaving individuals isolated and experiencing the greatest acculturative stress. Separation retains heritage pride, Assimilation adopts host norms, and Enculturation refers to implicit learning of one's own primary culture."
  },
  {
    "id": "bp_016",
    "topic": "biological_bases",
    "unit": "Basic Psychology",
    "part": "A",
    "difficulty": "hard",
    "qType": "multi_statement",
    "question": "Assess the accuracy of the following neurophysiological statements regarding neuronal firing:\nI. The resting membrane potential (~ -70 mV) is sustained partly by pumping 3 Na+ ions out for every 2 K+ ions pumped in.\nII. Reaching threshold (~ -55 mV) triggers voltage-gated Na+ influx causing rapid depolarization.\nIII. A stronger sensory stimulus generates an action potential with a noticeably higher peak voltage (+80 mV instead of +35 mV).\nIV. Myelin enables rapid saltatory conduction as impulses jump between Nodes of Ranvier.\nWhich statements are CORRECT?",
    "options": {
      "a": "I, II, and IV only",
      "b": "I, II, and III only",
      "c": "I, III, and IV only",
      "d": "II, III, and IV only"
    },
    "answer": "a",
    "explanation": "Statements I, II, and IV accurately describe the Na+/K+ pump stoichiometry, threshold depolarization, and saltatory conduction. Statement III is false because action potentials obey the All-or-None Law: stimulus intensity is coded by firing frequency and number of active neurons, never spike amplitude."
  },
  {
    "id": "bp_017",
    "topic": "biological_bases",
    "unit": "Basic Psychology",
    "part": "A",
    "difficulty": "hard",
    "qType": "vignette",
    "question": "Milliseconds after firing an action potential, a neuron's membrane hyperpolarizes below -70 mV due to prolonged K+ efflux, requiring an unusually intense depolarizing current to trigger a second spike. Which phase of neuronal excitability is observed?",
    "options": {
      "a": "Relative refractory period",
      "b": "Saltatory threshold shift",
      "c": "Absolute refractory period",
      "d": "Excitatory postsynaptic summation"
    },
    "answer": "a",
    "explanation": "During the relative refractory period (hyperpolarization), voltage-gated Na+ channels have recovered from inactivation, so a suprathreshold stimulus can elicit a new spike. During the earlier absolute refractory period, Na+ channels remain inactivated and no stimulus strength can initiate firing."
  },
  {
    "id": "bp_018",
    "topic": "biological_bases",
    "unit": "Basic Psychology",
    "part": "A",
    "difficulty": "moderate",
    "qType": "vignette",
    "question": "A patient with Major Depressive Disorder begins fluoxetine (an SSRI), which blocks presynaptic serotonin reuptake transporters, whereas another patient with acute psychosis receives haloperidol, which binds and blocks postsynaptic D2 receptors. Pharmacologically, fluoxetine and haloperidol act respectively as:",
    "options": {
      "a": "Cholinergic agonist and GABAergic antagonist",
      "b": "Indirect agonist and receptor antagonist",
      "c": "Receptor antagonist and indirect agonist",
      "d": "Direct antagonist and enzymatic agonist"
    },
    "answer": "b",
    "explanation": "Fluoxetine acts as an indirect serotonin agonist by blocking SERT reuptake and prolonging synaptic 5-HT signaling. Haloperidol acts as a dopamine D2 receptor antagonist by occupying postsynaptic receptors without activating them, dampening mesolimbic transmission."
  },
  {
    "id": "bp_019",
    "topic": "biological_bases",
    "unit": "Basic Psychology",
    "part": "A",
    "difficulty": "moderate",
    "qType": "matching",
    "question": "Match each neurotransmitter disturbance (List I) with its primary clinical manifestation (List II):\nList I: (P) Acetylcholine degeneration in basal forebrain  (Q) Dopamine loss in substantia nigra  (R) Mesolimbic dopamine hyperactivity  (S) Reduced CNS GABAergic inhibition\nList II: (1) Positive psychotic symptoms  (2) Generalized anxiety and seizures  (3) Alzheimer's memory decline  (4) Parkinsonian motor tremors",
    "options": {
      "a": "P-4, Q-3, R-2, S-1",
      "b": "P-3, Q-4, R-1, S-2",
      "c": "P-2, Q-4, R-1, S-3",
      "d": "P-3, Q-1, R-4, S-2"
    },
    "answer": "b",
    "explanation": "ACh depletion impairs hippocampal memory in Alzheimer's; nigrostriatal dopamine loss causes Parkinson's motor rigidity/tremors; mesolimbic dopamine excess drives hallucinations/delusions; and low GABA reduces neural inhibition, precipitating anxiety and seizures."
  },
  {
    "id": "bp_020",
    "topic": "biological_bases",
    "unit": "Basic Psychology",
    "part": "A",
    "difficulty": "hard",
    "qType": "vignette",
    "question": "In Roger Sperry's split-brain paradigm, a patient with a severed corpus callosum stares at a central dot while the image of a 'key' is flashed briefly to her left visual field and a 'spoon' to her right visual field. When asked aloud what she saw, and then asked to reach behind a screen with her left hand to select the object, she will:",
    "options": {
      "a": "Verbally report 'spoon' and pick up the key with her left hand",
      "b": "Verbally report 'key' and pick up the key with her left hand",
      "c": "Verbally report 'spoon' and pick up the spoon with her left hand",
      "d": "Verbally report 'key' and pick up the spoon with her left hand"
    },
    "answer": "a",
    "explanation": "Visual fields cross contralaterally: the right visual field ('spoon') reaches the speech-dominant left hemisphere, so she verbally says 'spoon.' The left visual field ('key') reaches the nonverbal right hemisphere, which controls the left hand—allowing her left hand to select the key without verbal awareness."
  },
  {
    "id": "bp_021",
    "topic": "biological_bases",
    "unit": "Basic Psychology",
    "part": "A",
    "difficulty": "moderate",
    "qType": "vignette",
    "question": "Following a left-hemisphere ischemic stroke, a 58-year-old executive speaks effortlessly in grammatically rhythmic sentences filled with fabricated words ('word salad') and fails to follow simple two-step spoken instructions. Which brain region is most likely damaged?",
    "options": {
      "a": "Cerebellar vermis in the hindbrain",
      "b": "Broca's area in the left frontal lobe",
      "c": "Primary somatosensory strip in the parietal lobe",
      "d": "Wernicke's area in the left temporal lobe"
    },
    "answer": "d",
    "explanation": "Wernicke's aphasia (left posterior temporal lesion) impairs language comprehension while preserving fluent, rapid—but semantically empty—speech output. Broca's aphasia (frontal lobe) produces halting, effortful, telegraphic speech with largely preserved comprehension."
  },
  {
    "id": "bp_022",
    "topic": "biological_bases",
    "unit": "Basic Psychology",
    "part": "A",
    "difficulty": "hard",
    "qType": "assertion_reason",
    "question": "Assertion (A): Sensory impulses for vision, audition, and touch pass through the thalamus before reaching their primary cortical projection areas.\nReason (R): Olfactory signals bypass the thalamus entirely and project directly to the olfactory bulb and limbic structures.\nChoose the correct option:",
    "options": {
      "a": "Both A and R are true, and R correctly explains A",
      "b": "Both A and R are true, but R fails to explain A",
      "c": "A is true as stated, whereas R is factually false",
      "d": "A is factually false, whereas R is true as stated"
    },
    "answer": "b",
    "explanation": "Both A and R are factually true: the thalamus acts as the relay hub for visual (LGN), auditory (MGN), and somatosensory (VPL/VPM) pathways, while olfaction bypasses the thalamus to reach the olfactory bulb and piriform/limbic cortex. However, R states an anatomical exception rather than explaining why other senses relay through the thalamus."
  },
  {
    "id": "bp_023",
    "topic": "biological_bases",
    "unit": "Basic Psychology",
    "part": "A",
    "difficulty": "moderate",
    "qType": "vignette",
    "question": "Six months after a focal stroke impairs right-hand motor control, intensive constraint-induced physical therapy enables neighboring undamaged cortical regions in the motor strip to take over thumb and finger coordination. This functional recovery illustrates:",
    "options": {
      "a": "Hemispheric lateralization",
      "b": "Antagonistic inhibition",
      "c": "Saltatory repolarization",
      "d": "Functional neuroplasticity"
    },
    "answer": "d",
    "explanation": "Neuroplasticity is the brain's capacity to reorganize synaptic connections and recruit adjacent or homologous cortical territories following experience or focal injury. Lateralization refers to baseline specialization across hemispheres, while saltatory conduction refers to myelinated axonal transmission."
  },
  {
    "id": "bp_024",
    "topic": "consciousness_sleep",
    "unit": "Basic Psychology",
    "part": "A",
    "difficulty": "moderate",
    "qType": "vignette",
    "question": "Software engineers working late under high-intensity blue-enriched LED monitors struggle with delayed sleep onset despite exhaustion. Which neuroendocrine mechanism directly explains this circadian phase delay?",
    "options": {
      "a": "Retinal signals activate the SCN to suppress pineal melatonin secretion",
      "b": "Adrenal medulla surges inhibit hippocampal sleep spindle generation",
      "c": "Thalamic relay nuclei block alpha waves from reaching the occipital cortex",
      "d": "Medullary centers elevate GABA levels to mimic REM muscle atonia"
    },
    "answer": "a",
    "explanation": "Light-sensitive retinal ganglion cells project directly to the hypothalamic suprachiasmatic nucleus (SCN), which signals the pineal gland to inhibit melatonin release during light exposure. Darkness is required to stimulate melatonin secretion and facilitate sleep onset."
  },
  {
    "id": "bp_025",
    "topic": "consciousness_sleep",
    "unit": "Basic Psychology",
    "part": "A",
    "difficulty": "moderate",
    "qType": "matching",
    "question": "Match each EEG waveform (List I) with its primary behavioral state and approximate frequency (List II):\nList I: (P) Beta waves  (Q) Alpha waves  (R) Theta waves  (S) Delta waves\nList II: (1) Deep slow-wave NREM-3 sleep (<3 Hz)  (2) Alert waking concentration (13–30 Hz)  (3) Relaxed wakefulness with closed eyes (8–12 Hz)  (4) Light NREM-1/2 sleep transition (4–7 Hz)",
    "options": {
      "a": "P-3, Q-2, R-1, S-4",
      "b": "P-1, Q-3, R-4, S-2",
      "c": "P-2, Q-4, R-3, S-1",
      "d": "P-2, Q-3, R-4, S-1"
    },
    "answer": "d",
    "explanation": "As wakefulness deepens into slow-wave sleep, EEG frequency decreases while amplitude rises: Beta (13–30 Hz, alert focus), Alpha (8–12 Hz, relaxed eyes-closed), Theta (4–7 Hz, NREM 1–2), and Delta (<3 Hz, high-amplitude NREM Stage 3 deep sleep)."
  },
  {
    "id": "bp_026",
    "topic": "consciousness_sleep",
    "unit": "Basic Psychology",
    "part": "A",
    "difficulty": "moderate",
    "qType": "concept",
    "question": "During a polysomnography recording, brief high-frequency bursts alongside sudden high-amplitude biphasic waveforms appear over a theta background. These two hallmark features—implicated in memory consolidation and sensory gating—define:",
    "options": {
      "a": "High-voltage synchronized delta bursts in NREM Stage 3",
      "b": "Sawtooth waves and ponto-geniculo-occipital spikes in REM",
      "c": "Sleep spindles and K-complexes in NREM Stage 2",
      "d": "Desynchronized beta bursts and alpha blocking in NREM Stage 1"
    },
    "answer": "c",
    "explanation": "NREM Stage 2 sleep is characterized by theta waves interrupted by sleep spindles (rapid bursts linked to memory consolidation) and K-complexes (high-amplitude waveforms triggered spontaneously or by environmental noise). Delta waves dominate NREM 3, while REM displays wake-like desynchronized waves."
  },
  {
    "id": "bp_027",
    "topic": "consciousness_sleep",
    "unit": "Basic Psychology",
    "part": "A",
    "difficulty": "hard",
    "qType": "vignette",
    "question": "Two hours after falling asleep, a 7-year-old boy sits bolt upright screaming with racing heart rate and profuse sweating, cannot be consoled, and has zero memory of the event the next morning. This episode differs from a typical nightmare because it occurs during:",
    "options": {
      "a": "Paradoxical REM sleep with skeletal muscle atonia",
      "b": "Late-morning REM rebound following sleep restriction",
      "c": "Deep NREM Stage 3 slow-wave sleep early in the night",
      "d": "NREM Stage 1 hypnagogic transition with alpha intrusion"
    },
    "answer": "c",
    "explanation": "Sleep terrors (night terrors) and sleepwalking are NREM parasomnias arising from partial arousal out of deep Delta (NREM Stage 3) sleep in the first third of the night, leaving minimal dream recall. Nightmares occur during late-night REM sleep and are vividly recalled upon waking."
  },
  {
    "id": "bp_028",
    "topic": "consciousness_sleep",
    "unit": "Basic Psychology",
    "part": "A",
    "difficulty": "hard",
    "qType": "assertion_reason",
    "question": "Assertion (A): REM sleep is frequently termed 'paradoxical sleep' in clinical neuropsychology.\nReason (R): During REM sleep, cortical EEG activity resembles active wakefulness while voluntary skeletal muscles experience profound inhibition (atonia).\nChoose the correct option:",
    "options": {
      "a": "Both A and R are true, and R correctly explains A",
      "b": "Both A and R are true, but R fails to explain A",
      "c": "A is true as stated, whereas R is factually false",
      "d": "A is factually false, whereas R is true as stated"
    },
    "answer": "a",
    "explanation": "Both A and R are true, and R directly explains the paradox in A: the cortex is highly active and dreaming (wake-like desynchronized EEG), yet brainstem inhibition paralyzes major skeletal muscles (leaving only respiration, circulation, and ocular muscles active)."
  },
  {
    "id": "bp_029",
    "topic": "consciousness_sleep",
    "unit": "Basic Psychology",
    "part": "A",
    "difficulty": "moderate",
    "qType": "vignette",
    "question": "A 24-year-old analyst experiences irresistible daytime sleep attacks and suddenly loses knee and jaw muscle tone for 20 seconds whenever she laughs hard at a joke, collapsing while remaining conscious. Which sleep disorder and neural deficit match this presentation?",
    "options": {
      "a": "REM sleep behavior disorder linked to absence of atonia",
      "b": "Obstructive sleep apnea linked to pharyngeal collapse",
      "c": "Narcolepsy with cataplexy linked to hypocretin/orexin loss",
      "d": "Circadian rhythm disorder linked to excess pineal melatonin"
    },
    "answer": "c",
    "explanation": "Sudden daytime sleep attacks paired with emotion-triggered loss of skeletal muscle tone (cataplexy) characterize narcolepsy, caused by degeneration of hypothalamic hypocretin (orexin) neurons. REM behavior disorder involves acting out dreams due to failed muscle atonia, the exact opposite of cataplexy."
  },
  {
    "id": "bp_030",
    "topic": "sensation_perception",
    "unit": "Basic Psychology",
    "part": "A",
    "difficulty": "hard",
    "qType": "calculation",
    "question": "In a psychophysics study on weight discrimination, participants barely detect a 15-gram increase on a 250-gram standard reference weight 50% of the time. According to Weber's Law, what total new weight (in grams) is required for participants to detect a difference above a 600-gram reference weight?",
    "options": {
      "a": "636 grams",
      "b": "615 grams",
      "c": "645 grams",
      "d": "625 grams"
    },
    "answer": "a",
    "explanation": "Weber's constant k = ΔI / I = 15 / 250 = 0.06. For a 600g standard weight, ΔI = 0.06 × 600 = 36 grams, making the total perceived weight 600 + 36 = 636 grams. Using 615 grams mistakenly keeps the absolute increment constant (15g) instead of maintaining the constant ratio."
  },
  {
    "id": "bp_031",
    "topic": "sensation_perception",
    "unit": "Basic Psychology",
    "part": "A",
    "difficulty": "moderate",
    "qType": "concept",
    "question": "Which psychophysical formulation states that subjective psychological sensation grows proportionally to the logarithm of physical stimulus intensity (S = k log I)?",
    "options": {
      "a": "Weber's Law",
      "b": "Fechner's Law",
      "c": "Signal Detection Theory",
      "d": "Gate Control Theory"
    },
    "answer": "b",
    "explanation": "Gustav Fechner integrated Weber's fractions to formulate Fechner's Law (S = k log I), showing that doubling physical stimulus intensity produces equal additive steps in sensation. Weber's Law specifies ΔI/I = k, whereas Signal Detection Theory models sensitivity (d') and response bias (β)."
  },
  {
    "id": "bp_032",
    "topic": "sensation_perception",
    "unit": "Basic Psychology",
    "part": "A",
    "difficulty": "hard",
    "qType": "vignette",
    "question": "A hospital radiologist terrified of missing malignant lung nodules adopts an ultra-liberal decision criterion (low β) when screening blurry scans, flagging faint shadows even on healthy chests. Under Signal Detection Theory, this strategic shift will sharply increase both:",
    "options": {
      "a": "Hits and Correct Rejections",
      "b": "False Alarms and Misses",
      "c": "Hits and False Alarms",
      "d": "Misses and Correct Rejections"
    },
    "answer": "c",
    "explanation": "Lowering decision criterion β (bias toward saying 'signal present') increases sensitivity to weak signs (raising Hits) at the cost of flagging noise as pathology (raising False Alarms), while lowering both Misses and Correct Rejections without necessarily altering sensory sensitivity d'."
  },
  {
    "id": "bp_033",
    "topic": "sensation_perception",
    "unit": "Basic Psychology",
    "part": "A",
    "difficulty": "hard",
    "qType": "vignette",
    "question": "During a noisy networking mixer, an HR specialist focuses intently on one candidate's pitch while ignoring surrounding chatter, yet instantly notices when someone behind her whispers her name. Which selective attention model best accounts for this 'Cocktail Party' breakthrough without discarding early filtering?",
    "options": {
      "a": "Treisman's Attenuation Theory",
      "b": "Zajonc's Drive Arousal Theory",
      "c": "Deutsch & Deutsch Late Selection",
      "d": "Broadbent's Early Filter Theory"
    },
    "answer": "a",
    "explanation": "Anne Treisman proposed that an attenuator turns down—rather than completely blocks—unattended channels, allowing personally salient stimuli with low activation thresholds (like one's own name) to break through. Broadbent's strict early filter predicts total blockage of unattended semantic content."
  },
  {
    "id": "bp_034",
    "topic": "sensation_perception",
    "unit": "Basic Psychology",
    "part": "A",
    "difficulty": "hard",
    "qType": "multi_statement",
    "question": "Consider the following statements regarding retinal photoreceptors and light/dark adaptation:\nI. Rod photoreceptors contain rhodopsin (visual purple) and mediate low-light scotopic vision.\nII. Cone photoreceptors contain iodopsin and are densely packed in the fovea for color and fine acuity.\nIII. Entering a bright sunlit street from a dark theater causes rapid bleaching of rhodopsin (light adaptation).\nIV. Cones regenerate slowly over 30–40 minutes during dark adaptation, whereas rods recover sensitivity within 5–7 minutes.\nWhich statements are CORRECT?",
    "options": {
      "a": "I, II, and IV only",
      "b": "I, III, and IV only",
      "c": "II, III, and IV only",
      "d": "I, II, and III only"
    },
    "answer": "d",
    "explanation": "Rods (rhodopsin, scotopic) and cones (iodopsin, foveal photopic) match Statements I–III cleanly per NCERT Class 11. Statement IV reverses the adaptation curve: cones adapt rapidly within 5–8 minutes, whereas rods require 25–30+ minutes to regenerate rhodopsin fully in darkness."
  },
  {
    "id": "bp_035",
    "topic": "sensation_perception",
    "unit": "Basic Psychology",
    "part": "A",
    "difficulty": "moderate",
    "qType": "vignette",
    "question": "Inside the fluid-filled cochlea, pressure ripples displace the basilar membrane and bend specialized stereocilia arranged on top of it, transducing mechanical vibration into auditory nerve impulses. Which specific structure houses these mechanoreceptor hair cells?",
    "options": {
      "a": "Eustachian vestibule",
      "b": "Organ of Corti",
      "c": "Tympanic ossicles",
      "d": "Semicircular canals"
    },
    "answer": "b",
    "explanation": "The Organ of Corti sits along the basilar membrane inside the cochlea and contains fine sensory hair cells that serve as the primary transducer for hearing. Ossicles amplify middle-ear mechanical vibrations, while semicircular canals mediate vestibular balance rather than audition."
  },
  {
    "id": "bp_036",
    "topic": "sensation_perception",
    "unit": "Basic Psychology",
    "part": "A",
    "difficulty": "hard",
    "qType": "assertion_reason",
    "question": "Assertion (A): Staring intently at a bright yellow square for 45 seconds and shifting gaze to a white wall produces a distinct blue negative afterimage.\nReason (R): Young-Helmholtz Trichromatic theory explains negative afterimages via fatigue of yellow-sensitive cones at the retinal receptor level.\nChoose the correct option:",
    "options": {
      "a": "Both A and R are true, and R correctly explains A",
      "b": "Both A and R are true, but R fails to explain A",
      "c": "A is true as stated, whereas R is factually false",
      "d": "A is factually false, whereas R is true as stated"
    },
    "answer": "c",
    "explanation": "Assertion (A) is true because yellow fatigues the yellow-blue opponent channel, creating rebound blue excitation on a neutral background. Reason (R) is false because negative afterimages are explained by Hering's Opponent-Process theory (Blue-Yellow, Red-Green, Black-White) in ganglion/LGN cells, not Trichromatic theory (which uses R/G/B cones)."
  },
  {
    "id": "bp_037",
    "topic": "sensation_perception",
    "unit": "Basic Psychology",
    "part": "A",
    "difficulty": "moderate",
    "qType": "vignette",
    "question": "Cross-cultural studies comparing dense rainforest dwellers with urban citizens found that rural villagers accustomed to circular huts were far less susceptible to the Müller-Lyer arrowhead illusion than urban dwellers living among right-angled corners. This finding best supports the:",
    "options": {
      "a": "Innate binocular retinal disparity hypothesis",
      "b": "Direct bottom-up sensory transduction hypothesis",
      "c": "Autokinetic vestibular drift hypothesis",
      "d": "Carpentered-world hypothesis of learned depth cues"
    },
    "answer": "d",
    "explanation": "Segall, Campbell, and Herskovits's carpentered-world hypothesis demonstrates that top-down perceptual habits shaped by rectilinear urban architecture cause misapplied size-constancy scaling on the Müller-Lyer illusion. Binocular disparity and bottom-up transduction cannot explain cultural variation in 2D illusions."
  },
  {
    "id": "bp_038",
    "topic": "learning_theories",
    "unit": "Basic Psychology",
    "part": "A",
    "difficulty": "moderate",
    "qType": "concept",
    "question": "Which temporal arrangement in Pavlovian classical conditioning generally produces the fastest and strongest acquisition of a Conditioned Response?",
    "options": {
      "a": "Simultaneous conditioning (CS and UCS begin at the exact same instant)",
      "b": "Trace conditioning (CS ends well before UCS onset)",
      "c": "Short-delay conditioning (CS begins slightly before and overlaps UCS)",
      "d": "Backward conditioning (UCS precedes the CS)"
    },
    "answer": "c",
    "explanation": "Short-delay conditioning yields the strongest acquisition because the CS reliably predicts the imminent arrival of the UCS (around 0.5 seconds later) and remains active during UCS onset. Simultaneous and backward arrangements weaken predictive contingency."
  },
  {
    "id": "bp_039",
    "topic": "learning_theories",
    "unit": "Basic Psychology",
    "part": "A",
    "difficulty": "hard",
    "qType": "assertion_reason",
    "question": "Assertion (A): Pavlovian extinction permanently erases the original Conditioned Stimulus–Unconditioned Stimulus memory trace from neural circuits.\nReason (R): Spontaneous recovery and context renewal demonstrate that extinguished conditioned responses can re-emerge without any new CS–UCS pairings.\nChoose the correct option:",
    "options": {
      "a": "Both A and R are true, and R correctly explains A",
      "b": "Both A and R are true, but R fails to explain A",
      "c": "A is true as stated, whereas R is factually false",
      "d": "A is factually false, whereas R is true as stated"
    },
    "answer": "d",
    "explanation": "Assertion (A) is false: extinction does not erase the original CS–UCS trace; instead, it creates new context-dependent inhibitory learning that suppresses the CR. Reason (R) is true and provides the classic empirical evidence (spontaneous recovery and renewal) proving the original memory trace remains intact."
  },
  {
    "id": "bp_040",
    "topic": "learning_theories",
    "unit": "Basic Psychology",
    "part": "A",
    "difficulty": "moderate",
    "qType": "vignette",
    "question": "After eating spiced prawns at lunch and developing food poisoning five hours later, a consultant feels nauseous merely smelling prawns weeks later, yet experiences zero aversion toward the restaurant's music or tablecloth. John Garcia's research attributes this selective, single-trial learning across a long delay to:",
    "options": {
      "a": "Higher-order operant discriminative stimulus control",
      "b": "Biological preparedness in conditioned taste aversion",
      "c": "Latent cognitive map restructuring",
      "d": "Fixed-interval temporal generalization gradient"
    },
    "answer": "b",
    "explanation": "Garcia and Koelling showed organisms are evolutionarily predisposed to associate novel tastes/smells (CS)—even across multi-hour delays—with internal gastrointestinal illness (UCS), violating strict equipotentiality and contiguity rules of classical behaviorism."
  },
  {
    "id": "bp_041",
    "topic": "learning_theories",
    "unit": "Basic Psychology",
    "part": "A",
    "difficulty": "hard",
    "qType": "vignette",
    "question": "To curb unauthorized breaks, an operations manager deducts ₹500 from an associate's weekly attendance bonus each time the associate logs out late without permission, causing late logouts to drop sharply. Meanwhile, the manager waives mandatory Saturday audit reports for associates who hit weekly accuracy targets, causing target attainment to soar. These two contingencies represent respectively:",
    "options": {
      "a": "Response cost (negative punishment) and negative reinforcement",
      "b": "Extinction and variable-interval reinforcement",
      "c": "Positive punishment and negative punishment",
      "d": "Negative reinforcement and positive punishment"
    },
    "answer": "a",
    "explanation": "Deducting a valued bonus (removing a positive stimulus) to DECREASE late logouts is response cost / negative punishment. Waiving an aversive task (Saturday audit) contingent on hitting targets to INCREASE accuracy is negative reinforcement—highlighting why negative reinforcement is not punishment."
  },
  {
    "id": "bp_042",
    "topic": "learning_theories",
    "unit": "Basic Psychology",
    "part": "A",
    "difficulty": "moderate",
    "qType": "vignette",
    "question": "A parent stops giving sweets whenever her child screams in grocery stores. During the first three shopping trips under this new rule, the child screams twice as loudly and throws items off shelves before finally stopping the tantrums by week three. Behavior analysts identify this temporary escalation as:",
    "options": {
      "a": "Stimulus generalization",
      "b": "Spontaneous recovery",
      "c": "Positive punishment",
      "d": "An extinction burst"
    },
    "answer": "d",
    "explanation": "When a previously reinforced behavior suddenly receives zero reinforcement (extinction), its frequency, intensity, or variability temporarily spikes—an extinction burst—before declining. Spontaneous recovery happens only after extinction is complete and a rest period passes."
  },
  {
    "id": "bp_043",
    "topic": "learning_theories",
    "unit": "Basic Psychology",
    "part": "A",
    "difficulty": "moderate",
    "qType": "matching",
    "question": "Match each operant reinforcement schedule (List I) with its characteristic behavioral signature (List II):\nList I: (P) Fixed Ratio  (Q) Variable Ratio  (R) Fixed Interval  (S) Variable Interval\nList II: (1) Scalloped acceleration peaking right before deadline  (2) Highest response rate and maximum extinction resistance  (3) Steady moderate responding without abrupt pauses  (4) Rapid burst followed by post-reinforcement pause",
    "options": {
      "a": "P-4, Q-1, R-2, S-3",
      "b": "P-2, Q-4, R-3, S-1",
      "c": "P-3, Q-2, R-1, S-4",
      "d": "P-4, Q-2, R-1, S-3"
    },
    "answer": "d",
    "explanation": "Fixed Ratio shows high speed with brief post-reinforcement pauses; Variable Ratio creates the highest steady rate and resistance to extinction; Fixed Interval yields a scalloped curve (like cramming before scheduled exams); Variable Interval sustains steady moderate responding (like pop quizzes)."
  },
  {
    "id": "bp_044",
    "topic": "learning_theories",
    "unit": "Basic Psychology",
    "part": "A",
    "difficulty": "moderate",
    "qType": "vignette",
    "question": "Edward Tolman allowed Group B rats to wander a maze unrewarded for 10 days; on Day 11, food was placed in the goal box and Group B immediately outperformed continuously rewarded Group A rats. This classic finding proved that:",
    "options": {
      "a": "Food deprivation suppresses exploratory motor activity in complex mazes",
      "b": "Cognitive learning occurs without immediate reinforcement or overt performance",
      "c": "Fixed-ratio reinforcement schedules are inferior to continuous reinforcement",
      "d": "Classical taste associations override spatial maze cues during acquisition"
    },
    "answer": "b",
    "explanation": "Tolman's latent learning experiment showed unreinforced rats built internal cognitive maps silently during Days 1–10 and expressed that learning once motivated on Day 11—distinguishing internal learning from observable performance."
  },
  {
    "id": "bp_045",
    "topic": "learning_theories",
    "unit": "Basic Psychology",
    "part": "A",
    "difficulty": "moderate",
    "qType": "vignette",
    "question": "Sales trainees watch a senior director handle a hostile client calmly and earn a major renewal contract. Weeks later, a trainee recalls the director's exact framing and has the verbal fluency to enact it, yet stays silent because management recently criticized assertive negotiation. In Bandura's observational learning model, which process failed?",
    "options": {
      "a": "Motor reproduction",
      "b": "Retention",
      "c": "Motivation",
      "d": "Attention"
    },
    "answer": "c",
    "explanation": "The trainee attended to the model, retained the script, and possessed the motor/verbal capability to reproduce it, but lacked vicarious motivation due to perceived organizational punishment—blocking behavioral performance."
  },
  {
    "id": "bp_046",
    "topic": "learning_theories",
    "unit": "Basic Psychology",
    "part": "A",
    "difficulty": "moderate",
    "qType": "vignette",
    "question": "After months of unpredictable, arbitrary layoffs unaffected by employee metrics, remaining staff stop applying for internal promotions or proposing process fixes even after transparent merit rules are restored. Martin Seligman's paradigm labels this generalized passivity as:",
    "options": {
      "a": "Response generalization",
      "b": "Learned helplessness",
      "c": "Proactive interference",
      "d": "Extinction-induced aggression"
    },
    "answer": "b",
    "explanation": "Seligman showed that repeated exposure to inescapable, uncontrollable stressors creates a cognitive expectation of non-contingency (learned helplessness), impairing future adaptive initiative even when control becomes objectively available."
  },
  {
    "id": "bp_047",
    "topic": "memory_forgetting",
    "unit": "Basic Psychology",
    "part": "A",
    "difficulty": "hard",
    "qType": "multi_statement",
    "question": "Review the following assertions about sensory and short-term memory stores:\nI. Sperling's partial-report paradigm showed iconic visual memory holds nearly all array items briefly for under one second.\nII. Auditory echoic memory retains acoustic traces slightly longer—typically 3 to 4 seconds—allowing late sentence parsing.\nIII. George Miller estimated STM capacity at 7 ± 2 chunks, whereas Nelson Cowan later revised pure un-chunked focus capacity closer to 4 ± 1 items.\nIV. Maintenance rehearsal alone reliably transfers items permanently into episodic memory better than semantic elaboration.\nWhich statements are CORRECT?",
    "options": {
      "a": "I, II, and IV only",
      "b": "I, II, and III only",
      "c": "I, III, and IV only",
      "d": "II, III, and IV only"
    },
    "answer": "b",
    "explanation": "Statements I, II, and III accurately summarize Sperling's iconic buffer, echoic duration (3–4s), and Miller/Cowan capacity estimates. Statement IV is false because Craik & Lockhart showed elaborative semantic processing produces far stronger LTM encoding than passive rote maintenance rehearsal."
  },
  {
    "id": "bp_048",
    "topic": "memory_forgetting",
    "unit": "Basic Psychology",
    "part": "A",
    "difficulty": "hard",
    "qType": "vignette",
    "question": "In a dual-task experiment, participants mentally rotate complex 3D geometric figures while simultaneously tapping a spatial grid pattern, causing severe error spikes, yet repeating 'the-the-the' aloud leaves rotation accuracy unscathed. In Baddeley's Working Memory model, this selective disruption occurs because both concurrent tasks compete for the:",
    "options": {
      "a": "Phonological Loop",
      "b": "Echoic Sensory Register",
      "c": "Episodic Buffer",
      "d": "Visuospatial Sketchpad"
    },
    "answer": "d",
    "explanation": "Mental rotation and spatial grid tapping both overload the Visuospatial Sketchpad, whereas articulatory suppression ('the-the-the') consumes the Phonological Loop, leaving visuospatial processing unharmed—classic double dissociation evidence for Baddeley's specialized slave subsystems."
  },
  {
    "id": "bp_049",
    "topic": "memory_forgetting",
    "unit": "Basic Psychology",
    "part": "A",
    "difficulty": "moderate",
    "qType": "vignette",
    "question": "Participants study a word list under three orienting tasks: Group 1 counts uppercase letters, Group 2 generates rhymes, and Group 3 evaluates whether each adjective describes their own leadership style. On an unexpected recall test, Group 3 scores highest because of:",
    "options": {
      "a": "Implicit procedural priming of motor schemas",
      "b": "Deep semantic and self-referential elaboration",
      "c": "Shallow structural and orthographic encoding",
      "d": "Phonemic acoustic loop maintenance rehearsal"
    },
    "answer": "b",
    "explanation": "Craik & Lockhart's Levels of Processing framework demonstrates that semantic meaning (and especially the self-reference effect) creates rich, interconnected retrieval traces, outperforming shallow structural (uppercase) or intermediate phonemic (rhyming) encoding."
  },
  {
    "id": "bp_050",
    "topic": "memory_forgetting",
    "unit": "Basic Psychology",
    "part": "A",
    "difficulty": "hard",
    "qType": "vignette",
    "question": "Following bilateral medial temporal lobe and hippocampal resection for severe epilepsy, Patient H.M. could not remember researchers he had met ten minutes earlier, yet improved steadily over three days on a complex mirror-tracing star task while insisting he had never seen it before. This neurological dissociation demonstrates that:",
    "options": {
      "a": "Explicit declarative consolidation requires the hippocampus, while procedural motor learning relies on basal ganglia and cerebellum",
      "b": "Retrograde amnesia prevents mirror tracing while anterograde consolidation preserves newly learned episodic facts",
      "c": "Short-term working memory is abolished after hippocampal lesions while episodic autobiography remains completely intact",
      "d": "Procedural memory requires hippocampal consolidation, while semantic vocabulary relies strictly on the prefrontal cortex"
    },
    "answer": "a",
    "explanation": "Patient H.M. lost the capacity to consolidate new explicit (episodic/semantic) LTM (anterograde amnesia) because his hippocampi were removed, yet his intact basal ganglia and cerebellum supported unconscious implicit procedural learning across sessions."
  },
  {
    "id": "bp_051",
    "topic": "memory_forgetting",
    "unit": "Basic Psychology",
    "part": "A",
    "difficulty": "moderate",
    "qType": "vignette",
    "question": "An HR analyst masters a new HRIS payroll interface in May; however, when auditing a legacy file in June, she keeps typing the new May keyboard shortcuts and cannot recall the old system commands she used effortlessly for three years. Which forgetting mechanism is occurring?",
    "options": {
      "a": "Retroactive interference",
      "b": "Retrograde amnesia",
      "c": "Proactive interference",
      "d": "Context-dependent decay"
    },
    "answer": "a",
    "explanation": "Retroactive interference happens when NEW learning (May HRIS commands) disrupts retrieval of OLDER memories (the legacy commands). Proactive interference is the reverse (old habits disrupting retrieval of new commands)."
  },
  {
    "id": "bp_052",
    "topic": "memory_forgetting",
    "unit": "Basic Psychology",
    "part": "A",
    "difficulty": "moderate",
    "qType": "vignette",
    "question": "After a bicycle collision without protective gear, a patient vividly recalls yesterday's dinner and childhood memories, yet cannot form any lasting memories of hospital visitors or conversations occurring since the crash. Clinically, this patient suffers from:",
    "options": {
      "a": "Retrograde amnesia",
      "b": "Proactive interference",
      "c": "Anterograde amnesia",
      "d": "Dissociative fugue"
    },
    "answer": "c",
    "explanation": "Anterograde amnesia is the inability to consolidate new long-term memories AFTER brain trauma, while pre-trauma memories remain accessible. Retrograde amnesia is the loss of memories acquired BEFORE the trauma."
  },
  {
    "id": "bp_053",
    "topic": "memory_forgetting",
    "unit": "Basic Psychology",
    "part": "A",
    "difficulty": "hard",
    "qType": "vignette",
    "question": "In a free-recall experiment, participants hear 20 unrelated nouns and immediately count backward by threes aloud for 30 seconds before recalling as many words as possible. Compared to immediate recall, the serial position curve after this arithmetic delay will show:",
    "options": {
      "a": "Elimination of the recency effect while preserving the primacy effect",
      "b": "Elimination of the primacy effect while preserving the recency effect",
      "c": "Uniform collapse of both primacy and recency components",
      "d": "Enhancement of middle-list items while suppressing initial items"
    },
    "answer": "a",
    "explanation": "The recency effect occurs because end-of-list items still sit in short-term working memory; 30 seconds of counting backward displaces them and erases recency. Early-list items (primacy) have already transferred to LTM via rehearsal and remain intact."
  },
  {
    "id": "bp_054",
    "topic": "memory_forgetting",
    "unit": "Basic Psychology",
    "part": "A",
    "difficulty": "hard",
    "qType": "assertion_reason",
    "question": "Assertion (A): Replacing the verb 'hit' with 'smashed' when questioning eyewitnesses about a filmed traffic collision reliably increases false reports of seeing broken glass.\nReason (R): According to Tulving's Encoding Specificity Principle, memory recall improves when environmental retrieval cues match the original encoding context.\nChoose the correct option:",
    "options": {
      "a": "Both A and R are true, and R correctly explains A",
      "b": "Both A and R are true, but R fails to explain A",
      "c": "A is true as stated, whereas R is factually false",
      "d": "A is factually false, whereas R is true as stated"
    },
    "answer": "b",
    "explanation": "Both A (Loftus & Palmer's misinformation effect) and R (Tulving's encoding specificity principle) are true statements. However, R explains context-dependent retrieval facilitation rather than why post-event misleading verbs reconstruct and distort eyewitness memory in A."
  },
  {
    "id": "bp_055",
    "topic": "cognition_intelligence",
    "unit": "Basic Psychology",
    "part": "A",
    "difficulty": "hard",
    "qType": "vignette",
    "question": "In a firm of 900 software engineers and 100 HR generalists, a randomly selected employee enjoys poetry, reads philosophy, and listens to classical sitar. Most students judge the employee more likely to be an HR generalist than an engineer. Which dual reasoning flaw drives this judgment?",
    "options": {
      "a": "Availability heuristic and functional fixedness",
      "b": "Confirmation bias and hindsight illusion",
      "c": "Representativeness heuristic and base-rate neglect",
      "d": "Anchoring bias and mental set persistence"
    },
    "answer": "c",
    "explanation": "Kahneman & Tversky showed people rely on the representativeness heuristic (matching personality stereotypes to a prototype) while ignoring overwhelming base-rate probabilities (90% of the firm are engineers, making an engineer far more probable)."
  },
  {
    "id": "bp_056",
    "topic": "cognition_intelligence",
    "unit": "Basic Psychology",
    "part": "A",
    "difficulty": "moderate",
    "qType": "vignette",
    "question": "Before salary negotiations begin, a candidate casually mentions an unrealistic benchmark package from a rival startup. Even though the recruiter dismisses that figure as irrelevant to local pay bands, her final counteroffer still drifts noticeably upward toward it. This distortion illustrates:",
    "options": {
      "a": "Anchoring and insufficient adjustment",
      "b": "Gambler's fallacy",
      "c": "Availability heuristic distortion",
      "d": "Representativeness fallacy"
    },
    "answer": "a",
    "explanation": "Anchoring occurs when an initial arbitrary or extreme reference number anchors subsequent numerical estimates, even when evaluators consciously view the anchor as uninformative. Availability concerns memory retrieval ease, and representativeness concerns prototype matching."
  },
  {
    "id": "bp_057",
    "topic": "cognition_intelligence",
    "unit": "Basic Psychology",
    "part": "A",
    "difficulty": "moderate",
    "qType": "vignette",
    "question": "In Duncker's classic candle problem, participants fail to mount a candle onto a corkboard because they perceive the matchbox solely as a container for tacks rather than as a potential wall shelf. Meanwhile, in Luchins's water-jar problems, participants blindly repeat a complex 3-jar formula on simple 2-jar trials. These two barriers represent respectively:",
    "options": {
      "a": "Conjunction fallacy and algorithm bias",
      "b": "Mental set and divergent framing",
      "c": "Functional fixedness and mental set",
      "d": "Hindsight bias and confirmation bias"
    },
    "answer": "c",
    "explanation": "Functional fixedness blocks seeing an object beyond its customary function (matchbox as holder vs. shelf). Mental set (Einstellung) is persisting with a previously successful problem-solving formula even when a simpler direct solution exists."
  },
  {
    "id": "bp_058",
    "topic": "cognition_intelligence",
    "unit": "Basic Psychology",
    "part": "A",
    "difficulty": "hard",
    "qType": "multi_statement",
    "question": "Consider J.P. Guilford's Structure-of-Intellect (SOI) model (1988 revision) as presented in NCERT:\nI. It classifies intellectual traits across three orthogonal dimensions: Operations, Contents, and Products.\nII. Operations comprise 6 categories including cognition, memory recording, memory retention, divergent production, convergent production, and evaluation.\nIII. Contents comprise 5 categories: visual, auditory, symbolic, semantic, and behavioural.\nIV. Combining 6 Operations × 5 Contents × 5 Products generates exactly 150 distinct intellectual cells.\nWhich statements are CORRECT?",
    "options": {
      "a": "I, II, and IV only",
      "b": "I, II, and III only",
      "c": "II, III, and IV only",
      "d": "I, III, and IV only"
    },
    "answer": "b",
    "explanation": "Statements I, II, and III match Guilford's 1988 SOI taxonomy accurately. Statement IV is false because Products have 6 categories (units, classes, relations, systems, transformations, implications), yielding 6 × 5 × 6 = 180 cells—not 150."
  },
  {
    "id": "bp_059",
    "topic": "cognition_intelligence",
    "unit": "Basic Psychology",
    "part": "A",
    "difficulty": "hard",
    "qType": "vignette",
    "question": "A school psychologist uses the Cognitive Assessment System (CAS) to evaluate a 10-year-old who struggles to recall digits and multiplication tables sequentially in exact serial order, despite easily perceiving holistic visual relationships in block matrices. Under Das, Naglieri, and Kirby's PASS Model, the child shows a specific deficit in:",
    "options": {
      "a": "Executive planning",
      "b": "Simultaneous processing",
      "c": "Successive processing",
      "d": "Arousal–Attention regulation"
    },
    "answer": "c",
    "explanation": "In the PASS Model, Successive processing integrates information serially in a chain-like sequence (digits, alphabets, multiplication tables), whereas Simultaneous processing grasps spatial/holistic relationships at once (e.g., Raven's-like matrices)."
  },
  {
    "id": "bp_060",
    "topic": "cognition_intelligence",
    "unit": "Basic Psychology",
    "part": "A",
    "difficulty": "moderate",
    "qType": "vignette",
    "question": "A 68-year-old senior litigator excels at interpreting complex statutory precedents and nuanced legal vocabulary compared to junior associates, yet struggles more than a 23-year-old paralegal when solving unfamiliar timed spatial-matrix puzzles. Cattell and Horn's theory predicts this divergence because:",
    "options": {
      "a": "Fluid intelligence accumulates with lifelong schooling while crystallized intelligence peaks around age twenty",
      "b": "Crystallized intelligence remains stable or grows across adulthood while fluid intelligence declines after young adulthood",
      "c": "Experiential creativity deteriorates early while spatial-kinesthetic aptitude increases continuously with age",
      "d": "Associative Level-I memory dominates late adulthood while Level-II cognitive competence peaks at retirement"
    },
    "answer": "b",
    "explanation": "Fluid intelligence (Gf)—novel abstract reasoning independent of prior education—peaks in early adulthood and declines gradually with age, whereas Crystallized intelligence (Gc)—accumulated verbal/domain knowledge—continues growing or stabilizes well into late adulthood."
  },
  {
    "id": "bp_061",
    "topic": "cognition_intelligence",
    "unit": "Basic Psychology",
    "part": "A",
    "difficulty": "moderate",
    "qType": "matching",
    "question": "Match each intelligence theorist (List I) with the hallmark construct of their model (List II):\nList I: (P) Charles Spearman  (Q) Louis Thurstone  (R) Robert Sternberg  (S) Howard Gardner\nList II: (1) Componential, Experiential, and Contextual subtheories  (2) Seven independent Primary Mental Abilities  (3) General 'g' factor alongside task-specific 's' factors  (4) Eight modular domain-specific intelligences",
    "options": {
      "a": "P-3, Q-2, R-1, S-4",
      "b": "P-2, Q-3, R-4, S-1",
      "c": "P-3, Q-1, R-2, S-4",
      "d": "P-4, Q-2, R-1, S-3"
    },
    "answer": "a",
    "explanation": "Spearman formulated the two-factor (g + s) theory; Thurstone proposed 7 Primary Mental Abilities; Sternberg proposed Triarchic (Componential/Analytical, Experiential/Creative, Contextual/Practical); and Gardner proposed 8 distinct Multiple Intelligences."
  },
  {
    "id": "bp_062",
    "topic": "cognition_intelligence",
    "unit": "Basic Psychology",
    "part": "A",
    "difficulty": "hard",
    "qType": "calculation",
    "question": "A 10-year-old child obtains a Mental Age of 12.5 years on the classical Stanford-Binet Ratio IQ formula, while an adult obtains a Wechsler Deviation IQ positioned exactly +1.67 standard deviations above the mean (M = 100, SD = 15). Their respective IQ scores are approximately:",
    "options": {
      "a": "125 and 117",
      "b": "80 and 125",
      "c": "120 and 115",
      "d": "125 and 125"
    },
    "answer": "d",
    "explanation": "Ratio IQ = (MA / CA) × 100 = (12.5 / 10) × 100 = 125. Wechsler Deviation IQ = 100 + (1.67 × 15) = 100 + 25.05 ≈ 125. Computing CA/MA instead of MA/CA mistakenly yields 80."
  },
  {
    "id": "bp_063",
    "topic": "cognition_intelligence",
    "unit": "Basic Psychology",
    "part": "A",
    "difficulty": "hard",
    "qType": "multi_statement",
    "question": "Consider psychological testing in India and theories of language:\nI. Bhatia's Battery of Performance Tests is a widely used non-verbal performance battery developed for the Indian context.\nII. S.M. Mohsin's Bihar Test of Intelligence and S. Jalota's Group Test of General Mental Ability are Indian verbal group tests.\nIII. The Sapir-Whorf hypothesis holds that linguistic structures influence or shape speakers' habitual thought.\nIV. B.F. Skinner proposed an innate Language Acquisition Device (LAD) containing Universal Grammar.\nWhich statements are CORRECT?",
    "options": {
      "a": "II, III, and IV only",
      "b": "I, II, and IV only",
      "c": "I, III, and IV only",
      "d": "I, II, and III only"
    },
    "answer": "d",
    "explanation": "NCERT Class 12 Table 1.2 lists Bhatia's Battery under Indian Performance tests and Mohsin's/Jalota's tests under Indian Verbal tests, while Sapir-Whorf states language shapes thought. Statement IV is false because Noam Chomsky—not B.F. Skinner—proposed the innate LAD and Universal Grammar."
  },
  {
    "id": "bp_064",
    "topic": "motivation_emotion",
    "unit": "Basic Psychology",
    "part": "A",
    "difficulty": "hard",
    "qType": "vignette",
    "question": "In Dutton and Aron's Capilano suspension bridge field study, male walkers crossing a swaying high canyon bridge were far more likely to call an attractive female interviewer afterward than walkers on a stable low bridge. Which emotion theory best explains why physical bridge arousal spilled over into romantic attraction?",
    "options": {
      "a": "Schachter-Singer Two-Factor Theory",
      "b": "James-Lange Peripheral Theory",
      "c": "Hull Drive-Reduction Theory",
      "d": "Cannon-Bard Thalamic Theory"
    },
    "answer": "a",
    "explanation": "Schachter-Singer Two-Factor Theory holds that nonspecific physiological arousal (from the high swaying bridge) can be cognitively misattributed to a salient social cue (the attractive interviewer), amplifying perceived romantic attraction. Cannon-Bard separates arousal from subjective emotion via simultaneous thalamic signaling, whereas James-Lange ties specific bodily feedback directly to specific emotions."
  },
  {
    "id": "bp_065",
    "topic": "motivation_emotion",
    "unit": "Basic Psychology",
    "part": "A",
    "difficulty": "hard",
    "qType": "assertion_reason",
    "question": "Assertion (A): In Richard Lazarus's cognitive-mediational theory, cognitive appraisal occurs prior to both physiological arousal and emotional experience.\nReason (R): In Schachter and Singer's two-factor theory, cognitive labeling occurs after nonspecific physiological arousal to identify the emotion.\nChoose the correct option:",
    "options": {
      "a": "Both A and R are true, and R correctly explains A",
      "b": "Both A and R are true, but R fails to explain A",
      "c": "A is true as stated, whereas R is factually false",
      "d": "A is factually false, whereas R is true as stated"
    },
    "answer": "b",
    "explanation": "Both Assertion (A) and Reason (R) accurately contrast the temporal sequence of cognition in Lazarus's model (appraisal first) versus Schachter-Singer's model (arousal first, then contextual label). However, R describes a competing theory rather than explaining the mechanism of Lazarus's cognitive-mediational model."
  },
  {
    "id": "bp_066",
    "topic": "motivation_emotion",
    "unit": "Basic Psychology",
    "part": "A",
    "difficulty": "moderate",
    "qType": "vignette",
    "question": "A competitive sprinter achieves her personal best time under intense stadium crowd adrenaline, whereas a neurosurgeon performing delicate microvascular stitching shows degraded precision at that same physiological arousal level. This contrast directly reflects:",
    "options": {
      "a": "Facial feedback amplification of sympathetic autonomic muscle tension",
      "b": "Maslow's progression from physiological deficit drives to growth self-actualization",
      "c": "Opponent-process emotional rebound following intense sympathetic activation",
      "d": "Yerkes-Dodson Law differentiating simple stamina tasks from complex precision tasks"
    },
    "answer": "d",
    "explanation": "The Yerkes-Dodson inverted-U law states that optimal performance occurs at higher arousal for simple/endurance physical tasks (sprinting), whereas complex, fine-motor cognitive tasks (microsurgery) peak at lower, calmer arousal levels."
  },
  {
    "id": "bp_067",
    "topic": "motivation_emotion",
    "unit": "Basic Psychology",
    "part": "A",
    "difficulty": "moderate",
    "qType": "vignette",
    "question": "Junior illustrators who happily spent weekends sketching creative comics lose enthusiasm and quit drawing during unpaid hours once management introduces mandatory per-sketch piece-rate quotas and micro-monitored deadlines. Deci and Ryan attribute this motivational decline to:",
    "options": {
      "a": "Excitatory classical extinction of conditioned creative behaviors",
      "b": "Homeostatic drive reduction eliminating unmet deficiency needs",
      "c": "Maslow's frustration-regression back toward safety needs",
      "d": "The overjustification effect undermining autonomy and intrinsic motivation"
    },
    "answer": "d",
    "explanation": "Under Self-Determination Theory (Deci & Ryan), controlling external rewards and surveillance shift perceived locus of causality from internal autonomy to external control (the overjustification effect), eroding intrinsic motivation. Frustration-regression belongs to Alderfer's ERG model rather than Maslow."
  },
  {
    "id": "bp_068",
    "topic": "motivation_emotion",
    "unit": "Basic Psychology",
    "part": "A",
    "difficulty": "moderate",
    "qType": "concept",
    "question": "Which distinction separates Abraham Maslow's lower four 'deficiency needs' (D-needs) from his highest 'growth need' (B-need) of self-actualization?",
    "options": {
      "a": "D-needs arise exclusively from cultural norms, whereas B-needs represent innate autonomic reflexes",
      "b": "Motivation to satisfy D-needs decreases once met, whereas B-need motivation increases as it is pursued",
      "c": "B-needs must be completely fulfilled in infancy before physiological or safety deficits emerge",
      "d": "D-needs operate strictly through conscious cognitive goals, whereas B-needs reflect homeostatic drives"
    },
    "answer": "b",
    "explanation": "Maslow noted that deficiency needs (physiological, safety, belonging, esteem) subside once satisfied—like hunger—whereas growth/being needs (self-actualization) strengthen and expand as individuals realize creative and personal potential."
  },
  {
    "id": "bp_069",
    "topic": "motivation_emotion",
    "unit": "Basic Psychology",
    "part": "A",
    "difficulty": "moderate",
    "qType": "vignette",
    "question": "In Strack, Martin, and Stepper's classic experiment, participants holding a pen between their teeth (activating zygomaticus smiling muscles) rated cartoons funnier than participants holding a pen between their lips (activating pouting muscles), without realizing facial expressions were manipulated. This supports:",
    "options": {
      "a": "Lazarus's primary cognitive threat-appraisal model",
      "b": "Cannon-Bard's purely central thalamic independence",
      "c": "The facial feedback hypothesis of emotional modulation",
      "d": "Ekman's display-rule hypothesis of cultural masking"
    },
    "answer": "c",
    "explanation": "The facial feedback hypothesis proposes that proprioceptive signals from facial musculature modulate subjective emotional intensity. Display rules govern socially learned norms for concealing or exaggerating emotions rather than muscle-driven affect shifts."
  },
  {
    "id": "bp_070",
    "topic": "developmental_psych",
    "unit": "Basic Psychology",
    "part": "A",
    "difficulty": "moderate",
    "qType": "vignette",
    "question": "A toddler who already holds a mental schema for 'dog' sees a goat on a farm and calls it 'doggy'; after her father explains that goats have horns and bleat instead of barking, she forms a new separate schema for 'goat'. According to Jean Piaget, these two consecutive cognitive actions illustrate:",
    "options": {
      "a": "Accommodation followed by centration",
      "b": "Reversibility followed by assimilation",
      "c": "Assimilation followed by accommodation",
      "d": "Object permanence followed by seriation"
    },
    "answer": "c",
    "explanation": "Fitting a novel animal into an existing 'dog' schema is assimilation; modifying cognitive structures to create a distinct 'goat' schema in response to disequilibrium is accommodation. Centration and seriation describe stage-specific perceptual or logical operations."
  },
  {
    "id": "bp_071",
    "topic": "developmental_psych",
    "unit": "Basic Psychology",
    "part": "A",
    "difficulty": "moderate",
    "qType": "vignette",
    "question": "When identical quantities of juice are poured from a wide glass into a tall thin beaker, 5-year-old Aarav insists the tall beaker holds more juice because the liquid level looks higher, ignoring its narrower width. Piaget attributed Aarav's conservation error to:",
    "options": {
      "a": "Centration and lack of mental reversibility",
      "b": "Hypothetical-deductive formal reasoning",
      "c": "Failure to attain sensorimotor object permanence",
      "d": "Over-reliance on Vygotskian private speech"
    },
    "answer": "a",
    "explanation": "Preoperational children exhibit centration (focusing on a single salient dimension like height while ignoring width) and irreversibility (inability to mentally reverse the pouring back to the original glass), preventing conservation."
  },
  {
    "id": "bp_072",
    "topic": "developmental_psych",
    "unit": "Basic Psychology",
    "part": "A",
    "difficulty": "hard",
    "qType": "vignette",
    "question": "A geometry coach notices a student cannot independently solve multi-step proofs yet succeeds smoothly when the coach asks leading hints, gradually fading guidance as the student gains mastery. In Lev Vygotsky's framework, the competence space unlocked by these fading hints defines:",
    "options": {
      "a": "Industry versus inferiority psychosocial mastery",
      "b": "Formal operational equilibration through solo discovery",
      "c": "Concrete operational transitivity and class inclusion",
      "d": "The Zone of Proximal Development supported by scaffolding"
    },
    "answer": "d",
    "explanation": "Vygotsky defined the Zone of Proximal Development (ZPD) as the gap between independent problem-solving and potential capability under expert guidance, operationalized through temporary, dynamically adjusted scaffolding (Wood, Bruner, & Ross)."
  },
  {
    "id": "bp_073",
    "topic": "developmental_psych",
    "unit": "Basic Psychology",
    "part": "A",
    "difficulty": "hard",
    "qType": "assertion_reason",
    "question": "Assertion (A): Lev Vygotsky argued that young children's audible self-talk ('private speech') rises during difficult tasks to guide cognitive self-regulation.\nReason (R): Jean Piaget maintained that children's self-directed speech reflects cognitive immaturity ('egocentric speech') that disappears as perspective-taking develops.\nChoose the correct option:",
    "options": {
      "a": "Both A and R are true, and R correctly explains A",
      "b": "Both A and R are true, but R fails to explain A",
      "c": "A is true as stated, whereas R is factually false",
      "d": "A is factually false, whereas R is true as stated"
    },
    "answer": "b",
    "explanation": "Both statements accurately summarize Vygotsky's view (private speech internalizes into inner verbal thought for executive control) and Piaget's contrasting view (egocentric speech merely fades with social decentration). R represents Piaget's opposing view rather than explaining Vygotsky's assertion."
  },
  {
    "id": "bp_074",
    "topic": "developmental_psych",
    "unit": "Basic Psychology",
    "part": "A",
    "difficulty": "moderate",
    "qType": "matching",
    "question": "Match each Eriksonian psychosocial crisis (List I) with its corresponding lifespan stage and core adaptive virtue (List II):\nList I: (P) Autonomy vs. Shame & Doubt  (Q) Industry vs. Inferiority  (R) Generativity vs. Stagnation  (S) Integrity vs. Despair\nList II: (1) Late adulthood — Wisdom  (2) School age — Competence  (3) Toddlerhood — Will  (4) Middle adulthood — Care",
    "options": {
      "a": "P-2, Q-3, R-1, S-4",
      "b": "P-3, Q-2, R-4, S-1",
      "c": "P-4, Q-2, R-3, S-1",
      "d": "P-3, Q-4, R-2, S-1"
    },
    "answer": "b",
    "explanation": "Erikson paired Toddlerhood with Autonomy vs. Shame & Doubt (Will), School Age with Industry vs. Inferiority (Competence), Middle Adulthood with Generativity vs. Stagnation (Care/mentoring future generations), and Late Adulthood with Integrity vs. Despair (Wisdom)."
  },
  {
    "id": "bp_075",
    "topic": "developmental_psych",
    "unit": "Basic Psychology",
    "part": "A",
    "difficulty": "hard",
    "qType": "vignette",
    "question": "Debating the Heinz dilemma, an HR student argues: 'Although saving life matters, breaking into a pharmacy violates statutory property laws; if everyone ignored laws whenever they felt desperate, social order would collapse.' In Lawrence Kohlberg's model, this justification exemplifies:",
    "options": {
      "a": "Stage 3: Interpersonal Approval orientation",
      "b": "Stage 5: Postconventional Social Contract orientation",
      "c": "Stage 4: Conventional Law-and-Order orientation",
      "d": "Stage 2: Instrumental Self-Interest orientation"
    },
    "answer": "c",
    "explanation": "Stage 4 (Maintaining Social Order / Law-and-Order) prioritizes strict adherence to enacted laws and institutional stability above individual needs. Stage 5 recognizes laws as changeable social contracts subordinate to fundamental human rights like the right to life."
  },
  {
    "id": "bp_076",
    "topic": "developmental_psych",
    "unit": "Basic Psychology",
    "part": "A",
    "difficulty": "hard",
    "qType": "vignette",
    "question": "In Mary Ainsworth's Strange Situation, 14-month-old Kabir clings anxiously to his mother, refuses to explore toys, screams inconsolably when she exits, and upon reunion simultaneously reaches out to be held while angrily swatting her away. Ainsworth classifies Kabir's attachment pattern as:",
    "options": {
      "a": "Insecure-resistant (ambivalent) attachment",
      "b": "Insecure-avoidant attachment",
      "c": "Disorganized-disoriented attachment",
      "d": "Secure base attachment"
    },
    "answer": "a",
    "explanation": "Insecure-resistant (ambivalent) infants display extreme separation distress paired with conflicted approach-and-rejection behavior upon reunion and fail to be soothed easily. Avoidant infants ignore the mother upon return, whereas disorganized infants show dazed, contradictory freezing or fear."
  },
  {
    "id": "bp_077",
    "topic": "developmental_psych",
    "unit": "Basic Psychology",
    "part": "A",
    "difficulty": "moderate",
    "qType": "vignette",
    "question": "Parents set clear curfew and study expectations for their daughter, invite her perspective during disagreements, explain the reasoning behind boundaries, and provide consistent emotional warmth. According to Diana Baumrind, this style and its typical outcome are:",
    "options": {
      "a": "Authoritative parenting; high self-regulation and social competence",
      "b": "Uninvolved parenting; emotional detachment and academic risk",
      "c": "Authoritarian parenting; obedient compliance with elevated anxiety",
      "d": "Permissive parenting; high confidence paired with poor impulse control"
    },
    "answer": "a",
    "explanation": "Authoritative parenting combines high demandingness (clear rules and accountability) with high responsiveness (warmth and reasoned dialogue), consistently predicting higher self-esteem, self-regulation, and academic competence than rigid authoritarian or indulgent permissive styles."
  },
  {
    "id": "bp_078",
    "topic": "personality_theories",
    "unit": "Basic Psychology",
    "part": "A",
    "difficulty": "moderate",
    "qType": "vignette",
    "question": "A stressed executive who fiercely resents his demanding vice president cannot confront her directly; instead, he channels his aggressive drive into competitive marathon training and founding a high-stakes corporate debate club. Freud classified this constructive channeling as:",
    "options": {
      "a": "Reaction formation",
      "b": "Projection",
      "c": "Sublimation",
      "d": "Displacement"
    },
    "answer": "c",
    "explanation": "Sublimation redirects socially unacceptable or aggressive impulses into valued, constructive cultural or athletic achievements (a mature defense). Yelling at an innocent junior clerk instead would be displacement, whereas praising the hated VP effusively would be reaction formation."
  },
  {
    "id": "bp_079",
    "topic": "personality_theories",
    "unit": "Basic Psychology",
    "part": "A",
    "difficulty": "moderate",
    "qType": "vignette",
    "question": "After receiving a shocking medical diagnosis of a serious illness, a clinical psychologist immediately immerses herself in compiling epidemiological survival tables and staging terminology in detached academic language without acknowledging any fear or grief. Which ego defense is she demonstrating?",
    "options": {
      "a": "Denial",
      "b": "Regression",
      "c": "Rationalization",
      "d": "Intellectualization"
    },
    "answer": "d",
    "explanation": "Intellectualization isolates threatening emotional feelings by shifting focus to cold, abstract logic and clinical facts. Rationalization invents plausible excuses after an unwanted outcome, while regression reverts to childish behaviors."
  },
  {
    "id": "bp_080",
    "topic": "personality_theories",
    "unit": "Basic Psychology",
    "part": "A",
    "difficulty": "moderate",
    "qType": "matching",
    "question": "Match each Neo-Freudian theorist (List I) with the central psychological construct of their theory (List II):\nList I: (P) Carl Jung  (Q) Alfred Adler  (R) Karen Horney  (S) Julian Rotter\nList II: (1) Basic anxiety and moving toward, against, or away from people  (2) Collective unconscious and universal archetypes  (3) Internal versus external locus of control  (4) Inferiority feelings and striving for superiority",
    "options": {
      "a": "P-1, Q-4, R-2, S-3",
      "b": "P-2, Q-4, R-1, S-3",
      "c": "P-4, Q-2, R-3, S-1",
      "d": "P-2, Q-1, R-4, S-3"
    },
    "answer": "b",
    "explanation": "Carl Jung proposed the collective unconscious and archetypes (Persona, Shadow, Anima/Animus); Alfred Adler founded Individual Psychology around inferiority and superiority striving; Karen Horney described basic anxiety and interpersonal coping trends; Julian Rotter formulated Locus of Control."
  },
  {
    "id": "bp_081",
    "topic": "personality_theories",
    "unit": "Basic Psychology",
    "part": "A",
    "difficulty": "moderate",
    "qType": "concept",
    "question": "In Gordon Allport's trait taxonomy, how do 'cardinal traits' differ conceptually from 'central traits'?",
    "options": {
      "a": "Cardinal traits represent statistical factor clusters from Cattell's 16PF, whereas central traits reflect temporary mood states",
      "b": "Cardinal traits are shared uniformly across all cultures, whereas central traits operate as unconscious Freudian instincts",
      "c": "Cardinal traits are rare overriding passions defining a whole life, whereas central traits are 5–10 core everyday descriptors",
      "d": "Cardinal traits appear only in brief situational contexts, whereas central traits reflect surface behaviors inferred via factor analysis"
    },
    "answer": "c",
    "explanation": "Allport distinguished rare, all-consuming cardinal traits (e.g., Gandhian nonviolence or Machiavellianism) that dominate an entire life from central traits (honest, anxious, warm)—the core building blocks describing most people—and situational secondary traits."
  },
  {
    "id": "bp_082",
    "topic": "personality_theories",
    "unit": "Basic Psychology",
    "part": "A",
    "difficulty": "hard",
    "qType": "assertion_reason",
    "question": "Assertion (A): According to Hans Eysenck's biological trait theory, introverts tend to avoid loud, hyper-stimulating environments more than extraverts.\nReason (R): Introverts exhibit higher baseline cortical arousal in the ascending reticular activating system (ARAS), reaching optimal stimulation sooner.\nChoose the correct option:",
    "options": {
      "a": "Both A and R are true, and R correctly explains A",
      "b": "Both A and R are true, but R fails to explain A",
      "c": "A is true as stated, whereas R is factually false",
      "d": "A is factually false, whereas R is true as stated"
    },
    "answer": "a",
    "explanation": "Both A and R are true, and R explains A: Eysenck posited that introverts have chronically higher baseline ARAS cortical arousal, so intense sensory input pushes them beyond optimal comfort, whereas extraverts have lower baseline arousal and seek external stimulation."
  },
  {
    "id": "bp_083",
    "topic": "personality_theories",
    "unit": "Basic Psychology",
    "part": "A",
    "difficulty": "moderate",
    "qType": "vignette",
    "question": "An HR analytics team evaluates Big Five profiles across five leadership competencies. One senior candidate scores exceptionally high in empathy, conflict avoidance, and trusting cooperativeness, yet avoids enforcing hard accountability targets when peers miss deadlines. Which Big Five profile best fits this pattern?",
    "options": {
      "a": "High Agreeableness paired with lower Conscientiousness",
      "b": "Low Agreeableness paired with high Psychoticism",
      "c": "High Conscientiousness paired with low Extraversion",
      "d": "High Openness paired with elevated Neuroticism"
    },
    "answer": "a",
    "explanation": "High Agreeableness reflects warmth, trust, and harmony-seeking (sometimes sacrificing tough accountability), whereas Conscientiousness drives goal-persistence, rule enforcement, and disciplined execution—the strongest Big Five predictor of overall job performance."
  },
  {
    "id": "bp_084",
    "topic": "personality_theories",
    "unit": "Basic Psychology",
    "part": "A",
    "difficulty": "moderate",
    "qType": "vignette",
    "question": "Throughout childhood, Rohan received praise from his parents only when he topped exams and suppressed sadness, leading him as an adult to feel anxious whenever his actual self diverges from an unattainable perfectionist 'ideal self'. In Carl Rogers's humanistic theory, this chronic mismatch reflects:",
    "options": {
      "a": "Cardinal trait suppression within the collective unconscious",
      "b": "Conditions of worth producing incongruence",
      "c": "Unconditional positive regard producing self-actualization",
      "d": "Ego-dystonic reaction formation against the superego"
    },
    "answer": "b",
    "explanation": "Rogers argued that conditional positive regard ('conditions of worth') teaches children to distort or deny genuine experiences, widening incongruence between the real self and ideal self and generating anxiety and psychological maladjustment."
  },
  {
    "id": "bp_085",
    "topic": "personality_theories",
    "unit": "Basic Psychology",
    "part": "A",
    "difficulty": "hard",
    "qType": "multi_statement",
    "question": "Evaluate the following statements on structured self-report personality inventories from NCERT Class 12:\nI. The MMPI-2 (developed from Hathaway & McKinley's MMPI) contains 567 True/False items spanning 10 clinical subscales.\nII. Mallick and Joshi developed the Jodhpur Multiphasic Personality Inventory (JMPI) in India along the lines of the MMPI.\nIII. Social desirability bias occurs when respondents endorse items strictly to present themselves in a favorable light.\nIV. Acquiescence bias refers to the tendency to reject all personality statements regardless of their actual wording.\nWhich statements are CORRECT?",
    "options": {
      "a": "I, II, and III only",
      "b": "I, III, and IV only",
      "c": "I, II, and IV only",
      "d": "II, III, and IV only"
    },
    "answer": "a",
    "explanation": "Statements I, II, and III are verbatim facts from NCERT Class 12 Chapter 2 (MMPI-2 567 items/10 scales, Mallick & Joshi's JMPI, social desirability). Statement IV is false because acquiescence bias is the tendency to AGREE ('say yes') with items regardless of content, not reject them."
  },
  {
    "id": "bp_086",
    "topic": "personality_theories",
    "unit": "Basic Psychology",
    "part": "A",
    "difficulty": "hard",
    "qType": "matching",
    "question": "Match each projective personality instrument (List I) with its structural format or Indian adaptation documented in NCERT Class 12 (List II):\nList I: (P) Rorschach Inkblot Test  (Q) Thematic Apperception Test (TAT)  (R) Rosenzweig Picture-Frustration Study  (S) Draw-a-Person Test\nList II: (1) Cartoon frustration scenes; adapted in India by Pareek  (2) 10 symmetrical cards (5 B&W, 2 red, 3 pastel); Performance & Inquiry  (3) 30 picture cards + 1 blank card; adapted by Uma Chaudhury  (4) Figure drawing interpreting neck emphasis and omitted facial features",
    "options": {
      "a": "P-2, Q-1, R-3, S-4",
      "b": "P-4, Q-3, R-1, S-2",
      "c": "P-2, Q-3, R-1, S-4",
      "d": "P-3, Q-2, R-4, S-1"
    },
    "answer": "c",
    "explanation": "NCERT Class 12 specifies: Rorschach (10 cards: 5 B&W, 2 with red, 3 pastel; Performance Proper + Inquiry), TAT (30 picture + 1 blank card; Uma Chaudhury Indian adaptation), Rosenzweig P-F Study (aggression direction in cartoons; Pareek adaptation), and Draw-a-Person (facial omission/neck cues)."
  },
  {
    "id": "bp_087",
    "topic": "stress_health",
    "unit": "Basic Psychology",
    "part": "A",
    "difficulty": "moderate",
    "qType": "vignette",
    "question": "During a six-month corporate merger, an HR partner initially experiences tachycardia and shock (Week 1), then operates smoothly at high productivity despite relentless overtime for four months (Weeks 2–18), before suddenly collapsing with adrenal fatigue, chronic infections, and burnout (Week 22). In Hans Selye's GAS, Week 2–18 and Week 22 represent respectively:",
    "options": {
      "a": "Alarm reaction followed by resistance stage",
      "b": "Resistance stage followed by exhaustion stage",
      "c": "Primary threat appraisal followed by secondary appraisal",
      "d": "Exhaustion stage followed by recovery stage"
    },
    "answer": "b",
    "explanation": "Selye's General Adaptation Syndrome moves from Alarm (initial fight-or-flight shock, Week 1) to Resistance (sustained physiological adaptation hiding strain, Weeks 2–18) and finally Exhaustion (depleted immune and endocrine reserves leading to illness/collapse, Week 22)."
  },
  {
    "id": "bp_088",
    "topic": "stress_health",
    "unit": "Basic Psychology",
    "part": "A",
    "difficulty": "moderate",
    "qType": "concept",
    "question": "Under acute psychological stress, the hypothalamus initiates two distinct neuroendocrine pathways. Which pairing accurately matches each stress pathway with its primary anatomical route and secreted hormone?",
    "options": {
      "a": "Limbic pathway → anterior pituitary → GABA; Parasympathetic pathway → adrenal cortex → adrenaline",
      "b": "Autonomic pathway → pineal gland → melatonin; Pituitary pathway → thyroid gland → dopamine",
      "c": "Autonomic pathway → adrenal medulla → epinephrine/norepinephrine; Pituitary pathway → adrenal cortex → cortisol",
      "d": "Pituitary pathway → adrenal medulla → cortisol; Autonomic pathway → adrenal cortex → acetylcholine"
    },
    "answer": "c",
    "explanation": "NCERT Class 12 details the two hypothalamic stress routes: (1) the sympathetic-adrenal medullary (SAM) axis triggering adrenal catecholamines (epinephrine and norepinephrine), and (2) the pituitary-adrenal cortical (HPA) axis releasing cortisol for sustained metabolic energy."
  },
  {
    "id": "bp_089",
    "topic": "stress_health",
    "unit": "Basic Psychology",
    "part": "A",
    "difficulty": "hard",
    "qType": "vignette",
    "question": "Learning that her division will adopt a complex AI analytics suite next quarter, Priya evaluates the transition as an exciting growth opportunity rather than an impending career catastrophe, and then inventories her Python skills and mentoring support to handle it. Under Richard Lazarus's appraisal model, Priya's first and second evaluations correspond to:",
    "options": {
      "a": "Secondary threat appraisal and primary eustress coping",
      "b": "Primary neutral appraisal and SAM sympathetic activation",
      "c": "Primary harm appraisal and emotion-focused avoidance",
      "d": "Primary challenge appraisal and secondary resource appraisal"
    },
    "answer": "d",
    "explanation": "Lazarus distinguishes Primary Appraisal—judging an event as harm (damage already done), threat (possible future damage), or challenge (confident potential to grow/gain)—from Secondary Appraisal, which evaluates whether one's personal, physical, and social coping resources suffice."
  },
  {
    "id": "bp_090",
    "topic": "stress_health",
    "unit": "Basic Psychology",
    "part": "A",
    "difficulty": "moderate",
    "qType": "vignette",
    "question": "Overwhelmed by an unexpected project audit deadline, Ananya avoids looking at her inbox and spends all evening binge-watching series and chatting with friends to distract herself, whereas Rohan drafts a priority checklist and schedules daily blocks to resolve deliverables. In Endler and Parker's coping taxonomy, Ananya and Rohan illustrate respectively:",
    "options": {
      "a": "Problem-focused coping and stress inoculation",
      "b": "Task-oriented coping and emotion-oriented coping",
      "c": "Emotion-oriented coping and avoidance-oriented coping",
      "d": "Avoidance-oriented coping and task-oriented coping"
    },
    "answer": "d",
    "explanation": "Endler & Parker define three coping dimensions: Task-oriented (active planning and problem solving—Rohan), Emotion-oriented (managing anger/worry internally), and Avoidance-oriented (denying/minimizing via distraction or social diversion—Ananya watching TV/avoiding the inbox)."
  },
  {
    "id": "bp_091",
    "topic": "stress_health",
    "unit": "Basic Psychology",
    "part": "A",
    "difficulty": "moderate",
    "qType": "multi_statement",
    "question": "According to Suzanne Kobasa's research on stress-resistant personalities, 'Hardiness' consists of which specific traits ('the Three Cs')?\nI. Commitment (deep engagement with work, family, and life values)\nII. Control (sense of personal mastery and direction over life outcomes)\nIII. Compliance (conforming passively to organizational demands to avoid friction)\nIV. Challenge (viewing major life changes as normal catalysts for growth rather than threats)\nWhich traits comprise Kobasa's Hardiness?",
    "options": {
      "a": "I, II, and IV only",
      "b": "I, II, and III only",
      "c": "I, III, and IV only",
      "d": "II, III, and IV only"
    },
    "answer": "a",
    "explanation": "Kobasa identified Commitment, Control, and Challenge ('the Three Cs') as the core buffers protecting high-stress executives from physical illness. Compliance is not part of Kobasa's hardiness triad and contradicts personal internal control."
  },
  {
    "id": "bp_092",
    "topic": "stress_health",
    "unit": "Basic Psychology",
    "part": "A",
    "difficulty": "hard",
    "qType": "matching",
    "question": "Psychoneuroimmunology (PNI) links chronic stress and poor coping to diminished immune surveillance. Match each immune cell/element (List I) with its primary biological function documented in NCERT Class 12 (List II):\nList I: (P) T cells  (Q) T-helper cells  (R) B cells  (S) Natural Killer (NK) cells\nList II: (1) Produce circulating antibodies  (2) Destroy viral-infected cells and tumor cells  (3) Directly destroy foreign cellular invaders  (4) Amplify immunological activity; targeted by HIV",
    "options": {
      "a": "P-3, Q-1, R-4, S-2",
      "b": "P-4, Q-3, R-2, S-1",
      "c": "P-2, Q-4, R-1, S-3",
      "d": "P-3, Q-4, R-1, S-2"
    },
    "answer": "d",
    "explanation": "NCERT Class 12 specifies: T cells destroy invaders; T-helper cells boost immunological activity (and are attacked by HIV); B cells produce antibodies; and Natural Killer (NK) cells fight viruses and tumors—showing reduced cytotoxicity under chronic unmanaged stress."
  },
  {
    "id": "bp_093",
    "topic": "stress_health",
    "unit": "Basic Psychology",
    "part": "A",
    "difficulty": "moderate",
    "qType": "concept",
    "question": "Which sequence accurately represents the three stages of biofeedback stress-management training?",
    "options": {
      "a": "Evaluating primary threat appraisal → building social support buffers → replacing task coping with avoidance",
      "b": "Suppressing emotional thoughts → undergoing systematic desensitization → reducing cortisol via somatic medication",
      "c": "Developing physiological awareness → learning voluntary control in quiet settings → transferring control to everyday life",
      "d": "Identifying irrational self-talk → practicing deep muscular tension → establishing external locus of reinforcement"
    },
    "answer": "c",
    "explanation": "NCERT Class 12 outlines three biofeedback phases: (1) developing awareness of a physiological signal (e.g., heart rate or EMG), (2) learning to regulate it under calm laboratory conditions, and (3) generalizing that regulation into stressful real-world settings."
  },
  {
    "id": "bp_094",
    "topic": "social_psychology",
    "unit": "Basic Psychology",
    "part": "A",
    "difficulty": "hard",
    "qType": "vignette",
    "question": "In an IT firm, Dev misses his sprint deadline this week. His manager checks past data and observes that (1) every other developer met the sprint deadline easily, (2) Dev also missed deadlines across three unrelated clients earlier this quarter, and (3) Dev has missed Friday sprint deadlines repeatedly all year. Under Harold Kelley's Covariation Model, this pattern of ________ leads to an ________ attribution:",
    "options": {
      "a": "Low consensus, low distinctiveness, high consistency → Internal (person) attribution",
      "b": "High consensus, low distinctiveness, high consistency → Internal (person) attribution",
      "c": "Low consensus, high distinctiveness, low consistency → Situational circumstance attribution",
      "d": "High consensus, high distinctiveness, high consistency → External (task) attribution"
    },
    "answer": "a",
    "explanation": "Others succeeded (Low Consensus), Dev fails across many tasks (Low Distinctiveness), and Dev fails repeatedly over time (High Consistency). In Kelley's Covariation Model, Low Consensus + Low Distinctiveness + High Consistency produces an Internal/Person attribution ('Dev is disorganized')."
  },
  {
    "id": "bp_095",
    "topic": "social_psychology",
    "unit": "Basic Psychology",
    "part": "A",
    "difficulty": "moderate",
    "qType": "vignette",
    "question": "When Vikram snaps harshly at a barista, observers conclude he has an abrasive personality while ignoring his 14-hour flight delay; yet when Vikram himself snaps at a colleague the next week, he blames his own outburst on sleep deprivation and project pressure. This asymmetry illustrates:",
    "options": {
      "a": "The false consensus effect",
      "b": "The self-serving attribution bias",
      "c": "Belief in a just world",
      "d": "The actor-observer bias"
    },
    "answer": "d",
    "explanation": "The actor-observer bias describes our tendency to attribute other people's behavior to internal personality traits (FAE) while attributing our own identical behavior to external situational pressures. Self-serving bias specifically concerns taking internal credit for success and externalizing failure."
  },
  {
    "id": "bp_096",
    "topic": "social_psychology",
    "unit": "Basic Psychology",
    "part": "A",
    "difficulty": "moderate",
    "qType": "vignette",
    "question": "After acing a challenging client pitch, an analyst boasts about her analytical brilliance and persuasive charisma; after losing a subsequent pitch, she insists the client committee was biased and the AV projector malfunctioned. This motivational attribution pattern reflects:",
    "options": {
      "a": "Self-serving bias",
      "b": "Pluralistic ignorance",
      "c": "Social desirability bias",
      "d": "Fundamental attribution error"
    },
    "answer": "a",
    "explanation": "Self-serving bias protects self-esteem by crediting personal successes to internal ability/effort and blaming failures on external bad luck or unfair circumstances. Fundamental attribution error concerns judging others' behavior rather than one's own wins and losses."
  },
  {
    "id": "bp_097",
    "topic": "social_psychology",
    "unit": "Basic Psychology",
    "part": "A",
    "difficulty": "hard",
    "qType": "vignette",
    "question": "In Fritz Heider's P–O–X Balance Theory, Person (P = Nisha) strongly admires her mentor (O = Kabir) (+), Nisha strongly opposes unpaid weekend overtime (X) (-), and she discovers Kabir enthusiastically advocates unpaid weekend overtime (+). According to Balance Theory, this triad is:",
    "options": {
      "a": "Balanced (+, +, -), confirming cognitive consistency between mentor and attitude",
      "b": "Imbalanced (-, -, +), requiring Nisha to adopt Kabir's positive stance toward overtime",
      "c": "Imbalanced (+, -, +), creating psychological tension to change one sentiment",
      "d": "Balanced (+, -, +), maintaining stable interpersonal harmony across all three nodes"
    },
    "answer": "c",
    "explanation": "Heider's P–O–X triad is balanced only when the algebraic product of the three signs is positive (either all 3 positive, or 1 positive and 2 negative). Here (+1) × (-1) × (+1) = -1, creating cognitive imbalance that motivates Nisha to either dislike Kabir or soften her opposition to overtime."
  },
  {
    "id": "bp_098",
    "topic": "social_psychology",
    "unit": "Basic Psychology",
    "part": "A",
    "difficulty": "hard",
    "qType": "assertion_reason",
    "question": "Assertion (A): In Festinger and Carlsmith's (1959) study, participants paid $1 to tell an incoming student that a dull peg-turning task was fun later rated the task as genuinely more enjoyable than those paid $20.\nReason (R): Participants paid $20 experienced greater cognitive dissonance because large financial incentives force counter-attitudinal lying.\nChoose the correct option:",
    "options": {
      "a": "Both A and R are true, and R correctly explains A",
      "b": "Both A and R are true, but R fails to explain A",
      "c": "A is true as stated, whereas R is factually false",
      "d": "A is factually false, whereas R is true as stated"
    },
    "answer": "c",
    "explanation": "Assertion (A) is true: the $1 group shifted their genuine attitudes significantly more than the $20 group. Reason (R) is false because the $20 group had ample external justification ('I lied for $20'), experiencing minimal dissonance, whereas the $1 group lacked sufficient external justification and resolved intense dissonance by changing their attitude."
  },
  {
    "id": "bp_099",
    "topic": "social_psychology",
    "unit": "Basic Psychology",
    "part": "A",
    "difficulty": "moderate",
    "qType": "vignette",
    "question": "A non-profit volunteer asks campus students to commit to 10 hours of weekly community tutoring (which virtually all refuse), and immediately follows up by asking if they could instead chaperone a single two-hour Saturday park cleanup (which half agree to). Which compliance mechanism drives this higher agreement?",
    "options": {
      "a": "Foot-in-the-door technique leveraging self-perception consistency",
      "b": "Door-in-the-face technique leveraging the norm of reciprocity",
      "c": "Central-route persuasion leveraging systematic argument scrutiny",
      "d": "Low-ball technique leveraging sunk-cost behavioral commitment"
    },
    "answer": "b",
    "explanation": "Door-in-the-face starts with an extreme request likely to be rejected, followed by a smaller target concession; the requester's apparent compromise triggers the norm of reciprocity to concede back. Foot-in-the-door starts with a tiny accepted request before escalating to a larger one."
  },
  {
    "id": "bp_100",
    "topic": "social_psychology",
    "unit": "Basic Psychology",
    "part": "A",
    "difficulty": "moderate",
    "qType": "vignette",
    "question": "When evaluating two retirement pension plans, a finance professor scrutinizes expense ratios, compounding tables, and tax-deferral clauses closely, whereas a distracted intern picks Plan A simply because a charismatic Olympic athlete smiles on its glossy brochure. Under Petty and Cacioppo's Elaboration Likelihood Model (ELM), the professor and intern rely respectively on:",
    "options": {
      "a": "Informational conformity and normative compliance",
      "b": "Central route and peripheral route processing",
      "c": "Reactance defense and insufficient justification",
      "d": "Peripheral route and central route processing"
    },
    "answer": "b",
    "explanation": "In the ELM, high motivation and cognitive ability activate the central route (scrutinizing core evidence and argument quality for durable attitude change), whereas low involvement or distraction invokes the peripheral route (relying on surface cues like celebrity attractiveness)."
  },
  {
    "id": "bp_101",
    "topic": "social_psychology",
    "unit": "Basic Psychology",
    "part": "A",
    "difficulty": "hard",
    "qType": "multi_statement",
    "question": "Evaluate these empirical findings from classic social influence experiments (Asch and Milgram):\nI. In Asch's line-judgment studies, roughly 75% of naive participants conformed to a blatantly wrong group answer at least once.\nII. Adding just one dissenting confederate who broke unanimity in Asch's study dramatically slashed conformity rates.\nIII. In Milgram's baseline study, 65% of participants administered shocks up to the maximum 450-volt mark.\nIV. Moving the authority figure out of the room to issue commands by telephone significantly increased obedience rates in Milgram's variations.\nWhich statements are CORRECT?",
    "options": {
      "a": "I, III, and IV only",
      "b": "II, III, and IV only",
      "c": "I, II, and IV only",
      "d": "I, II, and III only"
    },
    "answer": "d",
    "explanation": "Statements I, II, and III match Asch's and Milgram's canonical findings (breaking unanimity cuts Asch conformity sharply; 65% reached 450V at baseline). Statement IV is false because removing the experimenter to give orders via telephone caused Milgram obedience to plummet (~21%)."
  },
  {
    "id": "bp_102",
    "topic": "social_psychology",
    "unit": "Basic Psychology",
    "part": "A",
    "difficulty": "moderate",
    "qType": "vignette",
    "question": "According to Robert Zajonc's drive theory of social facilitation, bringing an evaluative live audience into a lab will likely ________ performance for an expert violinist playing scales, yet ________ performance for a beginner learning complex unfamiliar fingerings:",
    "options": {
      "a": "Enhance (social facilitation); impair (social inhibition)",
      "b": "Impair (social inhibition); enhance (social compensation)",
      "c": "Impair (social loafing); enhance (social facilitation)",
      "d": "Leave unaffected; eliminate via diffusion of responsibility"
    },
    "answer": "a",
    "explanation": "Zajonc demonstrated that the mere presence of others increases physiological arousal, strengthening the dominant response—which boosts well-learned/simple tasks (expert playing scales = social facilitation) but harms novel/complex tasks where incorrect habits dominate (beginner = social inhibition)."
  },
  {
    "id": "bp_103",
    "topic": "social_psychology",
    "unit": "Basic Psychology",
    "part": "A",
    "difficulty": "hard",
    "qType": "vignette",
    "question": "On a corporate board already leaning cautiously toward acquiring a risky rival, a two-hour strategy meeting ends with the members unanimously endorsing an even larger, bolder acquisition than any single member originally favored. Which group process best explains this shift toward a more extreme collective stance?",
    "options": {
      "a": "Group polarization",
      "b": "Deindividuation",
      "c": "Social loafing",
      "d": "Bystander pluralistic ignorance"
    },
    "answer": "a",
    "explanation": "Group polarization occurs when group deliberation amplifies members' pre-existing inclinations in the same direction (riskier if initially leaning risky, more cautious if initially cautious), driven by persuasive arguments and social comparison. It differs from Groupthink's blind concurrence-seeking under an insulated leader."
  },
  {
    "id": "bp_104",
    "topic": "abnormal_psychology",
    "unit": "Basic Psychology",
    "part": "A",
    "difficulty": "moderate",
    "qType": "concept",
    "question": "In clinical psychopathology, which four core criteria ('the Four Ds') are conventionally evaluated to differentiate abnormal behavior from eccentric or transient everyday distress?",
    "options": {
      "a": "Depression, Deterioration, Defensiveness, and Dementia",
      "b": "Delusion, Dissociation, Dependency, and Denial",
      "c": "Deviance, Distress, Dysfunction, and Danger",
      "d": "Diagnosis, Disability, Duration, and Disorganization"
    },
    "answer": "c",
    "explanation": "Clinical assessment evaluates whether behavior is statistically/culturally Deviant, causes subjective personal Distress, impairs occupational/social Dysfunction, and poses Danger to self or others. The remaining options list specific symptoms or administrative terms rather than the Four Ds framework."
  },
  {
    "id": "bp_105",
    "topic": "abnormal_psychology",
    "unit": "Basic Psychology",
    "part": "A",
    "difficulty": "moderate",
    "qType": "vignette",
    "question": "For the past three years, a 29-year-old copywriter has experienced chronic low-grade depressed mood, poor appetite, persistent fatigue, and feelings of inadequacy almost daily, without ever experiencing two consecutive symptom-free months or meeting full severity for major depression. Which DSM-5 diagnosis fits best?",
    "options": {
      "a": "Persistent Depressive Disorder (Dysthymia)",
      "b": "Cyclothymic Disorder",
      "c": "Major Depressive Disorder (Single Episode)",
      "d": "Acute Adjustment Disorder"
    },
    "answer": "a",
    "explanation": "Persistent Depressive Disorder (Dysthymia) requires chronic depressed mood for at least 2 years (1 year in children/adolescents) without a 2-month symptom-free gap. Major Depressive Disorder requires ≥2 weeks of more severe acute episodes, while Cyclothymia alternates hypomanic and depressive periods."
  },
  {
    "id": "bp_106",
    "topic": "abnormal_psychology",
    "unit": "Basic Psychology",
    "part": "A",
    "difficulty": "hard",
    "qType": "vignette",
    "question": "A 26-year-old architect presents after a 10-day period during which she slept two hours a night, spoke rapidly, invested her entire life savings in an unproven scheme, and believed she possessed telepathic access to global stock markets, requiring psychiatric hospitalization. She has never had a depressive episode. Her DSM-5 diagnosis is:",
    "options": {
      "a": "Cyclothymic Disorder",
      "b": "Bipolar II Disorder",
      "c": "Bipolar I Disorder",
      "d": "Schizoaffective Disorder"
    },
    "answer": "c",
    "explanation": "A single lifetime full manic episode (marked impairment, hospitalization, or psychotic grandiosity) establishes Bipolar I Disorder—a prior Major Depressive episode is NOT required. Bipolar II requires hypomania (without hospitalization/psychosis) PLUS at least one Major Depressive episode."
  },
  {
    "id": "bp_107",
    "topic": "abnormal_psychology",
    "unit": "Basic Psychology",
    "part": "A",
    "difficulty": "moderate",
    "qType": "vignette",
    "question": "Ten days after surviving a severe highway bus crash, a passenger experiences intrusive flashbacks, hypervigilance, nightmares, and avoidance of vehicles, which completely resolve by Day 24 post-accident. Under DSM-5 duration boundaries, this transient trauma presentation is classified as:",
    "options": {
      "a": "Generalized Anxiety Disorder",
      "b": "Panic Disorder with Agoraphobia",
      "c": "Acute Stress Disorder",
      "d": "Posttraumatic Stress Disorder"
    },
    "answer": "c",
    "explanation": "Acute Stress Disorder applies to severe post-trauma symptoms lasting between 3 days and 1 month after exposure. Posttraumatic Stress Disorder (PTSD) is diagnosed only when those symptom clusters persist for longer than 1 month."
  },
  {
    "id": "bp_108",
    "topic": "abnormal_psychology",
    "unit": "Basic Psychology",
    "part": "A",
    "difficulty": "hard",
    "qType": "vignette",
    "question": "Client X is tormented by unwanted, distressing urges that her hands are lethally contaminated and spends three hours daily scrubbing until raw, wishing she could stop. Client Y stubbornly reorganizes office spreadsheets for hours until midnight because he genuinely prides himself on rigid rule adherence and refuses to delegate imperfect work. Clinically, Client X and Client Y exhibit respectively:",
    "options": {
      "a": "Generalized Anxiety Disorder and Avoidant Personality Disorder",
      "b": "Specific Phobia and Schizotypal Personality Disorder",
      "c": "OCPD (ego-dystonic perfectionism) and OCD (ego-syntonic ritualism)",
      "d": "OCD (ego-dystonic obsessions/compulsions) and OCPD (ego-syntonic perfectionism)"
    },
    "answer": "d",
    "explanation": "OCD features intrusive, ego-dystonic (unwanted/alien) obsessions and anxiety-reducing compulsions, whereas Obsessive-Compulsive Personality Disorder (OCPD, Cluster C) features pervasive, ego-syntonic perfectionism, orderliness, and control that the person views as reasonable."
  },
  {
    "id": "bp_109",
    "topic": "abnormal_psychology",
    "unit": "Basic Psychology",
    "part": "A",
    "difficulty": "hard",
    "qType": "multi_statement",
    "question": "Assess the following clinical and neurobiological statements regarding Schizophrenia:\nI. Positive symptoms represent excesses or distortions of normal experience, such as auditory hallucinations and persecutory delusions.\nII. Negative symptoms reflect behavioral deficits, including avolition (lack of motivation), alogia (poverty of speech), and flat affect.\nIII. Mesolimbic dopamine pathway hyperactivity is primarily implicated in positive symptoms.\nIV. A DSM-5 diagnosis of Schizophrenia requires at least 2 weeks of continuous disturbance without negative symptoms.\nWhich statements are CORRECT?",
    "options": {
      "a": "II, III, and IV only",
      "b": "I, III, and IV only",
      "c": "I, II, and IV only",
      "d": "I, II, and III only"
    },
    "answer": "d",
    "explanation": "Statements I, II, and III correctly reflect positive vs. negative symptoms and mesolimbic dopaminergic hyperactivity. Statement IV is false because DSM-5 requires at least 6 months of continuous disturbance (with at least 1 month of active-phase Criterion A symptoms)."
  },
  {
    "id": "bp_110",
    "topic": "abnormal_psychology",
    "unit": "Basic Psychology",
    "part": "A",
    "difficulty": "moderate",
    "qType": "vignette",
    "question": "Following an acute psychological crisis, a corporate accountant vanishes from Bengaluru and is found three weeks later working calmly as a bakery clerk in Mysuru under a new name, with complete inability to recall his past identity or how he traveled there. Which DSM-5 diagnosis best matches this profile?",
    "options": {
      "a": "Schizoid Personality Disorder",
      "b": "Dissociative Amnesia with Dissociative Fugue",
      "c": "Dissociative Identity Disorder",
      "d": "Somatic Symptom Disorder"
    },
    "answer": "b",
    "explanation": "Purposeful wandering or bewildered travel paired with inability to recall one's autobiography/identity following severe stress defines Dissociative Amnesia with dissociative fugue specifier. Dissociative Identity Disorder involves two or more distinct alternating personality states rather than a single fugue episode."
  },
  {
    "id": "bp_111",
    "topic": "abnormal_psychology",
    "unit": "Basic Psychology",
    "part": "A",
    "difficulty": "hard",
    "qType": "vignette",
    "question": "Rajesh works nights as a solo archivist, has no desire for friendships or romance, and feels completely indifferent to either praise or criticism from coworkers. By contrast, Priya desperately longs for close relationships yet declines every social invitation out of overwhelming dread of embarrassment and rejection. Rajesh and Priya align respectively with:",
    "options": {
      "a": "Paranoid PD (Cluster A) and Borderline PD (Cluster B)",
      "b": "Schizotypal PD (Cluster A) and Dependent PD (Cluster C)",
      "c": "Avoidant PD (Cluster C) and Schizoid PD (Cluster A)",
      "d": "Schizoid PD (Cluster A) and Avoidant PD (Cluster C)"
    },
    "answer": "d",
    "explanation": "Both disorders involve social isolation, but for opposite motives: Schizoid PD (Cluster A) displays genuine emotional detachment and indifference to intimacy, whereas Avoidant PD (Cluster C) intensely craves connection yet avoids others due to fear of criticism and inadequacy."
  },
  {
    "id": "bp_112",
    "topic": "abnormal_psychology",
    "unit": "Basic Psychology",
    "part": "A",
    "difficulty": "moderate",
    "qType": "vignette",
    "question": "A young client exhibits frantic panic whenever a romantic partner arrives 15 minutes late, alternates rapidly between idolizing and furiously devaluing her therapist ('splitting'), engages in impulsive spending, and struggles with chronic feelings of emptiness. Which Cluster B personality disorder fits best?",
    "options": {
      "a": "Antisocial Personality Disorder",
      "b": "Borderline Personality Disorder",
      "c": "Narcissistic Personality Disorder",
      "d": "Histrionic Personality Disorder"
    },
    "answer": "b",
    "explanation": "Borderline Personality Disorder (Cluster B) is marked by intense fear of abandonment, unstable self-image, affective instability, idealization/devaluation ('splitting'), and impulsivity. Histrionic emphasizes theatrical attention-seeking, while Narcissistic centers on grandiosity and lack of empathy."
  },
  {
    "id": "bp_113",
    "topic": "psychotherapies",
    "unit": "Basic Psychology",
    "part": "A",
    "difficulty": "moderate",
    "qType": "vignette",
    "question": "To treat a severe elevator phobia, a behavior therapist trains the client in progressive deep muscle relaxation, constructs a 10-step hierarchy from looking at elevator photos to riding alone to the 20th floor, and pairs each step gradually with calm breathing. Joseph Wolpe named this core counterconditioning mechanism:",
    "options": {
      "a": "Flooding via prolonged unreinforced implosion",
      "b": "Systematic desensitization via reciprocal inhibition",
      "c": "Aversive conditioning via unpleasant stimulus pairing",
      "d": "Operant extinction via differential token reinforcement"
    },
    "answer": "b",
    "explanation": "Wolpe's systematic desensitization applies reciprocal inhibition—pairing relaxation (parasympathetic calm) with graded anxiety hierarchy cues because a nervous system cannot simultaneously sustain muscular relaxation and intense panic. Flooding skips gradual hierarchies for immediate full-intensity exposure."
  },
  {
    "id": "bp_114",
    "topic": "psychotherapies",
    "unit": "Basic Psychology",
    "part": "A",
    "difficulty": "hard",
    "qType": "vignette",
    "question": "Instead of building a gradual hierarchy, a clinician places a claustrophobic volunteer safely inside a stationary enclosed room with the therapist present and prevents escape for 90 continuous minutes until physiological panic peaks and naturally extinguishes. Which behavioral technique is being applied?",
    "options": {
      "a": "Covert sensitization",
      "b": "Participant modeling",
      "c": "Systematic desensitization",
      "d": "Flooding"
    },
    "answer": "d",
    "explanation": "Flooding exposes the client directly to the maximum-fear Conditioned Stimulus without relaxation training or escape until anxiety habituates and extinguishes. Systematic desensitization uses graduated exposure paired with relaxation."
  },
  {
    "id": "bp_115",
    "topic": "psychotherapies",
    "unit": "Basic Psychology",
    "part": "A",
    "difficulty": "moderate",
    "qType": "vignette",
    "question": "In a residential psychiatric rehabilitation unit, patients earn colored plastic chips whenever they attend morning hygiene checks, tidy beds, and participate in group therapy; they can later redeem chips for extra recreational screen time or private lounge access. This ward-wide intervention applies:",
    "options": {
      "a": "A token economy grounded in operant secondary reinforcement",
      "b": "Rational-emotive disputation of core beliefs",
      "c": "Classical higher-order counterconditioning",
      "d": "Client-centered unconditional positive regard"
    },
    "answer": "a",
    "explanation": "A token economy systematically delivers conditioned/secondary reinforcers (tokens/chips) immediately upon target adaptive behaviors, exchangeable later for primary or backup privileges—grounded directly in Skinnerian operant conditioning."
  },
  {
    "id": "bp_116",
    "topic": "psychotherapies",
    "unit": "Basic Psychology",
    "part": "A",
    "difficulty": "hard",
    "qType": "vignette",
    "question": "After failing to win a promotion, an employee tells his therapist, 'My boss rejected me, so I must be completely worthless and everyone will always reject me.' Using Albert Ellis's ABC model in Rational Emotive Behavior Therapy (REBT), the therapist explains that the employee's paralyzing depression (C) stems directly from:",
    "options": {
      "a": "The promotion denial event (A) causing inevitable biological distress (C)",
      "b": "Repressed childhood Oedipal transference projected onto the manager",
      "c": "Failure to receive secondary operant token reinforcement at work",
      "d": "Absolutist irrational beliefs (B) rather than the promotion denial (A) itself"
    },
    "answer": "d",
    "explanation": "In Ellis's ABC(DE) model, Activating events (A) do not automatically produce emotional Consequences (C); instead, rigid, absolutist 'must/should' Beliefs (B) mediate distress and must be actively challenged through Disputation (D) to yield Effective new philosophies (E)."
  },
  {
    "id": "bp_117",
    "topic": "psychotherapies",
    "unit": "Basic Psychology",
    "part": "A",
    "difficulty": "moderate",
    "qType": "vignette",
    "question": "A depressed student earns an 88% on her mid-term exam yet fixates on the two questions she missed, concluding, 'I am hopeless, university classes are impossible, and my future career is ruined.' In Aaron Beck's Cognitive Therapy, this sweeping despair across self, world, and future illustrates:",
    "options": {
      "a": "Beck's negative cognitive triad combined with selective abstraction",
      "b": "Rogers's incongruence combined with unconditional empathy",
      "c": "Freud's primary process thinking combined with displacement",
      "d": "Ellis's reciprocal inhibition combined with aversive framing"
    },
    "answer": "a",
    "explanation": "Aaron Beck identified the Negative Cognitive Triad—pessimistic schemas about the self ('I am hopeless'), the world/current circumstances ('classes are impossible'), and the future ('career is ruined')—sustained by distortions such as selective abstraction and catastrophizing."
  },
  {
    "id": "bp_118",
    "topic": "psychotherapies",
    "unit": "Basic Psychology",
    "part": "A",
    "difficulty": "hard",
    "qType": "vignette",
    "question": "Six months into psychoanalysis, a client suddenly accuses her soft-spoken therapist of being controlling and judgmental—mirroring the exact phrases she once used toward her authoritarian father—while simultaneously 'forgetting' to attend sessions exploring her childhood. Psychoanalysts identify these two clinical phenomena respectively as:",
    "options": {
      "a": "Countertransference and dream latent content",
      "b": "Sublimation and unconditional positive regard",
      "c": "Transference and resistance",
      "d": "Flooding and extinction burst"
    },
    "answer": "c",
    "explanation": "Transference occurs when the client unconsciously redirects emotional expectations from past key figures (like a parent) onto the therapist; Resistance manifests through missed appointments, silence, or topic avoidance that blocks painful unconscious material from surfacing."
  },
  {
    "id": "bp_119",
    "topic": "psychotherapies",
    "unit": "Basic Psychology",
    "part": "A",
    "difficulty": "moderate",
    "qType": "matching",
    "question": "Match each psychotherapeutic pioneer (List I) with their signature therapeutic principle (List II):\nList I: (P) Carl Rogers  (Q) Viktor Frankl  (R) Joseph Wolpe  (S) Aaron Beck\nList II: (1) Socratic questioning of automatic negative cognitive schemas  (2) Logotherapy helping clients discover existential meaning in suffering  (3) Empathy, congruence, and unconditional positive regard  (4) Reciprocal inhibition pairing relaxation with graded fear cues",
    "options": {
      "a": "P-3, Q-4, R-2, S-1",
      "b": "P-2, Q-3, R-1, S-4",
      "c": "P-3, Q-2, R-4, S-1",
      "d": "P-1, Q-2, R-4, S-3"
    },
    "answer": "c",
    "explanation": "Carl Rogers developed Client-Centered Therapy (empathy, congruence, UPR); Viktor Frankl founded Logotherapy (search for meaning); Joseph Wolpe developed Systematic Desensitization (reciprocal inhibition); and Aaron Beck pioneered Cognitive Therapy (Socratic restructuring of cognitive schemas)."
  },
  {
    "id": "bp_120",
    "topic": "psychotherapies",
    "unit": "Basic Psychology",
    "part": "A",
    "difficulty": "moderate",
    "qType": "matching",
    "question": "Match each biomedical psychiatric intervention (List I) with its primary clinical indication or mechanism (List II):\nList I: (P) Lithium carbonate  (Q) First-generation antipsychotics  (R) SSRIs (e.g., fluoxetine)  (S) Electroconvulsive therapy (ECT)\nList II: (1) Severe treatment-resistant major depression or acute suicidality  (2) Mood stabilization in Bipolar I manic/depressive prophylaxis  (3) Dopamine D2 receptor blockade reducing positive psychosis  (4) Selective serotonin reuptake inhibition for MDD and OCD",
    "options": {
      "a": "P-3, Q-2, R-1, S-4",
      "b": "P-2, Q-4, R-3, S-1",
      "c": "P-1, Q-3, R-4, S-2",
      "d": "P-2, Q-3, R-4, S-1"
    },
    "answer": "d",
    "explanation": "Lithium is the gold-standard mood stabilizer for Bipolar disorder; typical antipsychotics block D2 receptors to treat positive schizophrenia symptoms; SSRIs block serotonin reuptake in depression/OCD; and modified ECT (under anesthesia/muscle relaxants) treats severe refractory depression."
  },
  {
    "id": "ra_001",
    "topic": "research_designs",
    "unit": "Research Aptitude",
    "part": "A",
    "difficulty": "moderate",
    "qType": "vignette",
    "question": "An HR consultant evaluates a new negotiation training module by assigning Plant A's 40 sales managers to the workshop while leaving Plant B's 40 managers as an untreated comparison group. Why does this design qualify as quasi-experimental rather than true experimental?",
    "options": {
      "a": "The independent variable was deliberately manipulated across two operational plants",
      "b": "Intact organizational groups were compared without random assignment of individuals",
      "c": "The sample size of eighty total managers lacked sufficient statistical power",
      "d": "Post-test negotiation scores were measured at the conclusion of the workshop"
    },
    "answer": "b",
    "explanation": "A true experiment requires both IV manipulation and random assignment of individual participants to conditions so baseline differences balance probabilistically. Comparing intact plants (Plant A vs. Plant B) introduces selection bias and constitutes a quasi-experiment."
  },
  {
    "id": "ra_002",
    "topic": "research_designs",
    "unit": "Research Aptitude",
    "part": "A",
    "difficulty": "moderate",
    "qType": "vignette",
    "question": "To study whether childhood exposure to chronic urban lead levels impairs adult executive functioning, researchers compare existing cognitive scores of adults raised near former industrial smelters against adults raised in lead-free suburbs. Because lead exposure already occurred naturally and cannot be ethically assigned, this is an:",
    "options": {
      "a": "Solomon four-group experimental design",
      "b": "Randomized crossover clinical trial",
      "c": "Counterbalanced within-subjects design",
      "d": "Ex post facto research design"
    },
    "answer": "d",
    "explanation": "Ex post facto ('after the fact') research investigates pre-existing groups differing on an attribute or past exposure that cannot be ethically or practically manipulated. Solomon four-group and crossover trials require random assignment and active IV manipulation."
  },
  {
    "id": "ra_003",
    "topic": "research_designs",
    "unit": "Research Aptitude",
    "part": "A",
    "difficulty": "hard",
    "qType": "vignette",
    "question": "A training evaluator worries that administering a pretest on diversity biases might alert employees to the study's purpose and amplify how strongly they react to a subsequent DEI workshop. Which experimental design explicitly tests and isolates this pretest-by-treatment sensitization threat?",
    "options": {
      "a": "Static-Group Comparison Design",
      "b": "ABAB Single-Case Reversal Design",
      "c": "Solomon Four-Group Design",
      "d": "One-Group Pretest-Posttest Design"
    },
    "answer": "c",
    "explanation": "The Solomon Four-Group Design crosses random assignment to Treatment vs. Control with Pretest vs. No-Pretest across four groups, allowing researchers to test whether the pretest itself alters post-test scores or interacts with the intervention. One-group and static-group designs cannot isolate testing sensitization."
  },
  {
    "id": "ra_004",
    "topic": "research_designs",
    "unit": "Research Aptitude",
    "part": "A",
    "difficulty": "hard",
    "qType": "assertion_reason",
    "question": "Assertion (A): Random assignment of participants to treatment and control conditions primarily strengthens the internal validity of an experiment.\nReason (R): Random sampling from a target population primarily strengthens external validity by ensuring sample representativeness.\nChoose the correct option:",
    "options": {
      "a": "Both A and R are true, and R correctly explains A",
      "b": "Both A and R are true, but R fails to explain A",
      "c": "A is true as stated, whereas R is factually false",
      "d": "A is factually false, whereas R is true as stated"
    },
    "answer": "b",
    "explanation": "Both A and R are accurate: random assignment equates groups probabilistically on nuisance variables (internal validity), whereas random sampling enables generalization back to the broader population (external validity). However, R describes external validity rather than explaining why random assignment improves internal validity."
  },
  {
    "id": "ra_005",
    "topic": "research_designs",
    "unit": "Research Aptitude",
    "part": "A",
    "difficulty": "moderate",
    "qType": "vignette",
    "question": "An ergonomics researcher tests four keyboard layouts using the same 24 typists across all four layouts, arranging presentation order via a 4×4 balanced Latin Square. Why did the researcher select a Latin Square within-subjects design rather than a simple between-subjects design?",
    "options": {
      "a": "To allow each typist to choose their preferred keyboard layout voluntarily",
      "b": "To eliminate the need for operationalizing typing speed as a dependent measure",
      "c": "To control systematic order and practice effects while removing inter-subject error variance",
      "d": "To convert nominal typing layouts into ratio-scale continuous predictors"
    },
    "answer": "c",
    "explanation": "Within-subjects designs eliminate between-person baseline skill variance (increasing statistical power), while a Latin Square counterbalances condition sequences so each layout occupies every ordinal position equally, neutralizing practice and fatigue order effects."
  },
  {
    "id": "ra_006",
    "topic": "research_designs",
    "unit": "Research Aptitude",
    "part": "A",
    "difficulty": "hard",
    "qType": "vignette",
    "question": "An HR director selects the lowest-scoring 10% of salespeople from a single noisy monthly quota report and enrolls them in a 2-hour pep talk; the next month, their average sales jump noticeably closer to the company mean. Before crediting the pep talk, which methodological threat to internal validity must be ruled out?",
    "options": {
      "a": "Statistical regression to the mean",
      "b": "Differential experimental attrition",
      "c": "Double-blind experimenter expectancy",
      "d": "Cross-sectional cohort confounding"
    },
    "answer": "a",
    "explanation": "Selecting extreme outliers on an imperfectly reliable metric guarantees that random measurement error will drift back toward the population mean on retesting—known as statistical regression to the mean. A randomized untreated low-scoring control group is needed to separate true gains from regression."
  },
  {
    "id": "ra_007",
    "topic": "research_designs",
    "unit": "Research Aptitude",
    "part": "A",
    "difficulty": "hard",
    "qType": "vignette",
    "question": "Over a six-month classroom stress intervention, clinical interns initially score student anxiety strictly using manual checklists, but by Month 6 they become fatigued and subconsciously assign lenient ratings—making post-test anxiety appear lower even in the control group. This threat to internal validity is:",
    "options": {
      "a": "History threat",
      "b": "Instrumentation threat",
      "c": "Selection-mortality interaction",
      "d": "Maturation threat"
    },
    "answer": "b",
    "explanation": "Instrumentation occurs when changes in the measuring device, calibration, or human rater standards (fatigue, leniency drift) alter scores between pretest and post-test. Maturation reflects biological/developmental changes in participants, while History reflects outside events."
  },
  {
    "id": "ra_008",
    "topic": "research_designs",
    "unit": "Research Aptitude",
    "part": "A",
    "difficulty": "hard",
    "qType": "vignette",
    "question": "In a 12-week mindfulness RCT for hospital nurses, 40% of the most burned-out nurses in the treatment arm drop out due to time demands, whereas almost all control-arm nurses finish the study. At post-test, treatment completers show lower burnout than controls purely because high-burnout cases exited. This exemplifies:",
    "options": {
      "a": "Temporal maturation bias",
      "b": "Pretest sensitization interaction",
      "c": "Demand characteristic reactivity",
      "d": "Differential attrition (experimental mortality)"
    },
    "answer": "d",
    "explanation": "Differential attrition (mortality) threatens internal validity when participants drop out unevenly across conditions based on traits correlated with the outcome, destroying initial random equivalence between groups."
  },
  {
    "id": "ra_009",
    "topic": "research_designs",
    "unit": "Research Aptitude",
    "part": "A",
    "difficulty": "moderate",
    "qType": "vignette",
    "question": "A cross-sectional study comparing 20-year-olds and 65-year-olds on digital interface adaptability finds sharp age gaps and concludes cognitive decline destroys tech fluency after age 60. What primary methodological flaw undermines this causal age conclusion?",
    "options": {
      "a": "Practice effects from repeated exposure to the same cognitive test",
      "b": "Selective participant attrition across decades of follow-up",
      "c": "Cohort effects confounding generational exposure with biological aging",
      "d": "Instrumentation drift across identical computer testing terminals"
    },
    "answer": "c",
    "explanation": "Cross-sectional studies compare different age groups at one time point, confounding true biological aging with generational cohort differences (e.g., growing up with smartphones vs. late-life adoption). Practice effects and long-term attrition apply to longitudinal designs."
  },
  {
    "id": "ra_010",
    "topic": "research_designs",
    "unit": "Research Aptitude",
    "part": "A",
    "difficulty": "moderate",
    "qType": "concept",
    "question": "How does a double-blind randomized controlled trial improve methodological rigor over a single-blind trial?",
    "options": {
      "a": "It eliminates the need for random assignment to treatment and control conditions",
      "b": "It converts self-reported symptom scales into ratio-level physiological indices",
      "c": "It prevents selective dropout and controls historical events outside the clinic",
      "d": "It controls both participant placebo expectations and researcher expectancy bias"
    },
    "answer": "d",
    "explanation": "Single-blind protocols mask condition assignment only from participants (controlling placebo/expectancy effects), whereas double-blind protocols also mask assignment from researchers/assessors (additionally controlling Rosenthal experimenter expectancy bias)."
  },
  {
    "id": "ra_011",
    "topic": "research_designs",
    "unit": "Research Aptitude",
    "part": "A",
    "difficulty": "hard",
    "qType": "matching",
    "question": "Match each qualitative inquiry tradition (List I) with its defining analytic purpose (List II):\nList I: (P) Ethnography  (Q) Phenomenology  (R) Grounded Theory  (S) Single Case Study\nList II: (1) Inductively building a conceptual theory directly from iterative coded data  (2) Deep contextual examination of a rare individual or bounded event  (3) Immersive observation of shared norms inside an intact cultural group  (4) Capturing the lived subjective essence of an experience across participants",
    "options": {
      "a": "P-3, Q-4, R-1, S-2",
      "b": "P-3, Q-1, R-4, S-2",
      "c": "P-1, Q-4, R-3, S-2",
      "d": "P-4, Q-3, R-2, S-1"
    },
    "answer": "a",
    "explanation": "Ethnography studies shared culture via immersion; Phenomenology uncovers lived subjective essences; Grounded Theory (Glaser & Strauss) builds inductive explanatory theory from coded data; Case Studies examine rare bounded instances deeply."
  },
  {
    "id": "ra_012",
    "topic": "research_designs",
    "unit": "Research Aptitude",
    "part": "A",
    "difficulty": "moderate",
    "qType": "multi_statement",
    "question": "Evaluate the following statements distinguishing Basic, Applied, and Action Research:\nI. Basic research advances universal theoretical understanding without immediate commercial deployment.\nII. Applied research tests scientific theories to solve specific practical problems across organizational or clinical settings.\nIII. Action research follows a participatory spiral (Plan → Act → Observe → Reflect) led by practitioners to refine local practices.\nIV. Action research requires large nationally representative probability samples before any local intervention occurs.\nWhich statements are CORRECT?",
    "options": {
      "a": "II, III, and IV only",
      "b": "I, II, and IV only",
      "c": "I, III, and IV only",
      "d": "I, II, and III only"
    },
    "answer": "d",
    "explanation": "Basic, Applied, and Action Research align with Statements I–III (Kurt Lewin pioneered the cyclical Plan-Act-Observe-Reflect action model). Statement IV is false because action research targets localized, context-specific problem improvement rather than national probability generalization."
  },
  {
    "id": "ra_013",
    "topic": "variables_hypotheses",
    "unit": "Research Aptitude",
    "part": "A",
    "difficulty": "hard",
    "qType": "vignette",
    "question": "An I/O team tests two variables alongside Leader Humility (X) and Team Innovation (Y): Psychological Safety (M) transmits the positive effect of X onto Y (X → M → Y), whereas Task Interdependence (Z) alters the slope so X boosts Y strongly when Z is high but weakly when Z is low. Statistically, M and Z function respectively as:",
    "options": {
      "a": "Antecedent and suppressor",
      "b": "Moderator and mediator",
      "c": "Mediator and moderator",
      "d": "Confounder and criterion"
    },
    "answer": "c",
    "explanation": "A Mediator (Psychological Safety) explains the generative causal mechanism through which X affects Y (X → M → Y), whereas a Moderator (Task Interdependence) sets a boundary condition modifying the strength or direction of the X–Y relationship."
  },
  {
    "id": "ra_014",
    "topic": "variables_hypotheses",
    "unit": "Research Aptitude",
    "part": "A",
    "difficulty": "moderate",
    "qType": "vignette",
    "question": "In a study testing whether standing desks raise call-center productivity, every worker given a standing desk also receives a brand-new dual-screen monitor, while seated workers keep sluggish single screens. Here, monitor quality compromises causal inference by acting as a:",
    "options": {
      "a": "Stratified moderator",
      "b": "Mediating mechanism",
      "c": "Confounding variable",
      "d": "Random sampling error"
    },
    "answer": "c",
    "explanation": "A confounding variable is an extraneous factor that covaries systematically with the independent variable (standing desks always paired with faster dual monitors), making it impossible to separate desk posture from hardware effects."
  },
  {
    "id": "ra_015",
    "topic": "variables_hypotheses",
    "unit": "Research Aptitude",
    "part": "A",
    "difficulty": "hard",
    "qType": "assertion_reason",
    "question": "Assertion (A): In statistical mediation analysis, entering a true mediator into the regression equation substantially reduces the direct effect between X and Y.\nReason (R): A moderating variable is tested by examining whether the cross-product interaction term (X × Z) significantly predicts Y.\nChoose the correct option:",
    "options": {
      "a": "Both A and R are true, and R correctly explains A",
      "b": "Both A and R are true, but R fails to explain A",
      "c": "A is true as stated, whereas R is factually false",
      "d": "A is factually false, whereas R is true as stated"
    },
    "answer": "b",
    "explanation": "Both statements are statistically accurate: mediation absorbs variance from the direct c' path, and moderation is tested via an X × Z interaction term. However, R describes how moderation is tested rather than explaining why mediation reduces the direct path."
  },
  {
    "id": "ra_016",
    "topic": "variables_hypotheses",
    "unit": "Research Aptitude",
    "part": "A",
    "difficulty": "moderate",
    "qType": "vignette",
    "question": "Before testing whether workplace bullying elevates chronic stress, a doctoral researcher defines 'chronic stress' specifically as 'morning salivary cortisol concentration in nmol/L combined with scores on Cohen's 10-item Perceived Stress Scale.' Specifying this exact measurement procedure creates an:",
    "options": {
      "a": "Criterion contamination index",
      "b": "Directional null hypothesis",
      "c": "Construct validity matrix",
      "d": "Operational definition"
    },
    "answer": "d",
    "explanation": "An operational definition translates an abstract psychological construct into concrete, observable, replicable measurement operations or manipulations. Criterion contamination occurs when irrelevant variance biases an outcome measure."
  },
  {
    "id": "ra_017",
    "topic": "variables_hypotheses",
    "unit": "Research Aptitude",
    "part": "A",
    "difficulty": "hard",
    "qType": "vignette",
    "question": "Testing a newly engineered antidepressant against a placebo at α = 0.05, researchers specify a one-tailed directional hypothesis predicting solely that the drug reduces depression; unexpectedly, the drug sharply WORSENS depression compared to placebo. What methodological risk of one-tailed testing does this reveal?",
    "options": {
      "a": "Complete elimination of statistical power for detecting positive treatment efficacy",
      "b": "Conversion of interval depression scores into nominal categorical frequencies",
      "c": "Automatic inflation of Type I false-positive errors across both extremes simultaneously",
      "d": "Statistical inability to claim significance for an unexpected effect in the opposite tail"
    },
    "answer": "d",
    "explanation": "A one-tailed test concentrates the entire α = 0.05 rejection region into one predicted tail, increasing power in that direction at the severe cost of ignoring statistically large—and clinically dangerous—effects occurring in the unpredicted opposite direction."
  },
  {
    "id": "ra_018",
    "topic": "variables_hypotheses",
    "unit": "Research Aptitude",
    "part": "A",
    "difficulty": "moderate",
    "qType": "vignette",
    "question": "An aviation safety board tests a sleepiness alert algorithm: H0 states the algorithm adds zero crash reduction over existing alarms. Concluding the algorithm works when it actually offers zero real benefit, versus discarding an algorithm that actually saves lives, represent respectively:",
    "options": {
      "a": "Type I error (α) and Type II error (β)",
      "b": "Beta criterion and sensitivity index (d')",
      "c": "Sampling error and instrumentation drift",
      "d": "Type II error (β) and Type I error (α)"
    },
    "answer": "a",
    "explanation": "Falsely rejecting a true H0 (false positive—adopting an ineffective device) is Type I error (α). Failing to reject a false H0 (false negative—missing a truly effective lifesaving device) is Type II error (β)."
  },
  {
    "id": "ra_019",
    "topic": "variables_hypotheses",
    "unit": "Research Aptitude",
    "part": "A",
    "difficulty": "hard",
    "qType": "assertion_reason",
    "question": "Assertion (A): Tightening the significance threshold from α = 0.05 to α = 0.01 without increasing sample size increases the probability of committing a Type II error (β).\nReason (R): Lowering α makes the null-hypothesis rejection region stricter, reducing statistical power (1 − β) to detect true modest effects.\nChoose the correct option:",
    "options": {
      "a": "Both A and R are true, and R correctly explains A",
      "b": "Both A and R are true, but R fails to explain A",
      "c": "A is true as stated, whereas R is factually false",
      "d": "A is factually false, whereas R is true as stated"
    },
    "answer": "a",
    "explanation": "Both A and R are true, and R directly explains A: with sample size and effect size fixed, making it harder to reject H0 (smaller α) reduces Type I errors at the direct cost of more missed real effects (higher β, lower power 1 − β)."
  },
  {
    "id": "ra_020",
    "topic": "variables_hypotheses",
    "unit": "Research Aptitude",
    "part": "A",
    "difficulty": "moderate",
    "qType": "multi_statement",
    "question": "Which of the following methodological adjustments will INCREASE the statistical power (1 − β) of a hypothesis test?\nI. Increasing the sample size (N) per condition.\nII. Increasing the reliability of measurement instruments to shrink error variance.\nIII. Shifting from α = 0.05 to a much stricter α = 0.001 criterion.\nIV. Studying a stronger experimental manipulation with a larger true effect size (d).\nWhich adjustments increase power?",
    "options": {
      "a": "II, III, and IV only",
      "b": "I, III, and IV only",
      "c": "I, II, and III only",
      "d": "I, II, and IV only"
    },
    "answer": "d",
    "explanation": "Power rises with larger N (I), lower measurement noise/error variance (II), and larger true effect size (IV). Tightening α from 0.05 to 0.001 (III) shrinks the rejection region and REDUCES statistical power."
  },
  {
    "id": "ra_021",
    "topic": "variables_hypotheses",
    "unit": "Research Aptitude",
    "part": "A",
    "difficulty": "hard",
    "qType": "calculation",
    "question": "A researcher compares 4 independent leadership training methods by running all 6 possible pairwise independent-samples t-tests, each at nominal α = 0.05, instead of running an omnibus One-Way ANOVA. Using the family-wise error formula 1 − (1 − α)^k (where k = 6), what is the approximate inflated probability of making at least one Type I error across the 6 tests?",
    "options": {
      "a": "5.0%",
      "b": "15.0%",
      "c": "26.5%",
      "d": "73.5%"
    },
    "answer": "c",
    "explanation": "With k = 6 independent comparisons at α = 0.05, family-wise Type I error = 1 − (0.95)^6 ≈ 1 − 0.735 = 0.265 (26.5%), more than five times the nominal 5% rate. 73.5% is the probability of making NO Type I errors across all six tests."
  },
  {
    "id": "ra_022",
    "topic": "variables_hypotheses",
    "unit": "Research Aptitude",
    "part": "A",
    "difficulty": "hard",
    "qType": "multi_statement",
    "question": "Consider common misconceptions about p-values in psychological research (assuming α = 0.05 and observed p = 0.02):\nI. Assuming H0 is true, there is a 2% probability of observing results at least as extreme as the sample data.\nII. There is strictly a 2% probability that the null hypothesis itself is true.\nIII. A p-value of 0.02 guarantees that the psychological effect is practically large and clinically meaningful.\nIV. At α = 0.05, p = 0.02 leads to rejecting the null hypothesis.\nWhich statements are INCORRECT?",
    "options": {
      "a": "II and IV only",
      "b": "I and IV only",
      "c": "II and III only",
      "d": "I and III only"
    },
    "answer": "c",
    "explanation": "Statements I and IV are correct definitions of a p-value and decision rule. Statements II and III are classic fallacies: p does NOT give P(H0 is true | data), nor does statistical significance measure practical effect size (which requires Cohen's d or η²)."
  },
  {
    "id": "ra_023",
    "topic": "sampling_techniques",
    "unit": "Research Aptitude",
    "part": "A",
    "difficulty": "moderate",
    "qType": "vignette",
    "question": "To survey mental well-being across 120 national branch offices, an HR researcher randomly picks 10 entire branch offices and administers the questionnaire to every employee inside those 10 offices, rather than sampling employees across all 120 branches. This probability design is:",
    "options": {
      "a": "Stratified random sampling",
      "b": "Quota sampling",
      "c": "Systematic sampling",
      "d": "Cluster sampling"
    },
    "answer": "d",
    "explanation": "Cluster sampling randomly selects intact heterogeneous natural groups (clusters like schools, clinics, or branches) and assesses all (or a subsample of) units inside chosen clusters. Stratified sampling draws random samples from WITHIN every homogeneous subgroup."
  },
  {
    "id": "ra_024",
    "topic": "sampling_techniques",
    "unit": "Research Aptitude",
    "part": "A",
    "difficulty": "hard",
    "qType": "vignette",
    "question": "In a 5,000-employee firm where female engineers represent only 4% of staff, a researcher wants enough statistical precision to compare male and female burnout separately, so she divides the roster by gender and randomly samples 100 men and 100 women. Which probability sampling method is she using?",
    "options": {
      "a": "Proportionate stratified random sampling",
      "b": "Disproportionate stratified random sampling",
      "c": "Heterogeneous cluster sampling",
      "d": "Non-probability quota sampling"
    },
    "answer": "b",
    "explanation": "Sampling equally (100 men and 100 women) despite a 96%:4% population split oversamples the minority stratum deliberately to ensure adequate subgroup power—defining disproportionate stratified random sampling (unlike non-random quota sampling)."
  },
  {
    "id": "ra_025",
    "topic": "sampling_techniques",
    "unit": "Research Aptitude",
    "part": "A",
    "difficulty": "hard",
    "qType": "vignette",
    "question": "A manufacturing plant maintains an employee shift list sorted strictly in repeating blocks of 10: positions 1–9 are line operators and every 10th position is a floor supervisor. When a researcher picks a random start at #10 and selects every 10th employee (k = 10), why is her sample severely biased?",
    "options": {
      "a": "Simple random sampling fails when the population exceeds one thousand records",
      "b": "Systematic sampling periodicity aligns with the cyclic ordering of the sampling frame",
      "c": "Snowball sampling systematically over-recruits visible supervisory staff",
      "d": "Stratified sampling produces excessive variance when strata sizes are equal"
    },
    "answer": "b",
    "explanation": "Systematic sampling (every k-th entry) yields unbiased samples only when the list order is unrelated to the variables studied; if the list has a periodic cycle matching interval k, every selected case falls into one skewed role (only supervisors)."
  },
  {
    "id": "ra_026",
    "topic": "sampling_techniques",
    "unit": "Research Aptitude",
    "part": "A",
    "difficulty": "moderate",
    "qType": "vignette",
    "question": "For India's National Mental Health Survey, epidemiologists first randomly select states, then randomly sample districts within those states, then select talukas/wards within districts, and finally sample households inside each ward. This hierarchical probability design is:",
    "options": {
      "a": "Purposive judgmental sampling",
      "b": "Proportionate quota sampling",
      "c": "Multistage cluster sampling",
      "d": "Snowball chain-referral sampling"
    },
    "answer": "c",
    "explanation": "Multistage sampling sequentially narrows geographic/administrative clusters from macro (states) to micro (households) via probability selection at each tier, making massive national surveys logistically feasible without a single national citizen roster."
  },
  {
    "id": "ra_027",
    "topic": "sampling_techniques",
    "unit": "Research Aptitude",
    "part": "A",
    "difficulty": "moderate",
    "qType": "vignette",
    "question": "A clinical researcher investigates coping mechanisms among undocumented informal caregivers who distrust official hospitals and appear on no public directory; each interviewed caregiver introduces two trusted peers in similar circumstances. Which sampling technique is most appropriate?",
    "options": {
      "a": "Snowball sampling",
      "b": "Multistage cluster sampling",
      "c": "Systematic sampling",
      "d": "Stratified random sampling"
    },
    "answer": "a",
    "explanation": "Snowball (chain-referral) sampling leverages social trust networks of initial participants to reach hidden, stigmatized, or unlisted populations where probability sampling frames do not exist."
  },
  {
    "id": "ra_028",
    "topic": "sampling_techniques",
    "unit": "Research Aptitude",
    "part": "A",
    "difficulty": "hard",
    "qType": "assertion_reason",
    "question": "Assertion (A): Quota sampling ensures demographic subgroup proportions mirror the population without providing unbiased probability estimates.\nReason (R): In quota sampling, researchers fill preset demographic counts using non-random convenience or judgmental selection rather than random draws.\nChoose the correct option:",
    "options": {
      "a": "Both A and R are true, and R correctly explains A",
      "b": "Both A and R are true, but R fails to explain A",
      "c": "A is true as stated, whereas R is factually false",
      "d": "A is factually false, whereas R is true as stated"
    },
    "answer": "a",
    "explanation": "Both A and R are true, and R explains A: although quota sampling replicates stratified subgroup proportions on paper, filling quotas by convenience introduces selection bias because individuals do not have known, non-zero probabilities of selection."
  },
  {
    "id": "ra_029",
    "topic": "sampling_techniques",
    "unit": "Research Aptitude",
    "part": "A",
    "difficulty": "moderate",
    "qType": "vignette",
    "question": "To understand leadership challenges during hostile corporate takeovers, an OB scholar deliberately recruits 12 former Chief Human Resource Officers who personally steered post-merger downsizings, rejecting ordinary managers without M&A experience. This targeted non-probability approach is:",
    "options": {
      "a": "Haphazard convenience sampling",
      "b": "Purposive (judgmental) sampling",
      "c": "Proportionate quota sampling",
      "d": "Cluster random sampling"
    },
    "answer": "b",
    "explanation": "Purposive (judgmental) sampling intentionally selects information-rich cases possessing specialized expertise or rare lived criteria relevant to the research question, unlike mere convenience sampling of whoever walks by."
  },
  {
    "id": "ra_030",
    "topic": "sampling_techniques",
    "unit": "Research Aptitude",
    "part": "A",
    "difficulty": "hard",
    "qType": "calculation",
    "question": "In a cognitive aptitude benchmark with population standard deviation σ = 24, an initial random sample of n = 36 candidates yields a Standard Error of the Mean (SE) of 4.0 points. To cut the Standard Error in half to 2.0 points, the researcher must increase the sample size to:",
    "options": {
      "a": "108 candidates",
      "b": "576 candidates",
      "c": "144 candidates",
      "d": "72 candidates"
    },
    "answer": "c",
    "explanation": "Standard Error SE = σ / √n. Originally 24 / √36 = 4.0. To halve SE to 2.0, √n must double from 6 to 12, requiring n = 12² = 144 (quadrupling sample size halves SE). Doubling n to 72 reduces SE only to 24 / √72 ≈ 2.83."
  },
  {
    "id": "ra_031",
    "topic": "sampling_techniques",
    "unit": "Research Aptitude",
    "part": "A",
    "difficulty": "moderate",
    "qType": "concept",
    "question": "Which statement accurately differentiates sampling error from non-sampling error in survey research?",
    "options": {
      "a": "Sampling error reflects social desirability distortion, whereas non-sampling error reflects random chance fluctuation",
      "b": "Both sampling and non-sampling errors are completely eliminated whenever census coverage exceeds fifty percent",
      "c": "Non-sampling error decreases automatically when sample size doubles, whereas sampling error rises steadily",
      "d": "Sampling error shrinks as sample size grows, whereas non-sampling biases persist regardless of sample size"
    },
    "answer": "d",
    "explanation": "Sampling error reflects random chance differences between a sample and population (captured by SE = σ/√n, so it shrinks with larger random samples). Non-sampling error (wording bias, non-response, social desirability) cannot be fixed merely by enlarging sample size."
  },
  {
    "id": "ra_032",
    "topic": "sampling_techniques",
    "unit": "Research Aptitude",
    "part": "A",
    "difficulty": "moderate",
    "qType": "matching",
    "question": "Match each sampling challenge (List I) with the optimal sampling strategy (List II):\nList I: (P) Reducing variance across unequal ethnic subgroups  (Q) Recruiting hidden illicit substance users  (R) Auditing every 25th invoice in a 5,000-file ledger  (S) Surveying intact randomly chosen classrooms\nList II: (1) Snowball sampling  (2) Systematic sampling  (3) Cluster sampling  (4) Stratified random sampling",
    "options": {
      "a": "P-4, Q-2, R-1, S-3",
      "b": "P-4, Q-1, R-2, S-3",
      "c": "P-3, Q-1, R-2, S-4",
      "d": "P-1, Q-4, R-3, S-2"
    },
    "answer": "b",
    "explanation": "Stratified random sampling handles subgroup comparisons; Snowball reaches hidden networks; Systematic picks every k-th item in ordered records; Cluster samples intact natural classrooms."
  },
  {
    "id": "ra_033",
    "topic": "psychometrics",
    "unit": "Research Aptitude",
    "part": "A",
    "difficulty": "hard",
    "qType": "matching",
    "question": "Match each psychological variable (List I) to its exact Stevens (1946) measurement scale (List II):\nList I: (P) Psychiatric DSM-5 diagnostic category code  (Q) Single 5-point Likert agreement rating  (R) Standardized Wechsler Deviation IQ score  (S) Simple visual reaction time in milliseconds\nList II: (1) Ordinal scale  (2) Ratio scale  (3) Nominal scale  (4) Interval scale",
    "options": {
      "a": "P-3, Q-1, R-4, S-2",
      "b": "P-3, Q-4, R-1, S-2",
      "c": "P-2, Q-1, R-4, S-3",
      "d": "P-1, Q-3, R-2, S-4"
    },
    "answer": "a",
    "explanation": "Diagnostic labels are purely categorical (Nominal); a single Likert rating has ordered steps without guaranteed equal intervals (Ordinal); IQ has equal standardized SD units with an arbitrary zero (Interval); and reaction time has a true absolute zero (Ratio)."
  },
  {
    "id": "ra_034",
    "topic": "psychometrics",
    "unit": "Research Aptitude",
    "part": "A",
    "difficulty": "hard",
    "qType": "vignette",
    "question": "During a psychometric audit, a consultant writes: 'Because Candidate A scored 140 on the IQ scale and Candidate B scored 70, Candidate A possesses twice as much intelligence; similarly, because Candidate A completed the reaction-time trial in 400 ms versus 200 ms, she was twice as slow.' Which evaluation is strictly valid?",
    "options": {
      "a": "Both ratio statements are mathematically valid because both variables possess equal numerical units",
      "b": "Only the reaction-time ratio claim is valid because reaction time is ratio-scaled while IQ is interval-scaled",
      "c": "Neither statement is valid because psychological abilities and response latencies are both purely ordinal",
      "d": "Only the IQ ratio claim is valid because IQ uses standardized norms while milliseconds vary with hardware"
    },
    "answer": "b",
    "explanation": "Ratios ('twice as much') are meaningful only on a Ratio scale possessing an absolute true zero (0 ms = zero elapsed time). Standardized IQ is an Interval scale without a true zero point (IQ = 0 does not mean complete absence of cognition)."
  },
  {
    "id": "ra_035",
    "topic": "psychometrics",
    "unit": "Research Aptitude",
    "part": "A",
    "difficulty": "hard",
    "qType": "calculation",
    "question": "A 40-item integrity inventory is divided into 20 odd-numbered and 20 even-numbered items; the raw Pearson correlation between the two half-tests is r = 0.60. Applying the Spearman–Brown prophecy formula, what is the estimated full-length split-half reliability of the 40-item test?",
    "options": {
      "a": "0.86",
      "b": "0.75",
      "c": "0.60",
      "d": "0.80"
    },
    "answer": "b",
    "explanation": "For doubling test length from half to full, Spearman-Brown r_full = (2 × r_half) / (1 + r_half) = (2 × 0.60) / (1 + 0.60) = 1.20 / 1.60 = 0.75. Leaving the half-correlation unadjusted (0.60) underestimates full-test reliability."
  },
  {
    "id": "ra_036",
    "topic": "psychometrics",
    "unit": "Research Aptitude",
    "part": "A",
    "difficulty": "hard",
    "qType": "vignette",
    "question": "A psychometrician checks internal consistency for two instruments: Test X consists of 50 dichotomous right/wrong general-knowledge items (scored 0 or 1), while Test Y consists of 20 polytomous 1–7 Likert items measuring work engagement. Which pair of indices fits Test X and Test Y most precisely?",
    "options": {
      "a": "Cohen's kappa (κ) for Test X; Spearman-Brown prophecy for Test Y",
      "b": "Test-retest correlation for Test X; Cohen's kappa (κ) for Test Y",
      "c": "Cronbach's alpha (α) for Test X; KR-20 for Test Y",
      "d": "Kuder-Richardson 20 (KR-20) for Test X; Cronbach's alpha (α) for Test Y"
    },
    "answer": "d",
    "explanation": "KR-20 is the specialized internal consistency formula for dichotomous (0/1) items, whereas Cronbach's alpha generalizes KR-20 to multi-point Likert scales. Cohen's kappa assesses categorical inter-rater agreement rather than item internal consistency."
  },
  {
    "id": "ra_037",
    "topic": "psychometrics",
    "unit": "Research Aptitude",
    "part": "A",
    "difficulty": "moderate",
    "qType": "concept",
    "question": "Why is Cohen's Kappa (κ) preferred over simple percentage agreement when evaluating inter-rater reliability for psychiatric diagnoses?",
    "options": {
      "a": "It adjusts observed agreement for the proportion of agreement expected purely by chance",
      "b": "It converts nominal diagnostic categories into normally distributed interval standard scores",
      "c": "It eliminates rater severity and central tendency bias without requiring multiple raters",
      "d": "It simultaneously estimates both split-half internal consistency and predictive criterion validity"
    },
    "answer": "a",
    "explanation": "Raw percent agreement ignores chance overlap (especially when one diagnostic category is common). Cohen's kappa computes κ = (P_observed − P_chance) / (1 − P_chance), isolating true consensus above random chance."
  },
  {
    "id": "ra_038",
    "topic": "psychometrics",
    "unit": "Research Aptitude",
    "part": "A",
    "difficulty": "moderate",
    "qType": "vignette",
    "question": "To check reliability of a spatial puzzle aptitude test over a 2-week interval without risking participants memorizing exact puzzles from Time 1, a test developer constructs two statistically equated sets of items (Form A at Week 1 and Form B at Week 3). This evaluates:",
    "options": {
      "a": "Inter-rater diagnostic agreement",
      "b": "Parallel-forms (alternate-forms) reliability",
      "c": "Split-half internal consistency reliability",
      "d": "Concurrent criterion validity"
    },
    "answer": "b",
    "explanation": "Administering two equivalent forms (Form A and Form B) across two sessions estimates parallel-forms (delayed alternate-forms) reliability, controlling item-specific memory carryover effects that compromise standard test-retest reliability."
  },
  {
    "id": "ra_039",
    "topic": "psychometrics",
    "unit": "Research Aptitude",
    "part": "A",
    "difficulty": "hard",
    "qType": "assertion_reason",
    "question": "Assertion (A): A psychological inventory with high internal consistency and test-retest reliability is guaranteed to have strong construct validity.\nReason (R): Reliability sets an upper mathematical bound on validity, because random measurement error limits how strongly a score can correlate with any external criterion.\nChoose the correct option:",
    "options": {
      "a": "Both A and R are true, and R correctly explains A",
      "b": "Both A and R are true, but R fails to explain A",
      "c": "A is true as stated, whereas R is factually false",
      "d": "A is factually false, whereas R is true as stated"
    },
    "answer": "d",
    "explanation": "Assertion (A) is false: a scale can be consistently inaccurate (e.g., measuring social anxiety consistently while claiming to measure IQ—reliable yet invalid). Reason (R) is true because maximum possible validity cannot exceed the square root of reliability (r_xy ≤ √r_xx)."
  },
  {
    "id": "ra_040",
    "topic": "psychometrics",
    "unit": "Research Aptitude",
    "part": "A",
    "difficulty": "hard",
    "qType": "calculation",
    "question": "A cognitive screening battery has a standard deviation of SD = 15 and a test-retest reliability coefficient of r = 0.84. Using Classical Test Theory's Standard Error of Measurement formula SEM = SD × √(1 − r), what is the SEM of an individual score?",
    "options": {
      "a": "2.4 points",
      "b": "6.0 points",
      "c": "9.0 points",
      "d": "12.6 points"
    },
    "answer": "b",
    "explanation": "SEM = SD × √(1 − r) = 15 × √(1 − 0.84) = 15 × √0.16 = 15 × 0.40 = 6.0 points. Computing 15 × (1 − 0.84) without taking the square root yields 2.4, and multiplying by 0.84 gives 12.6."
  },
  {
    "id": "ra_041",
    "topic": "psychometrics",
    "unit": "Research Aptitude",
    "part": "A",
    "difficulty": "moderate",
    "qType": "vignette",
    "question": "A panel of five senior I/O professors rates every item on a new HR Certification Exam against a formal syllabus blueprint to verify proportional coverage across HRM, Labor Law, and Psychometrics, regardless of how appealing the wording looks to lay applicants. This establishes:",
    "options": {
      "a": "Content validity",
      "b": "Face validity",
      "c": "Predictive validity",
      "d": "Discriminant validity"
    },
    "answer": "a",
    "explanation": "Content validity requires systematic expert verification (often via Lawshe's Content Validity Ratio) that test items comprehensively sample the intended domain blueprint. Face validity is merely whether a test superficially looks relevant to lay test-takers."
  },
  {
    "id": "ra_042",
    "topic": "psychometrics",
    "unit": "Research Aptitude",
    "part": "A",
    "difficulty": "moderate",
    "qType": "vignette",
    "question": "Before deploying a new coding-simulation test for hiring, a firm administers it to 150 current software engineers and immediately correlates their scores with their supervisors' Q3 performance ratings collected the same week. This validation strategy assesses:",
    "options": {
      "a": "Concurrent criterion validity",
      "b": "Predictive criterion validity",
      "c": "Incremental face validity",
      "d": "Convergent construct validity"
    },
    "answer": "a",
    "explanation": "Concurrent validity correlates predictor test scores with criterion performance collected simultaneously from existing employees. Predictive validity administers the test to applicants at hiring and waits months to correlate against future job performance."
  },
  {
    "id": "ra_043",
    "topic": "psychometrics",
    "unit": "Research Aptitude",
    "part": "A",
    "difficulty": "hard",
    "qType": "vignette",
    "question": "Examining a multitrait-multimethod matrix for a new Emotional Intelligence scale, a researcher sees it correlates r = +0.72 with a peer-rated empathy inventory, yet correlates only r = +0.08 with a test of visual reaction time and r = +0.11 with numerical arithmetic speed. Together, these two correlation patterns establish:",
    "options": {
      "a": "Concurrent validity and split-half reliability",
      "b": "Convergent validity and discriminant validity",
      "c": "Face validity and predictive criterion validity",
      "d": "Content validity and test-retest stability"
    },
    "answer": "b",
    "explanation": "Campbell & Fiske's construct validation requires BOTH Convergent validity (strong correlation with theoretically related measures like empathy) and Discriminant/Divergent validity (near-zero correlation with theoretically unrelated constructs like reaction time and arithmetic)."
  },
  {
    "id": "ra_044",
    "topic": "psychometrics",
    "unit": "Research Aptitude",
    "part": "A",
    "difficulty": "hard",
    "qType": "vignette",
    "question": "A prestigious university admits only applicants scoring above the 95th percentile on an entrance exam, and later finds that entrance scores correlate weakly (r = 0.12) with first-year GPA among admitted students—even though the test strongly predicts GPA across all applicants. This low observed correlation stems from:",
    "options": {
      "a": "Failure of concurrent criterion calibration",
      "b": "Low internal consistency of the entrance exam",
      "c": "Restriction of range among the selected top cohort",
      "d": "Positive skewness of first-year grading scales"
    },
    "answer": "c",
    "explanation": "When selection truncates variance in the predictor (only top 5% admitted), the compressed spread mathematically attenuates the observed correlation with the criterion (restriction of range), masking the test's true population predictive validity."
  },
  {
    "id": "ra_045",
    "topic": "psychometrics",
    "unit": "Research Aptitude",
    "part": "A",
    "difficulty": "moderate",
    "qType": "concept",
    "question": "In classical item analysis of a multiple-choice exam, what does an item discrimination index (D) of −0.25 indicate?",
    "options": {
      "a": "High-scoring examinees answered the item correctly 25% more often than low-scoring examinees",
      "b": "Low-scoring examinees answered the item correctly more often than high-scoring examinees, flagging a flawed item",
      "c": "Exactly 25% of all examinees answered the item correctly, placing it at ideal difficulty for selective tests",
      "d": "The item exhibits 75% internal consistency with the overall KR-20 reliability estimate"
    },
    "answer": "b",
    "explanation": "Item discrimination D = P_upper − P_lower compares correct proportions in top vs. bottom total-score groups. A negative D (−0.25) indicates poor-performing examinees got the item right more often than top performers—usually signaling an ambiguous stem or miskeyed answer."
  },
  {
    "id": "ra_046",
    "topic": "psychometrics",
    "unit": "Research Aptitude",
    "part": "A",
    "difficulty": "moderate",
    "qType": "matching",
    "question": "Match each psychometric concept (List I) with its defining mathematical or conceptual formulation (List II):\nList I: (P) Classical Test Theory  (Q) Cronbach's Alpha  (R) Predictive Validity  (S) Discriminant Validity\nList II: (1) Low correlation with theoretically distinct constructs  (2) Mean of all possible split-half reliability coefficients  (3) Correlation of baseline hire score with 1-year job KPIs  (4) Observed score decomposed into True score plus random Error",
    "options": {
      "a": "P-4, Q-2, R-3, S-1",
      "b": "P-4, Q-3, R-2, S-1",
      "c": "P-1, Q-2, R-3, S-4",
      "d": "P-2, Q-4, R-1, S-3"
    },
    "answer": "a",
    "explanation": "Classical Test Theory specifies X = T + E; Cronbach's alpha equals the average of all split-half coefficients; Predictive validity links baseline test scores to future performance; and Discriminant validity requires low correlation with unrelated traits."
  },
  {
    "id": "ra_047",
    "topic": "statistics",
    "unit": "Research Aptitude",
    "part": "A",
    "difficulty": "moderate",
    "qType": "calculation",
    "question": "On a spatial reasoning battery with population mean μ = 64 and standard deviation σ = 8, a candidate scores X = 52. What is her standardized z-score?",
    "options": {
      "a": "-1.50",
      "b": "-0.75",
      "c": "-12.00",
      "d": "+1.50"
    },
    "answer": "a",
    "explanation": "Using z = (X − μ) / σ = (52 − 64) / 8 = −12 / 8 = −1.50. Because the raw score sits below the mean, the z-score must be negative (+1.50 reverses X − μ; −12 omits dividing by σ)."
  },
  {
    "id": "ra_048",
    "topic": "statistics",
    "unit": "Research Aptitude",
    "part": "A",
    "difficulty": "hard",
    "qType": "calculation",
    "question": "An applicant obtains a raw score of X = 88 on an HR aptitude test where the cohort mean is μ = 70 and standard deviation is σ = 12. When transformed onto a standard T-score scale (Mean = 50, SD = 10), what is the applicant's T-score?",
    "options": {
      "a": "75",
      "b": "58",
      "c": "35",
      "d": "65"
    },
    "answer": "d",
    "explanation": "First compute z = (88 − 70) / 12 = 18 / 12 = +1.50. Then convert to T-score: T = 50 + 10z = 50 + 10(1.50) = 65. Subtracting 10z yields 35, while miscomputing z = +0.8 gives 58."
  },
  {
    "id": "ra_049",
    "topic": "statistics",
    "unit": "Research Aptitude",
    "part": "A",
    "difficulty": "hard",
    "qType": "calculation",
    "question": "In a large nationwide norming sample (N = 2,000) whose anxiety scores follow a normal curve (μ = 40, σ = 5), approximately how many examinees are expected to score strictly BETWEEN 45 and 50 using the 68–95–99.7 Empirical Rule?",
    "options": {
      "a": "680 examinees",
      "b": "950 examinees",
      "c": "270 examinees",
      "d": "540 examinees"
    },
    "answer": "c",
    "explanation": "Score 45 is +1σ and 50 is +2σ. Within ±1σ lies ~68% and within ±2σ lies ~95%, leaving 95% − 68% = 27% split symmetrically across both tails. Thus the upper band (+1σ to +2σ) holds 27% / 2 = 13.5% of N: 0.135 × 2,000 = 270 examinees (540 counts both upper and lower bands)."
  },
  {
    "id": "ra_050",
    "topic": "statistics",
    "unit": "Research Aptitude",
    "part": "A",
    "difficulty": "moderate",
    "qType": "vignette",
    "question": "Executive compensation in a tech conglomerate includes hundreds of junior staff earning ₹5–8 lakhs and five senior VPs earning over ₹4 crores, pulling the distribution's long tail sharply rightward. Which ordering of central tendency and choice of dispersion statistic best represent this dataset?",
    "options": {
      "a": "Mean = Median = Mode; report Mode and Full Range",
      "b": "Median < Mean < Mode; report Mean and Variance",
      "c": "Mode < Median < Mean; report Median and Interquartile Range",
      "d": "Mean < Median < Mode; report Mean and Standard Deviation"
    },
    "answer": "c",
    "explanation": "Extreme high outliers create positive (right) skew, pulling the Mean highest above the Median and Mode (Mode < Median < Mean). Because the Mean and SD are distorted by extreme outliers, Median and Interquartile Range (Q3 − Q1) provide robust summaries."
  },
  {
    "id": "ra_051",
    "topic": "statistics",
    "unit": "Research Aptitude",
    "part": "A",
    "difficulty": "moderate",
    "qType": "concept",
    "question": "Which kurtosis profile describes a distribution that is flatter, wider, and displays thinner tails than a standard mesokurtic normal curve?",
    "options": {
      "a": "Platykurtic",
      "b": "Bimodal skewed",
      "c": "Asymptotic",
      "d": "Leptokurtic"
    },
    "answer": "a",
    "explanation": "Platykurtic curves are broad and flat ('plateau-like', negative excess kurtosis), whereas Leptokurtic curves have a tall, narrow central peak and heavier tails, and Mesokurtic matches the normal Gaussian distribution."
  },
  {
    "id": "ra_052",
    "topic": "statistics",
    "unit": "Research Aptitude",
    "part": "A",
    "difficulty": "moderate",
    "qType": "vignette",
    "question": "A psychologist compares job-satisfaction ranks (single 5-point ordinal item, severely skewed, n = 14 per group) between remote engineers and on-site engineers. Because normality and interval assumptions fail, which non-parametric hypothesis test is most appropriate?",
    "options": {
      "a": "Wilcoxon Signed-Rank test",
      "b": "Independent-samples t-test",
      "c": "Mann–Whitney U test",
      "d": "Kruskal–Wallis H test"
    },
    "answer": "c",
    "explanation": "The Mann–Whitney U test is the non-parametric equivalent of the Independent-Samples t-test for comparing two unrelated groups on ordinal or non-normal data. Wilcoxon Signed-Rank applies to paired/dependent groups, and Kruskal–Wallis compares three or more independent groups."
  },
  {
    "id": "ra_053",
    "topic": "statistics",
    "unit": "Research Aptitude",
    "part": "A",
    "difficulty": "moderate",
    "qType": "vignette",
    "question": "Twenty frontline nurses rate their perceived emotional exhaustion on an ordinal 1–10 rank scale before and immediately after an organizational workload redesign. Because the same cohort is tested twice and difference scores violate normality, which non-parametric test should be run?",
    "options": {
      "a": "Friedman two-way ANOVA by ranks",
      "b": "Chi-Square goodness-of-fit test",
      "c": "Wilcoxon Signed-Rank test",
      "d": "Mann–Whitney U test"
    },
    "answer": "c",
    "explanation": "The Wilcoxon Signed-Rank test is the non-parametric counterpart to the Paired-Samples (Dependent) t-test for two related measurements on the same sample. Friedman applies to three or more repeated time points, and Mann–Whitney U compares two independent samples."
  },
  {
    "id": "ra_054",
    "topic": "statistics",
    "unit": "Research Aptitude",
    "part": "A",
    "difficulty": "moderate",
    "qType": "vignette",
    "question": "An OD consultant compares ordinal team-trust ratings across four completely separate departments (Sales, R&D, Logistics, Finance) with small unequal sample sizes and strong skewness. Which non-parametric omnibus test avoids running six separate pairwise comparisons?",
    "options": {
      "a": "Spearman rank correlation",
      "b": "One-Way Parametric ANOVA",
      "c": "Friedman rank test",
      "d": "Kruskal–Wallis H test"
    },
    "answer": "d",
    "explanation": "The Kruskal–Wallis H test is the non-parametric equivalent of One-Way ANOVA for comparing three or more independent groups when data are ordinal or non-normal. Friedman tests three or more repeated measures on the SAME participants."
  },
  {
    "id": "ra_055",
    "topic": "statistics",
    "unit": "Research Aptitude",
    "part": "A",
    "difficulty": "hard",
    "qType": "vignette",
    "question": "To track burnout recovery across four consecutive quarters (Q1, Q2, Q3, Q4) on the same 18 psychiatric social workers using non-normal ordinal stress rankings, which distribution-free test evaluates longitudinal change across all four time points simultaneously?",
    "options": {
      "a": "Friedman test",
      "b": "Wilcoxon Signed-Rank test",
      "c": "Paired-Samples t-test",
      "d": "Kruskal–Wallis H test"
    },
    "answer": "a",
    "explanation": "The Friedman test is the non-parametric counterpart to Repeated-Measures ANOVA for three or more related/longitudinal conditions on the same subjects. Kruskal–Wallis requires independent groups, while Wilcoxon and paired t-tests handle only two time points."
  },
  {
    "id": "ra_056",
    "topic": "statistics",
    "unit": "Research Aptitude",
    "part": "A",
    "difficulty": "hard",
    "qType": "vignette",
    "question": "A 2 × 2 Factorial ANOVA examines Training Format (Online vs. In-Person) and Experience Level (Novice vs. Senior) on coding accuracy. Neither main effect is significant (p > 0.30), yet the interaction is highly significant (p < 0.001): novices excel in-person while seniors excel online. How should the researcher interpret these findings?",
    "options": {
      "a": "Non-significant main effects invalidate the interaction term due to Type I error inflation",
      "b": "Post-hoc tests must discard senior scores and analyze only novice differences via Chi-Square",
      "c": "A crossover interaction exists, so the effect of training format depends directly on experience level",
      "d": "Training format has zero psychological impact because both main-effect F-ratios failed to reach significance"
    },
    "answer": "c",
    "explanation": "In a disordinal (crossover) interaction, opposite cell effects cancel each other out when averaged across rows or columns, yielding null main effects despite a crucial true effect: optimal format depends on employee seniority."
  },
  {
    "id": "ra_057",
    "topic": "statistics",
    "unit": "Research Aptitude",
    "part": "A",
    "difficulty": "moderate",
    "qType": "vignette",
    "question": "One team reports r = −0.82 between supervisor support and intent to quit, while another reports r = +0.65 between salary satisfaction and retention; additionally, a third dataset correlates strictly ranked class standings (1st to 30th) with interview rank. Which two conclusions hold?",
    "options": {
      "a": "r = −0.82 reflects stronger predictive magnitude than r = +0.65; ranked pairs require Spearman's rho",
      "b": "r = +0.65 reflects stronger predictive magnitude than r = −0.82; ranked pairs require Pearson's r",
      "c": "r = −0.82 proves supervisor support causes zero turnover; ranked pairs require Chi-Square independence",
      "d": "Negative correlations cannot compute shared variance; ranked pairs require Kruskal–Wallis H"
    },
    "answer": "a",
    "explanation": "Correlation strength depends on absolute magnitude |r| (0.82 > 0.65), with the sign indicating only direction; Spearman's rank-order rho (ρ) evaluates monotonic association between ranked/ordinal variables."
  },
  {
    "id": "ra_058",
    "topic": "statistics",
    "unit": "Research Aptitude",
    "part": "A",
    "difficulty": "moderate",
    "qType": "calculation",
    "question": "In a validation study, scores on an Integrity Test correlate with supervisor counterproductive-behavior ratings at r = −0.70. What percentage of variance in counterproductive behavior is statistically accounted for (explained) by Integrity Test scores?",
    "options": {
      "a": "14%",
      "b": "70%",
      "c": "30%",
      "d": "49%"
    },
    "answer": "d",
    "explanation": "The Coefficient of Determination r² = (−0.70)² = 0.49, meaning 49% of the variance in counterproductive behavior is shared with (accounted for by) integrity scores—and 51% remains unexplained. Squaring a negative correlation always produces a positive proportion."
  },
  {
    "id": "ra_059",
    "topic": "statistics",
    "unit": "Research Aptitude",
    "part": "A",
    "difficulty": "hard",
    "qType": "calculation",
    "question": "An HR analyst runs a Chi-Square (χ²) Test of Independence on a 3 × 4 contingency table crossing 3 Job Grades (Junior, Mid, Senior) against 4 Shift Preferences (Morning, Afternoon, Night, Rotating). What are the correct degrees of freedom (df) for this χ² test?",
    "options": {
      "a": "11",
      "b": "12",
      "c": "7",
      "d": "6"
    },
    "answer": "d",
    "explanation": "For a Chi-Square contingency table with r rows and c columns, degrees of freedom df = (r − 1)(c − 1) = (3 − 1)(4 − 1) = 2 × 3 = 6. Multiplying r × c yields 12, and subtracting 1 from total cells yields 11."
  },
  {
    "id": "ra_060",
    "topic": "statistics",
    "unit": "Research Aptitude",
    "part": "A",
    "difficulty": "moderate",
    "qType": "matching",
    "question": "Match each parametric statistical procedure (List I) with its distribution-free non-parametric counterpart (List II):\nList I: (P) Independent-samples t-test  (Q) Paired-samples t-test  (R) One-Way ANOVA  (S) Pearson product-moment r\nList II: (1) Spearman rank-order rho  (2) Kruskal–Wallis H test  (3) Mann–Whitney U test  (4) Wilcoxon Signed-Rank test",
    "options": {
      "a": "P-1, Q-4, R-2, S-3",
      "b": "P-3, Q-4, R-2, S-1",
      "c": "P-4, Q-3, R-1, S-2",
      "d": "P-3, Q-2, R-4, S-1"
    },
    "answer": "b",
    "explanation": "Mann–Whitney U replaces Independent t; Wilcoxon Signed-Rank replaces Paired t; Kruskal–Wallis H replaces One-Way ANOVA; and Spearman rho replaces Pearson r."
  },
  {
    "id": "eth_001",
    "topic": "apa_principles",
    "unit": "Ethical Concerns",
    "part": "A",
    "difficulty": "hard",
    "qType": "assertion_reason",
    "question": "Assertion (A): The five General Principles (A–E) of the APA Ethics Code (2017) should be cited as the sole legal basis when an ethics committee imposes formal disciplinary sanctions on a psychologist.\nReason (R): General Principles are aspirational ideals guiding psychologists toward the highest ideals of the profession, whereas only the Ethical Standards set forth enforceable rules.\nChoose the correct option:",
    "options": {
      "a": "Both A and R are true, and R correctly explains A",
      "b": "Both A and R are true, but R fails to explain A",
      "c": "A is true as stated, whereas R is factually false",
      "d": "A is factually false, whereas R is true as stated"
    },
    "answer": "d",
    "explanation": "In the APA Ethics Code Introduction and General Principles preamble, General Principles are explicitly aspirational—not enforceable obligations—and must NOT form the basis for imposing sanctions (making A false and R true). Only the 10 Ethical Standards carry formal enforcement."
  },
  {
    "id": "eth_002",
    "topic": "apa_principles",
    "unit": "Ethical Concerns",
    "part": "A",
    "difficulty": "moderate",
    "qType": "matching",
    "question": "Match each APA General Principle (List I) with its core aspirational focus in the 2017 Ethics Code (List II):\nList I: (P) Principle A: Beneficence & Nonmaleficence  (Q) Principle B: Fidelity & Responsibility  (R) Principle C: Integrity  (S) Principle D: Justice\nList II: (1) Accuracy, honesty, and truthfulness without fraud or subterfuge  (2) Fairness and equal quality access, guarding against unjust bias  (3) Relationships of trust, role clarity, and pro bono service  (4) Safeguarding welfare, doing good, and taking care to do no harm",
    "options": {
      "a": "P-4, Q-3, R-1, S-2",
      "b": "P-3, Q-4, R-2, S-1",
      "c": "P-2, Q-3, R-1, S-4",
      "d": "P-4, Q-1, R-3, S-2"
    },
    "answer": "a",
    "explanation": "Principle A safeguards welfare/no harm; Principle B fosters trust, accountability, and pro bono contribution; Principle C mandates honesty and avoidance of fraud; and Principle D promotes fair equal access and bias vigilance."
  },
  {
    "id": "eth_003",
    "topic": "apa_principles",
    "unit": "Ethical Concerns",
    "part": "A",
    "difficulty": "moderate",
    "qType": "vignette",
    "question": "An assessment clinic discovers that its computerized personality screening systematically misclassifies neurodivergent applicants from linguistic minorities because no local norms were checked. Proactively recalibrating protocols to guarantee fair, equitable screening across all demographic groups reflects which APA General Principle most directly?",
    "options": {
      "a": "Principle B: Fidelity and Responsibility",
      "b": "Principle C: Integrity",
      "c": "Principle A: Beneficence and Nonmaleficence",
      "d": "Principle D: Justice"
    },
    "answer": "d",
    "explanation": "Principle D (Justice) directs psychologists to ensure fair access and equal quality in processes and guard against personal biases or competence limits leading to unjust practices. Principle E addresses individual dignity/cultural respect, while Principle C addresses truthfulness."
  },
  {
    "id": "eth_004",
    "topic": "apa_principles",
    "unit": "Ethical Concerns",
    "part": "A",
    "difficulty": "moderate",
    "qType": "vignette",
    "question": "A psychologist publishes a cautious validation study on an employee stress inventory, and later discovers that an HR software vendor is quoting her findings out of context in sales brochures to claim the tool diagnoses clinical depression with 99% accuracy. Under APA Standard 1.01 (Misuse of Psychologists' Work), she must:",
    "options": {
      "a": "Take reasonable steps to correct or minimize the public misrepresentation",
      "b": "File an immediate defamation lawsuit before contacting the vendor",
      "c": "Retract her original peer-reviewed dataset from the journal archive",
      "d": "Ignore vendor claims because private marketing lies outside scientific liability"
    },
    "answer": "a",
    "explanation": "APA Standard 1.01 mandates that when psychologists learn of misuse or misrepresentation of their work by others, they take reasonable steps to correct or minimize that misuse—not ignore it or retract valid original science."
  },
  {
    "id": "eth_005",
    "topic": "apa_principles",
    "unit": "Ethical Concerns",
    "part": "A",
    "difficulty": "hard",
    "qType": "vignette",
    "question": "A military-contracted psychologist is ordered under classified administrative regulations to employ harsh sleep-deprivation interrogation techniques that contravene APA confidentiality and non-harm rules. Under the 2010 Amendment to Standard 1.02 (Conflicts Between Ethics and Law), which boundary is strictly absolute?",
    "options": {
      "a": "Human rights exceptions apply solely during voluntary academic research rather than employment",
      "b": "Psychologists must comply silently with legal orders whenever institutional approval exists",
      "c": "Governing national security regulations automatically supersede all Ethics Code rules",
      "d": "Standard 1.02 may never be used under any circumstances to justify violating human rights"
    },
    "answer": "d",
    "explanation": "The 2010 Amendment to Standards 1.02 and 1.03 specifies that psychologists clarify conflicts, state commitment to the Ethics Code, and seek responsible resolution—and explicitly forbids invoking 1.02 or 1.03 to justify violating human rights."
  },
  {
    "id": "eth_006",
    "topic": "apa_principles",
    "unit": "Ethical Concerns",
    "part": "A",
    "difficulty": "hard",
    "qType": "vignette",
    "question": "An internal corporate I/O psychologist is instructed by her VP of HR to turn over confidential individual counseling notes from an employee wellness program to help rank staff for upcoming layoffs. Applying APA Standard 1.03 (Conflicts Between Ethics and Organizational Demands), her initial required steps are to:",
    "options": {
      "a": "Release the notes solely for low-performing staff already on probation",
      "b": "Clarify the conflict, affirm the Ethics Code, and resolve it ethically",
      "c": "Submit summarized clinical excerpts while masking diagnostic labels",
      "d": "Resign immediately without informing leadership of the ethical conflict"
    },
    "answer": "b",
    "explanation": "Standard 1.03 requires clarifying the nature of the conflict between organizational demands and ethics, making known commitment to the Ethics Code, and resolving the conflict in a manner permitting adherence to the Code without violating human rights."
  },
  {
    "id": "eth_007",
    "topic": "apa_principles",
    "unit": "Ethical Concerns",
    "part": "A",
    "difficulty": "hard",
    "qType": "vignette",
    "question": "Dr. Rao notices a junior colleague casually citing an unvalidated personality score in a non-confidential departmental newsletter without client identifiers, causing no client harm yet reflecting sloppy scientific framing. Under APA Standard 1.04 (Informal Resolution), what is Dr. Rao's proper initial action?",
    "options": {
      "a": "Bring the concern directly to the colleague for informal resolution if confidentiality permits",
      "b": "Submit an immediate formal complaint to the state licensing board prior to discussion",
      "c": "Remain silent unless a client files an official legal grievance first",
      "d": "Circulate a critical departmental memo warning coworkers about the colleague's conduct"
    },
    "answer": "a",
    "explanation": "Standard 1.04 requires psychologists to attempt informal collegial resolution by raising apparent violations with the individual first whenever informal resolution is appropriate and violates no confidentiality rights. Standard 1.05 escalation applies only when substantial harm exists or informal steps fail."
  },
  {
    "id": "eth_008",
    "topic": "apa_principles",
    "unit": "Ethical Concerns",
    "part": "A",
    "difficulty": "hard",
    "qType": "vignette",
    "question": "Dr. Nair discovers through non-confidential administrative records that a licensed colleague has been systematically billing insurance payors for fictitious therapy sessions and falsifying clinical charts after earlier informal talks failed. Under APA Standard 1.05 (Reporting Ethical Violations), Dr. Nair is required to:",
    "options": {
      "a": "Conduct a second confidential peer review without notifying external oversight bodies",
      "b": "Refer the violation to ethics committees, state licensing boards, or institutional authorities",
      "c": "Refrain from reporting any colleague to preserve collegial fidelity under Principle B",
      "d": "Wait until affected insurance payors independently detect the billing discrepancies"
    },
    "answer": "b",
    "explanation": "Standard 1.05 mandates formal action (referral to ethics committees, licensing boards, or institutional authorities) when an ethical violation has substantially harmed or threatens substantial harm and informal resolution is inappropriate or failed—unless reporting would breach client confidentiality."
  },
  {
    "id": "eth_009",
    "topic": "apa_principles",
    "unit": "Ethical Concerns",
    "part": "A",
    "difficulty": "hard",
    "qType": "multi_statement",
    "question": "Consider APA Standards 1.06, 1.07, and 1.08 regarding ethics investigations:\nI. Failure to cooperate with an APA or affiliated state ethics proceeding constitutes an independent ethical violation.\nII. Requesting deferment of an ethics adjudication while parallel civil/criminal litigation is pending automatically constitutes noncooperation.\nIII. Psychologists must not file ethics complaints with reckless disregard for facts that would disprove the allegation.\nIV. Psychologists must not deny promotion, tenure, or employment solely because someone filed or was the subject of an ethics complaint.\nWhich statements are CORRECT?",
    "options": {
      "a": "I, III, and IV only",
      "b": "I, II, and III only",
      "c": "I, II, and IV only",
      "d": "II, III, and IV only"
    },
    "answer": "a",
    "explanation": "Standards 1.06, 1.07, and 1.08 match Statements I, III, and IV. Statement II is false because Standard 1.06 explicitly notes that requesting deferment pending litigation outcome does NOT alone constitute noncooperation."
  },
  {
    "id": "eth_010",
    "topic": "apa_principles",
    "unit": "Ethical Concerns",
    "part": "A",
    "difficulty": "moderate",
    "qType": "vignette",
    "question": "An experienced organizational psychologist specializing exclusively in executive leadership coaching is asked by a corporate client to conduct a forensic child-custody evaluation for the CEO's bitter divorce, using projective tests she last studied briefly in an undergraduate class 15 years ago. Under Standard 2.01 (Boundaries of Competence), she should:",
    "options": {
      "a": "Administer the tests and ask a junior HR intern to score them",
      "b": "Decline the custody evaluation and refer to a qualified forensic specialist",
      "c": "Accept the evaluation immediately after reviewing a weekend textbook chapter",
      "d": "Conduct the evaluation only after obtaining signed waiver consent from the CEO"
    },
    "answer": "b",
    "explanation": "Standard 2.01(a) and 2.01(f) require practicing only within boundaries of education, training, and supervised experience—and obtaining familiarity with judicial rules before assuming forensic roles. Casual self-study or waivers do not excuse incompetence."
  },
  {
    "id": "eth_011",
    "topic": "apa_principles",
    "unit": "Ethical Concerns",
    "part": "A",
    "difficulty": "hard",
    "qType": "vignette",
    "question": "Immediately after a catastrophic cyclone isolates a coastal town with zero trauma specialists available, an academic cognitive psychologist living locally provides emergency crisis stabilization to traumatized survivors. Under APA Standard 2.02 (Providing Services in Emergencies), once qualified trauma clinicians arrive and the emergency ends, he must:",
    "options": {
      "a": "Charge retrospective clinical fees under emergency sliding-scale rates",
      "b": "Discontinue the emergency clinical services and transition care appropriately",
      "c": "Continue long-term trauma psychotherapy indefinitely with those survivors",
      "d": "Obtain post-hoc IRB clearance before halting crisis stabilization"
    },
    "answer": "b",
    "explanation": "Standard 2.02 allows psychologists without full specialty training to provide emergency care when no appropriate services exist so care is not denied, but mandates discontinuing those services as soon as the emergency ends or appropriate services become available."
  },
  {
    "id": "eth_012",
    "topic": "apa_principles",
    "unit": "Ethical Concerns",
    "part": "A",
    "difficulty": "moderate",
    "qType": "concept",
    "question": "According to APA Standard 2.01(e), how must psychologists proceed when entering emerging clinical or technological areas where generally recognized preparatory training standards do not yet exist?",
    "options": {
      "a": "Delegate clinical implementation entirely to automated software vendors",
      "b": "Rely exclusively on anecdotal client testimonials until longitudinal RCTs finish",
      "c": "Take reasonable steps to ensure competence of their work and protect recipients from harm",
      "d": "Suspend all applied research and practice until national licensing boards issue formal rules"
    },
    "answer": "c",
    "explanation": "Standard 2.01(e) requires psychologists working in emerging areas without established training standards to nevertheless take reasonable steps to ensure competence (consultation, literature, supervision) and safeguard all affected persons from harm."
  },
  {
    "id": "eth_013",
    "topic": "apa_principles",
    "unit": "Ethical Concerns",
    "part": "A",
    "difficulty": "moderate",
    "qType": "vignette",
    "question": "During a community assessment of refugee families, a psychologist needs a bilingual interpreter and hires the only fluent translator in town—who happens to be the local landlord holding eviction authority over several participating families. Which violation of APA Standard 2.05 (Delegation of Work) occurred?",
    "options": {
      "a": "Delegating work to a person holding an exploitative multiple relationship with recipients",
      "b": "Failing to obtain APA Ethics Committee permission prior to bilingual assessment",
      "c": "Administering standardized non-verbal cognitive tasks across linguistic borders",
      "d": "Compensating the interpreter using hourly administrative wages rather than royalties"
    },
    "answer": "a",
    "explanation": "Standard 2.05 explicitly obligates psychologists delegating work to assistants or interpreters to avoid delegating to individuals who have a multiple relationship with those served that risks exploitation or impaired objectivity, and to verify competent performance."
  },
  {
    "id": "eth_014",
    "topic": "apa_principles",
    "unit": "Ethical Concerns",
    "part": "A",
    "difficulty": "moderate",
    "qType": "vignette",
    "question": "Following an acrimonious divorce and worsening insomnia, a counseling psychologist notices herself zoning out during client sessions, snapping irritably at suicidal callers, and forgetting safety plans. Under APA Standard 2.06 (Personal Problems and Conflicts), her ethical obligation is to:",
    "options": {
      "a": "Switch solely to automated psychometric scoring until her mood stabilizes",
      "b": "Seek professional help and determine whether to limit, suspend, or end duties",
      "c": "Disclose her divorce openly to clients so they excuse temporary lapses",
      "d": "Continue full caseloads unless a formal client complaint or audit occurs"
    },
    "answer": "b",
    "explanation": "Standard 2.06(b) requires psychologists aware of personal problems interfering with competence to take appropriate measures—seeking professional assistance/consultation and limiting, suspending, or terminating work duties—rather than burdening clients or ignoring impairment."
  },
  {
    "id": "eth_015",
    "topic": "apa_principles",
    "unit": "Ethical Concerns",
    "part": "A",
    "difficulty": "hard",
    "qType": "multi_statement",
    "question": "Regarding the Introduction and Applicability section of the 2017 APA Ethics Code:\nI. The Ethics Code covers scientific, educational, and professional activities across in-person, postal, phone, and Internet transmissions.\nII. Purely private conduct unrelated to scientific, educational, or professional roles falls outside the Code's purview.\nIII. Genuine ignorance or misunderstanding of an Ethical Standard serves as a valid formal defense in an ethics hearing.\nIV. Violation of an Ethical Standard does not automatically establish civil legal liability in court.\nWhich statements are CORRECT?",
    "options": {
      "a": "II, III, and IV only",
      "b": "I, III, and IV only",
      "c": "I, II, and IV only",
      "d": "I, II, and III only"
    },
    "answer": "c",
    "explanation": "Statements I, II, and IV come verbatim from the Introduction and Applicability section. Statement III is false because the Code explicitly warns that lack of awareness or misunderstanding of a Standard is NOT a defense to an ethics charge."
  },
  {
    "id": "eth_016",
    "topic": "consent_deception",
    "unit": "Ethical Concerns",
    "part": "A",
    "difficulty": "moderate",
    "qType": "vignette",
    "question": "After receiving Institutional Review Board (IRB) approval for a harmless memory survey, a graduate researcher spontaneously adds intrusive trauma-history interview questions during data collection because early replies looked interesting, intending to update the IRB afterward. Which APA Standard does this violate?",
    "options": {
      "a": "Standard 8.01 requiring conducting research strictly in accordance with the approved protocol",
      "b": "Standard 8.15 governing reviewer confidentiality during journal peer review",
      "c": "Standard 8.14 requiring open sharing of de-identified verification datasets",
      "d": "Standard 8.13 prohibiting duplicate publication of previously collected clinical data"
    },
    "answer": "a",
    "explanation": "Standard 8.01 mandates obtaining accurate prior institutional approval AND conducting research strictly in accordance with the approved protocol; unapproved protocol modifications involving sensitive trauma questions violate 8.01."
  },
  {
    "id": "eth_017",
    "topic": "consent_deception",
    "unit": "Ethical Concerns",
    "part": "A",
    "difficulty": "hard",
    "qType": "multi_statement",
    "question": "Under APA Standard 8.02(a) (Informed Consent to Research), which disclosures are MANDATORY before participation begins?\nI. Purpose, expected duration, and study procedures in understandable language.\nII. The right to decline participation and withdraw once participation has started without penalty.\nIII. Exact statistical hypotheses and preliminary effect sizes from pilot cohorts.\nIV. Limits of confidentiality, foreseeable risks/discomforts, incentives, and contact details for participant rights.\nWhich items are MANDATORY under Standard 8.02(a)?",
    "options": {
      "a": "I, II, and III only",
      "b": "I, II, and IV only",
      "c": "I, III, and IV only",
      "d": "II, III, and IV only"
    },
    "answer": "b",
    "explanation": "Standard 8.02(a) specifies 8 mandatory elements including purpose/duration/procedures, right to decline/withdraw and foreseeable consequences, risks, benefits, confidentiality limits, incentives, and contact details. Specific pilot effect sizes or exact directional hypotheses (which could induce demand effects) are NOT required."
  },
  {
    "id": "eth_018",
    "topic": "consent_deception",
    "unit": "Ethical Concerns",
    "part": "A",
    "difficulty": "hard",
    "qType": "vignette",
    "question": "A clinical researcher launches a randomized trial comparing an experimental CBT app against a waitlist control for severe panic disorder. Under APA Standard 8.02(b) (Informed Consent for Intervention Research), participants must additionally be informed upfront about:",
    "options": {
      "a": "Therapist academic credentials, lifetime journal publication history, and funding grant scores",
      "b": "Experimental treatment nature, control-group services, assignment method, treatment alternatives, and financial costs",
      "c": "Historical dropout percentages from unrelated pharmaceutical trials conducted by external sponsors",
      "d": "Exact random allocation outcomes before group assignment occurs and individual peer-reviewer identities"
    },
    "answer": "b",
    "explanation": "Standard 8.02(b) mandates five additional disclosures for intervention studies: experimental nature, services available/unavailable to controls, assignment method (e.g., randomization), available treatment alternatives if declining/withdrawing, and monetary compensation or costs."
  },
  {
    "id": "eth_019",
    "topic": "consent_deception",
    "unit": "Ethical Concerns",
    "part": "A",
    "difficulty": "moderate",
    "qType": "vignette",
    "question": "In a school study evaluating working-memory games for 10-year-olds, parents sign written informed consent forms. When 10-year-old Rohan tells the researcher he feels anxious and does not want to play the game, the researcher replies that his parents already signed permission and he must finish. Under Standard 3.10(b), the researcher violated the requirement to:",
    "options": {
      "a": "Obtain the minor's affirmative assent and respect the child's preferences",
      "b": "Offer monetary inducements to overcome minor reluctance",
      "c": "Substitute teacher authorization whenever minor refusal arises",
      "d": "Dispense with parental permission under educational research waivers"
    },
    "answer": "a",
    "explanation": "Under Standard 3.10(b), for persons legally incapable of consent (minors), psychologists must obtain legally authorized guardian permission AND provide an age-appropriate explanation, seek the child's assent, and respect their preferences/best interests."
  },
  {
    "id": "eth_020",
    "topic": "consent_deception",
    "unit": "Ethical Concerns",
    "part": "A",
    "difficulty": "hard",
    "qType": "vignette",
    "question": "Under APA Standard 8.03 (Informed Consent for Recording Voices and Images in Research), in which scenario is a psychologist ethically permitted to video-record participants WITHOUT obtaining prior consent to record?",
    "options": {
      "a": "Laboratory deception studies expecting intense distress where cameras remain permanently concealed",
      "b": "Private therapy intake sessions recorded strictly for internal clinical supervision",
      "c": "Public naturalistic observation where recordings will not cause personal identification or harm",
      "d": "Corporate employee focus groups evaluating confidential whistleblowing complaints"
    },
    "answer": "c",
    "explanation": "Standard 8.03 permits recording without prior consent ONLY when (1) research consists solely of naturalistic observation in public places unlikely to cause identification/harm, or (2) a study involves justified deception and recording consent is obtained during debriefing."
  },
  {
    "id": "eth_021",
    "topic": "consent_deception",
    "unit": "Ethical Concerns",
    "part": "A",
    "difficulty": "moderate",
    "qType": "vignette",
    "question": "A psychology professor mandates that undergraduates earn 5% of their course grade by participating in her lab's cognitive experiments, providing zero alternative assignments for students who prefer not to serve as research subjects. This practice directly breaches:",
    "options": {
      "a": "Standard 8.05 permitting consent waivers in normal educational classrooms",
      "b": "Standard 8.04(b) requiring equitable alternative activities for course credit",
      "c": "Standard 8.12 restricting student co-authorship on faculty manuscripts",
      "d": "Standard 8.06 prohibiting all academic credit incentives in universities"
    },
    "answer": "b",
    "explanation": "Standard 8.04(b) requires that whenever research participation is a course requirement or extra-credit opportunity, students must be offered equitable alternative activities (e.g., short paper summaries) with no grade penalty for declining."
  },
  {
    "id": "eth_022",
    "topic": "consent_deception",
    "unit": "Ethical Concerns",
    "part": "A",
    "difficulty": "hard",
    "qType": "vignette",
    "question": "An I/O consultant proposes secretly administering a stressful personality screening to all company staff under the guise of routine workflow software, arguing that APA Standard 8.05 allows waiving consent in organizational studies. Why is waiving informed consent INVALID here?",
    "options": {
      "a": "Standard 8.05 requires written notarized consent from labor ministries beforehand",
      "b": "Standard 8.05 never applies to corporate employees under any organizational policy",
      "c": "Standard 8.05 limits consent waivers strictly to biomedical neuroimaging trials",
      "d": "Waivers require zero expected harm and no employability/privacy risk"
    },
    "answer": "d",
    "explanation": "Standard 8.05 allows dispensing with consent ONLY where research is not reasonably expected to cause distress/harm AND involves normal educational practices, anonymous surveys/archival/naturalistic data without employability/legal risk, or safe non-risky organizational studies protecting confidentiality."
  },
  {
    "id": "eth_023",
    "topic": "consent_deception",
    "unit": "Ethical Concerns",
    "part": "A",
    "difficulty": "moderate",
    "qType": "vignette",
    "question": "To recruit economically vulnerable factory workers for a risky 4-hour sleep-deprivation trial, a research sponsor offers cash payment equivalent to three full months of their factory wages. Under APA Standard 8.06 (Offering Inducements), this payment is ethically problematic because:",
    "options": {
      "a": "Inducements may legally be offered only in the form of academic course credit",
      "b": "Cash payments transform archival research into experimental clinical interventions",
      "c": "APA rules prohibit offering any monetary compensation to adult research participants",
      "d": "Excessive financial inducements risk coercing participation by overriding genuine voluntary consent"
    },
    "answer": "d",
    "explanation": "Standard 8.06(a) instructs psychologists to avoid excessive or inappropriate financial or other inducements when they are likely to coerce participation—particularly among economically vulnerable individuals."
  },
  {
    "id": "eth_024",
    "topic": "consent_deception",
    "unit": "Ethical Concerns",
    "part": "A",
    "difficulty": "hard",
    "qType": "assertion_reason",
    "question": "Assertion (A): Under APA Standard 8.07, deception is absolutely prohibited in research expected to cause physical pain or severe emotional distress.\nReason (R): Even when deception yields huge scientific value and no nondeceptive alternative exists, Standard 8.07(b) bars deceiving participants about foreseeable physical pain or severe distress.\nChoose the correct option:",
    "options": {
      "a": "Both A and R are true, and R correctly explains A",
      "b": "Both A and R are true, but R fails to explain A",
      "c": "A is true as stated, whereas R is factually false",
      "d": "A is factually false, whereas R is true as stated"
    },
    "answer": "a",
    "explanation": "Both A and R are true, and R directly states the strict rule in Standard 8.07(b): while mild deception is permitted under 8.07(a) when justified and unavoidable, Standard 8.07(b) imposes an absolute ban on deceiving prospective participants about research expected to cause physical pain or severe emotional distress."
  },
  {
    "id": "eth_025",
    "topic": "consent_deception",
    "unit": "Ethical Concerns",
    "part": "A",
    "difficulty": "moderate",
    "qType": "vignette",
    "question": "In a study using false negative test feedback (deception) to study resilience, the researcher explains the true study design only six months later via email, without offering participants the option to withdraw their data or checking whether lingering distress occurred. Which two provisions of Standards 8.07(c) and 8.08 were violated?",
    "options": {
      "a": "Failing to obtain parental assent from adult college graduates and failing to compensate participants equally",
      "b": "Failing to apply a double-blind control protocol and failing to submit data to third-party auditors",
      "c": "Failing to debrief promptly (no later than end of data collection) and failing to allow data withdrawal and minimize harm",
      "d": "Failing to secure written witness notarization during debriefing and failing to publish raw participant identities"
    },
    "answer": "c",
    "explanation": "Standard 8.07(c) requires explaining integral deception as early as feasible (preferably at session end, and no later than conclusion of data collection) AND permitting participants to withdraw their data; Standard 8.08 requires prompt debriefing and minimizing discovered harm."
  },
  {
    "id": "eth_026",
    "topic": "consent_deception",
    "unit": "Ethical Concerns",
    "part": "A",
    "difficulty": "hard",
    "qType": "multi_statement",
    "question": "Consider APA Standard 8.09 (Humane Care and Use of Animals in Research):\nI. Psychologists trained in research methods and laboratory animal care must supervise all procedures involving animals.\nII. Procedures inflicting pain, stress, or privation are allowed only when alternatives are unavailable and prospective scientific/applied value justifies them.\nIII. Surgical procedures require appropriate anesthesia plus measures to prevent infection and minimize pre- and post-operative pain.\nIV. Animal subjects may be euthanized using slow experimental toxins whenever faster approved euthanasia protocols cost more.\nWhich statements are CORRECT?",
    "options": {
      "a": "I, II, and III only",
      "b": "I, III, and IV only",
      "c": "II, III, and IV only",
      "d": "I, II, and IV only"
    },
    "answer": "a",
    "explanation": "Standards 8.09(b), (e), and (f) align with Statements I, II, and III. Statement IV violates Standard 8.09(g), which requires terminating an animal's life rapidly, minimizing pain, and adhering to accepted humane procedures."
  },
  {
    "id": "eth_027",
    "topic": "consent_deception",
    "unit": "Ethical Concerns",
    "part": "A",
    "difficulty": "moderate",
    "qType": "vignette",
    "question": "Two years after publishing a widely cited leadership intervention article, a researcher discovers a spreadsheet coding bug that inflated the reported effect size from non-significant to highly significant. Under APA Standard 8.10(b) (Reporting Research Results), she is obligated to:",
    "options": {
      "a": "Leave the published paper untouched while privately using corrected figures in future grants",
      "b": "Delete the raw dataset from university servers so external teams cannot verify the discrepancy",
      "c": "Blame the spreadsheet mistake solely on undergraduate research assistants in footnotes",
      "d": "Take reasonable steps to correct the error through a published correction, retraction, or erratum"
    },
    "answer": "d",
    "explanation": "Standard 8.10(b) mandates taking reasonable steps to correct significant errors discovered in published data via a formal correction, retraction, erratum, or appropriate publication notice."
  },
  {
    "id": "eth_028",
    "topic": "consent_deception",
    "unit": "Ethical Concerns",
    "part": "A",
    "difficulty": "hard",
    "qType": "vignette",
    "question": "An I/O doctoral candidate designs, collects, analyzes, and writes up her doctoral dissertation into a journal manuscript. Her department chair—who neither designed the study nor wrote text, but holds administrative authority over the lab—demands first authorship, relegating the student to second author. Under APA Standard 8.12 (Publication Credit):",
    "options": {
      "a": "Minor administrative oversight justifies shared co-first authorship in APA peer-reviewed journals",
      "b": "Authorship order must strictly mirror institutional academic rank regardless of actual writing contributions",
      "c": "The chair is entitled to first authorship automatically whenever departmental lab resources funded data collection",
      "d": "The demand is unethical because administrative status earns no authorship and the student is normally principal author"
    },
    "answer": "d",
    "explanation": "Standard 8.12(b)-(c) stipulates that mere institutional position (like department chair) NEVER justifies authorship credit, and a student is normally listed as principal (first) author on any multiple-authored article substantially based on their doctoral dissertation."
  },
  {
    "id": "eth_029",
    "topic": "consent_deception",
    "unit": "Ethical Concerns",
    "part": "A",
    "difficulty": "hard",
    "qType": "vignette",
    "question": "After publishing an experimental memory paper, Dr. Verma receives a data request from a qualified external team seeking solely to verify her primary statistical claims via reanalysis while keeping participant IDs anonymous. Under APA Standard 8.14 (Sharing Research Data for Verification), Dr. Verma:",
    "options": {
      "a": "Must cover all copying and transmission expenses personally without charging any administrative costs",
      "b": "May refuse permanently to share raw data whenever she fears independent reanalysis might fail to replicate",
      "c": "May not withhold verification data if participant confidentiality is protected and proprietary legal rights do not bar release",
      "d": "Must release raw datasets even if participant names cannot be masked or proprietary patent agreements forbid release"
    },
    "answer": "c",
    "explanation": "Standard 8.14(a) forbids withholding post-publication verification data from competent professionals verifying substantive claims—provided confidentiality is protected and proprietary legal rights don't preclude release (and researchers may charge reasonable provision costs)."
  },
  {
    "id": "eth_030",
    "topic": "consent_deception",
    "unit": "Ethical Concerns",
    "part": "A",
    "difficulty": "moderate",
    "qType": "matching",
    "question": "Match each research-ethics principle or standard (List I) with its exact regulatory rule (List II):\nList I: (P) Standard 8.11 Plagiarism  (Q) Standard 8.13 Duplicate Publication  (R) Standard 8.15 Reviewers  (S) Belmont Report (1979)\nList II: (1) Respecting confidentiality and proprietary rights of submitted manuscripts  (2) Respect for Persons, Beneficence, and Justice  (3) Never presenting another's words/data as one's own, even if cited occasionally  (4) Never republishing previously published data as original without acknowledgment",
    "options": {
      "a": "P-2, Q-4, R-1, S-3",
      "b": "P-3, Q-4, R-1, S-2",
      "c": "P-4, Q-3, R-2, S-1",
      "d": "P-3, Q-1, R-4, S-2"
    },
    "answer": "b",
    "explanation": "Standard 8.11 bans plagiarism even with occasional citation; 8.13 prohibits unacknowledged duplicate publication; 8.15 protects proprietary manuscript confidentiality during peer review; and the 1979 Belmont Report established Respect for Persons, Beneficence, and Justice."
  },
  {
    "id": "eth_031",
    "topic": "confidentiality_integrity",
    "unit": "Ethical Concerns",
    "part": "A",
    "difficulty": "moderate",
    "qType": "vignette",
    "question": "During a single training workshop, a senior consultant makes an intense, explicitly sexual proposition to a junior research trainee, insisting the trainee only imagines hostility because 'it happened just once, not repeatedly.' Under APA Standard 3.02 (Sexual Harassment), why does this single incident violate the Ethics Code?",
    "options": {
      "a": "Sexual harassment can consist of a single intense or severe act, not solely repeated persistent acts",
      "b": "Sexual harassment applies exclusively when both parties hold equal peer organizational rank",
      "c": "Any workplace speech automatically violates Standard 3.02 regardless of whether it is sexual or unwelcome",
      "d": "Standard 3.02 requires at least three documented complaints before ethical jurisdiction begins"
    },
    "answer": "a",
    "explanation": "APA Standard 3.02 explicitly defines sexual harassment as encompassing either unwelcome conduct creating a hostile environment OR a single intense or severe act abusive to a reasonable person in the context."
  },
  {
    "id": "eth_032",
    "topic": "confidentiality_integrity",
    "unit": "Ethical Concerns",
    "part": "A",
    "difficulty": "moderate",
    "qType": "concept",
    "question": "What major revision was enacted by the August 2016 Amendment (effective January 1, 2017) to APA Ethical Standard 3.04 (Avoiding Harm)?",
    "options": {
      "a": "Transferred authority over avoiding harm from Enforceable Standards to the non-enforceable General Principles",
      "b": "Relaxed Standard 3.04(a) to permit minimal emotional harm whenever military intelligence agencies grant immunity",
      "c": "Added Standard 3.04(b) strictly prohibiting participation, facilitation, or assistance in torture or cruel/inhuman treatment",
      "d": "Restricted Standard 3.04 exclusively to clinical psychotherapy while exempting organizational consulting"
    },
    "answer": "c",
    "explanation": "The 2016 Amendment added Standard 3.04(b), expressly barring psychologists from participating in, facilitating, assisting, or engaging in torture or any cruel, inhuman, or degrading behavior violating 3.04(a)."
  },
  {
    "id": "eth_033",
    "topic": "confidentiality_integrity",
    "unit": "Ethical Concerns",
    "part": "A",
    "difficulty": "hard",
    "qType": "vignette",
    "question": "In a small rural district with only one grocery store and one licensed psychologist, the psychologist casually waves to a therapy client in the produce aisle while shopping, whereas another psychologist begins employing her active therapy client as her personal live-in nanny. Under APA Standard 3.05 (Multiple Relationships):",
    "options": {
      "a": "Neither situation falls under Standard 3.05 because household nanny arrangements are purely private conduct",
      "b": "Hiring an active client is permissible provided she pays fair minimum wages and signs a release form",
      "c": "Incidental community contact is not unethical, whereas hiring an active client risks exploitation and impaired objectivity",
      "d": "Both incidental contact and hiring a client are strictly forbidden regardless of harm or geographic isolation"
    },
    "answer": "c",
    "explanation": "Standard 3.05(a) explicitly notes that multiple relationships NOT reasonably expected to impair objectivity or risk exploitation/harm (such as unavoidable incidental rural encounters) are not unethical, whereas taking a supervisory/employer role over a current therapy client compromises therapeutic boundaries and risks exploitation."
  },
  {
    "id": "eth_034",
    "topic": "confidentiality_integrity",
    "unit": "Ethical Concerns",
    "part": "A",
    "difficulty": "hard",
    "qType": "vignette",
    "question": "A psychologist treating a married couple in couples therapy receives a subpoena from the wife's divorce attorney demanding that she testify as a custody evaluator recommending sole maternal custody. Applying APA Standards 3.05(c) and 10.02(b) (Couples/Family Conflict), she should:",
    "options": {
      "a": "Deliver oral custody recommendations informally to the judge while maintaining couples therapy",
      "b": "Take reasonable steps to clarify, modify, or withdraw from conflicting forensic and therapeutic roles",
      "c": "Diagnose the opposing spouse without interviewing him to fulfill the attorney's subpoena",
      "d": "Act simultaneously as family therapist and partisan custody expert for whichever spouse pays the retainer"
    },
    "answer": "b",
    "explanation": "Standard 10.02(b) specifically warns against performing potentially conflicting roles (such as family therapist becoming forensic custody witness for one side) and mandates clarifying and modifying or withdrawing from roles appropriately."
  },
  {
    "id": "eth_035",
    "topic": "confidentiality_integrity",
    "unit": "Ethical Concerns",
    "part": "A",
    "difficulty": "moderate",
    "qType": "vignette",
    "question": "An I/O consultant owns 30% equity in a personality-testing vendor; without disclosing this financial stake, she recommends that her corporate audit client discard its existing free validated test and purchase exclusively from that vendor. Which APA Standard does she primarily breach?",
    "options": {
      "a": "Standard 4.03 (Recording Permissions)",
      "b": "Standard 2.02 (Emergency Services)",
      "c": "Standard 7.05 (Mandatory Therapy)",
      "d": "Standard 3.06 (Conflict of Interest)"
    },
    "answer": "d",
    "explanation": "Standard 3.06 forbids taking on a professional role when financial, legal, or personal interests could reasonably impair objectivity, competence, or effectiveness, or expose the client organization to harm or exploitation."
  },
  {
    "id": "eth_036",
    "topic": "confidentiality_integrity",
    "unit": "Ethical Concerns",
    "part": "A",
    "difficulty": "hard",
    "qType": "vignette",
    "question": "A tech firm hires an independent psychologist to conduct fitness-for-duty psychological evaluations of three managers following erratic behavior. Before meeting the managers under APA Standard 3.07 (Third-Party Requests for Services), what must the psychologist clarify upfront with all parties?",
    "options": {
      "a": "Absolute doctor-patient confidentiality guaranteeing nothing will ever be shared with the employer",
      "b": "Written consent from every subordinate reporting to the evaluated managers",
      "c": "Her role, who is the client, probable uses of obtained data, and limits to confidentiality",
      "d": "Only her hourly billing rate with the HR director, keeping company sponsorship hidden from managers"
    },
    "answer": "c",
    "explanation": "Standard 3.07 requires clarifying at the outset of third-party requests: (1) the psychologist's role (e.g., evaluator vs. therapist), (2) identification of who is the client, (3) probable uses of services/information, and (4) limits to confidentiality."
  },
  {
    "id": "eth_037",
    "topic": "confidentiality_integrity",
    "unit": "Ethical Concerns",
    "part": "A",
    "difficulty": "moderate",
    "qType": "vignette",
    "question": "A lab director pressures his salaried postdoctoral research assistants to run personal weekend errands for his family and perform unpaid consulting work for his private firm, implying their contract renewals depend on compliance. This directly violates:",
    "options": {
      "a": "Standard 6.05 (Barter With Clients)",
      "b": "Standard 8.15 (Peer Reviewers)",
      "c": "Standard 4.07 (Didactic Use of Information)",
      "d": "Standard 3.08 (Exploitative Relationships)"
    },
    "answer": "d",
    "explanation": "Standard 3.08 strictly prohibits exploiting persons over whom psychologists hold supervisory, evaluative, or other authority—explicitly naming clients, students, supervisees, research participants, and employees."
  },
  {
    "id": "eth_038",
    "topic": "confidentiality_integrity",
    "unit": "Ethical Concerns",
    "part": "A",
    "difficulty": "hard",
    "qType": "vignette",
    "question": "Under APA Standard 3.11 (Psychological Services Delivered to or Through Organizations), an I/O consultant conducting leadership 360-degree assessments for a corporation knows company policy precludes sharing individual executive ratings directly with middle managers. What does Standard 3.11(b) require?",
    "options": {
      "a": "Inform affected groups upfront that roles preclude giving them feedback",
      "b": "Proceed silently so middle managers respond candidly during assessments",
      "c": "Leak summary scores privately to managers after executive delivery",
      "d": "Refuse all organizational contracts wherever any access restrictions exist"
    },
    "answer": "a",
    "explanation": "Standard 3.11(a) lists 7 upfront organizational disclosures (nature/objectives, recipients, who is client, relationships, uses, access, confidentiality limits), and 3.11(b) explicitly requires informing affected individuals/groups AT THE OUTSET if law or organizational roles preclude sharing results with them."
  },
  {
    "id": "eth_039",
    "topic": "confidentiality_integrity",
    "unit": "Ethical Concerns",
    "part": "A",
    "difficulty": "moderate",
    "qType": "concept",
    "question": "What proactive obligation do APA Standards 3.12 (Interruption of Psychological Services) and 6.02(c) impose on independent practitioners?",
    "options": {
      "a": "Require clients to sign lifetime non-abandonment waivers at initial intake",
      "b": "Destroy all clinical files within thirty days when closing a private office",
      "c": "Plan advance care continuity and record protection upon illness or retirement",
      "d": "Transfer active client charts to local hospital emergency rooms unconsented"
    },
    "answer": "c",
    "explanation": "Standards 3.12 and 6.02(c) mandate advance contingency planning (e.g., designated professional executor/record custodian) to facilitate ongoing client care and protect record confidentiality if services are interrupted by illness, death, unavailability, or retirement."
  },
  {
    "id": "eth_040",
    "topic": "confidentiality_integrity",
    "unit": "Ethical Concerns",
    "part": "A",
    "difficulty": "moderate",
    "qType": "vignette",
    "question": "A psychologist launches an online video counseling service using consumer chat apps without warning clients about potential unencrypted data interception or cross-jurisdictional confidentiality limits. Under Standard 4.02(b)-(c) (Discussing Limits of Confidentiality), she failed to:",
    "options": {
      "a": "Submit copies of teletherapy transcripts to telecommunications regulators",
      "b": "Offer free in-person sessions alongside every video therapy appointment",
      "c": "Discuss confidentiality limits upfront and disclose electronic privacy risks",
      "d": "Obtain IRB ethics board approval prior to starting private teletherapy"
    },
    "answer": "c",
    "explanation": "Standard 4.02(b) requires discussing confidentiality limits at the outset (unless unfeasible/contraindicated), and 4.02(c) specifically requires informing recipients of privacy risks and confidentiality limits when offering services electronically."
  },
  {
    "id": "eth_041",
    "topic": "confidentiality_integrity",
    "unit": "Ethical Concerns",
    "part": "A",
    "difficulty": "moderate",
    "qType": "vignette",
    "question": "An HR psychologist writing a brief workplace-accommodation letter for an employee suffering panic attacks includes explicit details about the employee's childhood sexual abuse and marital infidelity—facts completely irrelevant to workplace lighting/break accommodations. Which Standard did she violate?",
    "options": {
      "a": "Standard 6.06 (Accuracy in Reports to Payors)",
      "b": "Standard 4.05(b) (Statutory Harm Disclosures)",
      "c": "Standard 4.06 (De-identified Peer Consultation)",
      "d": "Standard 4.04(a) (Minimizing Intrusions on Privacy)"
    },
    "answer": "d",
    "explanation": "Standard 4.04(a) requires including in written and oral reports ONLY information germane to the purpose for which the communication is made—protecting clients from gratuitous privacy intrusions."
  },
  {
    "id": "eth_042",
    "topic": "confidentiality_integrity",
    "unit": "Ethical Concerns",
    "part": "A",
    "difficulty": "hard",
    "qType": "vignette",
    "question": "During therapy, a client expresses specific, credible intent and means to murder his former business partner after the session. Under the Tarasoff v. Regents (1976) precedent and APA Standard 4.05(b), the clinician's paramount duty is to:",
    "options": {
      "a": "Maintain absolute client privilege unless a judge signs a subpoena",
      "b": "Wait until the next scheduled session to see if anger subsides",
      "c": "Breach confidentiality to warn and protect the identifiable target",
      "d": "Consult colleagues anonymously without alerting the target or police"
    },
    "answer": "c",
    "explanation": "Under Tarasoff v. Regents (Duty to Warn/Protect) and Standard 4.05(b)(3), protecting identifiable third parties or the client from imminent serious harm permits/mandates breaching confidentiality without client consent, overriding ordinary privilege."
  },
  {
    "id": "eth_043",
    "topic": "confidentiality_integrity",
    "unit": "Ethical Concerns",
    "part": "A",
    "difficulty": "hard",
    "qType": "vignette",
    "question": "Seeking peer consultation on a difficult executive coaching case, a psychologist mentions her client's exact uncommon job title, Fortune-500 company name, and recent scandal, enabling her colleague to identify the executive immediately without prior consent. Which rule under Standard 4.06 (Consultations) was breached?",
    "options": {
      "a": "Do not disclose identifying confidential details without consent unless unavoidable, and share only what is necessary",
      "b": "Share full diagnostic test protocols during peer consultation so peers verify raw scoring",
      "c": "Never consult with another psychologist about an active corporate executive client under any condition",
      "d": "Obtain written clearance from the corporate board before discussing anonymized clinical themes"
    },
    "answer": "a",
    "explanation": "Standard 4.06 allows peer consultation without consent ONLY if identifying details are omitted (unless unavoidable) AND disclosed information is limited strictly to what is necessary for consultation purposes."
  },
  {
    "id": "eth_044",
    "topic": "confidentiality_integrity",
    "unit": "Ethical Concerns",
    "part": "A",
    "difficulty": "moderate",
    "qType": "vignette",
    "question": "A professor wants to include a compelling clinical case from her private practice inside an undergraduate Abnormal Psychology textbook. Under APA Standard 4.07 (Use of Confidential Information for Didactic Purposes), she may publish it ONLY if:",
    "options": {
      "a": "She marks the textbook chapter as 'for academic classroom distribution only'",
      "b": "She publishes the case five years after therapy ends without seeking consent or disguising details",
      "c": "She changes only the client's first name while keeping city, rare occupation, and exact age unchanged",
      "d": "She takes reasonable steps to disguise the person, obtains written consent, or has legal authorization"
    },
    "answer": "d",
    "explanation": "Standard 4.07 permits using confidential work-obtained cases in writings/lectures only if (1) reasonable steps disguise the person/organization (changing merely a first name while keeping unique identifiers fails!), (2) written consent is obtained, or (3) legal authorization exists."
  },
  {
    "id": "eth_045",
    "topic": "confidentiality_integrity",
    "unit": "Ethical Concerns",
    "part": "A",
    "difficulty": "hard",
    "qType": "matching",
    "question": "Match each ethical scenario (List I) with the controlling APA Standard in Sections 3 & 4 (List II):\nList I: (P) Recording an executive coaching session  (Q) Disclosing minimum info to collect overdue fees  (R) Clarifying client identity in employer-paid EAP  (S) Using disguised case vignette in a workshop\nList II: (1) Standard 4.05(b)(4)  (2) Standard 4.07  (3) Standard 4.03  (4) Standard 3.11 / 3.07",
    "options": {
      "a": "P-3, Q-4, R-1, S-2",
      "b": "P-2, Q-1, R-4, S-3",
      "c": "P-1, Q-3, R-2, S-4",
      "d": "P-3, Q-1, R-4, S-2"
    },
    "answer": "d",
    "explanation": "Standard 4.03 governs consent before recording; 4.05(b)(4) limits fee-collection disclosures to the minimum needed; 3.07/3.11 govern third-party and organizational role clarity; and 4.07 governs didactic case disguising."
  },
  {
    "id": "eth_046",
    "topic": "assessment_therapy_ethics",
    "unit": "Ethical Concerns",
    "part": "A",
    "difficulty": "hard",
    "qType": "multi_statement",
    "question": "Consider APA Section 5 rules governing Advertising and Public Statements:\nI. Psychologists may claim doctoral degrees as credentials for health services only if earned from regionally accredited institutions or forming the basis for state psychology licensure.\nII. Psychologists retain professional responsibility for promotional statements created on their behalf by external marketing agencies.\nIII. Paid advertisements promoting psychological workshops may be disguised as neutral journalistic news reports if accurate.\nIV. Public advice given via internet broadcasts must not imply a clinical therapeutic relationship has been established with listeners.\nWhich statements are CORRECT?",
    "options": {
      "a": "I, II, and III only",
      "b": "I, II, and IV only",
      "c": "II, III, and IV only",
      "d": "I, III, and IV only"
    },
    "answer": "b",
    "explanation": "Standards 5.01(c), 5.02(a), and 5.04 match Statements I, II, and IV. Statement III violates Standard 5.02(b)-(c), which prohibits compensating media employees for news-item publicity and requires paid ads to be clearly recognizable as ads."
  },
  {
    "id": "eth_047",
    "topic": "assessment_therapy_ethics",
    "unit": "Ethical Concerns",
    "part": "A",
    "difficulty": "moderate",
    "qType": "vignette",
    "question": "To boost her private practice website, a psychologist asks three active depressed therapy patients to write glowing video reviews praising her empathy, and also visits a hospital trauma waiting room handing out flyers urging grieving families to book paid sessions. Which two Standards did she violate?",
    "options": {
      "a": "Standard 6.05 (Barter) and Standard 7.04 (Student Disclosures)",
      "b": "Standard 5.03 (Workshop Descriptions) and Standard 6.07 (Referral Fees)",
      "c": "Standard 9.03 (Assessment Consent) and Standard 10.03 (Group Therapy)",
      "d": "Standard 5.05 (Testimonials) and Standard 5.06 (In-Person Solicitation)"
    },
    "answer": "d",
    "explanation": "Standard 5.05 bans soliciting testimonials from current therapy clients or persons vulnerable to undue influence, and Standard 5.06 bans uninvited in-person business solicitation from vulnerable potential clients (distinguished from uncompensated disaster outreach)."
  },
  {
    "id": "eth_048",
    "topic": "assessment_therapy_ethics",
    "unit": "Ethical Concerns",
    "part": "A",
    "difficulty": "hard",
    "qType": "vignette",
    "question": "A client who owes ₹12,000 in unpaid outpatient counseling fees is suddenly hospitalized following an acute psychotic break; the emergency psychiatrist urgently requests his psychiatric history records from the psychologist. Under APA Standard 6.03 (Withholding Records for Nonpayment), the psychologist:",
    "options": {
      "a": "Must require the hospital billing office to guarantee full payment before faxing records",
      "b": "May not withhold records needed for emergency treatment solely because payment has not been received",
      "c": "May legally retain all records until the client settles at least half the overdue invoice balance",
      "d": "May send only a non-clinical summary while holding diagnostic test data as collateral"
    },
    "answer": "b",
    "explanation": "Standard 6.03 explicitly forbids withholding records under a psychologist's control that are requested and needed for a client's EMERGENCY treatment solely due to nonpayment."
  },
  {
    "id": "eth_049",
    "topic": "assessment_therapy_ethics",
    "unit": "Ethical Concerns",
    "part": "A",
    "difficulty": "hard",
    "qType": "vignette",
    "question": "In a rural community clinic, a financially strapped graphic designer offers to redesign the clinic's website in exchange for six psychotherapy sessions. Under APA Standard 6.05 (Barter with Clients/Patients), when is such a nonmonetary barter arrangement ethically permissible?",
    "options": {
      "a": "Only when it is neither clinically contraindicated nor exploitative of the client",
      "b": "Never, because the APA Ethics Code places an absolute prohibition on all barter",
      "c": "Only when the client works directly inside the therapist's home office",
      "d": "Always, provided the therapist submits estimated cash value for income tax records"
    },
    "answer": "a",
    "explanation": "Unlike a blanket ban, Standard 6.05 permits barter with clients ONLY if two strict conditions hold: (1) it is not clinically contraindicated (e.g., won't warp therapy boundaries/transference), and (2) the exchange is not exploitative."
  },
  {
    "id": "eth_050",
    "topic": "assessment_therapy_ethics",
    "unit": "Ethical Concerns",
    "part": "A",
    "difficulty": "moderate",
    "qType": "vignette",
    "question": "An independent psychologist signs an agreement with a neurologist whereby she receives ₹1,500 purely as a finder's fee for every client she refers to the neurologist's clinic, without providing any clinical or consultative service for those cases. Under APA Standard 6.07 (Referrals and Fees), this payment is:",
    "options": {
      "a": "Exempt from Standard 6.07 whenever the client expresses verbal satisfaction with the referral",
      "b": "Unethical because payments between independent professionals cannot be based on the referral itself",
      "c": "Permissible under Principle B as long as the neurologist maintains valid board certification",
      "d": "Ethical provided both clinicians record the referral bonus transparently on client receipts"
    },
    "answer": "b",
    "explanation": "Standard 6.07 stipulates that outside an employer-employee relationship, any fee division or payment between professionals must reflect actual services provided (clinical, consultative, administrative)—NEVER payment for the referral itself."
  },
  {
    "id": "eth_051",
    "topic": "assessment_therapy_ethics",
    "unit": "Ethical Concerns",
    "part": "A",
    "difficulty": "hard",
    "qType": "vignette",
    "question": "An M.Sc. Counseling Psychology program requires students to complete 20 hours of personal psychotherapy; the Department Chair mandates that students receive this therapy exclusively from faculty members who also grade their clinical practicum courses. Which two provisions of APA Standard 7.05 are violated?",
    "options": {
      "a": "Mandatory personal therapy violates Standard 7.01 unless every student signs an IRB consent form",
      "b": "Faculty must provide free therapy, and sessions must be graded pass/fail on academic transcripts",
      "c": "Students must be allowed unaffiliated therapists, and evaluating faculty cannot provide mandatory therapy",
      "d": "Evaluating faculty may treat students only in group therapy formats rather than individual sessions"
    },
    "answer": "c",
    "explanation": "Standard 7.05(a) mandates giving students in required therapy the option to choose practitioners unaffiliated with the program, and 7.05(b) strictly prohibits faculty likely to evaluate students' academic performance from providing that therapy."
  },
  {
    "id": "eth_052",
    "topic": "assessment_therapy_ethics",
    "unit": "Ethical Concerns",
    "part": "A",
    "difficulty": "moderate",
    "qType": "vignette",
    "question": "During a one-year clinical internship, a faculty supervisor begins a consensual romantic relationship with a Master's trainee whose end-of-semester case evaluations she directly grades, arguing both are consenting adults. Under APA Standard 7.07 (Sexual Relationships With Students and Supervisees), this relationship is:",
    "options": {
      "a": "Strictly unethical because the psychologist holds evaluative authority over the trainee",
      "b": "Permissible outside clinic hours as long as grades are reviewed by a teaching assistant",
      "c": "Subject only to informal peer feedback under Standard 1.04 rather than disciplinary rules",
      "d": "Ethically acceptable provided both sign a mutual consent disclosure with the dean"
    },
    "answer": "a",
    "explanation": "Standard 7.07 strictly forbids sexual relationships with students or supervisees in the psychologist's department/agency/training center or over whom the psychologist has—or is likely to have—evaluative authority, regardless of mutual adult consent."
  },
  {
    "id": "eth_053",
    "topic": "assessment_therapy_ethics",
    "unit": "Ethical Concerns",
    "part": "A",
    "difficulty": "hard",
    "qType": "vignette",
    "question": "Appearing on a televised panel, a psychologist diagnoses a prominent corporate executive with Narcissistic Personality Disorder purely from edited news clips without ever examining him or conducting a formal record review, while failing to state any validity limitations. Which APA Standard does this violate?",
    "options": {
      "a": "Standard 9.04(b) (Court-Ordered Raw Data Release)",
      "b": "Standard 9.11 (Protection of Test Materials)",
      "c": "Standard 9.01(a)-(b) (Adequate Examination Basis)",
      "d": "Standard 9.09(a) (Commercial Scoring Service Info)"
    },
    "answer": "c",
    "explanation": "Standard 9.01(b) prohibits offering psychological opinions of individuals without conducting an adequate examination to substantiate findings (or, when impractical despite reasonable efforts, documenting efforts and strictly limiting conclusions)."
  },
  {
    "id": "eth_054",
    "topic": "assessment_therapy_ethics",
    "unit": "Ethical Concerns",
    "part": "A",
    "difficulty": "hard",
    "qType": "multi_statement",
    "question": "Consider APA Standards 9.02 and 9.03 regarding Use of Assessments and Assessment Consent:\nI. Psychologists use instruments whose reliability and validity have been established for members of the population tested, or note limitations.\nII. Assessments must fit an individual's language preference and competence unless evaluating an alternative language is itself relevant.\nIII. Informed consent for testing may be implied when routine testing occurs as part of voluntarily applying for a corporate job.\nIV. Even when testing is legally mandated by a court, psychologists owe no explanation of assessment purpose to the examinee.\nWhich statements are CORRECT?",
    "options": {
      "a": "I, II, and III only",
      "b": "I, II, and IV only",
      "c": "I, III, and IV only",
      "d": "II, III, and IV only"
    },
    "answer": "a",
    "explanation": "Statements I, II, and III reflect Standards 9.02(b)-(c) and 9.03(a)(2) (implied consent during routine job applications). Statement IV is false because Standard 9.03(b) still requires informing individuals facing court-mandated testing about the nature and purpose in understandable language."
  },
  {
    "id": "eth_055",
    "topic": "assessment_therapy_ethics",
    "unit": "Ethical Concerns",
    "part": "A",
    "difficulty": "hard",
    "qType": "vignette",
    "question": "Following an assessment, an adult client submits a signed release asking for a copy of her raw scaled scores and behavioral observation notes, PLUS a full copy of the copyright-protected WAIS-IV test manual and stimulus question booklet for her home library. Applying APA Standards 9.04 and 9.11, the psychologist should:",
    "options": {
      "a": "Provide only the test manual while destroying raw response sheets under Standard 6.02",
      "b": "Release the test data (scores/notes) absent substantial harm, while withholding copyrighted test materials",
      "c": "Withhold both raw scores and test manuals strictly unless a court subpoena demands disclosure",
      "d": "Release both the raw scores and the copyrighted stimulus question booklet pursuant to the client release"
    },
    "answer": "b",
    "explanation": "APA separates 'test data' (Standard 9.04: raw/scaled scores, client responses, examiner notes—released pursuant to client release unless preventing substantial harm/misuse) from 'test materials' (Standard 9.11: manuals, instruments, protocols, unattached test questions—protected for test security)."
  },
  {
    "id": "eth_056",
    "topic": "assessment_therapy_ethics",
    "unit": "Ethical Concerns",
    "part": "A",
    "difficulty": "moderate",
    "qType": "vignette",
    "question": "A school district asks a psychologist to evaluate special-education placement using 1978 IQ norms and an automated third-party scoring software whose validity studies have never been published, while letting an untrained administrative clerk administer the subtests. Which trio of Standard 9 rules is violated?",
    "options": {
      "a": "Standards 8.05 (Consent Waiver), 8.07 (Deception), and 8.08 (Debriefing)",
      "b": "Standards 9.04 (Release of Data), 9.10 (Explaining Results), and 9.11 (Test Security)",
      "c": "Standards 9.07 (Unqualified Persons), 9.08 (Obsolete Tests), and 9.09 (Scoring Services)",
      "d": "Standards 10.01 (Therapy Consent), 10.02 (Couples), and 10.04 (Served by Others)"
    },
    "answer": "c",
    "explanation": "Letting an untrained clerk test violates 9.07 (unqualified persons outside supervised training); relying on outdated 1978 norms violates 9.08 (obsolete tests/outdated results); and trusting unvalidated scoring software abdicates responsibility under 9.09."
  },
  {
    "id": "eth_057",
    "topic": "assessment_therapy_ethics",
    "unit": "Ethical Concerns",
    "part": "A",
    "difficulty": "hard",
    "qType": "vignette",
    "question": "An I/O consultant administers a pre-employment cognitive battery for a high-volume corporate hiring drive and does NOT provide individual feedback sessions to rejected applicants. Under APA Standard 9.10 (Explaining Assessment Results), when is withholding individual score explanations ethically permissible?",
    "options": {
      "a": "Never, because Standard 9.10 mandates individual feedback consultations for all assessment examinees",
      "b": "Whenever the employer owns the test license and asks HR to delete candidate score records",
      "c": "Whenever applicant headcount exceeds one hundred candidates regardless of prior disclosures",
      "d": "When the pre-employment relationship precludes feedback AND this fact was clearly explained in advance"
    },
    "answer": "d",
    "explanation": "Standard 9.10 requires explaining results UNLESS the nature of the relationship precludes it—explicitly naming organizational consulting, pre-employment or security screenings, and forensic evaluations—PROVIDED this limitation was clearly explained to examinees in advance."
  },
  {
    "id": "eth_058",
    "topic": "assessment_therapy_ethics",
    "unit": "Ethical Concerns",
    "part": "A",
    "difficulty": "moderate",
    "qType": "vignette",
    "question": "A supervised Master's clinical trainee conducts intake psychotherapy for a client under the legal responsibility of a licensed faculty supervisor, yet never discloses her trainee status or her supervisor's name. Additionally, she agrees to treat a second client who is currently in active trauma therapy elsewhere without discussing coordination issues. Which Standards did she breach?",
    "options": {
      "a": "Standards 10.02 (Couples Therapy) and 10.03 (Group Therapy Limits)",
      "b": "Standards 10.09 (Interruption) and 10.10 (Terminating Therapy)",
      "c": "Standards 10.01(c) (Trainee Supervisor Info) and 10.04 (Served by Others)",
      "d": "Standards 6.03 (Emergency Records) and 6.04 (Fee Arrangements)"
    },
    "answer": "c",
    "explanation": "Standard 10.01(c) requires informing clients during informed consent when the therapist is a supervised trainee and naming the supervisor; Standard 10.04 requires carefully discussing treatment issues and consulting cautiously when a client is already receiving services elsewhere."
  },
  {
    "id": "eth_059",
    "topic": "assessment_therapy_ethics",
    "unit": "Ethical Concerns",
    "part": "A",
    "difficulty": "hard",
    "qType": "multi_statement",
    "question": "Regarding APA Standards 10.05–10.08 on sexual boundaries in psychotherapy:\nI. Psychologists never engage in sexual intimacies with current therapy clients or their known close relatives/significant others.\nII. A therapist may abruptly terminate therapy on Friday simply to begin dating a current client or her brother on Monday.\nIII. Psychologists do not accept former sexual partners as new therapy clients.\nIV. Sexual intimacy with a former therapy client is barred for at least 2 years post-termination, and permitted afterward only in the most unusual circumstances with zero exploitation.\nWhich statements are CORRECT?",
    "options": {
      "a": "I, II, and III only",
      "b": "I, III, and IV only",
      "c": "II, III, and IV only",
      "d": "I, II, and IV only"
    },
    "answer": "b",
    "explanation": "Standards 10.05, 10.06, 10.07, and 10.08 match Statements I, III, and IV. Statement II directly violates Standard 10.06 ('do not terminate therapy to circumvent this standard') and 10.08 (2-year bar + burden of demonstrating zero exploitation)."
  },
  {
    "id": "eth_060",
    "topic": "assessment_therapy_ethics",
    "unit": "Ethical Concerns",
    "part": "A",
    "difficulty": "moderate",
    "qType": "vignette",
    "question": "After 14 months of weekly therapy, a client has achieved all symptom remission goals and shows no further benefit, yet enjoys chatting socially and wants to keep paying indefinitely. Under APA Standard 10.10 (Terminating Therapy), the psychologist should:",
    "options": {
      "a": "Abruptly cancel appointments via text without alternative resources",
      "b": "Maintain indefinite weekly sessions while the client feels satisfied",
      "c": "Convert clinical therapy directly into paid personal friendship",
      "d": "Terminate therapy with pretermination counseling and suitable referrals"
    },
    "answer": "d",
    "explanation": "Standard 10.10(a) requires terminating therapy when it becomes reasonably clear the client no longer needs, is unlikely to benefit from, or is harmed by continued service; 10.10(c) requires pretermination counseling and suggesting alternative providers (unless threatened/endangered under 10.10b)."
  },
  {
    "id": "ga_001",
    "topic": "quantitative",
    "unit": "General Aptitude",
    "part": "A",
    "difficulty": "moderate",
    "qType": "calculation",
    "question": "If an executive's annual compensation package is 25% higher than a senior analyst's package, by what percentage is the senior analyst's package lower than the executive's?",
    "options": {
      "a": "16.67%",
      "b": "25%",
      "c": "20%",
      "d": "30%"
    },
    "answer": "c",
    "explanation": "Let the analyst earn 100; the executive earns 125. The percentage lower uses the executive's salary as the new denominator: (125 − 100) / 125 × 100 = 20%. Assuming a symmetric 25% drop commits the percentage-base fallacy."
  },
  {
    "id": "ga_002",
    "topic": "quantitative",
    "unit": "General Aptitude",
    "part": "A",
    "difficulty": "moderate",
    "qType": "calculation",
    "question": "A retail chain's monthly employee turnover rate increases by 30% during Q1 and subsequently decreases by 20% during Q2. What is the net percentage change in the turnover rate across the two quarters?",
    "options": {
      "a": "10% net increase",
      "b": "6% net decrease",
      "c": "2% net increase",
      "d": "4% net increase"
    },
    "answer": "d",
    "explanation": "Applying the successive percentage formula a + b + (ab/100) with a = +30 and b = −20 gives 30 − 20 + (30 × −20)/100 = 10 − 6 = +4% (net increase). Subtracting 30 − 20 directly to get 10% ignores the larger Q1 base."
  },
  {
    "id": "ga_003",
    "topic": "quantitative",
    "unit": "General Aptitude",
    "part": "A",
    "difficulty": "moderate",
    "qType": "calculation",
    "question": "In a 155-person corporate division, the ratio of HR staff to Operations staff is 3 : 4, and the ratio of Operations staff to Tech staff is 6 : 5. How many Tech staff work in this division?",
    "options": {
      "a": "45",
      "b": "55",
      "c": "50",
      "d": "60"
    },
    "answer": "c",
    "explanation": "Align Operations to LCM(4, 6) = 12: HR : Ops = 9 : 12 and Ops : Tech = 12 : 10, yielding combined ratio 9 : 12 : 10 (sum = 31 parts). Each part = 155 / 31 = 5 employees, so Tech staff = 10 × 5 = 50 (while HR = 45 and Ops = 60)."
  },
  {
    "id": "ga_004",
    "topic": "quantitative",
    "unit": "General Aptitude",
    "part": "A",
    "difficulty": "moderate",
    "qType": "calculation",
    "question": "Training Batch A (30 employees) achieves an average post-test score of 68, while Training Batch B (20 employees) achieves an average score of 78 on the same evaluation. What is the combined weighted mean across all 50 employees?",
    "options": {
      "a": "72.0",
      "b": "71.5",
      "c": "73.0",
      "d": "74.0"
    },
    "answer": "a",
    "explanation": "Total score = (30 × 68) + (20 × 78) = 2,040 + 1,560 = 3,600. Dividing by 50 total employees gives 3,600 / 50 = 72.0. Taking the simple unweighted average (68 + 78) / 2 mistakenly yields 73.0."
  },
  {
    "id": "ga_005",
    "topic": "quantitative",
    "unit": "General Aptitude",
    "part": "A",
    "difficulty": "moderate",
    "qType": "calculation",
    "question": "The average assessment center score of a 12-member cohort rises by 2.5 points when one candidate who scored 62 leaves and is replaced by a new candidate. What score did the new candidate earn?",
    "options": {
      "a": "92",
      "b": "64.5",
      "c": "90",
      "d": "87"
    },
    "answer": "a",
    "explanation": "Raising the mean of 12 candidates by 2.5 points adds 12 × 2.5 = 30 points to the cohort sum. Therefore, the incoming candidate's score exceeds the departing candidate's 62 by 30 points: 62 + 30 = 92."
  },
  {
    "id": "ga_006",
    "topic": "quantitative",
    "unit": "General Aptitude",
    "part": "A",
    "difficulty": "hard",
    "qType": "calculation",
    "question": "Consultant A can audit a firm's psychometric files in 12 days and Consultant B can complete the same audit alone in 15 days. Both work together for 4 days before Consultant A resigns; how many more days will Consultant B take alone to finish the remaining audit?",
    "options": {
      "a": "8 days",
      "b": "9 days",
      "c": "5 days",
      "d": "6 days"
    },
    "answer": "d",
    "explanation": "Combined daily rate = 1/12 + 1/15 = 9/60 = 3/20 of the audit per day. In 4 days they complete 4 × (3/20) = 3/5, leaving 2/5 unfinished. At B's solo rate of 1/15 per day, B needs (2/5) × 15 = 6 additional days."
  },
  {
    "id": "ga_007",
    "topic": "quantitative",
    "unit": "General Aptitude",
    "part": "A",
    "difficulty": "hard",
    "qType": "calculation",
    "question": "Recruiter A screens resumes 50% faster than Recruiter B. Working together at constant rates, both recruiters finish screening an applicant pool in exactly 12 hours. How long would Recruiter A take to screen the entire pool working alone?",
    "options": {
      "a": "24 hours",
      "b": "18 hours",
      "c": "30 hours",
      "d": "20 hours"
    },
    "answer": "d",
    "explanation": "If B does 2 units/hour, A (50% faster) does 3 units/hour, so together they screen 5 units/hour. Total workload = 5 × 12 = 60 units. Working alone at 3 units/hour, A needs 60 / 3 = 20 hours (whereas slower B would take 30 hours)."
  },
  {
    "id": "ga_008",
    "topic": "quantitative",
    "unit": "General Aptitude",
    "part": "A",
    "difficulty": "hard",
    "qType": "calculation",
    "question": "An HR evaluator drives from headquarters to a satellite plant at 36 km/h and returns along the identical route at 54 km/h. Expressed in meters per second (m/s), what is her overall average speed for the round trip?",
    "options": {
      "a": "12.5 m/s",
      "b": "12.0 m/s",
      "c": "15.0 m/s",
      "d": "10.8 m/s"
    },
    "answer": "b",
    "explanation": "Over equal outbound and return distances, average speed equals the harmonic mean 2xy / (x + y) = (2 × 36 × 54) / (36 + 54) = 43.2 km/h. Converting km/h to m/s via 5/18 gives 43.2 × (5/18) = 12.0 m/s (arithmetic mean 45 km/h mistakenly gives 12.5 m/s)."
  },
  {
    "id": "ga_009",
    "topic": "quantitative",
    "unit": "General Aptitude",
    "part": "A",
    "difficulty": "moderate",
    "qType": "calculation",
    "question": "A 180-meter express train traveling at a uniform speed of 72 km/h completely crosses a 220-meter railway bridge. How many seconds does the train take from the moment its engine enters the bridge until its rear coach clears it?",
    "options": {
      "a": "9 seconds",
      "b": "25 seconds",
      "c": "20 seconds",
      "d": "11 seconds"
    },
    "answer": "c",
    "explanation": "Convert 72 km/h to m/s: 72 × (5/18) = 20 m/s. To clear the bridge completely, the train must travel its own length plus bridge length = 180 + 220 = 400 meters. Time = 400 / 20 = 20 seconds."
  },
  {
    "id": "ga_010",
    "topic": "quantitative",
    "unit": "General Aptitude",
    "part": "A",
    "difficulty": "moderate",
    "qType": "calculation",
    "question": "A psychometric test publisher marks a testing kit 40% above its Cost Price (CP) and subsequently grants universities a 25% discount on the Marked Price (MP). What is the publisher's net profit or loss percentage?",
    "options": {
      "a": "10% profit",
      "b": "15% profit",
      "c": "5% profit",
      "d": "5% loss"
    },
    "answer": "c",
    "explanation": "Let CP = 100, so MP = 140. A 25% discount on MP yields Selling Price = 140 × 0.75 = 105. Comparing SP (105) to CP (100) yields a 5% net profit (simply subtracting 40 − 25 = 15% ignores the larger MP base)."
  },
  {
    "id": "ga_011",
    "topic": "quantitative",
    "unit": "General Aptitude",
    "part": "A",
    "difficulty": "hard",
    "qType": "calculation",
    "question": "An employee welfare corpus of ₹20,000 is invested at 10% per annum for 2 years. What is the exact monetary difference between Compound Interest (compounded annually) and Simple Interest earned over the 2-year period?",
    "options": {
      "a": "₹100",
      "b": "₹200",
      "c": "₹220",
      "d": "₹400"
    },
    "answer": "b",
    "explanation": "Simple Interest = (20,000 × 10 × 2) / 100 = ₹4,000. Annual Compound Interest = 20,000 × (1.10)² − 20,000 = 24,200 − 20,000 = ₹4,200. The difference is ₹200 (equivalently P(r/100)² = 20,000 × 0.01)."
  },
  {
    "id": "ga_012",
    "topic": "quantitative",
    "unit": "General Aptitude",
    "part": "A",
    "difficulty": "hard",
    "qType": "calculation",
    "question": "A training fund deposits ₹10,000 for 1 year at a nominal annual rate of 20% compounded half-yearly. What total Compound Interest is earned at year-end?",
    "options": {
      "a": "₹2,100",
      "b": "₹2,000",
      "c": "₹1,050",
      "d": "₹2,200"
    },
    "answer": "a",
    "explanation": "For half-yearly compounding over 1 year, halve the rate to 10% per half-year and double periods to n = 2: Amount = 10,000 × (1.10)² = ₹12,100. Compound Interest = 12,100 − 10,000 = ₹2,100 (annual compounding yields only ₹2,000)."
  },
  {
    "id": "ga_013",
    "topic": "quantitative",
    "unit": "General Aptitude",
    "part": "A",
    "difficulty": "hard",
    "qType": "calculation",
    "question": "Two independent auditors review a clinical trial spreadsheet: Auditor X detects an anomaly with probability 0.60, and Auditor Y independently detects it with probability 0.70. What is the probability that the anomaly is caught by AT LEAST ONE auditor?",
    "options": {
      "a": "0.88",
      "b": "0.94",
      "c": "0.42",
      "d": "0.65"
    },
    "answer": "a",
    "explanation": "Compute the complement first: P(neither detects) = (1 − 0.60) × (1 − 0.70) = 0.40 × 0.30 = 0.12. Therefore P(at least one catches it) = 1 − 0.12 = 0.88 (0.42 represents both catching it simultaneously)."
  },
  {
    "id": "ga_014",
    "topic": "quantitative",
    "unit": "General Aptitude",
    "part": "A",
    "difficulty": "hard",
    "qType": "calculation",
    "question": "A seminar roster lists 4 HRDM students and 6 Clinical Psychology students. If two students are selected randomly in sequence WITHOUT replacement, what is the probability that both selected students are from HRDM?",
    "options": {
      "a": "1/5",
      "b": "4/25",
      "c": "3/10",
      "d": "2/15"
    },
    "answer": "d",
    "explanation": "Without replacement, the first pick has probability 4/10 and the second conditional pick has probability 3/9. Multiplying gives (4/10) × (3/9) = 12/90 = 2/15 (4/25 wrongly assumes sampling with replacement)."
  },
  {
    "id": "ga_015",
    "topic": "quantitative",
    "unit": "General Aptitude",
    "part": "A",
    "difficulty": "hard",
    "qType": "calculation",
    "question": "A hospital ethics board must form a 3-member review panel from 5 Psychologists and 3 HR Managers, requiring AT LEAST 2 HR Managers on the panel. How many distinct panels can be formed?",
    "options": {
      "a": "15",
      "b": "16",
      "c": "56",
      "d": "30"
    },
    "answer": "b",
    "explanation": "Sum two valid cases: (2 HR & 1 Psych) = C(3,2) × C(5,1) = 3 × 5 = 15, plus (3 HR & 0 Psych) = C(3,3) × C(5,0) = 1 × 1 = 1. Total distinct panels = 15 + 1 = 16 (56 counts all unrestricted 3-person panels)."
  },
  {
    "id": "ga_016",
    "topic": "quantitative",
    "unit": "General Aptitude",
    "part": "A",
    "difficulty": "moderate",
    "qType": "calculation",
    "question": "Five years ago, the ratio of a senior mentor's age to her trainee's age was 5 : 2. Five years from today, that ratio will become 7 : 4. What is the mentor's current age?",
    "options": {
      "a": "25 years",
      "b": "35 years",
      "c": "30 years",
      "d": "40 years"
    },
    "answer": "c",
    "explanation": "Let ages 5 years ago be 5x and 2x; ten years later (5 years from now), (5x + 10) / (2x + 10) = 7 / 4, giving 20x + 40 = 14x + 70, so 6x = 30 and x = 5. Five years ago the mentor was 25, so today she is 25 + 5 = 30 years old."
  },
  {
    "id": "ga_017",
    "topic": "quantitative",
    "unit": "General Aptitude",
    "part": "A",
    "difficulty": "moderate",
    "qType": "calculation",
    "question": "A BPO's annual voluntary attrition rate rose from 16% in 2024 to 20% in 2025. Expressed cleanly in percentage points AND relative percentage change, this increase equals:",
    "options": {
      "a": "+4 percentage points and +25% relative increase",
      "b": "+20 percentage points and +25% relative increase",
      "c": "+25 percentage points and +4% relative increase",
      "d": "+4 percentage points and +20% relative increase"
    },
    "answer": "a",
    "explanation": "The arithmetic gap between 20% and 16% is 4 percentage points. The relative percentage change uses the initial 16% base: (20 − 16) / 16 × 100 = 25% (using 20% as denominator mistakenly gives 20%)."
  },
  {
    "id": "ga_018",
    "topic": "quantitative",
    "unit": "General Aptitude",
    "part": "A",
    "difficulty": "hard",
    "qType": "calculation",
    "question": "An annual L&D report records training spend and headcount across three divisions: Division A spent ₹36 lakhs on 60 trainees; Division B spent ₹48 lakhs on 120 trainees; Division C spent ₹66 lakhs on 120 trainees. What is the combined average training cost per trainee across the whole company?",
    "options": {
      "a": "₹55,000",
      "b": "₹51,667",
      "c": "₹50,000",
      "d": "₹45,000"
    },
    "answer": "c",
    "explanation": "Divide total expenditure (36 + 48 + 66 = ₹150 lakhs) by total trainees (60 + 120 + 120 = 300 trainees): ₹1,50,00,000 / 300 = ₹50,000 per trainee. Averaging the three divisional per-capita costs (₹60k, ₹40k, ₹55k) directly yields the biased unweighted mean ₹51,667."
  },
  {
    "id": "ga_019",
    "topic": "quantitative",
    "unit": "General Aptitude",
    "part": "A",
    "difficulty": "moderate",
    "qType": "calculation",
    "question": "A corporate HR budget pie chart allocates 35% to Compensation, 25% to Operations, 25% to Compliance, and 15% to Learning & Development. By how many degrees does the central angle of Compensation exceed that of Learning & Development?",
    "options": {
      "a": "54°",
      "b": "72°",
      "c": "126°",
      "d": "20°"
    },
    "answer": "b",
    "explanation": "In a 360° circle, each 1% equals 3.6°. The percentage gap between Compensation (35%) and L&D (15%) is 20%, yielding a central angle difference of 20 × 3.6° = 72° (126° is Compensation's total angle, while 54° is L&D's angle)."
  },
  {
    "id": "ga_020",
    "topic": "quantitative",
    "unit": "General Aptitude",
    "part": "A",
    "difficulty": "moderate",
    "qType": "calculation",
    "question": "Out of a total ₹72 lakh university psychology research grant displayed on a pie chart, the sector dedicated to 'Workplace Stress & Wellbeing' occupies a central angle of 54°. How much funding is allocated to Workplace Stress & Wellbeing?",
    "options": {
      "a": "₹14.4 lakhs",
      "b": "₹12.0 lakhs",
      "c": "₹10.8 lakhs",
      "d": "₹9.6 lakhs"
    },
    "answer": "c",
    "explanation": "A 54° slice represents 54 / 360 = 15% of the full pie. Fifteen percent of ₹72 lakhs = 0.15 × 72 = ₹10.8 lakhs (whereas 20% = 72° would equal ₹14.4 lakhs)."
  },
  {
    "id": "ga_021",
    "topic": "logical_reasoning",
    "unit": "General Aptitude",
    "part": "A",
    "difficulty": "moderate",
    "qType": "multi_statement",
    "question": "Premises: All clinicians are researchers. No researcher is biased.\nEvaluate the following conclusions:\nI. No clinician is biased.\nII. Some researchers are clinicians.\nIII. No biased person is a researcher.\nWhich conclusions logically follow from the premises?",
    "options": {
      "a": "I, II, and III all follow",
      "b": "I and II only follow",
      "c": "I and III only follow",
      "d": "II and III only follow"
    },
    "answer": "a",
    "explanation": "Because the clinician circle sits wholly inside the researcher circle, and the researcher circle is completely disjoint from biased individuals, I (no clinician is biased), II (some researchers are clinicians, valid conversion of 'All A are B'), and III (converse of 'No researcher is biased') all hold across every Venn diagram."
  },
  {
    "id": "ga_022",
    "topic": "logical_reasoning",
    "unit": "General Aptitude",
    "part": "A",
    "difficulty": "hard",
    "qType": "concept",
    "question": "Premises: Some interns are analysts. No analyst is certified.\nConclusions: (I) Some interns are certified. (II) No intern is certified.\nAssuming the premises are strictly true, which inference is logically valid?",
    "options": {
      "a": "Only Conclusion II necessarily follows",
      "b": "Either Conclusion I or Conclusion II follows",
      "c": "Both Conclusion I and Conclusion II follow",
      "d": "Only Conclusion I necessarily follows"
    },
    "answer": "b",
    "explanation": "The interns who are analysts cannot be certified, leaving remaining non-analyst interns indeterminate (some might be certified, or none might be). Because I and II are individually uncertain yet form an exact complementary pair ('Some' + 'No' on identical terms), Either I or II necessarily follows."
  },
  {
    "id": "ga_023",
    "topic": "logical_reasoning",
    "unit": "General Aptitude",
    "part": "A",
    "difficulty": "moderate",
    "qType": "multi_statement",
    "question": "Premises: All managers are leaders. Some leaders are mentors.\nEvaluate the following conclusions:\nI. Some managers are mentors.\nII. Some mentors are leaders.\nIII. All leaders are managers.\nWhich conclusions definitely follow?",
    "options": {
      "a": "Only Conclusion II follows",
      "b": "II and III only follow",
      "c": "Only Conclusion I follows",
      "d": "I and II only follow"
    },
    "answer": "a",
    "explanation": "'Some leaders are mentors' immediately converts to 'Some mentors are leaders' (II). Conclusion I fails because mentors could overlap only the outer portion of leaders outside managers, and III fails because 'All managers are leaders' does not imply 'All leaders are managers.'"
  },
  {
    "id": "ga_024",
    "topic": "logical_reasoning",
    "unit": "General Aptitude",
    "part": "A",
    "difficulty": "moderate",
    "qType": "calculation",
    "question": "Identify the missing term that completes the numerical series: 2, 9, 28, 65, 126, ___?",
    "options": {
      "a": "195",
      "b": "257",
      "c": "216",
      "d": "217"
    },
    "answer": "d",
    "explanation": "Each term follows the pattern n³ + 1 for n = 1, 2, 3, 4, 5: 1³+1=2, 2³+1=9, 3³+1=28, 4³+1=65, 5³+1=126. Thus the sixth term is 6³ + 1 = 216 + 1 = 217 (216 omits the +1 offset)."
  },
  {
    "id": "ga_025",
    "topic": "logical_reasoning",
    "unit": "General Aptitude",
    "part": "A",
    "difficulty": "moderate",
    "qType": "calculation",
    "question": "What number replaces the question mark in this alternating sequence: 4, 18, 9, 15, 16, 12, 25, ___?",
    "options": {
      "a": "9",
      "b": "10",
      "c": "36",
      "d": "8"
    },
    "answer": "a",
    "explanation": "This alternating dual series pairs squares at odd positions (4=2², 9=3², 16=4², 25=5²) with a steadily decreasing −3 arithmetic progression at even positions (18, 15, 12, 9). The eighth position therefore equals 12 − 3 = 9."
  },
  {
    "id": "ga_026",
    "topic": "logical_reasoning",
    "unit": "General Aptitude",
    "part": "A",
    "difficulty": "hard",
    "qType": "calculation",
    "question": "Find the next number in the sequence: 3, 5, 11, 29, 83, ___?",
    "options": {
      "a": "249",
      "b": "237",
      "c": "165",
      "d": "245"
    },
    "answer": "d",
    "explanation": "Successive differences triple at every step: +2, +6, +18, +54, so the next increment is 54 × 3 = +162, giving 83 + 162 = 245 (equivalently, each term equals 3×previous − 4)."
  },
  {
    "id": "ga_027",
    "topic": "logical_reasoning",
    "unit": "General Aptitude",
    "part": "A",
    "difficulty": "moderate",
    "qType": "calculation",
    "question": "In a certain cipher, the word 'MIND' is coded as 'NRMW'. Following the exact same alphabetical encoding rule, how will 'GOAL' be written?",
    "options": {
      "a": "TLZO",
      "b": "TLZN",
      "c": "ULZP",
      "d": "TMZO"
    },
    "answer": "a",
    "explanation": "Each letter maps to its reverse alphabetical counterpart whose positions sum to 27 (A↔Z, M↔N, I↔R, D↔W). Applying the same 27-complement to GOAL: G(7)→T(20), O(15)→L(12), A(1)→Z(26), L(12)→O(15), yielding TLZO."
  },
  {
    "id": "ga_028",
    "topic": "logical_reasoning",
    "unit": "General Aptitude",
    "part": "A",
    "difficulty": "hard",
    "qType": "calculation",
    "question": "In a coded psychometric log, 'ETHIC' is encrypted as 'FRKEH'. Applying the identical positional transformation pattern, how is 'AUDIT' encrypted?",
    "options": {
      "a": "BSGEY",
      "b": "BRGFY",
      "c": "BTGEZ",
      "d": "BSGDY"
    },
    "answer": "a",
    "explanation": "ETHIC shifts alternatingly by +1, −2, +3, −4, +5: E(+1)=F, T(−2)=R, H(+3)=K, I(−4)=E, C(+5)=H. Applying +1, −2, +3, −4, +5 to AUDIT yields A(+1)=B, U(−2)=S, D(+3)=G, I(−4)=E, T(+5)=Y → BSGEY."
  },
  {
    "id": "ga_029",
    "topic": "logical_reasoning",
    "unit": "General Aptitude",
    "part": "A",
    "difficulty": "hard",
    "qType": "vignette",
    "question": "In a relational symbol code: 'P @ Q' means P is the mother of Q; 'P # Q' means P is the brother of Q; 'P $ Q' means P is the husband of Q; and 'P % Q' means P is the daughter of Q. Given the expression 'A % B # C $ D @ E', how is B related to E?",
    "options": {
      "a": "Maternal uncle",
      "b": "Grandfather",
      "c": "Paternal uncle",
      "d": "Brother-in-law"
    },
    "answer": "c",
    "explanation": "Decoding from C onward: C is the husband of D, and D is the mother of E, making C the father of E. Because B # C defines B as the brother of C, B is E's father's brother—that is, E's paternal uncle."
  },
  {
    "id": "ga_030",
    "topic": "logical_reasoning",
    "unit": "General Aptitude",
    "part": "A",
    "difficulty": "moderate",
    "qType": "vignette",
    "question": "Six family members (P, Q, R, S, T, U) span three generations with two married couples. P is the father of Q, and Q is the only son of R. S is the sister of Q. T is the daughter-in-law of R, and U is the child of T. How is P related to U?",
    "options": {
      "a": "Maternal grandfather",
      "b": "Brother-in-law",
      "c": "Paternal grandfather",
      "d": "Paternal uncle"
    },
    "answer": "c",
    "explanation": "Because P is Q's father and Q is R's only son, P and R are married parents of Q and S. Since T is R's daughter-in-law and Q is the only son, T must be married to Q, making Q and T the parents of U—so P is U's paternal grandfather."
  },
  {
    "id": "ga_031",
    "topic": "logical_reasoning",
    "unit": "General Aptitude",
    "part": "A",
    "difficulty": "hard",
    "qType": "vignette",
    "question": "Six assessment panelists (P, Q, R, S, T, U) sit evenly around a circular table facing the center. P sits directly opposite S. T sits immediately to the right of P, while R sits immediately to the left of P. Q sits immediately to the left of S. Who sits directly opposite to T?",
    "options": {
      "a": "U",
      "b": "R",
      "c": "Q",
      "d": "S"
    },
    "answer": "a",
    "explanation": "Placing P at 6 o'clock facing center puts S at 12 o'clock, T (P's right) at 4 o'clock, R (P's left) at 8 o'clock, and Q (S's left) at 2 o'clock—leaving the sole open 10 o'clock seat for U. Seat 10 o'clock (U) sits directly opposite seat 4 o'clock (T)."
  },
  {
    "id": "ga_032",
    "topic": "logical_reasoning",
    "unit": "General Aptitude",
    "part": "A",
    "difficulty": "hard",
    "qType": "vignette",
    "question": "Six moderators (A, B, C, D, E, F) sit around a circular conference table facing OUTWARD (away from the center). A sits directly opposite D. B sits immediately to the right of A, while C sits immediately to the right of D. If E is NOT seated adjacent to B, who sits immediately to the left of A?",
    "options": {
      "a": "E",
      "b": "B",
      "c": "F",
      "d": "C"
    },
    "answer": "a",
    "explanation": "When facing outward, clockwise moves right and counterclockwise moves left. Placing A at 6 o'clock and D at 12 o'clock puts B (A's right) at 8 o'clock and C (D's right) at 2 o'clock. Since E cannot neighbor B (excluding 10 o'clock), F takes 10 o'clock and E takes 4 o'clock—immediately to A's left."
  },
  {
    "id": "ga_033",
    "topic": "logical_reasoning",
    "unit": "General Aptitude",
    "part": "A",
    "difficulty": "hard",
    "qType": "calculation",
    "question": "In a single waiting queue of 40 applicants, Rahul stands 24th from the front end and Sneha stands 26th from the back end. How many applicants stand strictly BETWEEN Rahul and Sneha?",
    "options": {
      "a": "10",
      "b": "8",
      "c": "9",
      "d": "6"
    },
    "answer": "b",
    "explanation": "Sneha's position from the front is 40 − 26 + 1 = 15th, whereas Rahul is 24th from the front (overlapping order). Positions strictly between 15th and 24th are 16th through 23rd, totaling 24 − 15 − 1 = 8 applicants."
  },
  {
    "id": "ga_034",
    "topic": "logical_reasoning",
    "unit": "General Aptitude",
    "part": "A",
    "difficulty": "moderate",
    "qType": "calculation",
    "question": "An HR auditor walks 8 km North from her office, turns right and walks 9 km, turns right again and walks 20 km, and finally turns right and walks 4 km. What is her shortest straight-line displacement from the starting office?",
    "options": {
      "a": "13 km North-West",
      "b": "12 km South-West",
      "c": "17 km South-East",
      "d": "13 km South-East"
    },
    "answer": "d",
    "explanation": "Net North–South change = +8 − 20 = 12 km South; net East–West change = +9 − 4 = 5 km East. By the Pythagorean 5–12–13 triple, straight-line distance = √(5² + 12²) = 13 km toward the South-East."
  },
  {
    "id": "ga_035",
    "topic": "logical_reasoning",
    "unit": "General Aptitude",
    "part": "A",
    "difficulty": "moderate",
    "qType": "vignette",
    "question": "At 7:00 AM shortly after sunrise on an open campus plaza, Meera and Kavya stand facing each other in conversation. If Kavya's shadow falls directly to Meera's RIGHT hand, which compass direction is Kavya facing?",
    "options": {
      "a": "West",
      "b": "North",
      "c": "East",
      "d": "South"
    },
    "answer": "b",
    "explanation": "At sunrise (sun in the East), all shadows fall due West. Because the shadow falls to Meera's right, Meera's right hand points West, meaning Meera faces South. Standing face-to-face opposite Meera, Kavya therefore faces North."
  },
  {
    "id": "ga_036",
    "topic": "logical_reasoning",
    "unit": "General Aptitude",
    "part": "A",
    "difficulty": "hard",
    "qType": "multi_statement",
    "question": "Statement: 'To reduce diagnostic fatigue and improve patient safety, our hospital should replace 12-hour nursing shifts with overlapping 8-hour shifts without reducing weekly pay.'\nEvaluate which implicit assumptions are NECESSARY for this statement:\nI. Twelve-hour shifts currently contribute meaningfully to nursing diagnostic errors or fatigue.\nII. Retaining full weekly pay will prevent mass nurse resignations during the shift transition.\nIII. Every hospital worldwide has already banned 12-hour clinical shifts permanently.\nWhich assumption(s) are implicitly valid?",
    "options": {
      "a": "I only",
      "b": "I and II only",
      "c": "I and III only",
      "d": "II and III only"
    },
    "answer": "b",
    "explanation": "Replacing 12-hour shifts to cut fatigue implicitly assumes 12-hour shifts contribute to fatigue (I), and preserving weekly pay implicitly assumes pay security retains staff cooperation (II). Claiming every hospital worldwide banned 12-hour shifts (III) is an extreme unsupported overgeneralization."
  },
  {
    "id": "ga_037",
    "topic": "logical_reasoning",
    "unit": "General Aptitude",
    "part": "A",
    "difficulty": "moderate",
    "qType": "vignette",
    "question": "Premise: Internal HR audits across 14 software teams show that new graduates onboarded completely remotely had 35% higher 12-month attrition than graduates paired with an in-office peer mentor, even when base salaries and project complexity were identical. Which conclusion follows STRICTLY without overreaching?",
    "options": {
      "a": "Working remotely causes irreversible cognitive skill decline across all experienced software engineers",
      "b": "Increasing base salaries by 35% guarantees zero attrition among newly hired college graduates",
      "c": "Remote-only onboarding without peer mentoring was associated with higher early graduate turnover in these teams",
      "d": "All remote work arrangements should be outlawed across technology companies nationwide"
    },
    "answer": "c",
    "explanation": "A valid conclusion stays bounded strictly by the stated audit evidence (association in these 14 teams between unmentored remote onboarding and higher 12-month attrition), rejecting universal bans, unproven causal claims about senior staff, or unsupported pay promises."
  },
  {
    "id": "ga_038",
    "topic": "logical_reasoning",
    "unit": "General Aptitude",
    "part": "A",
    "difficulty": "moderate",
    "qType": "multi_statement",
    "question": "Problem: A metropolitan trauma center reports a 40% surge in medication-dosing errors alongside acute nurse burnout over the past quarter.\nEvaluate the proposed Courses of Action:\nI. Implement double-check barcode verification and redistribute non-urgent clerical tasks away from nurses.\nII. Immediately terminate all nurses who commit any single clerical or dosing error without conducting root-cause audits.\nIII. Institute mandatory recovery breaks and pilot temporary relief staffing during peak shift handovers.\nWhich Courses of Action are practical and constructive?",
    "options": {
      "a": "I and II only",
      "b": "I only",
      "c": "I and III only",
      "d": "II and III only"
    },
    "answer": "c",
    "explanation": "Barcode safeguards plus workload relief (I) and recovery breaks/relief staffing (III) directly mitigate cognitive overload and dosing errors. Punitive mass firing without systemic audits (II) worsens staffing shortages and encourages error concealment."
  },
  {
    "id": "ga_039",
    "topic": "logical_reasoning",
    "unit": "General Aptitude",
    "part": "A",
    "difficulty": "hard",
    "qType": "vignette",
    "question": "A corporate wellness vendor boasts that employees who voluntarily attended the company's stress-management webinars took 28% fewer sick days that year than non-attendees, concluding the webinars prevented illness. Which alternative explanation most seriously weakens this causal claim?",
    "options": {
      "a": "The webinars lasted forty-five minutes rather than a full multi-day workshop",
      "b": "Employee attendance occurred across multiple regional branches rather than one headquarters",
      "c": "Sick-leave records were audited using electronic HR payroll logs rather than paper slips",
      "d": "Self-selection bias: healthier, less overloaded employees had spare time and motivation to attend webinars"
    },
    "answer": "d",
    "explanation": "Voluntary webinar attendance introduces severe self-selection confounding: staff already enjoying better baseline health and lighter workloads are both more likely to attend optional webinars and less likely to take sick days, creating a spurious correlation."
  },
  {
    "id": "ga_040",
    "topic": "logical_reasoning",
    "unit": "General Aptitude",
    "part": "A",
    "difficulty": "hard",
    "qType": "vignette",
    "question": "Question: Among four candidates P, Q, R, and S who scored distinct integers on an entrance test, who scored highest?\nStatement I: Q scored higher than both P and S, though not necessarily highest overall.\nStatement II: R scored lower than S, and P scored higher than S.\nEvaluate whether Statements I and II suffice to answer the question:",
    "options": {
      "a": "Neither Statement I nor Statement II, even combined, suffices to answer",
      "b": "Statement I alone is sufficient, while Statement II alone is not sufficient",
      "c": "Statement II alone is sufficient, while Statement I alone is not sufficient",
      "d": "Both Statements I and II together are necessary, and neither alone suffices"
    },
    "answer": "d",
    "explanation": "From Statement I alone, R's score relative to Q is unknown (R could exceed Q). From Statement II alone, Q is unmentioned. Combining both statements establishes the strict linear order Q > P > S > R, proving Q uniquely scored highest."
  },
  {
    "id": "ga_041",
    "topic": "verbal_ability",
    "unit": "General Aptitude",
    "part": "A",
    "difficulty": "moderate",
    "qType": "vignette",
    "question": "Read the passage: 'Hospital teams exhibiting high psychological safety counterintuitively report MORE medication errors in weekly audits than punitive units. Longitudinal tracking, however, reveals these high-safety teams actually make fewer mistakes overall; their elevated reporting reflects candor rather than carelessness, enabling early systemic correction before harm compounds.'\nWhat is the central thesis of this passage?",
    "options": {
      "a": "Weekly medication audits cannot distinguish clerical typos from systemic hospital negligence",
      "b": "Higher error-reporting rates in psychologically safe teams indicate open transparency that improves patient safety",
      "c": "Punitive management successfully lowers true medication errors by encouraging staff to double-check dosages",
      "d": "Psychologically safe teams commit more clinical errors because relaxed norms weaken procedural accountability"
    },
    "answer": "b",
    "explanation": "The passage explains Amy Edmondson's classic paradox: higher reported error counts in safe teams reflect transparent reporting ('candor rather than carelessness') paired with fewer actual errors overall."
  },
  {
    "id": "ga_042",
    "topic": "verbal_ability",
    "unit": "General Aptitude",
    "part": "A",
    "difficulty": "hard",
    "qType": "vignette",
    "question": "Read the passage: 'Automated video-interviewing algorithms trained exclusively on historical hiring records of top performers often replicate past demographic homogeneity. Even when gender and ethnicity labels are stripped from training inputs, proxy variables—such as vocal pitch or elite university phrasing—quietly preserve historical selection bias.'\nWhich inference is MOST strongly supported by the passage?",
    "options": {
      "a": "Removing explicit demographic labels alone does not guarantee algorithmic fairness in recruitment screening",
      "b": "Replacing human interviewers with video algorithms completely eliminates structured interview biases",
      "c": "Machine-learning hiring tools should rely strictly on unstandardized candidate self-ratings",
      "d": "Top-performing current employees always exhibit identical vocal cadence and university credentials"
    },
    "answer": "a",
    "explanation": "Because proxy features correlate with protected demographics even after explicit labels are stripped, simply blinding an algorithm to explicit labels does not ensure unbiased hiring—directly warranted by the text."
  },
  {
    "id": "ga_043",
    "topic": "verbal_ability",
    "unit": "General Aptitude",
    "part": "A",
    "difficulty": "hard",
    "qType": "vignette",
    "question": "Read the passage: 'For decades, cross-cultural psychologists imported Western personality inventories wholesale, translating English items verbatim and treating deviations from American medians as cognitive deficits. Fortunately, contemporary indigenous frameworks recognize that intelligence and selfhood take culturally embedded forms rather than conforming to a single universal template.'\nHow would you best characterize the author's tone toward historical test importation?",
    "options": {
      "a": "Detached and indifferent regarding cross-cultural psychometric validity",
      "b": "Nostalgic and laudatory toward early Western standardization methods",
      "c": "Sarcastic and dismissive toward contemporary indigenous psychology",
      "d": "Critical of ethnocentrism, shifting to approving of indigenous models"
    },
    "answer": "d",
    "explanation": "The author critiques historical test exportation ('treating deviations... as cognitive deficits') and welcomes indigenous approaches ('Fortunately, contemporary indigenous frameworks...'), indicating critical disapproval of ethnocentrism paired with endorsement of pluralistic models."
  },
  {
    "id": "ga_044",
    "topic": "verbal_ability",
    "unit": "General Aptitude",
    "part": "A",
    "difficulty": "hard",
    "qType": "vignette",
    "question": "Read the passage: 'Although dual-process theorists often caricature intuitive System 1 heuristics as irrational traps compared to deliberate System 2 calculation, seasoned emergency physicians frequently rely on rapid pattern recognition under time pressure. Yet this intuitive expertise succeeds only inside high-validity environments offering consistent feedback; in noisy, unpredictable domains like long-term equity forecasting, intuition routinely fails.'\nWhich statement best captures the passage's nuance?",
    "options": {
      "a": "System 1 heuristics always outperform deliberate analytical calculation during complex medical decisions",
      "b": "Intuitive decision-making fails uniformly across all professions regardless of prior clinical feedback",
      "c": "Emergency physicians never rely on analytical System 2 verification when treating acute patients",
      "d": "Domain predictability and feedback quality determine whether intuitive expertise is reliable or error-prone"
    },
    "answer": "d",
    "explanation": "The passage avoids extreme claims ('always' or 'never') and highlights the exact conditional pivot: rapid intuitive pattern recognition succeeds in high-validity, feedback-rich fields (emergency medicine) but misfires in low-validity, unpredictable domains (equity forecasting)."
  },
  {
    "id": "ga_045",
    "topic": "verbal_ability",
    "unit": "General Aptitude",
    "part": "A",
    "difficulty": "moderate",
    "qType": "concept",
    "question": "Identify the sentence that strictly obeys formal standard English subject–verb agreement:",
    "options": {
      "a": "The senior psychometrician, along with her four doctoral interns, is presenting the validation study tomorrow",
      "b": "Each of the newly hired management trainees were assigned an executive mentor",
      "c": "The senior psychometrician, along with her four doctoral interns, are presenting the validation study tomorrow",
      "d": "One of the longitudinal employee wellness surveys have already been archived by HR"
    },
    "answer": "a",
    "explanation": "Parenthetical prepositional phrases such as 'along with her four doctoral interns' do not pluralize the singular head noun 'psychometrician', so the singular verb 'is' is required. Similarly, 'One of the surveys' and 'Each of the trainees' require singular 'has' and 'was'."
  },
  {
    "id": "ga_046",
    "topic": "verbal_ability",
    "unit": "General Aptitude",
    "part": "A",
    "difficulty": "moderate",
    "qType": "concept",
    "question": "Which sentence demonstrates correct subject–verb agreement with correlative conjunctions and collective terms?",
    "options": {
      "a": "The ethics committee have disagreed internally over their individual recommendations since Monday",
      "b": "Either the two interns or the lead researcher are responsible for calibrating the EEG electrodes",
      "c": "Neither the regional managers nor the HR director were notified before the restructuring memo leaked",
      "d": "Neither the HR director nor the regional managers were notified before the restructuring memo leaked"
    },
    "answer": "d",
    "explanation": "With 'neither...nor' and 'either...or', the verb agrees with the CLOSER subject: 'regional managers' (plural) requires 'were'. Putting singular 'HR director' or 'lead researcher' closer requires 'was' or 'is'."
  },
  {
    "id": "ga_047",
    "topic": "verbal_ability",
    "unit": "General Aptitude",
    "part": "A",
    "difficulty": "moderate",
    "qType": "concept",
    "question": "Select the sentence that avoids a dangling or misplaced introductory modifier:",
    "options": {
      "a": "Walking into the quiet assessment center, the broken test monitor immediately caught Maya's attention",
      "b": "Having analyzed the regression residuals carefully, the researcher rejected the confounded outlier dataset",
      "c": "Having analyzed the regression residuals carefully, the confounded outlier dataset was rejected immediately",
      "d": "Exhausted after twelve hours of proctoring, the exam packets were finally locked in the cabinet"
    },
    "answer": "b",
    "explanation": "An introductory participial phrase ('Having analyzed...') must immediately precede the logical agent performing that action ('the researcher'). The other options illogically attach human actions ('analyzing', 'walking', 'exhausted') to inanimate objects ('dataset', 'monitor', 'packets')."
  },
  {
    "id": "ga_048",
    "topic": "verbal_ability",
    "unit": "General Aptitude",
    "part": "A",
    "difficulty": "moderate",
    "qType": "concept",
    "question": "Choose the sentence that maintains strict grammatical parallelism:",
    "options": {
      "a": "The training curriculum aims not only to boost technical accuracy but also improving interpersonal empathy",
      "b": "Candidates were evaluated on quantitative speed, logical precision, and how clearly they communicated",
      "c": "Effective I/O consultants excel at diagnosing organizational bottlenecks, to design fair selection rubrics, and leader coaching",
      "d": "Effective I/O consultants excel at diagnosing organizational bottlenecks, designing fair selection rubrics, and coaching leaders"
    },
    "answer": "d",
    "explanation": "Parallel series require matching grammatical structures: 'diagnosing..., designing..., and coaching...' aligns three gerund phrases cleanly. Mixing gerunds, infinitives, and clauses disrupts syntactic symmetry."
  },
  {
    "id": "ga_049",
    "topic": "verbal_ability",
    "unit": "General Aptitude",
    "part": "A",
    "difficulty": "moderate",
    "qType": "concept",
    "question": "Select the sentence that applies formal quantifier, preposition, and usage conventions accurately:",
    "options": {
      "a": "Turnover bonuses were divided equally between the four regional sales departments in October",
      "b": "Less than thirty participants reported fewer anxiety after receiving pre-session debriefing assurances",
      "c": "The ethics panel comprises of five external psychiatrists and four senior organizational scholars",
      "d": "Fewer than thirty participants reported less anxiety after receiving pre-session debriefing assurances"
    },
    "answer": "d",
    "explanation": "'Fewer' modifies countable plural nouns ('participants'), while 'less' modifies uncountable mass nouns ('anxiety'). Additionally, 'comprise' never takes 'of' ('comprises five members'), and 'among' fits distributing across four collective departments."
  },
  {
    "id": "ga_050",
    "topic": "verbal_ability",
    "unit": "General Aptitude",
    "part": "A",
    "difficulty": "moderate",
    "qType": "concept",
    "question": "Which sentence properly applies the counterfactual subjunctive mood in formal academic writing?",
    "options": {
      "a": "Were the HR VP to approved the flexible shift pilot, voluntary attrition drops immediately",
      "b": "If the control group were exposed to the identical debriefing script, observer expectancy bias would vanish",
      "c": "If the control group was exposed to the identical debriefing script, observer expectancy bias will vanish",
      "d": "I wish the assessment rubric was calibrated before administering the national entrance test"
    },
    "answer": "b",
    "explanation": "Counterfactual or hypothetical conditional clauses ('If... were...') require the subjunctive 'were' paired with modal 'would' in the main clause, rather than indicative 'was' or mismatched future 'will'."
  },
  {
    "id": "ga_051",
    "topic": "verbal_ability",
    "unit": "General Aptitude",
    "part": "A",
    "difficulty": "hard",
    "qType": "matching",
    "question": "Arrange the following four sentences into a coherent academic paragraph:\nP: Consequently, Maslach warns that interventions targeting only individual yoga ignore systemic workload drivers.\nQ: Occupational burnout stems primarily from chronic, unmanaged workplace stress rather than isolated personal weakness.\nR: These chronic mismatches deplete emotional reserves and breed cynical detachment toward clients.\nS: Specifically, unsustainable demands paired with low autonomy undermine workers' sense of control.\nChoose the most logical sequence:",
    "options": {
      "a": "R–Q–S–P",
      "b": "Q–S–R–P",
      "c": "S–Q–P–R",
      "d": "Q–R–S–P"
    },
    "answer": "b",
    "explanation": "Q introduces the core topic ('Occupational burnout...'), S specifies the workload/control mechanism ('Specifically, unsustainable demands...'), R links 'These chronic mismatches' to emotional depletion/cynicism, and P closes with 'Consequently...' drawing policy implications."
  },
  {
    "id": "ga_052",
    "topic": "verbal_ability",
    "unit": "General Aptitude",
    "part": "A",
    "difficulty": "hard",
    "qType": "matching",
    "question": "Arrange the four sentences into a coherent paragraph:\nP: Therefore, HR teams apply the four-fifths rule to flag unintended disparate impact early.\nQ: Standardized selection tests aim to predict future job performance objectively across diverse applicants.\nR: When this screening disparity occurs without proven job-relatedness, organizations face legal liability under Griggs v. Duke Power.\nS: However, even seemingly neutral cognitive thresholds can screen out protected subgroups disproportionately.\nChoose the most logical sequence:",
    "options": {
      "a": "S–Q–P–R",
      "b": "Q–R–S–P",
      "c": "Q–S–R–P",
      "d": "R–S–Q–P"
    },
    "answer": "c",
    "explanation": "Q opens with the purpose of standardized selection tests; S pivots with 'However' to disproportionate subgroup screening; R references 'this screening disparity' to cite legal liability; and P concludes ('Therefore...') with the practical four-fifths monitoring rule."
  },
  {
    "id": "ga_053",
    "topic": "verbal_ability",
    "unit": "General Aptitude",
    "part": "A",
    "difficulty": "hard",
    "qType": "matching",
    "question": "Arrange the four sentences into a coherent paragraph:\nP: Because the $1 participants lacked adequate external justification, they internally revised their attitudes to restore consistency.\nQ: In Festinger and Carlsmith's landmark experiment, volunteers performed an excruciatingly dull peg-turning task.\nR: Surprisingly, those paid just $1 later rated the task genuinely enjoyable, whereas those paid $20 rated it dull.\nS: Afterward, researchers paid them either $1 or $20 to tell the next waiting participant the task was fun.\nChoose the most logical sequence:",
    "options": {
      "a": "R–Q–S–P",
      "b": "S–Q–R–P",
      "c": "Q–R–S–P",
      "d": "Q–S–R–P"
    },
    "answer": "d",
    "explanation": "Q sets the experimental baseline (boring peg task), S introduces the $1 vs. $20 manipulation ('Afterward...'), R reports the paradoxical result ('Surprisingly...'), and P supplies the theoretical explanation ('Because the $1 participants...')."
  },
  {
    "id": "ga_054",
    "topic": "verbal_ability",
    "unit": "General Aptitude",
    "part": "A",
    "difficulty": "moderate",
    "qType": "vignette",
    "question": "Choose the word that best fits the context: 'Although the committee hoped the longitudinal trial would settle the controversy once and for all, the mixed, ________ findings left clinicians split on whether to revise guidelines.'",
    "options": {
      "a": "Cogent",
      "b": "Irrefutable",
      "c": "Equivocal",
      "d": "Unanimous"
    },
    "answer": "c",
    "explanation": "'Equivocal' means open to multiple competing interpretations or ambiguous—fitting the contrast ('Although... mixed... left clinicians split'). 'Cogent', 'Unanimous', and 'Irrefutable' describe clear, decisive consensus."
  },
  {
    "id": "ga_055",
    "topic": "verbal_ability",
    "unit": "General Aptitude",
    "part": "A",
    "difficulty": "moderate",
    "qType": "concept",
    "question": "Select the word that is most nearly OPPOSITE in meaning to 'PARSIMONIOUS' (as used when praising a parsimonious scientific theory or criticizing parsimonious spending):",
    "options": {
      "a": "Concise",
      "b": "Frugal",
      "c": "Extravagant",
      "d": "Meticulous"
    },
    "answer": "c",
    "explanation": "'Parsimonious' denotes extreme economy, sparingness, or minimal complexity (like Occam's razor or tight spending). Its direct antonym is 'Extravagant' (excessive, lavish, unrestrained), whereas 'Frugal' and 'Concise' are near-synonyms."
  },
  {
    "id": "ga_056",
    "topic": "verbal_ability",
    "unit": "General Aptitude",
    "part": "A",
    "difficulty": "moderate",
    "qType": "concept",
    "question": "Complete the conceptual analogy based on logical pairing: 'Placebo : Pharmacological Effect :: Sham Surgery : ________'",
    "options": {
      "a": "Diagnostic Radiology",
      "b": "Surgical Intervention",
      "c": "Double-Blind Randomization",
      "d": "Psychometric Validity"
    },
    "answer": "b",
    "explanation": "A placebo serves as an inert control mimicking an active pharmacological intervention without therapeutic ingredients, just as sham surgery serves as a procedural control mimicking an active surgical intervention."
  },
  {
    "id": "ga_057",
    "topic": "verbal_ability",
    "unit": "General Aptitude",
    "part": "A",
    "difficulty": "hard",
    "qType": "concept",
    "question": "Complete the scientific analogy: 'Criterion Contamination : Biased Evaluation :: Restriction of Range : ________'",
    "options": {
      "a": "Zero Content Validity",
      "b": "Attenuated Correlation",
      "c": "Inflated Reliability",
      "d": "Eliminated Sampling Error"
    },
    "answer": "b",
    "explanation": "Criterion contamination systematically introduces bias into performance evaluation scores, just as restriction of range (truncating predictor variance) systematically produces an attenuated (underestimated) validity correlation."
  },
  {
    "id": "ga_058",
    "topic": "verbal_ability",
    "unit": "General Aptitude",
    "part": "A",
    "difficulty": "moderate",
    "qType": "concept",
    "question": "Choose the clearest, most concise revision free of pleonastic redundancy:",
    "options": {
      "a": "The board reached consensus to return to the original compensation schedule",
      "b": "The board reached a unanimous consensus of opinion to revert back to the original schedule",
      "c": "Both joint partners cooperated together mutually to combine the two separate datasets into one",
      "d": "In the modern era of today, remote teams collaborate together via synchronous video calls"
    },
    "answer": "a",
    "explanation": "Concise formal prose removes redundant pairs: 'consensus of opinion' (consensus implies shared opinion), 'revert back' (revert means turn back), 'cooperated together mutually', 'combine... into one', and 'modern era of today'."
  },
  {
    "id": "ga_059",
    "topic": "verbal_ability",
    "unit": "General Aptitude",
    "part": "A",
    "difficulty": "hard",
    "qType": "concept",
    "question": "Identify the sentence that uses commonly confused English words ('disinterested', 'affect', 'complement', 'elicit') accurately:",
    "options": {
      "a": "An uninterested arbitrator ensured fair mediation while qualitative interviews helped illicit rich employee insights",
      "b": "A disinterested arbitrator ensured fair mediation while qualitative interviews helped elicit rich employee insights",
      "c": "High job autonomy positively effected burnout recovery and complemented existing wellness stipends",
      "d": "Structured interview rubrics compliment psychometric cognitive scores and elicit lower adverse effect"
    },
    "answer": "b",
    "explanation": "'Disinterested' means impartial/unbiased (unlike 'uninterested' = bored); 'elicit' means draw out (unlike 'illicit' = illegal); 'complement' means enhance/complete (unlike 'compliment' = praise); and 'affect' (verb) means influence."
  },
  {
    "id": "ga_060",
    "topic": "verbal_ability",
    "unit": "General Aptitude",
    "part": "A",
    "difficulty": "hard",
    "qType": "vignette",
    "question": "Fill in the two blanks coherently: 'Far from ________ employee morale, the sudden cancellation of hybrid Fridays ________ widespread resentment and quiet disengagement across engineering squads.'",
    "options": {
      "a": "eroding; mitigated",
      "b": "damaging; assuaged",
      "c": "bolstering; precipitated",
      "d": "undermining; alleviated"
    },
    "answer": "c",
    "explanation": "'Far from...' signals a sharp contrast between an intended positive goal (bolstering morale) and an unintended negative outcome (precipitated/triggered widespread resentment). The other pairs reverse the positive/negative polarity."
  },
  {
    "id": "gk_001",
    "topic": "mental_health_policies",
    "unit": "Current Affairs & GK",
    "part": "A",
    "difficulty": "moderate",
    "qType": "vignette",
    "question": "A young adult surviving a suicide attempt is brought to a district hospital in Bengaluru; an officer threatens criminal prosecution under Section 309 of the Indian Penal Code. Which legal presumption under Section 115 of India's Mental Healthcare Act, 2017 protects this survivor from prosecution?",
    "options": {
      "a": "Presumption of severe stress barring trial unless proven otherwise",
      "b": "Mandatory institutionalization inside psychiatric wards for ninety days",
      "c": "Transfer of criminal jurisdiction solely to district labor courts",
      "d": "Presumption of complete legal immunity for all medical hospital staff"
    },
    "answer": "a",
    "explanation": "Section 115 of the Mental Healthcare Act, 2017 presumes that any person attempting suicide is suffering from severe stress and shall not be tried or punished under Section 309 IPC unless proven otherwise, shifting the response from punishment to mental healthcare."
  },
  {
    "id": "gk_002",
    "topic": "mental_health_policies",
    "unit": "Current Affairs & GK",
    "part": "A",
    "difficulty": "moderate",
    "qType": "vignette",
    "question": "While lucid, a person living with recurring bipolar mania executes a formal written document specifying which inpatient treatments she refuses and designating her sister to make psychiatric care decisions if she loses capacity during a future relapse. Under the Mental Healthcare Act, 2017, these two instruments are:",
    "options": {
      "a": "Medical Power Mandate and Disability Pension Card",
      "b": "Judicial Guardianship Order and Forensic Custody Writ",
      "c": "Advance Directive and Nominated Representative",
      "d": "Institutional Living Will and Rehabilitation Charter"
    },
    "answer": "c",
    "explanation": "Section 5 of the Mental Healthcare Act, 2017 grants adults the right to create an Advance Directive stating desired/refused treatments during future incapacity, and Section 14 empowers them to appoint a Nominated Representative to act in their interests."
  },
  {
    "id": "gk_003",
    "topic": "mental_health_policies",
    "unit": "Current Affairs & GK",
    "part": "A",
    "difficulty": "hard",
    "qType": "multi_statement",
    "question": "Consider the clinical safeguards governing Electroconvulsive Therapy (ECT) under Section 95 of India's Mental Healthcare Act, 2017:\nI. Unmodified ECT administered without general anesthesia and muscle relaxants is strictly prohibited.\nII. ECT cannot be administered to minors unless clinically indicated, guardian-consented, and approved by the Mental Health Review Board.\nIII. Psychosurgery requires both informed consent and prior approval from the Mental Health Review Board.\nIV. Chaining mental healthcare patients is permissible temporarily whenever district hospital wards exceed bed capacity.\nWhich statements are CORRECT?",
    "options": {
      "a": "I, II, and IV only",
      "b": "II, III, and IV only",
      "c": "I, III, and IV only",
      "d": "I, II, and III only"
    },
    "answer": "d",
    "explanation": "Section 95 prohibits unmodified ECT without muscle relaxants/anesthesia, bars ECT for minors without Mental Health Review Board approval, and regulates psychosurgery. Statement IV is false because chaining in any manner is unconditionally prohibited under the Act."
  },
  {
    "id": "gk_004",
    "topic": "mental_health_policies",
    "unit": "Current Affairs & GK",
    "part": "A",
    "difficulty": "moderate",
    "qType": "concept",
    "question": "Under the Mental Healthcare Act, 2017, what is the primary mandate of the quasi-judicial Mental Health Review Boards established across Indian states?",
    "options": {
      "a": "Granting university accreditation to postgraduate psychology departments",
      "b": "Adjudicating Advance Directives, involuntary admissions, and rights complaints",
      "c": "Auditing corporate HR compliance with workplace insurance benefits",
      "d": "Approving commercial patents for psychiatric antidepressant drugs"
    },
    "answer": "b",
    "explanation": "Mental Health Review Boards serve as quasi-judicial state bodies reviewing Advance Directives, auditing supported/involuntary admissions, and adjudicating patient rights violations. Academic licensing belongs to RCI or UGC."
  },
  {
    "id": "gk_005",
    "topic": "mental_health_policies",
    "unit": "Current Affairs & GK",
    "part": "A",
    "difficulty": "moderate",
    "qType": "multi_statement",
    "question": "Consider India's Tele-MANAS (Tele Mental Health Assistance and Networking Across States) initiative:\nI. It provides 24/7 toll-free mental health counseling via national helpline number 14416 (and 1800-891-4416).\nII. NIMHANS, Bengaluru serves as the national apex coordinating center for Tele-MANAS.\nIII. Tier-1 connects callers to trained counselors/specialists, while Tier-2 links to physical District Mental Health Centres and e-Sanjeevani.\nIV. Tele-MANAS restricts service strictly to metropolitan English-speaking corporate employees.\nWhich statements are CORRECT?",
    "options": {
      "a": "II, III, and IV only",
      "b": "I, II, and III only",
      "c": "I, III, and IV only",
      "d": "I, II, and IV only"
    },
    "answer": "b",
    "explanation": "Tele-MANAS (launched October 2022) delivers free 24/7 multilingual mental health care across 20+ languages via 14416, coordinated nationally by NIMHANS Bengaluru across a two-tier system linked with DMHP and e-Sanjeevani."
  },
  {
    "id": "gk_006",
    "topic": "mental_health_policies",
    "unit": "Current Affairs & GK",
    "part": "A",
    "difficulty": "moderate",
    "qType": "vignette",
    "question": "After completing an M.A. in Psychology without specialized clinical training, a graduate advertises herself as a licensed 'Clinical Psychologist' conducting independent psychiatric neuro-diagnostics in Mumbai. Which statutory Indian body regulates clinical psychology licensing and penalizes unregistered clinical practice?",
    "options": {
      "a": "All India Council for Technical Education (AICTE)",
      "b": "Central Board of Secondary Education (CBSE)",
      "c": "Rehabilitation Council of India (RCI) under the RCI Act, 1992",
      "d": "University Grants Commission (UGC) Career Board"
    },
    "answer": "c",
    "explanation": "The Rehabilitation Council of India (RCI), a statutory body under the Ministry of Social Justice & Empowerment created by the RCI Act, 1992, standardizes training curricula and maintains the Central Rehabilitation Register licensing Clinical and Rehabilitation Psychologists."
  },
  {
    "id": "gk_007",
    "topic": "mental_health_policies",
    "unit": "Current Affairs & GK",
    "part": "A",
    "difficulty": "moderate",
    "qType": "concept",
    "question": "Launched in 1982 and later operationalized through District Mental Health Programmes (DMHP), what is the core public-health objective of India's National Mental Health Programme (NMHP)?",
    "options": {
      "a": "Centralizing all outpatient counseling exclusively inside state capital asylums",
      "b": "Restricting psychological screening solely to military defense academies",
      "c": "Integrating accessible mental healthcare into general primary community health services",
      "d": "Replacing medical psychiatric hospitals with private corporate EAP clinics"
    },
    "answer": "c",
    "explanation": "NMHP (1982) was launched to ensure minimum mental healthcare availability and accessibility for all—especially vulnerable rural populations—by integrating mental health into general primary healthcare and training community doctors/workers."
  },
  {
    "id": "gk_008",
    "topic": "mental_health_policies",
    "unit": "Current Affairs & GK",
    "part": "A",
    "difficulty": "moderate",
    "qType": "concept",
    "question": "What does the 'MANODARPAN' initiative, launched by India's Ministry of Education under Atmanirbhar Bharat Abhiyan, specifically provide?",
    "options": {
      "a": "Financial subsidies for purchasing diagnostic MRI scanners in rural clinics",
      "b": "Statutory unemployment pensions for retrenched factory assembly workers",
      "c": "Regulatory licensing exams for industrial organizational HR managers",
      "d": "Psychosocial support and counseling for school and college students, teachers, and families"
    },
    "answer": "d",
    "explanation": "MANODARPAN provides a national toll-free helpline, advisory guidelines, and interactive psychosocial support aimed at protecting mental health and emotional well-being across schools, colleges, teachers, and parents."
  },
  {
    "id": "gk_009",
    "topic": "mental_health_policies",
    "unit": "Current Affairs & GK",
    "part": "A",
    "difficulty": "hard",
    "qType": "multi_statement",
    "question": "Evaluate the provisions of India's Rights of Persons with Disabilities (RPwD) Act, 2016:\nI. It expanded officially recognized benchmark disability categories from 7 to 21 conditions.\nII. Specific Learning Disabilities, Autism Spectrum Disorder, and Mental Illness are explicitly included among the 21 categories.\nIII. It increased reservation for benchmark disabilities in government jobs from 3% to 4% (and 5% in higher education).\nIV. It excludes psychological or neurodevelopmental conditions unless accompanied by visible physical orthopedic impairment.\nWhich statements are CORRECT?",
    "options": {
      "a": "I, III, and IV only",
      "b": "II, III, and IV only",
      "c": "I, II, and IV only",
      "d": "I, II, and III only"
    },
    "answer": "d",
    "explanation": "The RPwD Act, 2016 replaced the 1995 Act, expanding categories from 7 to 21 (expressly adding Autism, Specific Learning Disability, Intellectual Disability, and Mental Illness) and raising public-employment quotas to 4% and higher-education quotas to 5%."
  },
  {
    "id": "gk_010",
    "topic": "mental_health_policies",
    "unit": "Current Affairs & GK",
    "part": "A",
    "difficulty": "moderate",
    "qType": "vignette",
    "question": "An HR manager at a 65-employee consultancy sets up an Internal Complaints Committee (ICC) under the POSH Act, 2013 consisting exclusively of three internal company managers, arguing outside members risk leaking corporate trade secrets. Why does this committee fail statutory compliance?",
    "options": {
      "a": "Internal Complaints Committees are required only when workforce headcount exceeds five hundred",
      "b": "The POSH Act mandates at least one external member from an NGO or familiar with sexual harassment issues",
      "c": "Complaints must be filed directly with criminal magistrate courts within twenty-four hours",
      "d": "The POSH Act applies strictly to public government ministries rather than private consultancies"
    },
    "answer": "b",
    "explanation": "Under Section 4 of the POSH Act, 2013 (mandatory for workplaces with ≥10 workers), an ICC must include a Presiding Officer (senior woman employee), at least 2 employee members, AND 1 external member from an NGO or qualified in sexual-harassment law/issues (with at least half the committee women)."
  },
  {
    "id": "gk_011",
    "topic": "mental_health_policies",
    "unit": "Current Affairs & GK",
    "part": "A",
    "difficulty": "hard",
    "qType": "vignette",
    "question": "An employee at a boutique 6-person design studio experiences severe sexual harassment by the firm's sole founder-owner, and the studio has no Internal Complaints Committee because its headcount is below 10. Under the POSH Act, 2013, where should she file her statutory complaint within 3 months?",
    "options": {
      "a": "Central Administrative Tribunal located in New Delhi",
      "b": "Ad-hoc Internal Committee formed privately by the studio's founder",
      "c": "Rehabilitation Council of India Ethics Registry",
      "d": "District Local Complaints Committee (LCC) under the District Officer"
    },
    "answer": "d",
    "explanation": "Section 6 of the POSH Act requires District Officers to constitute a Local Complaints Committee (LCC) in every district specifically to receive complaints from establishments with fewer than 10 workers OR when the complaint is against the employer himself."
  },
  {
    "id": "gk_012",
    "topic": "mental_health_policies",
    "unit": "Current Affairs & GK",
    "part": "A",
    "difficulty": "moderate",
    "qType": "multi_statement",
    "question": "Consider India's Maternity Benefit (Amendment) Act, 2017:\nI. Paid maternity leave for the first two surviving children was expanded from 12 weeks to 26 weeks.\nII. Every establishment employing 50 or more employees must provide a crèche facility within a prescribed distance.\nIII. Women adopting a child below 3 months of age and commissioning mothers receive 12 weeks of maternity benefit.\nIV. Paid maternity leave applies equally at 26 weeks regardless of having two or five prior children.\nWhich statements are CORRECT?",
    "options": {
      "a": "I, II, and III only",
      "b": "II, III, and IV only",
      "c": "I, II, and IV only",
      "d": "I, III, and IV only"
    },
    "answer": "a",
    "explanation": "The 2017 Amendment raised leave to 26 weeks for the first two children (I), mandated crèches for establishments with ≥50 employees (II), and granted 12 weeks for adopting/commissioning mothers (III). For a third or subsequent child, leave remains 12 weeks—not 26."
  },
  {
    "id": "gk_013",
    "topic": "mental_health_policies",
    "unit": "Current Affairs & GK",
    "part": "A",
    "difficulty": "moderate",
    "qType": "multi_statement",
    "question": "Which structural and student-wellbeing reforms are core features of India's National Education Policy (NEP) 2020?\nI. Replacing the traditional 10+2 schooling structure with a 5+3+3+4 curricular framework.\nII. Introducing the Academic Bank of Credits and flexible multiple entry/exit points in higher education.\nIII. Strengthening psychological counselors and social-emotional learning support across school complexes.\nIV. Abolishing undergraduate psychology and humanities programs in favor of single-discipline engineering institutes.\nWhich statements are CORRECT?",
    "options": {
      "a": "I, II, and IV only",
      "b": "I, III, and IV only",
      "c": "II, III, and IV only",
      "d": "I, II, and III only"
    },
    "answer": "d",
    "explanation": "NEP 2020 transitions school education to 5+3+3+4, introduces holistic multidisciplinary undergraduate degrees with Academic Bank of Credits/multiple exits, and mandates counseling/mental health support—rejecting rigid single-discipline silos."
  },
  {
    "id": "gk_014",
    "topic": "mental_health_policies",
    "unit": "Current Affairs & GK",
    "part": "A",
    "difficulty": "hard",
    "qType": "matching",
    "question": "India consolidated 29 central labour laws into four Labour Codes. Match each Labour Code (List I) with a prominent older Act absorbed into it (List II):\nList I: (P) Code on Wages, 2019  (Q) Code on Social Security, 2020  (R) Industrial Relations Code, 2020  (S) OSHWC Code, 2020\nList II: (1) Factories Act, 1948 & Contract Labour Act  (2) Minimum Wages Act, 1948 & Payment of Bonus Act  (3) Trade Unions Act, 1926 & Industrial Disputes Act  (4) EPF Act, 1952, ESI Act, 1948 & Maternity Benefit Act",
    "options": {
      "a": "P-4, Q-2, R-1, S-3",
      "b": "P-1, Q-4, R-3, S-2",
      "c": "P-2, Q-4, R-3, S-1",
      "d": "P-2, Q-3, R-4, S-1"
    },
    "answer": "c",
    "explanation": "Code on Wages absorbed Minimum Wages, Payment of Wages, Payment of Bonus, and Equal Remuneration; Social Security absorbed EPF, ESI, Gratuity, and Maternity Benefit; IR Code absorbed Trade Unions, Standing Orders, and Industrial Disputes; OSHWC absorbed Factories, Mines, and Contract Labour Acts."
  },
  {
    "id": "gk_015",
    "topic": "mental_health_policies",
    "unit": "Current Affairs & GK",
    "part": "A",
    "difficulty": "moderate",
    "qType": "vignette",
    "question": "An app-based food delivery rider works exclusively through an aggregator algorithm without traditional employer-employee payroll contracts, yet suffers an injury during deliveries. Which 2020 Indian legislation for the first time granted formal statutory recognition and welfare-fund eligibility to 'gig workers' and 'platform workers'?",
    "options": {
      "a": "Apprentices Act, 1961",
      "b": "Code on Wages, 2019",
      "c": "Industrial Disputes Act, 1947",
      "d": "Code on Social Security, 2020"
    },
    "answer": "d",
    "explanation": "India's Code on Social Security, 2020 formally defined 'gig worker' and 'platform worker' for the first time in Indian labour statute and authorized social-security schemes funded partly via aggregator contributions."
  },
  {
    "id": "gk_016",
    "topic": "mental_health_policies",
    "unit": "Current Affairs & GK",
    "part": "A",
    "difficulty": "hard",
    "qType": "vignette",
    "question": "A corporation installs continuous webcam emotion-recognition and keystroke-logging software inside remote employees' home bedrooms without disclosure or proportionality safeguards. In India, which landmark 9-judge Supreme Court judgment affirmed that Privacy is an intrinsic Fundamental Right under Article 21?",
    "options": {
      "a": "Vishaka v. State of Rajasthan (1997)",
      "b": "Kesavananda Bharati v. State of Kerala (1973)",
      "c": "Justice K.S. Puttaswamy (Retd.) v. Union of India (2017)",
      "d": "Maneka Gandhi v. Union of India (1978)"
    },
    "answer": "c",
    "explanation": "In Justice K.S. Puttaswamy v. Union of India (2017), a nine-judge bench unanimously held that the Right to Privacy—including bodily, informational, and decisional autonomy—is protected as a Fundamental Right under Article 21. Vishaka (1997) preceded the POSH Act on workplace sexual harassment."
  },
  {
    "id": "gk_017",
    "topic": "mental_health_policies",
    "unit": "Current Affairs & GK",
    "part": "A",
    "difficulty": "hard",
    "qType": "assertion_reason",
    "question": "Assertion (A): In WHO's ICD-11, 'Burnout' (code QD85) is classified specifically as an occupational phenomenon rather than a standalone medical disorder.\nReason (R): ICD-11 defines burnout strictly as resulting from chronic workplace stress that has not been successfully managed, distinct from mood or anxiety disorders.\nChoose the correct option:",
    "options": {
      "a": "Both A and R are true, and R correctly explains A",
      "b": "Both A and R are true, but R fails to explain A",
      "c": "A is true as stated, whereas R is factually false",
      "d": "A is factually false, whereas R is true as stated"
    },
    "answer": "a",
    "explanation": "Both A and R are true, and R explains A: WHO's ICD-11 lists Burnout in the chapter on factors influencing health status (QD85) as an occupational phenomenon—not a clinical disease—bounded strictly to unmanaged workplace stress across exhaustion, cynicism/distance, and reduced efficacy."
  },
  {
    "id": "gk_018",
    "topic": "mental_health_policies",
    "unit": "Current Affairs & GK",
    "part": "A",
    "difficulty": "moderate",
    "qType": "vignette",
    "question": "Employee A logs in visibly unwell with a fever and stares blankly at dashboards for 9 hours out of fear of taking sick leave, producing near-zero output. Meanwhile, Employee B speaks up candidly in a sprint retrospective to flag a design flaw knowing teammates will discuss solutions without shaming her. Employee A and Employee B illustrate respectively:",
    "options": {
      "a": "Absenteeism and normative compliance",
      "b": "Presenteeism and psychological safety",
      "c": "Social loafing and defensive conformity",
      "d": "Quiet thriving and burnout cynicism"
    },
    "answer": "b",
    "explanation": "Presenteeism occurs when physically/mentally unwell employees show up on the job yet operate at steeply diminished capacity. Psychological safety (Amy Edmondson) is the shared belief that taking interpersonal risks—such as admitting mistakes or surfacing flaws—will not trigger humiliation or punishment."
  },
  {
    "id": "gk_019",
    "topic": "mental_health_policies",
    "unit": "Current Affairs & GK",
    "part": "A",
    "difficulty": "moderate",
    "qType": "matching",
    "question": "Match each contemporary workplace psychology concept (List I) with its accurate behavioral definition (List II):\nList I: (P) Quiet Quitting  (Q) Quiet Thriving  (R) Right to Disconnect  (S) Employee Assistance Program (EAP)\nList II: (1) Confidential employer-sponsored short-term counseling and life-referral service  (2) Fulfilling strict contract duties without unpaid overtime or extra-role hustle  (3) Legal protection barring penalties for ignoring after-hours work messages  (4) Proactive job crafting to renew purpose and boundaries inside one's role",
    "options": {
      "a": "P-1, Q-4, R-3, S-2",
      "b": "P-2, Q-3, R-4, S-1",
      "c": "P-4, Q-2, R-1, S-3",
      "d": "P-2, Q-4, R-3, S-1"
    },
    "answer": "d",
    "explanation": "Quiet Quitting rejects unpaid overwork while doing core duties; Quiet Thriving actively reshapes daily work routines for engagement; Right to Disconnect protects off-duty boundary time; and EAP offers confidential short-term employee counseling."
  },
  {
    "id": "gk_020",
    "topic": "mental_health_policies",
    "unit": "Current Affairs & GK",
    "part": "A",
    "difficulty": "moderate",
    "qType": "vignette",
    "question": "A tech firm replaces rigid timed whiteboarding interviews with optional take-home coding tasks and quiet sensory testing rooms, explicitly valuing cognitive variations such as Autism Spectrum and ADHD alongside neurotypical problem-solving styles. This talent strategy exemplifies:",
    "options": {
      "a": "Algorithmic video-screening calibration",
      "b": "Neurodiversity-inclusive DEI talent design",
      "c": "Disparate treatment under uniform selection rules",
      "d": "Forced-distribution vitality ranking"
    },
    "answer": "b",
    "explanation": "Neurodiversity recognizes natural neurological variation (Autism, ADHD, Dyslexia) rather than pathology alone, removing non-job-relevant sensory/social barriers so neurodivergent talent can demonstrate core technical abilities equitably."
  },
  {
    "id": "gk_021",
    "topic": "indian_polity_history",
    "unit": "Current Affairs & GK",
    "part": "A",
    "difficulty": "moderate",
    "qType": "multi_statement",
    "question": "Evaluate these foundational milestones in the making of the Constitution of India:\nI. The Constituent Assembly adopted the Constitution on 26 November 1949.\nII. The Constitution came fully into force on 26 January 1950 (Republic Day).\nIII. Dr. B.R. Ambedkar served as Chairman of the Drafting Committee.\nIV. Jawaharlal Nehru served as the permanent elected President of the Constituent Assembly.\nWhich statements are CORRECT?",
    "options": {
      "a": "I, II, and III only",
      "b": "I, III, and IV only",
      "c": "I, II, and IV only",
      "d": "II, III, and IV only"
    },
    "answer": "a",
    "explanation": "India's Constitution was adopted on 26 Nov 1949, enforced on 26 Jan 1950, and drafted under Dr. B.R. Ambedkar's chairmanship. Statement IV is false because Dr. Rajendra Prasad—not Jawaharlal Nehru—was the permanent President of the Constituent Assembly."
  },
  {
    "id": "gk_022",
    "topic": "indian_polity_history",
    "unit": "Current Affairs & GK",
    "part": "A",
    "difficulty": "moderate",
    "qType": "matching",
    "question": "Match each Fundamental Right Article in Part III of the Indian Constitution (List I) with its core constitutional guarantee (List II):\nList I: (P) Article 14  (Q) Article 17  (R) Article 21A  (S) Article 23\nList II: (1) Prohibition of human trafficking and forced labour  (2) Equality before law and equal protection of laws  (3) Free and compulsory education for ages 6 to 14  (4) Abolition of untouchability in any form",
    "options": {
      "a": "P-2, Q-4, R-3, S-1",
      "b": "P-2, Q-3, R-4, S-1",
      "c": "P-4, Q-2, R-1, S-3",
      "d": "P-1, Q-4, R-3, S-2"
    },
    "answer": "a",
    "explanation": "Article 14 guarantees equality before law; Article 17 abolishes untouchability; Article 21A (added via the 86th Amendment, 2002) guarantees elementary education (ages 6–14); and Article 23 prohibits human trafficking and begar (forced labour)."
  },
  {
    "id": "gk_023",
    "topic": "indian_polity_history",
    "unit": "Current Affairs & GK",
    "part": "A",
    "difficulty": "moderate",
    "qType": "concept",
    "question": "Which constitutional provision was explicitly described by Dr. B.R. Ambedkar as the 'Heart and Soul' of the Indian Constitution because it empowers citizens to petition the Supreme Court directly when Fundamental Rights are violated?",
    "options": {
      "a": "Article 51A (Fundamental Duties of Citizens)",
      "b": "Article 32 (Right to Constitutional Remedies)",
      "c": "Article 368 (Parliamentary Amendment Power)",
      "d": "Article 44 (Uniform Civil Code Directive)"
    },
    "answer": "b",
    "explanation": "Dr. Ambedkar called Article 32 the 'Heart and Soul' of the Constitution because rights without enforceable remedies would be hollow; Article 32 makes the right to move the Supreme Court for writ enforcement itself a Fundamental Right."
  },
  {
    "id": "gk_024",
    "topic": "indian_polity_history",
    "unit": "Current Affairs & GK",
    "part": "A",
    "difficulty": "hard",
    "qType": "matching",
    "question": "Match each constitutional writ issued under Articles 32 and 226 (List I) with its literal Latin command/meaning (List II):\nList I: (P) Habeas Corpus  (Q) Mandamus  (R) Quo Warranto  (S) Certiorari\nList II: (1) 'By what authority' challenging illegal holding of public office  (2) 'To have the body' producing an unlawfully detained person  (3) 'To be certified' quashing an ultra-vires lower tribunal order  (4) 'We command' directing a public official to perform a legal duty",
    "options": {
      "a": "P-2, Q-4, R-1, S-3",
      "b": "P-2, Q-1, R-4, S-3",
      "c": "P-3, Q-4, R-1, S-2",
      "d": "P-4, Q-2, R-3, S-1"
    },
    "answer": "a",
    "explanation": "Habeas Corpus protects personal liberty against unlawful detention; Mandamus commands performance of public duty; Quo Warranto challenges unauthorized holding of public office; and Certiorari transfers/quashes lower court orders exceeding jurisdiction."
  },
  {
    "id": "gk_025",
    "topic": "indian_polity_history",
    "unit": "Current Affairs & GK",
    "part": "A",
    "difficulty": "hard",
    "qType": "assertion_reason",
    "question": "Assertion (A): The Directive Principles of State Policy (Part IV, Articles 36–51) are non-justiciable and cannot be directly enforced through court writs.\nReason (R): Article 32 empowers the Supreme Court to issue writs such as Habeas Corpus and Mandamus to enforce Part III Fundamental Rights.\nChoose the correct option:",
    "options": {
      "a": "Both A and R are true, and R correctly explains A",
      "b": "Both A and R are true, but R fails to explain A",
      "c": "A is true as stated, whereas R is factually false",
      "d": "A is factually false, whereas R is true as stated"
    },
    "answer": "b",
    "explanation": "Both statements accurately describe Indian Constitutional provisions, yet R fails to explain A: Article 32 protects Part III Fundamental Rights via writs, whereas Part IV DPSP are non-justiciable by virtue of Article 37 (meant as socio-economic governance guidelines rather than courtroom remedies)."
  },
  {
    "id": "gk_026",
    "topic": "indian_polity_history",
    "unit": "Current Affairs & GK",
    "part": "A",
    "difficulty": "hard",
    "qType": "multi_statement",
    "question": "Evaluate these facts regarding Fundamental Duties (Part IVA, Article 51A) of India's Constitution:\nI. They were originally added on the recommendation of the Swaran Singh Committee via the 42nd Amendment Act, 1976.\nII. Initially 10 Fundamental Duties were introduced, and an 11th duty (education for children aged 6–14) was added by the 86th Amendment Act, 2002.\nIII. Developing scientific temper, humanism, and the spirit of inquiry and reform is one of the enumerated duties.\nIV. Citizens can be directly jailed by Supreme Court writs solely for violating any clause of Article 51A.\nWhich statements are CORRECT?",
    "options": {
      "a": "I, II, and IV only",
      "b": "I, III, and IV only",
      "c": "II, III, and IV only",
      "d": "I, II, and III only"
    },
    "answer": "d",
    "explanation": "Swaran Singh Committee / 42nd Amendment (1976) added 10 duties (including scientific temper under 51A(h)), and the 86th Amendment (2002) added the 11th duty (51A(k)). Statement IV is false because Fundamental Duties are non-justiciable unless backed by specific parliamentary statutes."
  },
  {
    "id": "gk_027",
    "topic": "indian_polity_history",
    "unit": "Current Affairs & GK",
    "part": "A",
    "difficulty": "moderate",
    "qType": "multi_statement",
    "question": "Consider the bicameral structure of the Indian Parliament under Articles 79–83:\nI. Parliament comprises the President of India, the Rajya Sabha, and the Lok Sabha.\nII. The Rajya Sabha is a permanent House not subject to dissolution, with one-third of its members retiring every two years.\nIII. The Vice President of India serves as ex-officio Chairman of the Rajya Sabha.\nIV. Rajya Sabha members serve a 5-year fixed term matching the Lok Sabha general election cycle.\nWhich statements are CORRECT?",
    "options": {
      "a": "I, II, and III only",
      "b": "I, III, and IV only",
      "c": "II, III, and IV only",
      "d": "I, II, and IV only"
    },
    "answer": "a",
    "explanation": "Parliament consists of the President, Rajya Sabha, and Lok Sabha; Rajya Sabha is permanent with 1/3rd retiring biennially and chaired ex-officio by the Vice President. Statement IV is false because Rajya Sabha members serve a 6-year term, not 5 years."
  },
  {
    "id": "gk_028",
    "topic": "indian_polity_history",
    "unit": "Current Affairs & GK",
    "part": "A",
    "difficulty": "hard",
    "qType": "vignette",
    "question": "A newly proposed Union Bill focuses exclusively on altering central income-tax rates and Consolidated Fund appropriations. After passing the Lok Sabha, the Rajya Sabha proposes three financial amendments and holds the Bill for 21 days without passing it. Under Article 109–110 of the Indian Constitution:",
    "options": {
      "a": "Both Houses share equal deadlock power over Money Bills, requiring a mandatory Joint Sitting",
      "b": "The Rajya Sabha Chairman has final constitutional authority to certify whether a bill is a Money Bill",
      "c": "A Money Bill originates solely in Lok Sabha, and Rajya Sabha cannot amend or delay it beyond 14 days",
      "d": "Failure of the Rajya Sabha to pass the Bill within 14 days permanently cancels the tax proposal"
    },
    "answer": "c",
    "explanation": "Under Articles 109–110, the Lok Sabha Speaker certifies Money Bills, which can originate ONLY in the Lok Sabha; the Rajya Sabha can merely suggest recommendations and must return it within 14 days, or it is deemed passed by both Houses as originally passed by Lok Sabha."
  },
  {
    "id": "gk_029",
    "topic": "indian_polity_history",
    "unit": "Current Affairs & GK",
    "part": "A",
    "difficulty": "moderate",
    "qType": "matching",
    "question": "Match each independent constitutional body of India (List I) with the exact Constitutional Article establishing it (List II):\nList I: (P) Election Commission of India (ECI)  (Q) Comptroller and Auditor General (CAG)  (R) Union Public Service Commission (UPSC)  (S) Finance Commission\nList II: (1) Article 280  (2) Article 315  (3) Article 148  (4) Article 324",
    "options": {
      "a": "P-1, Q-3, R-2, S-4",
      "b": "P-4, Q-3, R-2, S-1",
      "c": "P-3, Q-4, R-1, S-2",
      "d": "P-4, Q-2, R-3, S-1"
    },
    "answer": "b",
    "explanation": "Article 324 establishes the Election Commission; Article 148 establishes the CAG; Article 315 establishes the UPSC (and State PSCs); and Article 280 establishes the quinquennial Finance Commission for Union–State fiscal devolution."
  },
  {
    "id": "gk_030",
    "topic": "indian_polity_history",
    "unit": "Current Affairs & GK",
    "part": "A",
    "difficulty": "hard",
    "qType": "concept",
    "question": "Which set consists EXCLUSIVELY of Constitutional Bodies deriving authority directly from specific Articles of the Indian Constitution rather than ordinary Parliamentary statutes or Cabinet resolutions?",
    "options": {
      "a": "NITI Aayog, National Human Rights Commission, and Rehabilitation Council of India",
      "b": "National Mental Health Authority, NITI Aayog, and Finance Commission",
      "c": "SEBI, University Grants Commission, and Central Vigilance Commission",
      "d": "Election Commission, CAG, UPSC, and National Commission for Scheduled Castes"
    },
    "answer": "d",
    "explanation": "ECI (Art. 324), CAG (Art. 148), UPSC (Art. 315), and NCSC (Art. 338) are Constitutional Bodies. NITI Aayog is an executive think tank, while NHRC, RCI, SEBI, UGC, and CVC are statutory bodies created by Acts of Parliament."
  },
  {
    "id": "gk_031",
    "topic": "indian_polity_history",
    "unit": "Current Affairs & GK",
    "part": "A",
    "difficulty": "moderate",
    "qType": "concept",
    "question": "Which landmark pair of 1992 Constitutional Amendments granted constitutional status and Eleventh/Twelfth Schedule powers to Rural Panchayati Raj Institutions and Urban Municipalities respectively?",
    "options": {
      "a": "42nd and 44th Constitutional Amendment Acts",
      "b": "86th and 101st Constitutional Amendment Acts",
      "c": "73rd and 74th Constitutional Amendment Acts",
      "d": "52nd and 61st Constitutional Amendment Acts"
    },
    "answer": "c",
    "explanation": "The 73rd Amendment (Part IX, 11th Schedule) institutionalized Panchayati Raj at village, intermediate, and district tiers, while the 74th Amendment (Part IXA, 12th Schedule) institutionalized Urban Local Bodies—including reserving at least one-third seats for women."
  },
  {
    "id": "gk_032",
    "topic": "indian_polity_history",
    "unit": "Current Affairs & GK",
    "part": "A",
    "difficulty": "hard",
    "qType": "matching",
    "question": "Match each constitutional emergency or parliamentary safeguard (List I) with its correct Constitutional Schedule or Article (List II):\nList I: (P) Anti-Defection Law  (Q) National Emergency  (R) President's Rule in States  (S) Financial Emergency\nList II: (1) Article 360  (2) Tenth Schedule (52nd Amendment, 1985)  (3) Article 356  (4) Article 352",
    "options": {
      "a": "P-2, Q-3, R-4, S-1",
      "b": "P-2, Q-4, R-3, S-1",
      "c": "P-4, Q-2, R-1, S-3",
      "d": "P-1, Q-4, R-3, S-2"
    },
    "answer": "b",
    "explanation": "The Tenth Schedule (52nd Amendment, 1985) governs parliamentary defection disqualification; Article 352 covers National Emergency (war/external aggression/armed rebellion); Article 356 covers State Emergency/President's Rule; and Article 360 covers Financial Emergency."
  },
  {
    "id": "gk_033",
    "topic": "indian_polity_history",
    "unit": "Current Affairs & GK",
    "part": "A",
    "difficulty": "moderate",
    "qType": "multi_statement",
    "question": "Review the following milestones in the early Indian National Movement:\nI. The Revolt of 1857 catalyzed the transfer of governance from the East India Company to the British Crown via the 1858 Act.\nII. The Indian National Congress held its founding session in Bombay in December 1885.\nIII. Womesh Chandra Bonnerjee presided over the very first session of the Indian National Congress.\nIV. Mahatma Gandhi presided over the founding 1885 Congress session alongside A.O. Hume.\nWhich statements are CORRECT?",
    "options": {
      "a": "I, III, and IV only",
      "b": "II, III, and IV only",
      "c": "I, II, and IV only",
      "d": "I, II, and III only"
    },
    "answer": "d",
    "explanation": "Statements I, II, and III are historically accurate (1857–1858 Crown transition; Dec 1885 INC founding at Gokuldas Tejpal Sanskrit College, Bombay, presided over by W.C. Bonnerjee). Mahatma Gandhi was a teenager in 1885 and presided over INC only once at Belgaum in 1924."
  },
  {
    "id": "gk_034",
    "topic": "indian_polity_history",
    "unit": "Current Affairs & GK",
    "part": "A",
    "difficulty": "moderate",
    "qType": "concept",
    "question": "Which pair of historical developments aligns accurately with the 1905 Swadeshi Movement and the 1916 Lucknow Pact?",
    "options": {
      "a": "Formation of Simon Commission (1905); Signing of Poona Pact (1916)",
      "b": "Repeal of Rowlatt Act (1905); Partition of British India into dominions (1916)",
      "c": "Opposition to Bengal Partition (1905); Congress–League Pact & reunion (1916)",
      "d": "Demand for Purna Swaraj at Lahore (1905); Launch of Quit India uprising (1916)"
    },
    "answer": "c",
    "explanation": "The 1905 Swadeshi and Boycott movement erupted against Lord Curzon's Partition of Bengal, while the 1916 Lucknow Session reconciled Congress Moderates and Extremists and forged the Congress–League Lucknow Pact."
  },
  {
    "id": "gk_035",
    "topic": "indian_polity_history",
    "unit": "Current Affairs & GK",
    "part": "A",
    "difficulty": "moderate",
    "qType": "vignette",
    "question": "In February 1922, after peaceful protesters in Gorakhpur district were fired upon by police and an enraged crowd set fire to a local police station killing 22 policemen, Mahatma Gandhi abruptly called off a nationwide mass campaign despite strong dissent from fellow leaders. Which movement did this Chauri Chaura incident halt?",
    "options": {
      "a": "The Non-Cooperation Movement (1920–1922)",
      "b": "The Quit India Movement (1942)",
      "c": "The Champaran Indigo Satyagraha (1917)",
      "d": "The Civil Disobedience Movement (1930–1934)"
    },
    "answer": "a",
    "explanation": "Following the violent Chauri Chaura incident in February 1922, Mahatma Gandhi suspended the Non-Cooperation Movement (launched in 1920), insisting strict adherence to non-violence (ahimsa) was essential for mass satyagraha."
  },
  {
    "id": "gk_036",
    "topic": "indian_polity_history",
    "unit": "Current Affairs & GK",
    "part": "A",
    "difficulty": "hard",
    "qType": "assertion_reason",
    "question": "Assertion (A): Mahatma Gandhi launched the Dandi Salt March in March 1930 to initiate the Civil Disobedience Movement.\nReason (R): The Dandi March aimed strictly to demand immediate Dominion partition of princely states rather than challenging the colonial Salt Act.\nChoose the correct option:",
    "options": {
      "a": "Both A and R are true, and R correctly explains A",
      "b": "Both A and R are true, but R fails to explain A",
      "c": "A is true as stated, whereas R is factually false",
      "d": "A is factually false, whereas R is true as stated"
    },
    "answer": "c",
    "explanation": "A is historically accurate (12 March–6 April 1930 launched Civil Disobedience); R is false because Gandhi deliberately targeted the universal colonial salt tax/monopoly to unite Indians across regions and classes in non-violent defiance."
  },
  {
    "id": "gk_037",
    "topic": "indian_polity_history",
    "unit": "Current Affairs & GK",
    "part": "A",
    "difficulty": "moderate",
    "qType": "concept",
    "question": "At which 1942 Bombay session did Mahatma Gandhi deliver the iconic 'Do or Die' ('Karo ya Maro') call, launching the Quit India Movement?",
    "options": {
      "a": "All India Congress Committee session at Gowalia Tank Maidan (August 1942)",
      "b": "Second Round Table Conference in London (September 1931)",
      "c": "Lahore River Ravi Congress session declaring Purna Swaraj (December 1929)",
      "d": "Simla Conference convened by Viceroy Wavell (June 1945)"
    },
    "answer": "a",
    "explanation": "On 8 August 1942 at Gowalia Tank Maidan (August Kranti Maidan) in Bombay, the AICC adopted the Quit India resolution with Gandhi's rallying call 'Do or Die', demanding immediate end to British rule."
  },
  {
    "id": "gk_038",
    "topic": "indian_polity_history",
    "unit": "Current Affairs & GK",
    "part": "A",
    "difficulty": "moderate",
    "qType": "matching",
    "question": "Match each pioneering Indian social reformer (List I) with the foundational institution or reform movement they led (List II):\nList I: (P) Raja Ram Mohan Roy  (Q) Jyotirao Phule  (R) Swami Vivekananda  (S) Dayananda Saraswati\nList II: (1) Ramakrishna Mission (1897)  (2) Satyashodhak Samaj (1873)  (3) Arya Samaj (1875)  (4) Brahmo Samaj (1828)",
    "options": {
      "a": "P-3, Q-2, R-1, S-4",
      "b": "P-4, Q-2, R-1, S-3",
      "c": "P-4, Q-1, R-2, S-3",
      "d": "P-2, Q-4, R-3, S-1"
    },
    "answer": "b",
    "explanation": "Raja Ram Mohan Roy founded Brahmo Samaj (1828); Jyotirao Phule founded Satyashodhak Samaj (1873) championing anti-caste equality and women's education alongside Savitribai Phule; Swami Vivekananda founded Ramakrishna Mission (1897); Dayananda Saraswati founded Arya Samaj (1875)."
  },
  {
    "id": "gk_039",
    "topic": "indian_polity_history",
    "unit": "Current Affairs & GK",
    "part": "A",
    "difficulty": "hard",
    "qType": "matching",
    "question": "Match each landmark Indian Constitutional Amendment (List I) with its major structural reform (List II):\nList I: (P) 42nd Amendment (1976)  (Q) 44th Amendment (1978)  (R) 61st Amendment (1988)  (S) 101st Amendment (2016)\nList II: (1) Goods and Services Tax (GST) unified indirect tax regime  (2) Lowered national voting age from 21 to 18 years  (3) Removed Right to Property from Part III to Article 300A  (4) Added 'Socialist, Secular, Integrity' to the Preamble",
    "options": {
      "a": "P-1, Q-3, R-2, S-4",
      "b": "P-3, Q-4, R-1, S-2",
      "c": "P-4, Q-2, R-3, S-1",
      "d": "P-4, Q-3, R-2, S-1"
    },
    "answer": "d",
    "explanation": "The 42nd Amendment ('Mini-Constitution') inserted Socialist/Secular/Integrity and Fundamental Duties; the 44th Amendment shifted Property to legal right Art. 300A and guarded emergency rights; the 61st lowered voting age to 18; and the 101st enacted GST."
  },
  {
    "id": "gk_040",
    "topic": "indian_polity_history",
    "unit": "Current Affairs & GK",
    "part": "A",
    "difficulty": "hard",
    "qType": "concept",
    "question": "Under the Seventh Schedule of the Constitution of India, legislative subjects such as Education, Trade Unions, Industrial & Labour Disputes, and Lunacy/Mental Deficiency fall under which legislative list?",
    "options": {
      "a": "State List (List II), excluding central laws unless national emergency applies",
      "b": "Residuary List, assigned exclusively to municipal corporations under Part IXA",
      "c": "Concurrent List (List III), empowering both Parliament and State Legislatures",
      "d": "Union List (List I), restricting legislation exclusively to Parliament"
    },
    "answer": "c",
    "explanation": "Under India's Seventh Schedule, Education (moved via the 42nd Amendment), Labour Welfare/Industrial Disputes, Social Security, and Mental Deficiency sit on the Concurrent List (List III), enabling central frameworks like the 4 Labour Codes alongside state rules."
  },
  {
    "id": "gk_041",
    "topic": "economy_science_global",
    "unit": "Current Affairs & GK",
    "part": "A",
    "difficulty": "moderate",
    "qType": "multi_statement",
    "question": "Consider the institutional history and governance of the Reserve Bank of India (RBI):\nI. RBI commenced operations on 1 April 1935 under the RBI Act, 1934 following the Hilton Young Commission's recommendation.\nII. RBI was formally nationalized on 1 January 1949.\nIII. Sir C.D. Deshmukh was the first Indian Governor of the Reserve Bank of India.\nIV. RBI sets Union corporate income-tax slabs annually inside the Finance Ministry's Union Budget.\nWhich statements are CORRECT?",
    "options": {
      "a": "II, III, and IV only",
      "b": "I, II, and III only",
      "c": "I, II, and IV only",
      "d": "I, III, and IV only"
    },
    "answer": "b",
    "explanation": "RBI was established in 1935, nationalized in 1949, and had C.D. Deshmukh as its first Indian Governor (1943). Statement IV is false because taxation and fiscal budgets belong to the Ministry of Finance and Parliament, whereas RBI governs monetary policy."
  },
  {
    "id": "gk_042",
    "topic": "economy_science_global",
    "unit": "Current Affairs & GK",
    "part": "A",
    "difficulty": "hard",
    "qType": "vignette",
    "question": "Facing persistent consumer price inflation driven by excess bank liquidity, the Reserve Bank of India's Monetary Policy Committee raises the Repo Rate and increases the Cash Reserve Ratio (CRR). How do these two monetary levers cool inflation?",
    "options": {
      "a": "Repo forces banks to hold gold reserves, while CRR lowers interest charged on commercial loans",
      "b": "Repo pays banks bonus interest on deposits, while CRR eliminates statutory liquidity ratios",
      "c": "Repo cuts sovereign income tax rates, while higher CRR injects emergency cash into startups",
      "d": "Repo makes bank borrowing from RBI costlier, while higher CRR locks more cash unlent with RBI"
    },
    "answer": "d",
    "explanation": "The Repo Rate is the policy rate at which commercial banks borrow short-term funds from RBI against securities, while CRR is the mandatory cash fraction of deposits banks must park interest-free with RBI; raising both tightens money supply and cools inflation."
  },
  {
    "id": "gk_043",
    "topic": "economy_science_global",
    "unit": "Current Affairs & GK",
    "part": "A",
    "difficulty": "hard",
    "qType": "assertion_reason",
    "question": "Assertion (A): India's Monetary Policy Committee targets headline inflation solely using the Wholesale Price Index (WPI) because WPI tracks healthcare and household services.\nReason (R): CPI-Combined directly captures retail prices of goods and services experienced by households, whereas WPI omits services and tracks bulk producer transactions.\nChoose the correct option:",
    "options": {
      "a": "Both A and R are true, and R correctly explains A",
      "b": "Both A and R are true, but R fails to explain A",
      "c": "A is true as stated, whereas R is factually false",
      "d": "A is factually false, whereas R is true as stated"
    },
    "answer": "d",
    "explanation": "A is factually false (MPC targets CPI-Combined at 4% ± 2%, not WPI, and WPI omits services); R accurately explains why CPI rather than WPI represents household cost of living."
  },
  {
    "id": "gk_044",
    "topic": "economy_science_global",
    "unit": "Current Affairs & GK",
    "part": "A",
    "difficulty": "moderate",
    "qType": "multi_statement",
    "question": "Evaluate these institutional facts about NITI Aayog (National Institution for Transforming India):\nI. Established on 1 January 2015 via Cabinet resolution, replacing the 65-year-old Planning Commission.\nII. The Prime Minister of India serves ex-officio as Chairperson of NITI Aayog.\nIII. Its Governing Council includes Chief Ministers of States and Lieutenant Governors of Union Territories to advance cooperative federalism.\nIV. Unlike the Planning Commission, NITI Aayog allocates mandatory annual Five-Year Plan grants directly to State Finance Ministries.\nWhich statements are CORRECT?",
    "options": {
      "a": "I, III, and IV only",
      "b": "I, II, and IV only",
      "c": "I, II, and III only",
      "d": "II, III, and IV only"
    },
    "answer": "c",
    "explanation": "NITI Aayog (founded Jan 2015, chaired by PM, Governing Council of State CMs/UT LGs) serves as a bottom-up policy think tank. Statement IV is false because NITI Aayog holds NO financial fund-allocation powers (which shifted to the Finance Ministry/Finance Commission)."
  },
  {
    "id": "gk_045",
    "topic": "economy_science_global",
    "unit": "Current Affairs & GK",
    "part": "A",
    "difficulty": "moderate",
    "qType": "concept",
    "question": "Created at the 1944 Bretton Woods Conference and headquartered in Washington, D.C., how do the mandates of the International Monetary Fund (IMF) and the World Bank (IBRD) chiefly differ?",
    "options": {
      "a": "IMF stabilizes short-term balance-of-payments and currency crises; World Bank finances long-term development and poverty reduction",
      "b": "IMF issues loans exclusively to private corporations; World Bank prints sovereign fiat currency for member central banks",
      "c": "IMF regulates global intellectual property patents; World Bank coordinates international public health disease classification",
      "d": "IMF adjudicates international tariff disputes; World Bank manages global peacekeeping forces and human rights treaties"
    },
    "answer": "a",
    "explanation": "The Bretton Woods twins have distinct roles: the IMF safeguards global macroeconomic stability and provides short/medium-term balance-of-payments support, whereas the World Bank funds long-term infrastructure, human capital, and poverty alleviation projects."
  },
  {
    "id": "gk_046",
    "topic": "economy_science_global",
    "unit": "Current Affairs & GK",
    "part": "A",
    "difficulty": "moderate",
    "qType": "multi_statement",
    "question": "Consider the organizational architecture of the United Nations (UN):\nI. The UN Charter took effect on 24 October 1945 (celebrated annually as United Nations Day), with headquarters in New York.\nII. The UN Security Council has five permanent veto-holding members: USA, UK, France, Russia, and China.\nIII. The International Court of Justice (ICJ), the UN's principal judicial organ, sits in The Hague, Netherlands.\nIV. India holds permanent veto membership on the UN Security Council alongside Japan and Germany.\nWhich statements are CORRECT?",
    "options": {
      "a": "I, III, and IV only",
      "b": "I, II, and III only",
      "c": "I, II, and IV only",
      "d": "II, III, and IV only"
    },
    "answer": "b",
    "explanation": "UN Day marks 24 Oct 1945; the P5 are USA, UK, France, Russia, and China; and the ICJ sits in The Hague (Peace Palace). India serves periodic 2-year non-permanent terms and campaigns for UNSC reform, but is not currently a P5 member."
  },
  {
    "id": "gk_047",
    "topic": "economy_science_global",
    "unit": "Current Affairs & GK",
    "part": "A",
    "difficulty": "moderate",
    "qType": "matching",
    "question": "Match each specialized international organization (List I) with its permanent global headquarters city (List II):\nList I: (P) World Health Organization (WHO)  (Q) UNESCO  (R) UNICEF  (S) International Monetary Fund (IMF)\nList II: (1) Washington, D.C.  (2) New York City  (3) Paris  (4) Geneva",
    "options": {
      "a": "P-4, Q-3, R-2, S-1",
      "b": "P-3, Q-4, R-1, S-2",
      "c": "P-4, Q-2, R-3, S-1",
      "d": "P-2, Q-3, R-4, S-1"
    },
    "answer": "a",
    "explanation": "WHO (alongside WTO and ILO) is headquartered in Geneva, Switzerland; UNESCO is headquartered in Paris, France; UNICEF is headquartered in New York City; and the IMF/World Bank are headquartered in Washington, D.C."
  },
  {
    "id": "gk_048",
    "topic": "economy_science_global",
    "unit": "Current Affairs & GK",
    "part": "A",
    "difficulty": "moderate",
    "qType": "matching",
    "question": "Match each landmark international environmental treaty (List I) with its adoption year and central ecological mandate (List II):\nList I: (P) Ramsar Convention  (Q) Montreal Protocol  (R) Kyoto Protocol  (S) Paris Agreement\nList II: (1) Phasing out ozone-depleting CFCs (1987)  (2) Limiting global warming well below 2°C / pursuing 1.5°C (2015)  (3) Conservation and wise use of wetlands (1971)  (4) Legally binding greenhouse emission caps on industrialized nations (1997)",
    "options": {
      "a": "P-3, Q-4, R-1, S-2",
      "b": "P-3, Q-1, R-4, S-2",
      "c": "P-2, Q-1, R-4, S-3",
      "d": "P-1, Q-3, R-2, S-4"
    },
    "answer": "b",
    "explanation": "Ramsar (1971) protects wetlands of international importance; Montreal Protocol (1987) phased out ozone-depleting substances; Kyoto Protocol (1997) set binding industrialized emission targets; and Paris Agreement (2015) set the <2°C / 1.5°C global warming framework."
  },
  {
    "id": "gk_049",
    "topic": "economy_science_global",
    "unit": "Current Affairs & GK",
    "part": "A",
    "difficulty": "moderate",
    "qType": "matching",
    "question": "Match each UN 2030 Sustainable Development Goal (List I) with its official thematic target relevant to psychology and HRDM (List II):\nList I: (P) SDG 3  (Q) SDG 4  (R) SDG 5  (S) SDG 8\nList II: (1) Decent Work and Economic Growth (safe workplaces, equal pay)  (2) Gender Equality and Empowerment of Women/Girls  (3) Good Health and Well-Being (including mental health promotion)  (4) Quality Education and Lifelong Learning",
    "options": {
      "a": "P-4, Q-3, R-1, S-2",
      "b": "P-3, Q-4, R-2, S-1",
      "c": "P-3, Q-2, R-4, S-1",
      "d": "P-1, Q-4, R-2, S-3"
    },
    "answer": "b",
    "explanation": "SDG 3 covers Good Health & Well-Being (Target 3.4 explicitly includes mental health); SDG 4 covers Quality Education; SDG 5 covers Gender Equality; and SDG 8 covers Decent Work & Economic Growth."
  },
  {
    "id": "gk_050",
    "topic": "economy_science_global",
    "unit": "Current Affairs & GK",
    "part": "A",
    "difficulty": "moderate",
    "qType": "vignette",
    "question": "An HR benefits team redesigns its corporate retirement plan from 'opt-in' (requiring forms to join) to 'automatic enrollment' (employees join automatically unless they opt out), tripling savings participation without restricting choice. This behavioral-economics policy directly applies the Nobel-winning 'Nudge' and 'Prospect Theory' contributions of:",
    "options": {
      "a": "Abhijit Banerjee (2019 Nobel) and Robert Solow (1987 Nobel)",
      "b": "Claudia Goldin (2023 Nobel) and Amartya Sen (1998 Nobel)",
      "c": "Milton Friedman (1976 Nobel) and Friedrich Hayek (1974 Nobel)",
      "d": "Richard Thaler (2017 Nobel) and Daniel Kahneman (2002 Nobel)"
    },
    "answer": "d",
    "explanation": "Daniel Kahneman (2002 Economics Nobel) integrated cognitive psychology (Prospect Theory, heuristics, loss aversion) into economics, and Richard Thaler (2017 Economics Nobel) pioneered Behavioral Economics, mental accounting, and Choice Architecture ('Nudge' / Save More Tomorrow defaults)."
  },
  {
    "id": "gk_051",
    "topic": "economy_science_global",
    "unit": "Current Affairs & GK",
    "part": "A",
    "difficulty": "moderate",
    "qType": "vignette",
    "question": "Research cited in the 2023 Nobel Memorial Prize in Economic Sciences shows that the modern gender pay gap widens sharply AFTER the birth of a couple's first child because 'greedy' corporate jobs disproportionately reward continuous long-hour availability over flexible schedules. Who won the 2023 Economics Nobel for this work?",
    "options": {
      "a": "Elinor Ostrom",
      "b": "Claudia Goldin",
      "c": "Ester Duflo",
      "d": "Janet Yellen"
    },
    "answer": "b",
    "explanation": "Harvard economist Claudia Goldin won the 2023 Economics Nobel solo for uncovering 200-year historical drivers of women's labor-market participation (the U-shaped curve) and demonstrating how motherhood and non-linear 'greedy job' pay structures perpetuate residual wage gaps."
  },
  {
    "id": "gk_052",
    "topic": "economy_science_global",
    "unit": "Current Affairs & GK",
    "part": "A",
    "difficulty": "moderate",
    "qType": "concept",
    "question": "The 2024 Nobel Prize in Physiology or Medicine was awarded jointly to Victor Ambros and Gary Ruvkun for discovering which fundamental mechanism of post-transcriptional gene regulation?",
    "options": {
      "a": "TRPV1 and Piezo2 receptor channels governing thermal and touch sensation",
      "b": "Nucleoside base modifications enabling synthetic mRNA COVID-19 vaccines",
      "c": "MicroRNA (miRNA) molecules regulating how messenger RNA produces proteins",
      "d": "CRISPR-Cas9 bacterial endonuclease editing of double-stranded nuclear DNA"
    },
    "answer": "c",
    "explanation": "Victor Ambros and Gary Ruvkun won the 2024 Nobel Prize in Physiology or Medicine for discovering microRNA—tiny non-coding RNAs governing post-transcriptional gene expression. CRISPR won Chemistry 2020; mRNA vaccine modifications won Medicine 2023; touch/heat receptors won Medicine 2021."
  },
  {
    "id": "gk_053",
    "topic": "economy_science_global",
    "unit": "Current Affairs & GK",
    "part": "A",
    "difficulty": "hard",
    "qType": "concept",
    "question": "Mary E. Brunkow, Frederick J. Ramsdell, and Shimon Sakaguchi received the 2025 Nobel Prize in Physiology or Medicine for breakthroughs concerning:",
    "options": {
      "a": "Optogenetic light-sensitive opsin channels mapping cortical memory engrams",
      "b": "Circadian clock feedback loops governed by the Period gene in fruit flies",
      "c": "Peripheral immune tolerance via regulatory T cells preventing autoimmune destruction",
      "d": "Hypothalamic hypocretin neurons regulating narcolepsy and REM muscle atonia"
    },
    "answer": "c",
    "explanation": "Brunkow, Ramsdell, and Sakaguchi won the 2025 Medicine Nobel for discovering regulatory T cells and FOXP3-mediated peripheral immune tolerance—explaining how the immune system suppresses self-attack and autoimmune disease."
  },
  {
    "id": "gk_054",
    "topic": "economy_science_global",
    "unit": "Current Affairs & GK",
    "part": "A",
    "difficulty": "hard",
    "qType": "vignette",
    "question": "A neuroscience lab inserts microbial light-sensitive ion channel genes (channelrhodopsins) into specific mouse amygdala neurons so millisecond flashes of blue laser light switch fear circuits on or off inside an awake animal. Which Nobel-winning technology (awarded the 2026 Medicine Nobel to Deisseroth, Hegemann, and Nagel) makes this possible?",
    "options": {
      "a": "Optogenetics",
      "b": "Functional Magnetic Resonance Imaging",
      "c": "Positron Emission Tomography",
      "d": "Transcranial Magnetic Stimulation"
    },
    "answer": "a",
    "explanation": "Karl Deisseroth, Peter Hegemann, and Georg Nagel won the 2026 Nobel Prize in Physiology or Medicine for optogenetics—combining microbial opsin genetics with targeted light delivery to switch genetically defined neurons on or off with millisecond precision."
  },
  {
    "id": "gk_055",
    "topic": "economy_science_global",
    "unit": "Current Affairs & GK",
    "part": "A",
    "difficulty": "hard",
    "qType": "concept",
    "question": "What central economic thesis earned Joel Mokyr, Philippe Aghion, and Peter Howitt the 2025 Nobel Memorial Prize in Economic Sciences?",
    "options": {
      "a": "Innovation-driven sustained growth fueled by knowledge and creative destruction",
      "b": "Random utility behavioral pricing inside decentralized carbon-trading markets",
      "c": "Randomized field trials eliminating agricultural fertilizer subsidies globally",
      "d": "Fixed gold-standard parity stabilizing post-war exchange-rate volatility"
    },
    "answer": "a",
    "explanation": "Mokyr (historical prerequisites for technological progress) and Aghion & Howitt (endogenous growth through 'creative destruction' where new innovations displace obsolete firms/tech) won the 2025 Economics Nobel."
  },
  {
    "id": "gk_056",
    "topic": "economy_science_global",
    "unit": "Current Affairs & GK",
    "part": "A",
    "difficulty": "moderate",
    "qType": "concept",
    "question": "In the UN-backed World Happiness Report (published annually around March 20 using Gallup World Poll Cantril-ladder life evaluations), which Nordic nation has consistently ranked #1 worldwide in recent multi-year editions?",
    "options": {
      "a": "Singapore",
      "b": "Switzerland",
      "c": "Canada",
      "d": "Finland"
    },
    "answer": "d",
    "explanation": "Finland has ranked #1 in the World Happiness Report consecutively across multiple recent editions (driven by high social trust, low corruption, strong social safety nets, freedom, and healthy life expectancy)."
  },
  {
    "id": "gk_057",
    "topic": "economy_science_global",
    "unit": "Current Affairs & GK",
    "part": "A",
    "difficulty": "hard",
    "qType": "vignette",
    "question": "An Indian HR tech startup collects candidates' biometric voice recordings and psychological assessment profiles without clear purpose specification or withdrawal rights. Under India's Digital Personal Data Protection (DPDP) Act, 2023, the startup acts as a 'Data Fiduciary' and must ensure candidate consent is:",
    "options": {
      "a": "Free, specific, informed, unconditional, and unambiguous with an explicit right to withdraw",
      "b": "Bundled invisibly inside standard job-portal terms with permanent non-revocable ownership",
      "c": "Exempt from privacy notices whenever automated AI screening processes applicants",
      "d": "Obtained solely after an offer letter is signed and background verification completes"
    },
    "answer": "a",
    "explanation": "India's DPDP Act, 2023 requires Data Fiduciaries to obtain free, specific, informed, unconditional, and unambiguous consent preceded by a clear notice detailing purpose and rights—with withdrawal as easy as giving consent."
  },
  {
    "id": "gk_058",
    "topic": "economy_science_global",
    "unit": "Current Affairs & GK",
    "part": "A",
    "difficulty": "moderate",
    "qType": "multi_statement",
    "question": "Consider the United Nations Development Programme (UNDP) Human Development Index (HDI):\nI. Developed conceptually by Mahbub ul Haq and Amartya Sen to look beyond raw GDP alone.\nII. Aggregates three core dimensions: a long and healthy life, access to knowledge/education, and a decent standard of living.\nIII. Measured using life expectancy at birth, mean/expected years of schooling, and GNI per capita (PPP).\nIV. Ranks nations exclusively by military expenditure per capita and stock market capitalization.\nWhich statements are CORRECT?",
    "options": {
      "a": "I, II, and IV only",
      "b": "II, III, and IV only",
      "c": "I, II, and III only",
      "d": "I, III, and IV only"
    },
    "answer": "c",
    "explanation": "UNDP's HDI (pioneered by Mahbub ul Haq and Amartya Sen in 1990) synthesizes health (life expectancy), education (expected/mean schooling years), and living standard (GNI per capita PPP) into a 0–1 composite index."
  },
  {
    "id": "gk_059",
    "topic": "economy_science_global",
    "unit": "Current Affairs & GK",
    "part": "A",
    "difficulty": "moderate",
    "qType": "concept",
    "question": "Which historic institutional expansion was achieved during India's 2023 G20 Presidency Summit in New Delhi?",
    "options": {
      "a": "Establishment of a single unified Asian monetary currency replacing sovereign rupees",
      "b": "Replacement of the United Nations Security Council veto with G20 rotating votes",
      "c": "Admission of the 55-nation African Union as a permanent full member of the G20",
      "d": "Transfer of WHO headquarters operations from Geneva to New Delhi"
    },
    "answer": "c",
    "explanation": "At the September 2023 New Delhi G20 Summit, the African Union was formally inducted as a permanent full member alongside the European Union, amplifying Global South representation."
  },
  {
    "id": "gk_060",
    "topic": "economy_science_global",
    "unit": "Current Affairs & GK",
    "part": "A",
    "difficulty": "moderate",
    "qType": "matching",
    "question": "Match each flagship Indian science, digital-health, or space milestone (List I) with its core mission or purpose (List II):\nList I: (P) Chandrayaan-3 (2023)  (Q) Aditya-L1  (R) Ayushman Bharat Digital Mission (ABDM)  (S) Anusandhan National Research Foundation (ANRF)\nList II: (1) Solar observatory stationed at Sun–Earth Lagrange Point L1  (2) Creating interoperable longitudinal digital health IDs (ABHA) across India  (3) First spacecraft soft landing near the Moon's South Polar region  (4) Apex national body funding and catalyzing multidisciplinary R&D in India",
    "options": {
      "a": "P-3, Q-1, R-2, S-4",
      "b": "P-1, Q-3, R-4, S-2",
      "c": "P-3, Q-2, R-1, S-4",
      "d": "P-4, Q-1, R-2, S-3"
    },
    "answer": "a",
    "explanation": "Chandrayaan-3 achieved humanity's first soft landing near the lunar South Pole (Aug 2023); Aditya-L1 studies solar dynamics from L1; ABDM links ABHA digital health records nationwide; and ANRF (2023 Act) anchors India's national research funding ecosystem."
  },
  {
    "id": "hrm_001",
    "topic": "hr_planning_job_analysis",
    "unit": "Human Resource Management",
    "part": "B",
    "difficulty": "moderate",
    "qType": "vignette",
    "question": "Following a merger, an HR generalist compiles two documents for a newly created Compliance Lead role: Document X lists daily regulatory audits, board reporting duties, and travel conditions; Document Y specifies a Master's degree in Finance, 5 years of audit experience, and strong analytical integrity. Documents X and Y are respectively:",
    "options": {
      "a": "Job Evaluation and Job Classification",
      "b": "Job Description and Job Specification",
      "c": "Job Enlargement and Job Enrichment",
      "d": "Job Specification and Job Description"
    },
    "answer": "b",
    "explanation": "Job Analysis produces a task-oriented Job Description (duties, tasks, reporting relationships, working conditions) and a person-oriented Job Specification (minimum educational credentials, experience, and KSAOs required in the jobholder)."
  },
  {
    "id": "hrm_002",
    "topic": "hr_planning_job_analysis",
    "unit": "Human Resource Management",
    "part": "B",
    "difficulty": "hard",
    "qType": "vignette",
    "question": "An HR analytics team needs a standardized, quantitative job analysis instrument capable of comparing vastly different occupations (e.g., warehouse technician vs. software architect) across 194 standardized worker-oriented behavioral elements—including information input, mental processes, and work output—for cross-job pay evaluation. Which tool fits best?",
    "options": {
      "a": "Critical Incident Technique (CIT)",
      "b": "Narrative task-inventory checklist",
      "c": "Position Analysis Questionnaire (PAQ)",
      "d": "Unstructured supervisory diary log"
    },
    "answer": "c",
    "explanation": "Developed by McCormick, Jeanneret, and Mecham, the PAQ evaluates 194 standardized worker-oriented job elements across six domains on quantitative rating scales, allowing direct cross-occupational comparisons and compensation scoring."
  },
  {
    "id": "hrm_003",
    "topic": "hr_planning_job_analysis",
    "unit": "Human Resource Management",
    "part": "B",
    "difficulty": "moderate",
    "qType": "vignette",
    "question": "To design behaviorally concrete interview rubrics for emergency triage nurses, John Flanagan's job analysis approach asks veteran supervisors to recall specific real-world episodes where a nurse's actions directly prevented a fatal error or caused a critical breakdown. This method is the:",
    "options": {
      "a": "Critical Incident Technique (CIT)",
      "b": "Markov Transition Inventory",
      "c": "Time-and-Motion Therblig Audit",
      "d": "Position Analysis Questionnaire (PAQ)"
    },
    "answer": "a",
    "explanation": "Flanagan's Critical Incident Technique gathers factual narrative observations of unusually effective or ineffective job behaviors in actual work situations, proving foundational for BARS scales and behavioral interview questions."
  },
  {
    "id": "hrm_004",
    "topic": "hr_planning_job_analysis",
    "unit": "Human Resource Management",
    "part": "B",
    "difficulty": "moderate",
    "qType": "concept",
    "question": "In Strategic Human Resource Management (SHRM), what distinguishes 'vertical fit' from 'horizontal fit'?",
    "options": {
      "a": "Vertical fit tracks historical attrition rates; horizontal fit predicts future consumer product demand",
      "b": "Vertical fit aligns HR practices with corporate business strategy; horizontal fit ensures internal coherence across HR practices",
      "c": "Vertical fit expands routine assembly tasks; horizontal fit delegates managerial authority downward to teams",
      "d": "Vertical fit enforces union wage equity; horizontal fit manages external executive search recruitment pipelines"
    },
    "answer": "b",
    "explanation": "SHRM requires external 'vertical alignment' (matching HR talent practices to competitive strategy like innovation vs. cost-leadership) alongside internal 'horizontal fit' (reinforcing consistency among selection, training, appraisal, and pay)."
  },
  {
    "id": "hrm_005",
    "topic": "hr_planning_job_analysis",
    "unit": "Human Resource Management",
    "part": "B",
    "difficulty": "moderate",
    "qType": "vignette",
    "question": "To forecast AI engineering headcount five years ahead without letting a dominating senior VP silence junior specialists during group meetings, an HR director collects anonymous multi-round demand estimates from 15 experts, summarizes group medians, and circulates anonymized rationales until consensus converges. Which HRP technique is this?",
    "options": {
      "a": "Leaderless Group Discussion",
      "b": "Markov Transition Analysis",
      "c": "Ratio-Trend Regression",
      "d": "Delphi Technique"
    },
    "answer": "d",
    "explanation": "The Delphi Technique gathers independent expert forecasts across iterative anonymous rounds with controlled statistical feedback, preventing groupthink, status dominance, and bandwagon pressure in qualitative HR demand forecasting."
  },
  {
    "id": "hrm_006",
    "topic": "hr_planning_job_analysis",
    "unit": "Human Resource Management",
    "part": "B",
    "difficulty": "hard",
    "qType": "calculation",
    "question": "A Markov internal supply matrix tracks 100 Junior Analysts and 80 Senior Analysts at Year 0. Each year, 60% of Junior Analysts remain Junior, 25% promote to Senior Analyst, and 15% exit; among Senior Analysts, 80% remain Senior, 5% transfer to Consulting, and 15% exit. Absent external hires, how many Senior Analysts remain internally in Year 1?",
    "options": {
      "a": "89 Senior Analysts",
      "b": "105 Senior Analysts",
      "c": "64 Senior Analysts",
      "d": "85 Senior Analysts"
    },
    "answer": "a",
    "explanation": "Year 1 Senior Analysts = retained seniors (80 × 0.80 = 64) plus newly promoted juniors (100 × 0.25 = 25), totaling 64 + 25 = 89 Senior Analysts. Counting only retained seniors misses the internal promotion inflow."
  },
  {
    "id": "hrm_007",
    "topic": "hr_planning_job_analysis",
    "unit": "Human Resource Management",
    "part": "B",
    "difficulty": "moderate",
    "qType": "vignette",
    "question": "Three years before its Chief Operations Officer retires, a logistics firm maps critical executive competencies, identifies three high-potential regional directors, and rotates them systematically across supply-chain, finance, and union relations assignments to prepare a ready pipeline. This proactive talent process is:",
    "options": {
      "a": "Job simplification",
      "b": "Forced distribution ranking",
      "c": "Succession planning",
      "d": "Point-factor evaluation"
    },
    "answer": "c",
    "explanation": "Succession planning systematically identifies and develops high-potential internal candidates over multi-year horizons to ensure seamless leadership continuity for mission-critical roles rather than reactive emergency hiring."
  },
  {
    "id": "hrm_008",
    "topic": "hr_planning_job_analysis",
    "unit": "Human Resource Management",
    "part": "B",
    "difficulty": "hard",
    "qType": "calculation",
    "question": "In a campus hiring funnel, 400 applicants yield 160 test passers, who yield 40 interview finalists, who yield 20 job offers, resulting in 16 final hires. Assuming identical stage yield ratios next semester, how many total initial applicants must HR attract to achieve 24 final hires?",
    "options": {
      "a": "750 applicants",
      "b": "600 applicants",
      "c": "500 applicants",
      "d": "480 applicants"
    },
    "answer": "b",
    "explanation": "Overall cumulative yield ratio = 16 hires / 400 applicants = 0.04 (4%, or 25 applicants per hire). To secure 24 hires at a 4% overall yield requires 24 / 0.04 = 600 initial applicants."
  },
  {
    "id": "hrm_009",
    "topic": "hr_planning_job_analysis",
    "unit": "Human Resource Management",
    "part": "B",
    "difficulty": "moderate",
    "qType": "vignette",
    "question": "Plant A reduces assembly boredom by letting clerks handle billing, packing, and shipping invoices without granting any scheduling or discount authority. Plant B empowers clerks to set daily schedules, approve routine customer refunds up to ₹5,000, and audit quality outcomes directly. Plant A and Plant B illustrate respectively:",
    "options": {
      "a": "Job enrichment (vertical loading) and job enlargement (horizontal loading)",
      "b": "Markov succession and point-factor compensation",
      "c": "Job enlargement (horizontal loading) and job enrichment (vertical loading)",
      "d": "Job simplification and time-and-motion standardization"
    },
    "answer": "c",
    "explanation": "Job Enlargement expands task variety horizontally at the same skill and responsibility level (Plant A). Job Enrichment—rooted in Herzberg's motivators—adds vertical authority, autonomy, planning, and control (Plant B)."
  },
  {
    "id": "hrm_010",
    "topic": "hr_planning_job_analysis",
    "unit": "Human Resource Management",
    "part": "B",
    "difficulty": "moderate",
    "qType": "vignette",
    "question": "Every six months, a pharmaceutical manufacturer shifts junior quality analysts sequentially across raw-material testing, packaging audit, and stability labs so every analyst builds cross-functional fluency without changing hierarchical pay grade. Which job design approach is used?",
    "options": {
      "a": "Broadbanding",
      "b": "Job rotation",
      "c": "Job simplification",
      "d": "Job enrichment"
    },
    "answer": "b",
    "explanation": "Job rotation systematically moves workers across distinct lateral jobs at similar skill levels to broaden skills, build operational backup flexibility, and reduce boredom without adding vertical managerial autonomy."
  },
  {
    "id": "hrm_011",
    "topic": "hr_planning_job_analysis",
    "unit": "Human Resource Management",
    "part": "B",
    "difficulty": "hard",
    "qType": "assertion_reason",
    "question": "Assertion (A): Competency modeling focuses on broad strategic behaviors and future-oriented attributes shared across roles, whereas traditional job analysis catalogs specific existing tasks of a single position.\nReason (R): Competency models link individual capabilities directly to core organizational strategy, aiding integrated selection, development, and succession.\nChoose the correct option:",
    "options": {
      "a": "Both A and R are true, and R correctly explains A",
      "b": "Both A and R are true, but R fails to explain A",
      "c": "A is true as stated, whereas R is factually false",
      "d": "A is factually false, whereas R is true as stated"
    },
    "answer": "a",
    "explanation": "Both A and R are true, and R explains why organizations adopt competency modeling alongside job analysis: rather than dissecting static current tasks alone, competency modeling ties future-oriented cross-role behaviors directly to corporate strategy."
  },
  {
    "id": "hrm_012",
    "topic": "hr_planning_job_analysis",
    "unit": "Human Resource Management",
    "part": "B",
    "difficulty": "moderate",
    "qType": "matching",
    "question": "Match each HRP or job-design concept (List I) with its practical HR function (List II):\nList I: (P) Replacement Chart  (Q) Skills Inventory  (R) Job Simplification  (S) Trend Analysis\nList II: (1) Predicting future staffing needs from historical business volume ratios  (2) Breaking complex craft roles into standardized repetitive micro-tasks  (3) Visual diagram flagging incumbent readiness and backup candidates for key posts  (4) Searchable internal database of employee degrees, certifications, and languages",
    "options": {
      "a": "P-4, Q-3, R-1, S-2",
      "b": "P-3, Q-2, R-4, S-1",
      "c": "P-1, Q-4, R-2, S-3",
      "d": "P-3, Q-4, R-2, S-1"
    },
    "answer": "d",
    "explanation": "Replacement charts visually map backup candidates and readiness for key roles; Skills inventories catalog current employee KSAOs; Job simplification fragments work into narrow tasks; and Trend analysis projects future demand from historical staffing trends."
  },
  {
    "id": "hrm_013",
    "topic": "talent_acquisition",
    "unit": "Human Resource Management",
    "part": "B",
    "difficulty": "moderate",
    "qType": "multi_statement",
    "question": "Consider the strategic trade-offs between Internal and External Recruitment:\nI. Internal recruitment improves employee morale and provides richer historical performance data on candidates.\nII. Relying exclusively on internal promotions risks organizational 'inbreeding' and resistance to novel ideas.\nIII. External recruitment accelerates acquisition of specialized emerging technical skills unavailable inside the firm.\nIV. Internal transfers consistently require longer organizational socialization and onboarding than external hires.\nWhich statements are CORRECT?",
    "options": {
      "a": "I, III, and IV only",
      "b": "I, II, and IV only",
      "c": "I, II, and III only",
      "d": "II, III, and IV only"
    },
    "answer": "c",
    "explanation": "Internal hiring rewards loyalty and leverages verified track records (I) but risks stagnation/inbreeding (II), whereas external hiring brings fresh skills and viewpoints (III). Statement IV is false because internal hires already know company culture and require LESS onboarding."
  },
  {
    "id": "hrm_014",
    "topic": "talent_acquisition",
    "unit": "Human Resource Management",
    "part": "B",
    "difficulty": "moderate",
    "qType": "vignette",
    "question": "To curb 45% first-quarter resignations among newly hired crisis-hotline counselors, HR shows finalists an unvarnished documentary detailing night shifts, verbally abusive callers, and strict protocol audits alongside rewarding rescues. John Wanous termed this evidence-based intervention:",
    "options": {
      "a": "A Realistic Job Preview (RJP)",
      "b": "A Behavioral Description Interview",
      "c": "A Psychological Contract Breach",
      "d": "A Situational Assessment Center"
    },
    "answer": "a",
    "explanation": "John Wanous's Realistic Job Preview (RJP) presents balanced positive and negative realities upfront, lowering early voluntary attrition through self-selection, realistic expectation 'vaccination', and heightened perceived honesty."
  },
  {
    "id": "hrm_015",
    "topic": "talent_acquisition",
    "unit": "Human Resource Management",
    "part": "B",
    "difficulty": "moderate",
    "qType": "vignette",
    "question": "Interviewer 1 asks: 'Tell me about a specific conflict last year where a key stakeholder rejected your proposal—what was your task, what action did you take, and what happened?' Interviewer 2 asks: 'Suppose tomorrow a major vendor demands a 40% hike mid-contract; how would you respond?' These two structured formats are respectively:",
    "options": {
      "a": "Unstructured Stress Interview and Work Sample Test",
      "b": "Situational Interview and Behavioral Description Interview (STAR)",
      "c": "Behavioral Description Interview (STAR) and Situational Interview",
      "d": "Realistic Job Preview and Leaderless Group Discussion"
    },
    "answer": "c",
    "explanation": "Behavioral Description Interviews (BDIs, scored via Situation-Task-Action-Result) examine actual PAST behavior as a predictor of future actions, whereas Situational Interviews (Latham et al.) evaluate hypothetical reasoning in standardized FUTURE dilemmas."
  },
  {
    "id": "hrm_016",
    "topic": "talent_acquisition",
    "unit": "Human Resource Management",
    "part": "B",
    "difficulty": "hard",
    "qType": "assertion_reason",
    "question": "Assertion (A): Structured employment interviews achieve substantially higher criterion-related predictive validity for job performance than unstructured conversational interviews.\nReason (R): Realistic Job Previews reduce early voluntary turnover by candidly disclosing both challenging and rewarding aspects of the role before hire.\nChoose the correct option:",
    "options": {
      "a": "Both A and R are true, and R correctly explains A",
      "b": "Both A and R are true, but R fails to explain A",
      "c": "A is true as stated, whereas R is factually false",
      "d": "A is factually false, whereas R is true as stated"
    },
    "answer": "b",
    "explanation": "Both statements are individually true, yet R discusses Realistic Job Previews (pre-hire expectation calibration) rather than why structured interviews boost predictive validity (standardized job-relevant questions and behaviorally anchored scoring rubrics)."
  },
  {
    "id": "hrm_017",
    "topic": "talent_acquisition",
    "unit": "Human Resource Management",
    "part": "B",
    "difficulty": "hard",
    "qType": "matching",
    "question": "Based on Schmidt and Hunter's meta-analytic selection research, match each selection predictor (List I) with its typical predictive validity profile for overall job performance (List II):\nList I: (P) General Mental Ability (GMA) Test  (Q) Work Sample Test  (R) Integrity Test  (S) Graphology (Handwriting Analysis)\nList II: (1) Essentially zero valid predictive utility  (2) High validity (r ≈ 0.50+) for complex cognitive learning and performance  (3) Moderate-high validity (r ≈ 0.40+) predicting both performance and lower CWB  (4) High validity (r ≈ 0.50+) simulating core job tasks for experienced applicants",
    "options": {
      "a": "P-4, Q-2, R-1, S-3",
      "b": "P-2, Q-3, R-4, S-1",
      "c": "P-2, Q-4, R-3, S-1",
      "d": "P-1, Q-4, R-3, S-2"
    },
    "answer": "c",
    "explanation": "Schmidt & Hunter demonstrated that GMA tests and Work Sample Tests show top single-predictor validity (~0.50+); Integrity tests offer ~0.41 incremental validity alongside GMA and predict lower CWB; and Graphology has near-zero empirical validity."
  },
  {
    "id": "hrm_018",
    "topic": "talent_acquisition",
    "unit": "Human Resource Management",
    "part": "B",
    "difficulty": "moderate",
    "qType": "vignette",
    "question": "During a two-day Assessment Center for regional managers, candidates enter a mock office and have 90 minutes to triage 18 realistic emails, emergency safety memos, and conflicting travel calendars, delegating or prioritizing actions under pressure. This classic simulation is called:",
    "options": {
      "a": "A Realistic Job Preview",
      "b": "An In-Basket exercise",
      "c": "A Behavior Modeling role-play",
      "d": "A Leaderless Group Discussion"
    },
    "answer": "b",
    "explanation": "The In-Basket exercise places candidates at a simulated executive desk overflowing with memos, complaints, and emails to assess administrative prioritization, delegation, and decision-making under strict time constraints."
  },
  {
    "id": "hrm_019",
    "topic": "talent_acquisition",
    "unit": "Human Resource Management",
    "part": "B",
    "difficulty": "moderate",
    "qType": "vignette",
    "question": "To select senior pastry chefs, a hotel chain skips general personality questionnaires and asks finalists to bake a complex three-tier sponge and glaze under live kitchen timers, scored on standardized taste and plating rubrics. Why does this Work Sample Test carry high utility yet narrow applicability?",
    "options": {
      "a": "Reliance purely on abstract general mental ability norms over real job tasks",
      "b": "Assessment of unconscious traits without applicants noticing evaluation",
      "c": "High current validity with low adverse impact, yet unfit for untrained novices",
      "d": "Zero requirement for trained scorers or calibrated scoring rubrics at scale"
    },
    "answer": "c",
    "explanation": "Work Sample Tests achieve high criterion validity and face fairness with reduced adverse impact, but assume applicants already possess the technical job skill—making them unsuitable for inexperienced entry-level hires (who need trainability or GMA tests)."
  },
  {
    "id": "hrm_020",
    "topic": "talent_acquisition",
    "unit": "Human Resource Management",
    "part": "B",
    "difficulty": "moderate",
    "qType": "calculation",
    "question": "An MNC attracts 250 qualified applicants for 15 financial analyst vacancies; internal audits show 60% of past hires succeeded before any new cognitive test was introduced. What are the Selection Ratio (SR) and the Base Rate respectively?",
    "options": {
      "a": "Selection Ratio = 0.25 (25%); Base Rate = 60%",
      "b": "Selection Ratio = 0.15 (15%); Base Rate = 40%",
      "c": "Selection Ratio = 0.60 (60%); Base Rate = 6%",
      "d": "Selection Ratio = 0.06 (6%); Base Rate = 60%"
    },
    "answer": "d",
    "explanation": "Selection Ratio = Number Hired / Total Applicants = 15 / 250 = 0.06 (6%, very selective). Base Rate = percentage of current or unscreened employees succeeding without the predictor test (60%)."
  },
  {
    "id": "hrm_021",
    "topic": "talent_acquisition",
    "unit": "Human Resource Management",
    "part": "B",
    "difficulty": "hard",
    "qType": "vignette",
    "question": "On a 100-point firefighter civil-service exam with a Standard Error of Measurement (SEM) of 4 points, a municipal board treats scores between 88 and 96 as statistically indistinguishable inside one equivalence band—allowing diversity and structured experience tiebreakers within that band. This psychometric practice is:",
    "options": {
      "a": "Strict top-down rank-order selection",
      "b": "Non-compensatory multiple hurdle cutoff",
      "c": "Banding (score banding using SEM)",
      "d": "Normative forced-distribution curving"
    },
    "answer": "c",
    "explanation": "Score banding (fixed or sliding) groups test scores falling within a band derived from the test's Standard Error of Measurement (SEM) as statistically equivalent, reducing adverse impact while preserving substantive cognitive merit."
  },
  {
    "id": "hrm_022",
    "topic": "talent_acquisition",
    "unit": "Human Resource Management",
    "part": "B",
    "difficulty": "hard",
    "qType": "vignette",
    "question": "A power plant drops explicit racial barriers yet institutes a mandatory high-school diploma and high IQ cutoff for manual coal-handling jobs—policies unrelated to coal-shoveling performance that screen out minority applicants at starkly lower rates despite neutral wording. Under Griggs v. Duke Power Co. (1971), this exemplifies:",
    "options": {
      "a": "Compensatory multiple-regression utility optimization",
      "b": "Permissible bona fide occupational qualification (BFOQ) screening",
      "c": "Intentional disparate treatment validated by educational business necessity",
      "d": "Disparate (adverse) impact lacking proven job-relatedness and business necessity"
    },
    "answer": "d",
    "explanation": "In Griggs v. Duke Power Co. (1971), the U.S. Supreme Court established that facially neutral selection hurdles causing Disparate/Adverse Impact against protected groups are unlawful—even absent discriminatory intent—unless the employer proves job-relatedness and business necessity."
  },
  {
    "id": "hrm_023",
    "topic": "talent_acquisition",
    "unit": "Human Resource Management",
    "part": "B",
    "difficulty": "hard",
    "qType": "calculation",
    "question": "During a recruitment drive, 45 out of 90 Group A applicants are hired, while 21 out of 70 Group B applicants are hired. Applying the Uniform Guidelines' Four-Fifths (80%) Adverse Impact Rule, does adverse impact exist against Group B and why?",
    "options": {
      "a": "No; Group B's 30% selection rate exceeds the 20% absolute cutoff threshold",
      "b": "Yes; Group B's 30% selection rate is 60% of Group A's 50% rate (below 80%)",
      "c": "No; Group B's 30% rate is within twenty percentage points of Group A's 50%",
      "d": "Yes; Group B had 20 fewer total applicants than Group A in the pool"
    },
    "answer": "b",
    "explanation": "Group A rate = 45/90 = 50%; Group B rate = 21/70 = 30%. The impact ratio is 30% / 50% = 0.60 (60%), which falls below the 0.80 (4/5ths) threshold (Group B needed ≥40%, or 28 hires, to avoid triggering adverse impact)."
  },
  {
    "id": "hrm_024",
    "topic": "talent_acquisition",
    "unit": "Human Resource Management",
    "part": "B",
    "difficulty": "hard",
    "qType": "vignette",
    "question": "When hiring commercial airline pilots, an airline requires passing a minimum threshold on visual acuity first before even inviting candidates to flight-simulator evaluation, refusing to let extraordinary simulator scores compensate for severe color-blindness. Which decision model does this enforce?",
    "options": {
      "a": "Non-compensatory multiple-hurdles model",
      "b": "Compensatory multiple-regression model",
      "c": "Sliding-band equivalence model",
      "d": "Weighted unit-score composite model"
    },
    "answer": "a",
    "explanation": "A non-compensatory multiple-hurdles model sets sequential pass/fail minimums where failing an essential threshold (like vision safety) eliminates a candidate immediately; high scores on later tests cannot compensate for deficiencies on critical safety criteria."
  },
  {
    "id": "hrm_025",
    "topic": "training_development",
    "unit": "Human Resource Management",
    "part": "B",
    "difficulty": "hard",
    "qType": "vignette",
    "question": "Customer-support agents fail to meet daily ticket-resolution targets; HR plans a pricey 3-day software workshop. However, diagnostic interviews show every agent already knows the software shortcuts accurately in quizzes, but lags because outdated office Wi-Fi crashes and poor call-routing policies throttle speed. Which TNA level prevented this wasted training?",
    "options": {
      "a": "Person & Organizational analysis separating skill gaps from system limits",
      "b": "Reaction evaluation measuring trainee satisfaction post-attendance",
      "c": "Vestibule simulation benchmarking keyboard typing speed",
      "d": "Task analysis adding theoretical modules to the onboarding syllabus"
    },
    "answer": "a",
    "explanation": "Person analysis determines whether poor performance stems from KSAO deficits (trainable) versus motivation or environmental/system barriers (hardware/policies), while Organizational analysis identifies structural constraints—preventing costly training for non-training problems."
  },
  {
    "id": "hrm_026",
    "topic": "training_development",
    "unit": "Human Resource Management",
    "part": "B",
    "difficulty": "moderate",
    "qType": "matching",
    "question": "Match each phase of the ADDIE Instructional Systems Design model (List I) with its primary deliverable (List II):\nList I: (P) Analysis  (Q) Design  (R) Development  (S) Implementation\nList II: (1) Writing video scripts, facilitator guides, and interactive case materials  (2) Conducting TNA across organization, task, and person levels  (3) Delivering pilot/full sessions and scheduling LMS/trainer logistics  (4) Specifying measurable learning objectives, sequencing, and evaluation metrics",
    "options": {
      "a": "P-2, Q-1, R-4, S-3",
      "b": "P-2, Q-4, R-1, S-3",
      "c": "P-4, Q-2, R-3, S-1",
      "d": "P-3, Q-4, R-1, S-2"
    },
    "answer": "b",
    "explanation": "In ADDIE, Analysis diagnoses needs (TNA); Design drafts instructional objectives and blueprints; Development builds physical/digital learning content; Implementation delivers the curriculum; and Evaluation measures outcomes."
  },
  {
    "id": "hrm_027",
    "topic": "training_development",
    "unit": "Human Resource Management",
    "part": "B",
    "difficulty": "moderate",
    "qType": "vignette",
    "question": "After an ethics compliance workshop, HR administers a 45-item scenario mastery quiz immediately at session close to test knowledge retention, and six months later checks whether audit violations and whistleblower retaliation fines actually dropped across regional branches. In Kirkpatrick's model, these two metrics assess respectively:",
    "options": {
      "a": "Level 3 (Behavior) and Level 4 (Results)",
      "b": "Level 1 (Reaction) and Level 3 (Behavior)",
      "c": "Level 2 (Learning) and Level 4 (Results)",
      "d": "Level 2 (Learning) and Level 3 (Behavior)"
    },
    "answer": "c",
    "explanation": "Immediate post-training mastery quizzes evaluate Level 2 (Learning: KSA acquisition), whereas tracking organizational bottom-line KPIs like reduced compliance fines evaluates Level 4 (Results)."
  },
  {
    "id": "hrm_028",
    "topic": "training_development",
    "unit": "Human Resource Management",
    "part": "B",
    "difficulty": "hard",
    "qType": "vignette",
    "question": "Mid-level managers rate a coaching workshop 4.8/5 (Reaction) and score 92% on role-play exams (Learning), yet three months later floor surveys show zero change in their actual coaching conversations because senior directors mock 'soft coaching chats' and reward only rapid authoritarian commands. Which Kirkpatrick level broke down, and why?",
    "options": {
      "a": "Level 3 (Behavior / Transfer) failed due to an unsupportive organizational transfer climate",
      "b": "Level 1 (Reaction) failed due to overly technical instructional slide design",
      "c": "Level 4 (Results) succeeded automatically because post-test exam averages hit 92%",
      "d": "Level 2 (Learning) failed because managers lacked cognitive aptitude to pass quizzes"
    },
    "answer": "a",
    "explanation": "Positive Reaction (L1) and Learning (L2) fail to translate into on-the-job Behavior change (Level 3) when the workplace transfer climate—supervisory modeling, peer norms, and reward contingencies—punishes newly trained skills."
  },
  {
    "id": "hrm_029",
    "topic": "training_development",
    "unit": "Human Resource Management",
    "part": "B",
    "difficulty": "hard",
    "qType": "calculation",
    "question": "A manufacturing safety program costs ₹4,00,000 in total (materials, trainer fees, lost work hours) and yields verified accident-reduction savings of ₹10,00,000 in gross benefits over one year. Using Jack Phillips's Level 5 Training ROI formula [(Net Program Benefits / Program Costs) × 100], what is the Training ROI?",
    "options": {
      "a": "250%",
      "b": "60%",
      "c": "150%",
      "d": "40%"
    },
    "answer": "c",
    "explanation": "First compute Net Program Benefits = Gross Benefits − Program Costs = ₹10,00,000 − ₹4,00,000 = ₹6,00,000. Then ROI% = (₹6,00,000 / ₹4,00,000) × 100 = 150% (250% is the Benefit-Cost Ratio expressed as a percent without subtracting costs)."
  },
  {
    "id": "hrm_030",
    "topic": "training_development",
    "unit": "Human Resource Management",
    "part": "B",
    "difficulty": "hard",
    "qType": "vignette",
    "question": "Airline pilots practice exact checklist emergency button sequences on an identical Boeing cockpit simulator ('identical elements'), whereas management consultants practice broad negotiation principles across unfamiliar multicultural mergers. These two training goals target respectively:",
    "options": {
      "a": "Near transfer and far transfer",
      "b": "Andragogy and passive modeling",
      "c": "Horizontal loading and vertical loading",
      "d": "Negative transfer and zero transfer"
    },
    "answer": "a",
    "explanation": "Near transfer applies trained procedures directly to highly similar operational environments (cockpit simulator checklists), whereas far transfer adapts generalizable abstract principles creatively to novel, variable contexts (multicultural negotiation)."
  },
  {
    "id": "hrm_031",
    "topic": "training_development",
    "unit": "Human Resource Management",
    "part": "B",
    "difficulty": "hard",
    "qType": "assertion_reason",
    "question": "Assertion (A): Training nurses on a brand-new electronic infusion pump using layouts nearly identical to an old model—except swapping the 'Stop' and 'Flush' button colors—can temporarily produce negative transfer.\nReason (R): Negative transfer guarantees permanent 100% performance failure across all future medical devices regardless of deliberate unlearning or cognitive retraining.\nChoose the correct option:",
    "options": {
      "a": "Both A and R are true, and R correctly explains A",
      "b": "Both A and R are true, but R fails to explain A",
      "c": "A is true as stated, whereas R is factually false",
      "d": "A is factually false, whereas R is true as stated"
    },
    "answer": "c",
    "explanation": "A accurately describes negative transfer interference from conflicting stimulus-response cues; R is false because deliberate retraining, interface ergonomics, and clear cognitive cues steadily overcome negative transfer over practice."
  },
  {
    "id": "hrm_032",
    "topic": "training_development",
    "unit": "Human Resource Management",
    "part": "B",
    "difficulty": "moderate",
    "qType": "multi_statement",
    "question": "According to Malcolm Knowles's theory of Andragogy (adult learning), which principles accurately distinguish adult corporate learners from young school pupils?\nI. Adults bring rich accumulated life/work experience that serves as an essential learning resource.\nII. Adults prefer problem-centered, immediately applicable workplace challenges over abstract future-oriented subjects.\nIII. Adults are motivated primarily by internal self-direction and knowing WHY they need to learn a skill.\nIV. Adults learn best as completely passive, teacher-dependent recipients obeying rote lecture drills.\nWhich statements are CORRECT?",
    "options": {
      "a": "I, II, and IV only",
      "b": "I, III, and IV only",
      "c": "I, II, and III only",
      "d": "II, III, and IV only"
    },
    "answer": "c",
    "explanation": "Knowles's Andragogy emphasizes self-directedness (need to know why), leveraging prior adult experience, readiness tied to immediate role relevance, problem-centered framing, and internal motivation—the opposite of passive pedagogical dependence."
  },
  {
    "id": "hrm_033",
    "topic": "training_development",
    "unit": "Human Resource Management",
    "part": "B",
    "difficulty": "moderate",
    "qType": "vignette",
    "question": "To build difficult feedback-delivery skills in supervisors, an L&D team follows Bandura's Behavior Modeling Training (BMT): trainees first watch video models demonstrating key coaching behaviors, then practice those behaviors in live peer role-plays receiving positive coaching feedback, and finally write transfer action plans. Which instructional method is illustrated?",
    "options": {
      "a": "Programmed linear reinforcement",
      "b": "Sensitivity T-group training",
      "c": "Vestibule mechanical simulation",
      "d": "Behavior Modeling Training (BMT)"
    },
    "answer": "d",
    "explanation": "Behavior Modeling Training translates Bandura's Social Learning Theory into four structured phases: behavioral rule presentation/video modeling, active rehearsal via role-play, social reinforcement/feedback, and on-job transfer planning."
  },
  {
    "id": "hrm_034",
    "topic": "training_development",
    "unit": "Human Resource Management",
    "part": "B",
    "difficulty": "moderate",
    "qType": "vignette",
    "question": "Before new subway train operators drive live passenger lines, a metro authority trains them inside a dedicated off-track facility housing exact replica control consoles and braking panels so trainees learn safely without risking collisions or delaying commuter schedules. This off-the-job method is:",
    "options": {
      "a": "Job rotation",
      "b": "Vestibule training",
      "c": "Action learning",
      "d": "Apprenticeship shadowing"
    },
    "answer": "b",
    "explanation": "Vestibule training sets up a separate training room equipped with duplicate operational machinery/consoles away from the live production floor, delivering realistic physical fidelity without safety risks or production slowdowns."
  },
  {
    "id": "hrm_035",
    "topic": "training_development",
    "unit": "Human Resource Management",
    "part": "B",
    "difficulty": "moderate",
    "qType": "concept",
    "question": "When an organization deploys an Assessment Center strictly for employee DEVELOPMENT rather than selection, how do its purpose and data-sharing norms change?",
    "options": {
      "a": "Eliminates live exercises in favor of unvalidated peer votes",
      "b": "Bars participants from viewing scores under Standard 9.10 exemptions",
      "c": "Uses hidden algorithms solely to rank staff for rapid layoff cuts",
      "d": "Diagnoses competency gaps for coaching, sharing candid feedback openly"
    },
    "answer": "d",
    "explanation": "Developmental Assessment Centers (DACs) focus on diagnostic growth—providing candid, detailed multi-exercise feedback and Individual Development Plans (IDPs) rather than pass/fail administrative screening."
  },
  {
    "id": "hrm_036",
    "topic": "training_development",
    "unit": "Human Resource Management",
    "part": "B",
    "difficulty": "hard",
    "qType": "vignette",
    "question": "Two groups learn a complex data-modeling suite: Group A follows rigid step-by-step error-free checklists, while Group B explores challenging tasks freely while instructors frame mistakes positively as diagnostic learning opportunities. On novel post-training problem-solving (far transfer), Group B outperforms Group A because of:",
    "options": {
      "a": "Hawthorne demand effects induced solely by identical step-by-step checklists",
      "b": "Error management training enhancing metacognitive exploration and adaptive mastery",
      "c": "Classical avoidance conditioning extinguishing software anxiety through rest pauses",
      "d": "Overlearning rote stimulus-response conditioning without cognitive reflection"
    },
    "answer": "b",
    "explanation": "Keith & Frese's Error Management Training encourages active exploration and frames errors positively to regulate frustration and boost metacognitive problem-solving—consistently outperforming error-avoidant training on novel far-transfer tasks."
  },
  {
    "id": "hrm_037",
    "topic": "performance_management",
    "unit": "Human Resource Management",
    "part": "B",
    "difficulty": "moderate",
    "qType": "vignette",
    "question": "To stop vague ratings like '3 = Satisfactory' vs. '5 = Excellent' on customer service reviews, an HR team asks frontline staff to generate concrete critical incidents and anchors each numerical point with observable behavior (e.g., '5 = Proactively resolves billing dispute and follows up within 24 hours'). This instrument is a:",
    "options": {
      "a": "Trait-Based Graphic Rating Scale",
      "b": "Behaviorally Anchored Rating Scale (BARS)",
      "c": "Management by Objectives (MBO) Ledger",
      "d": "Forced Distribution Vitality Curve"
    },
    "answer": "b",
    "explanation": "Smith & Kendall's BARS combines quantitative scales with concrete critical-incident behavioral anchors along the vertical continuum, reducing ambiguity and subjective rater bias relative to generic adjective scales."
  },
  {
    "id": "hrm_038",
    "topic": "performance_management",
    "unit": "Human Resource Management",
    "part": "B",
    "difficulty": "hard",
    "qType": "concept",
    "question": "How do Behavioral Observation Scales (BOS) differ mechanically from Behaviorally Anchored Rating Scales (BARS) in performance appraisal?",
    "options": {
      "a": "BOS ranks employees competitively against peers on a bell curve, whereas BARS assigns open narrative essays without numbers",
      "b": "BOS evaluates unconscious personality traits using projective inkblots, whereas BARS tracks quarterly financial sales quotas",
      "c": "BOS collects ratings exclusively from external customers, whereas BARS prohibits supervisory input during annual reviews",
      "d": "BOS asks raters to rate how frequently specific behaviors occurred (Almost Never to Almost Always), rather than picking one global anchor"
    },
    "answer": "d",
    "explanation": "While BARS asks raters to select which behavioral level best represents typical performance on a single anchored dimension, BOS (Latham & Wexley) lists numerous concrete job behaviors and asks raters to score observed frequency (e.g., 1 = Almost Never to 5 = Almost Always)."
  },
  {
    "id": "hrm_039",
    "topic": "performance_management",
    "unit": "Human Resource Management",
    "part": "B",
    "difficulty": "moderate",
    "qType": "vignette",
    "question": "At the start of FY2026, a brand manager and her director jointly negotiate four quantifiable, time-bound targets (e.g., raising regional trial conversion by 12% by Q4), review quarterly progress collaboratively, and appraise year-end performance strictly against those agreed outcomes. This system embodies:",
    "options": {
      "a": "McCormick's Position Analysis Questionnaire",
      "b": "Peter Drucker's Management by Objectives (MBO)",
      "c": "Latham's Behavioral Observation Scale",
      "d": "Jack Welch's Forced Distribution Curve"
    },
    "answer": "b",
    "explanation": "Peter Drucker's MBO relies on participatory mutual goal setting with clear measurable SMART objectives, ongoing progress feedback, and objective outcome-based appraisal rather than trait judgment."
  },
  {
    "id": "hrm_040",
    "topic": "performance_management",
    "unit": "Human Resource Management",
    "part": "B",
    "difficulty": "hard",
    "qType": "assertion_reason",
    "question": "Assertion (A): Multi-source 360-degree feedback achieves maximum rating candor and minimal political gaming when tied exclusively to annual bonuses and layoff rankings rather than leadership development.\nReason (R): When peers and subordinates know ratings govern pay or termination, leniency bias, collusive mutual inflation, or fear of retaliation can distort scores.\nChoose the correct option:",
    "options": {
      "a": "Both A and R are true, and R correctly explains A",
      "b": "Both A and R are true, but R fails to explain A",
      "c": "A is true as stated, whereas R is factually false",
      "d": "A is factually false, whereas R is true as stated"
    },
    "answer": "d",
    "explanation": "A is factually false because high-stakes administrative consequences corrupt multi-source candor for the exact reasons stated in R (which is true): 360-degree appraisals retain far higher honesty when anchored in coaching and development."
  },
  {
    "id": "hrm_041",
    "topic": "performance_management",
    "unit": "Human Resource Management",
    "part": "B",
    "difficulty": "moderate",
    "qType": "matching",
    "question": "Match the four organizational perspectives in Kaplan and Norton's Balanced Scorecard (List I) with their representative strategic metric (List II):\nList I: (P) Financial Perspective  (Q) Customer Perspective  (R) Internal Business Processes  (S) Learning & Growth Perspective\nList II: (1) Defect rate, cycle time, and supply-chain throughput  (2) Net client retention score and brand satisfaction index  (3) Return on capital employed and quarterly operating margin  (4) Employee upskilling hours, retention of key talent, and IT readiness",
    "options": {
      "a": "P-3, Q-2, R-1, S-4",
      "b": "P-3, Q-1, R-2, S-4",
      "c": "P-2, Q-3, R-4, S-1",
      "d": "P-4, Q-2, R-1, S-3"
    },
    "answer": "a",
    "explanation": "Kaplan & Norton's Balanced Scorecard balances backward-looking Financial metrics (margins/ROCE) with Customer metrics (retention/CSAT), Internal Business Processes (cycle time/quality), and forward-looking Learning & Growth (employee capability/culture)."
  },
  {
    "id": "hrm_042",
    "topic": "performance_management",
    "unit": "Human Resource Management",
    "part": "B",
    "difficulty": "hard",
    "qType": "multi_statement",
    "question": "Evaluate the empirical strengths and pitfalls of Forced Distribution ('Rank and Yank' / Bell-Curve) appraisal systems:\nI. They counteract supervisory leniency bias and central tendency by forcing clear performance differentiation.\nII. They ensure clear identification of top-tier high performers and chronic low performers when budgets are capped.\nIII. In small cohesive teams composed uniformly of high performers, forced bottom quotas can demotivate solid staff and sabotage peer collaboration.\nIV. Forced distribution eliminates legal discrimination risks permanently because fixed percentile curves guarantee statistical objectivity.\nWhich statements are CORRECT?",
    "options": {
      "a": "I, III, and IV only",
      "b": "I, II, and III only",
      "c": "II, III, and IV only",
      "d": "I, II, and IV only"
    },
    "answer": "b",
    "explanation": "Forced distribution prevents leniency inflation (I–II) yet harms teamwork, feels unfair to strong teams, and draws fierce employee backlash (III). Statement IV is false because forced curves frequently trigger litigation over subjective bottom-tier placements and disparate impact."
  },
  {
    "id": "hrm_043",
    "topic": "performance_management",
    "unit": "Human Resource Management",
    "part": "B",
    "difficulty": "moderate",
    "qType": "vignette",
    "question": "Rater 1 praises an analyst's polished presentation slides and consequently awards him 5/5 across unrelated competencies like technical coding accuracy and punctuality where he barely met baseline. Rater 2 penalizes a brilliant software engineer across teamwork and ethics ratings solely because he missed two minor Friday timesheet deadlines. Rater 1 and Rater 2 display respectively:",
    "options": {
      "a": "Halo effect and horn effect",
      "b": "Central tendency and severity error",
      "c": "Contrast error and recency bias",
      "d": "Horn effect and halo effect"
    },
    "answer": "a",
    "explanation": "The Halo effect occurs when one standout positive attribute inflates ratings across unrelated dimensions, whereas the Horn effect occurs when a single negative flaw unfairly drags down all other competency ratings."
  },
  {
    "id": "hrm_044",
    "topic": "performance_management",
    "unit": "Human Resource Management",
    "part": "B",
    "difficulty": "moderate",
    "qType": "vignette",
    "question": "To avoid awkward difficult feedback conversations before annual bonus payouts, a department head scores every single one of her 22 subordinates at either '3' or '3.5' on a 5-point scale—failing to distinguish both top innovators and struggling employees. Which rating error is she committing?",
    "options": {
      "a": "Strictness/severity error",
      "b": "Similar-to-me bias",
      "c": "Primacy first-impression error",
      "d": "Central tendency error"
    },
    "answer": "d",
    "explanation": "Central tendency clusters nearly all employees near the middle of the scale ('average'), preventing meaningful merit pay allocation or coaching differentiation. Leniency rates everyone high; severity rates everyone harshly."
  },
  {
    "id": "hrm_045",
    "topic": "performance_management",
    "unit": "Human Resource Management",
    "part": "B",
    "difficulty": "moderate",
    "qType": "vignette",
    "question": "An account executive missed quarterly quotas for ten straight months (Jan–Oct), then landed two lucky renewal accounts in late November right before December appraisals—earning an 'Exceeds Expectations' annual rating because her manager keeps no ongoing performance log. This distortion reflects:",
    "options": {
      "a": "Central tendency",
      "b": "Halo generalization",
      "c": "Recency error",
      "d": "Contrast error"
    },
    "answer": "c",
    "explanation": "Recency error occurs when raters weight the most recent few weeks far more heavily than the full 12-month review cycle due to memory availability—typically mitigated by maintaining continuous critical-incident diaries."
  },
  {
    "id": "hrm_046",
    "topic": "performance_management",
    "unit": "Human Resource Management",
    "part": "B",
    "difficulty": "moderate",
    "qType": "vignette",
    "question": "During back-to-back annual reviews, an HR panel finishes interviewing an extraordinary 'once-in-a-decade' top performer and immediately evaluates a genuinely solid, competent middle performer right afterward—rating the solid performer poorly solely by unconscious comparison. This perceptual distortion is:",
    "options": {
      "a": "Leniency bias",
      "b": "Contrast error",
      "c": "Horn effect",
      "d": "Recency error"
    },
    "answer": "b",
    "explanation": "Contrast error distorts ratings when an evaluator judges someone against the immediately preceding candidate rather than against objective job standards—making a solid performer look weak right after a star (or strong right after a weak performer)."
  },
  {
    "id": "hrm_047",
    "topic": "performance_management",
    "unit": "Human Resource Management",
    "part": "B",
    "difficulty": "hard",
    "qType": "concept",
    "question": "Why does Frame-of-Reference (FOR) rater training consistently outperform simple Rater Error Training in improving performance appraisal accuracy?",
    "options": {
      "a": "FOR replaces managers entirely with automated keystroke monitoring logs",
      "b": "FOR instructs raters to eliminate central tendency via forced bell curves",
      "c": "FOR prohibits supervisors from giving equal scores to any two coworkers",
      "d": "FOR calibrates raters around shared behavioral standards via guided practice"
    },
    "answer": "d",
    "explanation": "Rater Error Training merely warns managers against halo or leniency—sometimes causing artificial score distributions that lower accuracy. Frame-of-Reference (FOR) training builds shared mental schemas of what ineffective, average, and superior performance look like via calibration practice."
  },
  {
    "id": "hrm_048",
    "topic": "performance_management",
    "unit": "Human Resource Management",
    "part": "B",
    "difficulty": "moderate",
    "qType": "matching",
    "question": "Match each performance management concept (List I) with its defining attribute (List II):\nList I: (P) Critical Incident Diary  (Q) Paired Comparison  (R) Similar-to-Me Bias  (S) Leniency Error\nList II: (1) Favoring ratees sharing the evaluator's alma mater, hobbies, or background  (2) Ranking every employee head-to-head against every other employee in pairs  (3) Consistently inflating ratings toward the top end across nearly all staff  (4) Ongoing chronological log of specific positive and negative work behaviors",
    "options": {
      "a": "P-2, Q-4, R-3, S-1",
      "b": "P-3, Q-2, R-1, S-4",
      "c": "P-4, Q-2, R-1, S-3",
      "d": "P-4, Q-1, R-2, S-3"
    },
    "answer": "c",
    "explanation": "Critical incident diaries log concrete year-round behaviors (curbing recency); Paired comparison ranks n(n−1)/2 pairs directly; Similar-to-me favors shared demographic/background traits; and Leniency inflates ratings across staff."
  },
  {
    "id": "hrm_049",
    "topic": "compensation_relations",
    "unit": "Human Resource Management",
    "part": "B",
    "difficulty": "moderate",
    "qType": "multi_statement",
    "question": "Consider the three pillars of organizational pay equity in Compensation Management:\nI. Internal equity evaluates the relative worth of distinct jobs within the same firm via systematic job evaluation.\nII. External equity benchmarks compensation grades against rival employers in relevant labor markets via salary surveys.\nIII. Individual equity aligns pay differentials among incumbents in the same role based on seniority or merit performance.\nIV. Internal equity is determined solely by matching competitor startup bonuses without examining internal job complexity.\nWhich statements are CORRECT?",
    "options": {
      "a": "I, III, and IV only",
      "b": "I, II, and IV only",
      "c": "II, III, and IV only",
      "d": "I, II, and III only"
    },
    "answer": "d",
    "explanation": "Internal equity uses job evaluation to align internal job value (I); External equity uses market pay surveys (II); Individual equity rewards performance/experience differences within a grade (III). Relying solely on rival benchmarks defines external, not internal, equity."
  },
  {
    "id": "hrm_050",
    "topic": "compensation_relations",
    "unit": "Human Resource Management",
    "part": "B",
    "difficulty": "hard",
    "qType": "vignette",
    "question": "To overhaul its opaque pay hierarchy, a hospital identifies four universal compensable factors (Skill, Effort, Responsibility, Working Conditions), weights each factor summing to 1,000 points, defines five degree levels per factor, and sums total points across benchmark jobs to plot a wage curve. Which quantitative job evaluation method is this?",
    "options": {
      "a": "Point-Factor Method",
      "b": "Simple Job Ranking Method",
      "c": "Job Classification (Grading) Method",
      "d": "Paired-Benchmark Market Pricing"
    },
    "answer": "a",
    "explanation": "The Point-Factor Method is the most widely used quantitative job evaluation system: it assigns weighted numerical points across defined degree levels of compensable factors (Skill, Effort, Responsibility, Conditions) to establish internal pay equity."
  },
  {
    "id": "hrm_051",
    "topic": "compensation_relations",
    "unit": "Human Resource Management",
    "part": "B",
    "difficulty": "moderate",
    "qType": "calculation",
    "question": "In a compensation pay structure, Grade 4 carries a salary range from ₹9,60,000 (minimum) to ₹14,40,000 (maximum), with a policy midpoint of ₹12,00,000. If a newly promoted team lead in Grade 4 earns ₹10,80,000 annually, what is her Compa-Ratio?",
    "options": {
      "a": "90% (0.90)",
      "b": "75% (0.75)",
      "c": "111% (1.11)",
      "d": "112.5% (1.125)"
    },
    "answer": "a",
    "explanation": "Compa-Ratio = (Employee Actual Salary / Grade Midpoint) × 100 = (₹10,80,000 / ₹12,00,000) × 100 = 90% (0.90)—typical for someone recently promoted into the lower half of a pay grade with room for merit growth."
  },
  {
    "id": "hrm_052",
    "topic": "compensation_relations",
    "unit": "Human Resource Management",
    "part": "B",
    "difficulty": "moderate",
    "qType": "vignette",
    "question": "A flattened software enterprise eliminates 18 rigid narrow pay grades and consolidates them into just 4 wide salary bands spanning broad responsibility ranges—allowing senior engineers to earn more by deepening technical mastery laterally rather than chasing unwanted management promotions. This pay architecture is:",
    "options": {
      "a": "Red-circle compression",
      "b": "Statutory parity indexing",
      "c": "Broadbanding",
      "d": "Piece-rate Taylorism"
    },
    "answer": "c",
    "explanation": "Broadbanding collapses numerous narrow salary grades into a small number of wide salary bands, supporting flatter hierarchies, lateral cross-functional mobility, and technical career tracks without requiring managerial titles for pay growth."
  },
  {
    "id": "hrm_053",
    "topic": "compensation_relations",
    "unit": "Human Resource Management",
    "part": "B",
    "difficulty": "hard",
    "qType": "vignette",
    "question": "Under an automotive plant's Scanlon Plan, assembly workers and supervisors earn monthly team bonuses whenever their factory lowers labor-cost-to-production-value ratios and cuts scrap waste—even during a year when corporate HQ's global net profits dipped due to unrelated currency losses. How does this plan differ from Profit-Sharing?",
    "options": {
      "a": "Gainsharing rewards controllable local productivity/cost savings, whereas profit-sharing pays out from overall firm net profits",
      "b": "Gainsharing grants individual equity stock options, whereas profit-sharing adjusts fixed hourly minimum wages",
      "c": "Gainsharing covers statutory retirement pensions, whereas profit-sharing funds employee medical insurance",
      "d": "Gainsharing pays executives exclusively on stock price, whereas profit-sharing rewards individual piece-rate speed"
    },
    "answer": "a",
    "explanation": "Gainsharing (like Scanlon and Rucker plans) shares measurable facility-level productivity gains or cost reductions directly with employees, creating clearer line-of-sight motivation than corporate Profit-Sharing (which depends on firm-wide accounting profits)."
  },
  {
    "id": "hrm_054",
    "topic": "compensation_relations",
    "unit": "Human Resource Management",
    "part": "B",
    "difficulty": "moderate",
    "qType": "concept",
    "question": "Why do startups and growth corporations incorporate multi-year vesting schedules into Employee Stock Ownership Plans (ESOPs) and stock option grants?",
    "options": {
      "a": "To replace statutory monthly base wages with speculative market shares exempt from tax rules",
      "b": "To guarantee risk-free annual cash bonuses regardless of corporate stock performance or profitability",
      "c": "To allow temporary seasonal interns to exercise voting control over board acquisitions immediately",
      "d": "To align employees' long-term wealth with shareholder value creation and strengthen retention across vesting cliffs"
    },
    "answer": "d",
    "explanation": "Vested ESOPs/stock options turn employees into long-term equity stakeholders—reducing agency friction by linking employee net worth to sustained firm value while imposing retention 'golden handcuffs' during vesting."
  },
  {
    "id": "hrm_055",
    "topic": "compensation_relations",
    "unit": "Human Resource Management",
    "part": "B",
    "difficulty": "moderate",
    "qType": "vignette",
    "question": "Recognizing that unmarried graduates value student-loan stipends and gym credits while older parents prefer expanded pediatric insurance and eldercare leave, a company gives every employee an equal benefit credit allowance to customize their own package annually. This reward approach is a:",
    "options": {
      "a": "Point-factor job grading structure",
      "b": "Seniority step-rate pay scale",
      "c": "Uniform statutory gratuity scheme",
      "d": "Cafeteria (flexible) benefits plan"
    },
    "answer": "d",
    "explanation": "Cafeteria (flexible) benefits plans allow diverse employees to allocate a set benefit budget across tailored menu options (childcare, wellness, extra leave, health upgrades), maximizing perceived Valence under Vroom's theory without raising employer cost."
  },
  {
    "id": "hrm_056",
    "topic": "compensation_relations",
    "unit": "Human Resource Management",
    "part": "B",
    "difficulty": "hard",
    "qType": "matching",
    "question": "Match each statutory Indian employee benefit/social-security law (List I) with its core statutory threshold or feature (List II):\nList I: (P) Payment of Gratuity Act, 1972  (Q) Employees' Provident Fund (EPF) Act, 1952  (R) Employees' State Insurance (ESI) Act, 1948  (S) Payment of Bonus Act, 1965\nList II: (1) Contributory medical, sickness, and maternity protection up to statutory wage ceiling  (2) Mandatory lump-sum terminal benefit typically after 5 years of continuous service  (3) Mandatory minimum/maximum annual profit/productivity bonus (8.33%–20% range)  (4) Mandatory retirement savings corpus funded jointly by employer and employee",
    "options": {
      "a": "P-4, Q-2, R-3, S-1",
      "b": "P-2, Q-4, R-1, S-3",
      "c": "P-3, Q-4, R-1, S-2",
      "d": "P-2, Q-1, R-4, S-3"
    },
    "answer": "b",
    "explanation": "Gratuity requires typically 5 years of continuous service (exception for death/disablement); EPF builds contributory retirement savings; ESI delivers contributory health/sickness/maternity benefits; and Payment of Bonus regulates annual bonuses (historically 8.33% minimum to 20% ceiling)."
  },
  {
    "id": "hrm_057",
    "topic": "compensation_relations",
    "unit": "Human Resource Management",
    "part": "B",
    "difficulty": "moderate",
    "qType": "vignette",
    "question": "In Union Round 1, management and labor lock into an adversarial zero-sum battle over every ₹100/day hourly wage hike. In Union Round 2, both parties jointly redesign shift schedules and share cross-training productivity dividends so workers gain higher take-home pay while plant downtime drops. Rounds 1 and 2 illustrate respectively:",
    "options": {
      "a": "Distributive bargaining and integrative bargaining",
      "b": "Wildcat striking and administrative lockouts",
      "c": "Integrative bargaining and distributive bargaining",
      "d": "Compulsory arbitration and voluntary conciliation"
    },
    "answer": "a",
    "explanation": "Distributive bargaining treats resources as a fixed pie (win-lose wage splitting), whereas Integrative bargaining (Walton & McKersie) expands joint value through collaborative problem-solving so both management and labor achieve win-win gains."
  },
  {
    "id": "hrm_058",
    "topic": "compensation_relations",
    "unit": "Human Resource Management",
    "part": "B",
    "difficulty": "hard",
    "qType": "vignette",
    "question": "After collective bargaining deadlocks, a labor union and management first bring in Neutral X, who proposes non-binding compromise formulas both sides may freely reject; when talks still stall, they submit the dispute to Neutral Y, whose written award is legally enforceable and final. Neutrals X and Y act respectively as:",
    "options": {
      "a": "Arbitrator and conciliator",
      "b": "Conciliator and mediator",
      "c": "Shop steward and ombudsperson",
      "d": "Mediator and arbitrator"
    },
    "answer": "d",
    "explanation": "In industrial dispute resolution, a Conciliator facilitates dialogue; a Mediator actively recommends non-binding settlement terms; and an Arbitrator conducts formal hearings and issues a legally BINDING award settling the dispute."
  },
  {
    "id": "hrm_059",
    "topic": "compensation_relations",
    "unit": "Human Resource Management",
    "part": "B",
    "difficulty": "moderate",
    "qType": "concept",
    "question": "In formal Employee Relations, why is a multi-step written Grievance Redressal Procedure vital for workplace organizational justice?",
    "options": {
      "a": "It prevents employees from joining registered trade unions during probationary periods",
      "b": "It shifts employee contract disputes immediately to Supreme Court constitutional writs",
      "c": "It grants managers unrestricted authority to dock employee wages without prior hearing",
      "d": "It provides structured, time-bound upward voice and impartial appeal beyond an immediate supervisor"
    },
    "answer": "d",
    "explanation": "A formal grievance procedure channels complaints sequentially from immediate supervisor to HR/department heads and neutral panels/arbitration, protecting procedural and interactional justice so disputes resolve constructively before escalating into strikes or litigation."
  },
  {
    "id": "hrm_060",
    "topic": "compensation_relations",
    "unit": "Human Resource Management",
    "part": "B",
    "difficulty": "hard",
    "qType": "vignette",
    "question": "Instead of imposing unpaid punitive suspensions on a chronically tardy technician, a firm holds a coaching conversation, follows with a written performance reminder, and finally grants one paid 'decision-making leave' day for the employee to reflect and commit in writing to attendance standards or resign voluntarily. This non-punitive model is:",
    "options": {
      "a": "Positive (non-punitive) discipline",
      "b": "At-will summary termination",
      "c": "Traditional punitive progressive suspension",
      "d": "Negative reinforcement avoidance training"
    },
    "answer": "a",
    "explanation": "Positive discipline replaces escalating punishment (like unpaid suspensions that breed resentment) with adult coaching reminders culminating in a paid 'decision-making leave' day that puts ownership for recommitment squarely on the employee."
  },
  {
    "id": "io_001",
    "topic": "io_history",
    "unit": "I/O Psychology",
    "part": "B",
    "difficulty": "moderate",
    "qType": "vignette",
    "question": "An industrial engineer visits an appliance factory, clocks each worker with a stopwatch to calculate the single fastest shovel weight, strips away worker planning discretion, and institutes differential piece-rate wages. Which historical management paradigm is being implemented?",
    "options": {
      "a": "Douglas McGregor's Theory Y Empowerment",
      "b": "Katz and Kahn's Open Systems Theory",
      "c": "Elton Mayo's Human Relations Movement",
      "d": "Frederick W. Taylor's Scientific Management"
    },
    "answer": "d",
    "explanation": "F.W. Taylor's Scientific Management (Taylorism) sought the 'one best way' through time studies, standardized tools, strict separation of managerial planning from worker execution, and piece-rate financial incentives."
  },
  {
    "id": "io_002",
    "topic": "io_history",
    "unit": "I/O Psychology",
    "part": "B",
    "difficulty": "moderate",
    "qType": "concept",
    "question": "What distinct contribution did Frank and Lillian Gilbreth add to early industrial efficiency and human-factors ergonomics beyond Taylor's stopwatch timing?",
    "options": {
      "a": "Development of the fourteen administrative principles governing corporate unity of command",
      "b": "Longitudinal studies of informal work-group norms restricting output in electrical relay plants",
      "c": "Micro-motion analysis using 18 basic hand/body elements ('Therbligs') to cut fatigue and boost safety",
      "d": "Factor-analytic validation of personality inventories for selecting assembly-line supervisors"
    },
    "answer": "c",
    "explanation": "The Gilbreths filmed workers to isolate 18 fundamental motion elements ('Therbligs'—an anagram of Gilbreth) to eliminate wasted effort and physical strain, with Lillian Gilbreth bringing pioneering psychological expertise to ergonomics."
  },
  {
    "id": "io_003",
    "topic": "io_history",
    "unit": "I/O Psychology",
    "part": "B",
    "difficulty": "moderate",
    "qType": "matching",
    "question": "Match each classical organizational theorist (List I) with their landmark conceptual contribution (List II):\nList I: (P) Henri Fayol  (Q) Max Weber  (R) Hugo Münsterberg  (S) Walter Dill Scott\nList II: (1) Psychology and Industrial Efficiency (1913) applying experimental psychology to selection  (2) Ideal Bureaucracy defined by written rules, hierarchy, and merit selection  (3) Early application of psychological persuasion principles to advertising and sales  (4) Five administrative functions (POCCC) and 14 principles including unity of command",
    "options": {
      "a": "P-2, Q-4, R-3, S-1",
      "b": "P-4, Q-1, R-2, S-3",
      "c": "P-3, Q-2, R-1, S-4",
      "d": "P-4, Q-2, R-1, S-3"
    },
    "answer": "d",
    "explanation": "Fayol defined 5 management functions (Planning, Organizing, Commanding, Coordinating, Controlling) and 14 principles; Weber conceptualized ideal Bureaucracy; Münsterberg founded Industrial Psychology (1913); and Walter Dill Scott applied psychology to advertising and personnel."
  },
  {
    "id": "io_004",
    "topic": "io_history",
    "unit": "I/O Psychology",
    "part": "B",
    "difficulty": "moderate",
    "qType": "concept",
    "question": "In Hugo Münsterberg's foundational 1913 work 'Psychology and Industrial Efficiency', which three core applied problems defined early industrial psychology?",
    "options": {
      "a": "Maximizing union collective bargaining, reducing tax overhead, and automating assembly robotics",
      "b": "Replacing supervisory leadership with matrix teams, designing open-office spaces, and flattening pay bands",
      "c": "Finding the best worker, creating the best possible work conditions, and securing the best psychological effects",
      "d": "Diagnosing clinical psychoses, enforcing APA confidentiality, and conducting psychoanalysis on executives"
    },
    "answer": "c",
    "explanation": "Münsterberg divided applied industrial psychology into matching individual abilities to jobs ('the best possible man'), designing optimal work/fatigue conditions ('the best possible work'), and shaping motivational/marketing influences ('the best possible effect')."
  },
  {
    "id": "io_005",
    "topic": "io_history",
    "unit": "I/O Psychology",
    "part": "B",
    "difficulty": "moderate",
    "qType": "vignette",
    "question": "During the Relay Assembly Test Room studies at Western Electric's Hawthorne Works, female assemblers increased output steadily across 13 experimental changes—even when rest breaks and hot lunches were temporarily removed. Elton Mayo and Fritz Roethlisberger attributed this sustained rise primarily to:",
    "options": {
      "a": "Biological circadian entrainment triggered by predictable midday rest bells",
      "b": "Researchers' sympathetic attention, participation, and cohesive small-group morale (Hawthorne Effect)",
      "c": "Superior factory incandescent lighting eliminating visual fatigue during precision wiring",
      "d": "Strict Taylorist piece-rate penalties punishing slow individual assembly output"
    },
    "answer": "b",
    "explanation": "Output climbed regardless of whether breaks were lengthened or shortened because workers felt valued, consulted, and noticed by empathetic observers—launching the Human Relations Movement and defining the Hawthorne Effect."
  },
  {
    "id": "io_006",
    "topic": "io_history",
    "unit": "I/O Psychology",
    "part": "B",
    "difficulty": "hard",
    "qType": "vignette",
    "question": "In contrast to the Relay Assembly Room, workers in the Hawthorne 'Bank Wiring Observation Room' informally agreed on an unofficial daily ceiling of 6,000 connections and used teasing or upper-arm 'binging' punches to discipline peers who worked too fast ('rate-busters') or too slow ('chisellers'). What did this study disprove?",
    "options": {
      "a": "Taylor's assumption that individual piece-rate wages override informal social group norms",
      "b": "Herzberg's claim that monetary compensation acts primarily as a hygiene factor",
      "c": "McClelland's premise that social affiliation needs influence workplace behavior",
      "d": "Lewin's hypothesis that cohesive work groups enforce shared behavioral standards"
    },
    "answer": "a",
    "explanation": "In the Bank Wiring Observation Room, workers deliberately restricted output below management's incentive ceiling to protect group solidarity and avoid rate cuts—proving informal social pressure can override purely economic self-interest."
  },
  {
    "id": "io_007",
    "topic": "io_history",
    "unit": "I/O Psychology",
    "part": "B",
    "difficulty": "hard",
    "qType": "multi_statement",
    "question": "Consider the wartime roots of mass psychometric testing in I/O Psychology:\nI. During World War I, Robert Yerkes's team created Army Alpha (verbal) and Army Beta (non-verbal/pictorial) for military classification.\nII. Army Beta allowed testing of illiterate and non-English-speaking recruits without verbal reading bias.\nIII. During World War II, the Army General Classification Test (AGCT) classified millions of military recruits into specialized training tracks.\nIV. World War I Army Alpha was administered strictly through one-on-one unstructured clinical interviews.\nWhich statements are CORRECT?",
    "options": {
      "a": "II, III, and IV only",
      "b": "I, II, and IV only",
      "c": "I, II, and III only",
      "d": "I, III, and IV only"
    },
    "answer": "c",
    "explanation": "Yerkes's WWI Army Alpha (literate) and Army Beta (non-verbal) launched large-scale group testing, and WWII's AGCT expanded occupational classification (I–III). Army Alpha was a standardized GROUP written test, not individual unstructured interviews."
  },
  {
    "id": "io_008",
    "topic": "io_history",
    "unit": "I/O Psychology",
    "part": "B",
    "difficulty": "hard",
    "qType": "concept",
    "question": "In Katz and Kahn's Open Systems Theory of organizations, what does the principle of 'equifinality' signify?",
    "options": {
      "a": "All departments within an enterprise must adopt identical rigid procedures to preserve internal equilibrium",
      "b": "Organizational inputs and financial outputs always balance to zero across annual accounting cycles",
      "c": "Every bureaucratic corporation inevitably decays into uniform rigidity unless external tariffs protect profits",
      "d": "An organization can reach the same successful final output state from different initial conditions and via diverse paths"
    },
    "answer": "d",
    "explanation": "Open Systems Theory borrows equifinality from systems biology: unlike closed mechanical systems with one fixed path, open organizations can achieve equivalent effectiveness through varied strategic routes and structural adaptations."
  },
  {
    "id": "io_009",
    "topic": "io_history",
    "unit": "I/O Psychology",
    "part": "B",
    "difficulty": "moderate",
    "qType": "vignette",
    "question": "After three nuclear plant operators misread identical unlabeled toggle switches during an emergency, an I/O specialist redesigns the control console using distinct shape-coded handles, color-blind-safe LED warnings, and spatial grouping aligned with human visual attention limits. Which sub-discipline of I/O psychology leads this work?",
    "options": {
      "a": "Labor Relations Arbitration",
      "b": "Personnel Selection Psychometrics",
      "c": "Human Factors Psychology (Ergonomics)",
      "d": "Organizational Change Development"
    },
    "answer": "c",
    "explanation": "Human Factors (Engineering/Ergonomics) Psychology designs tools, software interfaces, cockpit/control consoles, and physical work environments to match human cognitive, perceptual, and biomechanical capabilities rather than forcing workers to adapt to error-prone hardware."
  },
  {
    "id": "io_010",
    "topic": "io_history",
    "unit": "I/O Psychology",
    "part": "B",
    "difficulty": "moderate",
    "qType": "matching",
    "question": "Match each organizational era/theorist (List I) with its defining view of organizational design (List II):\nList I: (P) Joan Woodward Contingency Theory  (Q) Elton Mayo Human Relations  (R) Max Weber Bureaucracy  (S) F.W. Taylor Scientific Management\nList II: (1) Optimal structure depends on production technology (unit, mass, continuous)  (2) Informal social sentiment and supervisory recognition drive output  (3) Rule-bound hierarchy and impersonal merit appointments curb favoritism  (4) Standardized task timing and piece-rate incentives optimize manual labor",
    "options": {
      "a": "P-2, Q-1, R-4, S-3",
      "b": "P-1, Q-2, R-3, S-4",
      "c": "P-4, Q-2, R-3, S-1",
      "d": "P-1, Q-3, R-2, S-4"
    },
    "answer": "b",
    "explanation": "Woodward showed optimal structure varies contingently by production technology; Mayo championed social-relational dynamics; Weber formalized rational-legal bureaucracy; and Taylor engineered standardized piece-rate tasks."
  },
  {
    "id": "io_011",
    "topic": "work_motivation",
    "unit": "I/O Psychology",
    "part": "B",
    "difficulty": "hard",
    "qType": "vignette",
    "question": "A talented UX designer feels her Growth needs for creative autonomy and mastery are blocked by rigid managerial bureaucracy; instead of staying fixed at the Growth level, she suddenly begins obsessing over office friendships, status perks, and an aggressive 20% salary raise. Clayton Alderfer's ERG Theory explains this downward shift via:",
    "options": {
      "a": "Hygiene–motivator enrichment",
      "b": "The satisfaction–progression cycle",
      "c": "Equity overpayment guilt",
      "d": "The frustration–regression principle"
    },
    "answer": "d",
    "explanation": "Unlike Maslow's strict bottom-up progression, Alderfer's ERG Theory allows simultaneous active needs AND adds Frustration–Regression: when a higher-order need (Growth) is chronically blocked, workers regress to intensify pursuit of lower-order Relatedness or Existence rewards."
  },
  {
    "id": "io_012",
    "topic": "work_motivation",
    "unit": "I/O Psychology",
    "part": "B",
    "difficulty": "moderate",
    "qType": "vignette",
    "question": "After sales staff complain about cramped cubicles and below-market base pay, management renovates the office and raises fixed base salaries by 18%. Complaints stop immediately, yet voluntary initiative and extra-mile effort remain flat six months later. According to Frederick Herzberg's Two-Factor Theory, why did intrinsic motivation stay unchanged?",
    "options": {
      "a": "Renovating cubicles lowers perceived autonomy and task significance under the Job Characteristics Model",
      "b": "High hygiene factors automatically trigger Alderfer's frustration-regression toward existential pay demands",
      "c": "Employees only respond positively when variable-ratio schedules accompany physical ergonomics",
      "d": "Salary and physical working conditions act as hygiene factors that eliminate dissatisfaction without generating satisfaction"
    },
    "answer": "d",
    "explanation": "Herzberg posited two separate continua: Hygiene factors (pay, supervision, policies, physical conditions) move employees from 'dissatisfied' to 'not dissatisfied,' whereas intrinsic Motivators (achievement, recognition, meaningful work, responsibility) are required to create true satisfaction and motivation."
  },
  {
    "id": "io_013",
    "topic": "work_motivation",
    "unit": "I/O Psychology",
    "part": "B",
    "difficulty": "hard",
    "qType": "vignette",
    "question": "To engage a senior product lead scoring exceptionally high on David McClelland's Need for Achievement (nAch), which assignment structure will motivate her MOST effectively?",
    "options": {
      "a": "An impossible moonshot project with 5% odds where failure cannot be blamed on individual skill",
      "b": "A moderately challenging project (~50% success probability) with personal responsibility and rapid objective feedback",
      "c": "A politically visible executive liaison role focused purely on interpersonal harmony without performance metrics",
      "d": "A routine zero-risk administrative project guaranteeing 99% success through group consensus"
    },
    "answer": "b",
    "explanation": "High-nAch individuals avoid trivial easy wins (zero achievement pride) and extreme long-shot gambles (no control over outcome), thriving on moderate ~50/50 calculated challenges with direct personal accountability and clear timely feedback."
  },
  {
    "id": "io_014",
    "topic": "work_motivation",
    "unit": "I/O Psychology",
    "part": "B",
    "difficulty": "moderate",
    "qType": "vignette",
    "question": "Convinced that remote staff naturally shirk whenever unsupervised, a director deploys constant screen-capture surveillance and rigid hourly checklists; sensing this distrust, employees disengage, do only the bare minimum monitored, and conceal errors—reinforcing the director's cynicism. Douglas McGregor identifies this dynamic as:",
    "options": {
      "a": "Theory X management creating a self-fulfilling prophecy of worker apathy",
      "b": "Servant leadership prioritizing follower psychological safety",
      "c": "Theory Y empowerment promoting self-directed participative ownership",
      "d": "Contingent transactional reward motivating high instrumentality"
    },
    "answer": "a",
    "explanation": "McGregor's Theory X assumes workers are inherently lazy and require coercive control, which in practice alienates employees and induces the exact passive resistance and rule-gaming the manager feared (a self-fulfilling prophecy)."
  },
  {
    "id": "io_015",
    "topic": "work_motivation",
    "unit": "I/O Psychology",
    "part": "B",
    "difficulty": "hard",
    "qType": "vignette",
    "question": "Fresh graduates enter an assembly plant as mature adults seeking autonomy, long-term career perspective, and varied problem-solving—only to be forced into rigid single-task repetition, passive rule-obedience, and zero decision voice. Chris Argyris (OpenStax OB) predicted chronic frustration and absenteeism here through his:",
    "options": {
      "a": "Leader-Member Exchange differentiation between high-trust and formal contract dyads",
      "b": "Social Information Processing model of peer attitude norms and feedback cues",
      "c": "Two-Factor Theory separating workplace pay hygiene from intrinsic job enrichment",
      "d": "Basic Incongruity Thesis between adult maturation and rigid mechanistic organizations"
    },
    "answer": "d",
    "explanation": "Chris Argyris's Basic Incongruity Thesis argues that healthy adults mature along 7 dimensions (active, independent, diverse behaviors, deep interests, long time horizon, superordinate, self-aware), clashing structurally with rigid bureaucratic jobs that keep workers passive and dependent."
  },
  {
    "id": "io_016",
    "topic": "work_motivation",
    "unit": "I/O Psychology",
    "part": "B",
    "difficulty": "hard",
    "qType": "calculation",
    "question": "Under Victor Vroom's Expectancy Theory (M = E × I × V), a consultant initially rates Expectancy (E = 0.80), Instrumentality (I = 0.50), and Valence of a ₹2 lakh bonus (V = 10). When new management cancels performance-linked payouts—assigning bonuses arbitrarily by seniority so Instrumentality drops to 0.00—what happens to her numerical Motivation score?",
    "options": {
      "a": "Drops from 11.3 to 10.8",
      "b": "Drops from 4.0 to 0.0",
      "c": "Remains unchanged at 8.0",
      "d": "Drops from 4.0 to 2.0"
    },
    "answer": "b",
    "explanation": "Because Vroom's VIE equation is multiplicative (M = E × I × V), initial Motivation = 0.80 × 0.50 × 10 = 4.0; once Instrumentality (P → O) falls to 0.00, Motivation collapses completely to 0.80 × 0.00 × 10 = 0.0 (avoid adding components)."
  },
  {
    "id": "io_017",
    "topic": "work_motivation",
    "unit": "I/O Psychology",
    "part": "B",
    "difficulty": "moderate",
    "qType": "vignette",
    "question": "Salesperson A doubts she possesses the technical fluency to hit an aggressive Q4 quota even if she works 60 hours/week ('Even if I try hard, I can't hit target'). Salesperson B is confident she can easily hit quota, yet believes management will invent excuses to deny her promised commission ('Hitting target won't get me paid'). Salesperson A and B suffer deficits respectively in:",
    "options": {
      "a": "Expectancy (E → P) and Instrumentality (P → O)",
      "b": "Valence (V) and Expectancy (E → P)",
      "c": "Instrumentality (P → O) and Valence (V)",
      "d": "Distributive Justice and Procedural Justice"
    },
    "answer": "a",
    "explanation": "Salesperson A doubts that Effort yields Performance (low Expectancy, solved by training/coaching), whereas Salesperson B doubts that Performance reliably produces the promised Outcome/reward (low Instrumentality, solved by transparent pay-for-performance contingencies)."
  },
  {
    "id": "io_018",
    "topic": "work_motivation",
    "unit": "I/O Psychology",
    "part": "B",
    "difficulty": "moderate",
    "qType": "vignette",
    "question": "Discovering that a newly hired peer with identical credentials and lighter workload earns 25% more salary, an engineer stops mentoring newcomers, stretches lunch breaks, and contemplates resigning. Meanwhile, another employee accidentally paid slightly MORE than her peers responds by double-checking code thoroughly to raise output quality. J. Stacy Adams attributes these two reactions to:",
    "options": {
      "a": "Overpayment inequity (effort reduction) and underpayment inequity (guilt escalation)",
      "b": "Underpayment inequity (anger/input cut) and overpayment inequity (guilt/input rise)",
      "c": "Frustration-regression shift (apathy) and positive goal commitment (output boost)",
      "d": "Interactional injustice (peer withdrawal) and procedural unfairness (quality policing)"
    },
    "answer": "b",
    "explanation": "Adams' Equity Theory predicts perceived under-reward triggers anger and equity restoration by cutting inputs (effort) or leaving, whereas perceived over-reward can trigger guilt and motivate higher quality inputs or cognitive rationalization."
  },
  {
    "id": "io_019",
    "topic": "work_motivation",
    "unit": "I/O Psychology",
    "part": "B",
    "difficulty": "moderate",
    "qType": "vignette",
    "question": "During a restructuring bonus freeze, Analyst 1 complains the final ₹0 payout is unfair relative to record firm profits; Analyst 2 complains the bonus formula changed mid-year behind closed doors without employee voice; Analyst 3 complains his VP announced the freeze condescendingly via a harsh 2-line group text. These three complaints reflect deficits in:",
    "options": {
      "a": "Procedural, Distributive, and Interactional Justice respectively",
      "b": "External Equity, Internal Equity, and Compa-Ratio Equity",
      "c": "Distributive, Procedural, and Interactional Justice respectively",
      "d": "Interactional, Procedural, and Distributive Justice respectively"
    },
    "answer": "c",
    "explanation": "Distributive Justice assesses perceived fairness of the final allocation outcome (₹0 payout); Procedural Justice evaluates consistency, transparency, and voice in decision rules; Interactional Justice (interpersonal + informational) evaluates respectful, candid communication."
  },
  {
    "id": "io_020",
    "topic": "work_motivation",
    "unit": "I/O Psychology",
    "part": "B",
    "difficulty": "hard",
    "qType": "assertion_reason",
    "question": "Assertion (A): Even when employees receive an unfavorable outcome such as a rejected promotion or pay freeze, high procedural and interactional justice substantially lowers retaliation and turnover intentions.\nReason (R): Fair, transparent decision rules and respectful interpersonal explanations buffer unfavorable distributive outcomes by signaling organizational respect and predictability.\nChoose the correct option:",
    "options": {
      "a": "Both A and R are true, and R correctly explains A",
      "b": "Both A and R are true, but R fails to explain A",
      "c": "A is true as stated, whereas R is factually false",
      "d": "A is factually false, whereas R is true as stated"
    },
    "answer": "a",
    "explanation": "Both A and R are true, and R explains the well-replicated Distributive × Procedural Justice interaction (Brockner & Wiesenfeld): procedural fairness and respectful explanations cushion anger and litigation/CWB when outcomes are unfavorable."
  },
  {
    "id": "io_021",
    "topic": "work_motivation",
    "unit": "I/O Psychology",
    "part": "B",
    "difficulty": "moderate",
    "qType": "vignette",
    "question": "Team 1 is told simply to 'try your very best to improve coding quality this quarter,' while Team 2 commits to 'cutting production bug density by 18% within 10 weeks,' backed by weekly automated dashboard feedback. Under Locke and Latham's Goal-Setting Theory, Team 2 outperforms Team 1 because:",
    "options": {
      "a": "Tight supervisory micromanagement overrides internal goal commitment regardless of team expertise or quantitative feedback frequency",
      "b": "Guaranteed monthly cash bonuses are strictly required before any challenging numeric target alters employee persistence or strategy",
      "c": "Vague 'do your best' prompts eliminate evaluation anxiety while challenging quantitative goals induce debilitating Yerkes-Dodson panic",
      "d": "Specific, challenging (difficult yet accepted) goals paired with diagnostic feedback sharpen attention and effort far above 'do your best'"
    },
    "answer": "d",
    "explanation": "Locke & Latham demonstrated across hundreds of studies that specific, challenging (difficult yet achievable) goals—when combined with goal commitment and diagnostic feedback—reliably outperform vague 'do your best' exhortations by directing effort, intensity, persistence, and strategy."
  },
  {
    "id": "io_022",
    "topic": "work_motivation",
    "unit": "I/O Psychology",
    "part": "B",
    "difficulty": "moderate",
    "qType": "matching",
    "question": "In Hackman and Oldham's Job Characteristics Model (JCM), match each core job dimension (List I) with the critical psychological state it primarily fosters (List II):\nList I: (P) Skill Variety, Task Identity, and Task Significance  (Q) Autonomy  (R) Feedback from the Job  (S) Task Identity specifically\nList II: (1) Experienced responsibility for work outcomes  (2) Knowledge of actual results of work activities  (3) Experienced meaningfulness of the work  (4) Completing a whole, identifiable piece of work from start to finish",
    "options": {
      "a": "P-4, Q-1, R-2, S-3",
      "b": "P-3, Q-1, R-2, S-4",
      "c": "P-1, Q-3, R-4, S-2",
      "d": "P-3, Q-2, R-1, S-4"
    },
    "answer": "b",
    "explanation": "In JCM, Skill Variety + Task Identity (doing a whole identifiable piece of work) + Task Significance jointly foster Experienced Meaningfulness; Autonomy drives Experienced Responsibility for outcomes; and Feedback drives Knowledge of Results."
  },
  {
    "id": "io_023",
    "topic": "work_motivation",
    "unit": "I/O Psychology",
    "part": "B",
    "difficulty": "hard",
    "qType": "calculation",
    "question": "A technician's job is rated on a 1–7 scale across Hackman and Oldham's JCM: Skill Variety = 7, Task Identity = 5, Task Significance = 6, Autonomy = 2, and Feedback = 5. Using the Motivating Potential Score formula MPS = [(SV + TI + TS) / 3] × Autonomy × Feedback, what is the job's MPS (and what happens if Autonomy drops to 0)?",
    "options": {
      "a": "MPS = 60; remains 11 if Autonomy = 0",
      "b": "MPS = 180; drops to 60 if Autonomy = 0",
      "c": "MPS = 25; drops to 11 if Autonomy = 0",
      "d": "MPS = 60; collapses to 0 if Autonomy = 0"
    },
    "answer": "d",
    "explanation": "MPS = [(7 + 5 + 6) / 3] × 2 × 5 = 6 × 10 = 60. Because Autonomy and Feedback enter multiplicatively outside the averaged triad, zero Autonomy (or zero Feedback) collapses the entire job's MPS directly to 0."
  },
  {
    "id": "io_024",
    "topic": "work_motivation",
    "unit": "I/O Psychology",
    "part": "B",
    "difficulty": "hard",
    "qType": "concept",
    "question": "In the Job Characteristics Model, which individual-difference moderator determines whether enriching a job with high autonomy and variety yields strong internal motivation versus anxiety and frustration?",
    "options": {
      "a": "Growth Need Strength (GNS), along with job-relevant knowledge/skill and context satisfaction",
      "b": "Fixed-interval salary structure indexed strictly above market median",
      "c": "External locus of control paired with high continuance financial commitment",
      "d": "Exclusively tenure seniority above ten continuous years in the same department"
    },
    "answer": "a",
    "explanation": "Hackman & Oldham specified three moderators of JCM links: Growth Need Strength (desire for personal learning and challenge), job-relevant knowledge/skills, and baseline satisfaction with context hygiene factors (pay, supervision, coworkers)."
  },
  {
    "id": "io_025",
    "topic": "job_attitudes",
    "unit": "I/O Psychology",
    "part": "B",
    "difficulty": "moderate",
    "qType": "concept",
    "question": "Which five distinct facets are systematically assessed by the Job Descriptive Index (JDI), developed by Smith, Kendall, and Hulin?",
    "options": {
      "a": "Work itself, Pay, Promotion opportunities, Supervision, and Coworkers",
      "b": "Affective, Continuance, Normative, Transactional, and Relational commitment",
      "c": "Autonomy, Skill Variety, Task Identity, Task Significance, and Feedback",
      "d": "Altruism, Conscientiousness, Courtesy, Sportsmanship, and Civic Virtue"
    },
    "answer": "a",
    "explanation": "The JDI evaluates facet satisfaction across 5 core workplace dimensions—Work itself, Pay, Promotions, Supervision, and Coworkers—unlike JCM dimensions, Meyer-Allen commitment, or Organ's OCBs."
  },
  {
    "id": "io_026",
    "topic": "job_attitudes",
    "unit": "I/O Psychology",
    "part": "B",
    "difficulty": "hard",
    "qType": "assertion_reason",
    "question": "Assertion (A): Modern meta-analytic reviews (e.g., Judge et al.) find a positive moderate correlation (r ≈ 0.30) between overall job satisfaction and individual job performance.\nReason (R): Meyer and Allen's model defines Continuance Commitment as staying primarily due to perceived economic switching costs rather than emotional attachment.\nChoose the correct option:",
    "options": {
      "a": "Both A and R are true, and R correctly explains A",
      "b": "Both A and R are true, but R fails to explain A",
      "c": "A is true as stated, whereas R is factually false",
      "d": "A is factually false, whereas R is true as stated"
    },
    "answer": "b",
    "explanation": "Both statements are factually accurate, yet R fails to explain A: Continuance Commitment describes why employees remain due to sunk costs rather than explaining the corrected r ≈ 0.30 satisfaction–performance link (which is moderated by job autonomy)."
  },
  {
    "id": "io_027",
    "topic": "job_attitudes",
    "unit": "I/O Psychology",
    "part": "B",
    "difficulty": "moderate",
    "qType": "vignette",
    "question": "Employee X stays because she genuinely loves her clinic's mission and feels deeply proud to belong; Employee Y stays solely because leaving would forfeit unvested pension credits and specialized proprietary skills; Employee Z stays out of moral gratitude because the company fully funded her costly MBA degree. Under Meyer and Allen's model, X, Y, and Z reflect respectively:",
    "options": {
      "a": "Affective, Normative, and Transactional commitment",
      "b": "Continuance, Normative, and Affective commitment",
      "c": "Normative, Affective, and Continuance commitment",
      "d": "Affective, Continuance, and Normative commitment"
    },
    "answer": "d",
    "explanation": "Meyer & Allen classify commitment into Affective ('want to stay'—emotional identification, X), Continuance ('need to stay'—perceived economic switching costs/sunk benefits, Y), and Normative ('ought to stay'—internalized moral obligation/reciprocity, Z)."
  },
  {
    "id": "io_028",
    "topic": "job_attitudes",
    "unit": "I/O Psychology",
    "part": "B",
    "difficulty": "hard",
    "qType": "multi_statement",
    "question": "Consider empirical correlates of Meyer and Allen's Three-Component Organizational Commitment Model:\nI. Affective commitment shows the strongest positive association with job performance, attendance, and OCB.\nII. All three commitment components reliably correlate negatively with voluntary employee turnover.\nIII. Employees driven purely by high Continuance commitment ('trapped by sunk costs') often show lower discretionary OCB and higher passive resentment.\nIV. High Continuance commitment consistently produces higher creative innovation than Affective commitment.\nWhich statements are CORRECT?",
    "options": {
      "a": "I, II, and III only",
      "b": "I, III, and IV only",
      "c": "I, II, and IV only",
      "d": "II, III, and IV only"
    },
    "answer": "a",
    "explanation": "While all three reduce turnover (II), Affective commitment drives discretionary excellence and OCB (I), whereas trapped Continuance commitment produces minimal compliance or resentment rather than extra-role creativity (III, making IV false)."
  },
  {
    "id": "io_029",
    "topic": "job_attitudes",
    "unit": "I/O Psychology",
    "part": "B",
    "difficulty": "hard",
    "qType": "vignette",
    "question": "During recruitment, a consulting partner promises an associate fast-track mentorship and relational job security in return for loyal 70-hour weeks. Two years later, the partner abruptly cancels mentorship and outsources her division; the associate first cognitively registers the broken promise and soon experiences intense moral outrage, betrayal, and cynicism. Denise Rousseau distinguishes these two stages as:",
    "options": {
      "a": "Continuance commitment breach followed by normative loyalty",
      "b": "Psychological contract breach followed by psychological contract violation",
      "c": "Distributive equity restoration followed by OCB sportsmanship",
      "d": "Psychological contract violation followed by transactional compliance"
    },
    "answer": "b",
    "explanation": "Morrison & Robinson (extending Rousseau's Psychological Contract) distinguish Breach (cool cognitive recognition that the organization failed to fulfill perceived reciprocal promises) from Violation (the hot affective state of anger, betrayal, and emotional distress that follows—especially under relational contracts)."
  },
  {
    "id": "io_030",
    "topic": "job_attitudes",
    "unit": "I/O Psychology",
    "part": "B",
    "difficulty": "hard",
    "qType": "vignette",
    "question": "Before booking an extended holiday, an analyst proactively alerts downstream teammates two months early and leaves documented handover scripts so nobody's sprint gets ambushed (Action 1). When a server migration breaks unexpectedly, another teammate cheerfully tolerates temporary slow Wi-Fi without complaining or gossiping (Action 2). In Dennis Organ's OCB framework, Actions 1 and 2 illustrate:",
    "options": {
      "a": "Conscientiousness and Altruism",
      "b": "Courtesy and Sportsmanship",
      "c": "Sportsmanship and Courtesy",
      "d": "Altruism and Civic Virtue"
    },
    "answer": "b",
    "explanation": "Organ defines Courtesy as proactive communication/checking in to PREVENT work problems for coworkers (Action 1), distinct from Altruism (helping someone already facing an issue). Sportsmanship is cheerfully tolerating inevitable workplace hassles without griping (Action 2)."
  },
  {
    "id": "io_031",
    "topic": "job_attitudes",
    "unit": "I/O Psychology",
    "part": "B",
    "difficulty": "moderate",
    "qType": "vignette",
    "question": "Although attendance isn't tracked for voluntary town-hall policy committees, a software developer consistently attends governance briefings, reads internal strategy memos carefully, and offers constructive ideas for company-wide sustainability. Which of Dennis Organ's five OCB dimensions is she demonstrating?",
    "options": {
      "a": "Sportsmanship",
      "b": "Courtesy",
      "c": "Civic virtue",
      "d": "Altruism"
    },
    "answer": "c",
    "explanation": "Civic Virtue reflects responsible, constructive participation in the political and governance life of the organization (attending optional policy meetings, staying informed, speaking up to safeguard organizational interests)."
  },
  {
    "id": "io_032",
    "topic": "job_attitudes",
    "unit": "I/O Psychology",
    "part": "B",
    "difficulty": "moderate",
    "qType": "vignette",
    "question": "After being denied a raise, Employee 1 falsifies expense receipts and intentionally slows production equipment, whereas Employee 2 spreads vicious personal rumors about a peer and verbally humiliates a junior intern. Bennett and Robinson's typology classifies Employee 1 and Employee 2's actions respectively as:",
    "options": {
      "a": "Organizational deviance (CWB-O) and Interpersonal deviance (CWB-I)",
      "b": "Surface acting strain and emotional exhaustion",
      "c": "Civic virtue decline and normative withdrawal",
      "d": "Interpersonal deviance (CWB-I) and Organizational deviance (CWB-O)"
    },
    "answer": "a",
    "explanation": "Counterproductive Work Behavior divides by target: CWB-O harms the organization directly (theft, sabotage, slowdowns, padded expenses), whereas CWB-I targets specific coworkers or subordinates (gossip, verbal abuse, bullying)."
  },
  {
    "id": "io_033",
    "topic": "job_attitudes",
    "unit": "I/O Psychology",
    "part": "B",
    "difficulty": "moderate",
    "qType": "matching",
    "question": "According to Milton Rokeach's Value Survey (OpenStax OB), match each value category/example (List I) with its correct classification (List II):\nList I: (P) Terminal Value  (Q) Instrumental Value  (R) Comfortable life, inner harmony, equality  (S) Honest, ambitious, broad-minded, independent\nList II: (1) Preferable modes of behavior / means to achieve goals  (2) Desirable end-states of existence a person strives for over a lifetime  (3) Examples of Terminal Values  (4) Examples of Instrumental Values",
    "options": {
      "a": "P-2, Q-1, R-3, S-4",
      "b": "P-2, Q-4, R-1, S-3",
      "c": "P-1, Q-2, R-4, S-3",
      "d": "P-3, Q-1, R-2, S-4"
    },
    "answer": "a",
    "explanation": "Rokeach distinguished 18 Terminal Values (ultimate desired end-states like equality, family security, wisdom) from 18 Instrumental Values (preferred modes of conduct or traits like honesty, courage, ambition used to reach those end-states)."
  },
  {
    "id": "io_034",
    "topic": "job_attitudes",
    "unit": "I/O Psychology",
    "part": "B",
    "difficulty": "hard",
    "qType": "vignette",
    "question": "A new hire joins a clinic where objective pay, hours, and physical safety match industry averages, yet she starts viewing the job as 'oppressive and unrewarding' within two weeks solely because cynical veteran coworkers constantly frame every management memo negatively during lunch. Which theory explains how attitudes form from social context cues?",
    "options": {
      "a": "Frederick Herzberg's Dual-Factor Hygiene Satisfaction Model",
      "b": "Hackman and Oldham's Job Characteristics Enrichment Model",
      "c": "Victor Vroom's Multiplicative Expectancy Motivation Theory",
      "d": "Salancik and Pfeffer's Social Information Processing Theory"
    },
    "answer": "d",
    "explanation": "Salancik & Pfeffer's Social Information Processing (SIP) model holds that job attitudes are socially constructed—employees look to coworkers' labels, narratives, and interpretations to decide how to feel about ambiguous task characteristics."
  },
  {
    "id": "io_035",
    "topic": "leadership_models",
    "unit": "I/O Psychology",
    "part": "B",
    "difficulty": "hard",
    "qType": "assertion_reason",
    "question": "Assertion (A): Big Five personality traits such as Extraversion and Conscientiousness predict who emerges as a leader in leaderless groups more strongly than they predict long-term team performance effectiveness.\nReason (R): Meta-analyses demonstrate that leader traits alone determine 90% of unit productivity completely independent of follower readiness or task structure.\nChoose the correct option:",
    "options": {
      "a": "Both A and R are true, and R correctly explains A",
      "b": "Both A and R are true, but R fails to explain A",
      "c": "A is true as stated, whereas R is factually false",
      "d": "A is factually false, whereas R is true as stated"
    },
    "answer": "c",
    "explanation": "A accurately reflects Judge et al.'s finding that visible traits predict leader emergence better than long-term effectiveness; R is false because contextual contingencies, follower readiness, and task design heavily shape actual unit performance."
  },
  {
    "id": "io_036",
    "topic": "leadership_models",
    "unit": "I/O Psychology",
    "part": "B",
    "difficulty": "moderate",
    "qType": "vignette",
    "question": "Manager A obsesses solely over production quotas and tight schedules while treating staff as interchangeable cogs; Manager B avoids conflict, keeps employees pampered and comfortable, yet neglects deadline accountability; Manager C commits simultaneously to high performance goals AND mutual employee trust. On the Blake–Mouton Managerial Grid, A, B, and C map respectively to:",
    "options": {
      "a": "Country Club (1,9), Authority-Compliance (9,1), and Impoverished (1,1)",
      "b": "Team Management (9,9), Country Club (1,9), and Authority-Compliance (9,1)",
      "c": "Impoverished (1,1), Middle-of-the-Road (5,5), and Team Management (9,9)",
      "d": "Authority-Compliance (9,1), Country Club (1,9), and Team Management (9,9)"
    },
    "answer": "d",
    "explanation": "The Blake–Mouton Grid maps Concern for Production (x) × Concern for People (y): (9,1) = Authority-Compliance (high task/low people); (1,9) = Country Club (low task/high people); (9,9) = Team Management (high on both)."
  },
  {
    "id": "io_037",
    "topic": "leadership_models",
    "unit": "I/O Psychology",
    "part": "B",
    "difficulty": "hard",
    "qType": "vignette",
    "question": "A veteran task-oriented plant director (Low LPC score on Fiedler's scale) thrives during crisis turnaround and highly structured routines, yet flounders when assigned to lead a moderately ambiguous cross-functional R&D team with mixed trust and moderate position power. Because Fiedler views LPC style as fixed, what must HR do?",
    "options": {
      "a": "Enroll the director in a two-day workshop to shift her core orientation into a flexible High-LPC style",
      "b": "Re-engineer situational favorableness (task structure/authority) or swap in a High-LPC relationship leader",
      "c": "Instruct the director to adopt Hersey-Blanchard's coaching quadrant flexibly during R&D sprints",
      "d": "Strip away formal managerial position power so self-managed R&D engineers govern without leadership"
    },
    "answer": "b",
    "explanation": "Fiedler's Contingency Model assumes LPC leadership orientation is an enduring trait (cannot be trained easily): Low-LPC task leaders excel at extreme high/low situational control, whereas High-LPC relationship leaders excel in MODERATE control—requiring either changing the leader or engineering the situation."
  },
  {
    "id": "io_038",
    "topic": "leadership_models",
    "unit": "I/O Psychology",
    "part": "B",
    "difficulty": "moderate",
    "qType": "vignette",
    "question": "A clinical supervisor manages two psychologists: Intern A is deeply enthusiastic and eager to help (high willingness) yet lacks technical diagnostic skill (low ability, R2); Senior Clinician B is technically brilliant (high ability) yet suddenly anxious and hesitant about leading a new trauma ward alone (low willingness/confidence, R3). Under Hersey–Blanchard SLT, she should apply:",
    "options": {
      "a": "Telling/Directing (high task, low relationship) uniformly for Intern A and Clinician B without adaptation",
      "b": "Delegating (low task, low relationship) for Clinician B; Supporting/Participating for Intern A directly",
      "c": "Delegating (low task, low relationship) for Intern A; Telling (high task, low relationship) for Clinician B",
      "d": "Selling/Coaching (high task, high relationship) for Intern A; Participating (low task, high relationship) for B"
    },
    "answer": "d",
    "explanation": "Hersey & Blanchard's SLT matches follower readiness: R2 (unable but willing—Intern A) needs high direction + high encouragement (Selling/Coaching); R3 (able but unwilling/insecure—Clinician B) needs low task micromanagement + high emotional backing (Participating/Supporting)."
  },
  {
    "id": "io_039",
    "topic": "leadership_models",
    "unit": "I/O Psychology",
    "part": "B",
    "difficulty": "hard",
    "qType": "vignette",
    "question": "A newly appointed department head takes over a team of seasoned, internal-locus-of-control senior data scientists whose workflows are already crystal-clear and routine; she immediately begins issuing rigid step-by-step instructions and micromanaging daily coding sequences. Under Robert House's Path–Goal Theory, this Directive behavior will likely:",
    "options": {
      "a": "Backfire by lowering satisfaction because experienced staff on clear tasks perceive directive guidance as redundant control",
      "b": "Significantly raise performance because directive leadership maximizes motivation across every follower skill tier",
      "c": "Convert internal locus of control automatically into higher affective commitment through unambiguous structure",
      "d": "Substitute completely for supportive relationship behaviors whenever tasks lack complexity"
    },
    "answer": "a",
    "explanation": "Path–Goal Theory states leaders add value only when clarifying missing paths or removing obstacles: Directive leadership helps ambiguous unstructured roles with inexperienced staff, yet feels patronizing and redundant to autonomous experts on already clear tasks (who thrive under Supportive or Participative styles)."
  },
  {
    "id": "io_040",
    "topic": "leadership_models",
    "unit": "I/O Psychology",
    "part": "B",
    "difficulty": "hard",
    "qType": "concept",
    "question": "According to Kerr and Jermier's 'Substitutes for Leadership' model, how do factors like intense professional expertise, cohesive work teams, and automated real-time software feedback differ from 'Neutralizers'?",
    "options": {
      "a": "Substitutes refer to stable leader personality traits, whereas neutralizers denote high LMX in-group dyadic reciprocity norms",
      "b": "Neutralizers directly elevate intrinsic task motivation, whereas substitutes induce chronic role conflict across autonomous staff",
      "c": "Substitutes replace leader behavior while sustaining high output, whereas neutralizers block leader influence without replacing it",
      "d": "Substitutes represent formal position power bases, whereas neutralizers represent French and Raven's personal referent trust"
    },
    "answer": "c",
    "explanation": "Kerr & Jermier distinguished Substitutes (characteristics of subordinates, tasks, or organization that render formal leadership redundant while sustaining performance) from Neutralizers (e.g., physical distance or zero reward authority that paralyze leader influence without providing alternative guidance)."
  },
  {
    "id": "io_041",
    "topic": "leadership_models",
    "unit": "I/O Psychology",
    "part": "B",
    "difficulty": "hard",
    "qType": "vignette",
    "question": "An engineering director faces a critical architectural trade-off where technical quality is paramount, she lacks sufficient specialized data alone, subordinates share company goals, yet strong commitment from the whole team is essential to implement the final solution. Under the Vroom–Yetton–Jago Normative Decision Model, which decision style is optimal?",
    "options": {
      "a": "Group-consensus style (GII / Facilitate): share problem with team as a group to reach consensus solution",
      "b": "Autocratic style (AI / Decide): make decision solely using incomplete personal knowledge without consulting staff",
      "c": "Autocratic information-gathering (AII): collect narrow facts silently without explaining the problem",
      "d": "Unilateral delegation to a junior external vendor without internal engineering input"
    },
    "answer": "a",
    "explanation": "When decision quality matters, the leader lacks full info, goal congruence is high, and team buy-in is indispensable for execution, Vroom–Yetton–Jago prescribes Group participation (GII / Facilitate) to leverage collective expertise and maximize commitment."
  },
  {
    "id": "io_042",
    "topic": "leadership_models",
    "unit": "I/O Psychology",
    "part": "B",
    "difficulty": "moderate",
    "qType": "vignette",
    "question": "Over time, a regional manager develops high-trust, candid, mentorship-rich exchanges with four favored subordinates—granting them stretch projects and career sponsorship—while interacting with eight others strictly through formal job-description contracts and basic directives. George Graen's LMX Theory warns that if these exchanges appear unfairly closed, the:",
    "options": {
      "a": "Out-group experiences lower morale, higher turnover, and perceptions of organizational injustice",
      "b": "Out-group exhibits higher civic virtue and discretionary sportsmanship than the in-group",
      "c": "Whole unit stabilizes automatically under Blake–Mouton's (9,9) team consensus",
      "d": "In-group experiences severe continuance commitment withdrawal and burnout"
    },
    "answer": "a",
    "explanation": "Leader-Member Exchange (LMX) recognizes that time/resource limits foster differentiated In-group vs. Out-group dyads; while In-group members show high performance and OCB, rigid or biased Out-group exclusion breeds resentment, injustice perceptions, and turnover."
  },
  {
    "id": "io_043",
    "topic": "leadership_models",
    "unit": "I/O Psychology",
    "part": "B",
    "difficulty": "moderate",
    "qType": "matching",
    "question": "Match each of Bernard Bass's Four I's of Transformational Leadership (List I) with its behavioral expression (List II):\nList I: (P) Idealized Influence  (Q) Inspirational Motivation  (R) Intellectual Stimulation  (S) Individualized Consideration\nList II: (1) Challenging legacy assumptions and inviting creative reframing  (2) Acting as an ethical role model earning deep pride and respect  (3) Coaching and tailoring growth assignments to each follower's unique needs  (4) Articulating an optimistic, compelling shared vision of future purpose",
    "options": {
      "a": "P-4, Q-2, R-3, S-1",
      "b": "P-2, Q-1, R-4, S-3",
      "c": "P-2, Q-4, R-1, S-3",
      "d": "P-3, Q-4, R-1, S-2"
    },
    "answer": "c",
    "explanation": "Idealized Influence = ethical charisma/role modeling; Inspirational Motivation = energizing shared vision; Intellectual Stimulation = questioning assumptions/fostering creativity; Individualized Consideration = personalized mentoring and developmental support."
  },
  {
    "id": "io_044",
    "topic": "leadership_models",
    "unit": "I/O Psychology",
    "part": "B",
    "difficulty": "hard",
    "qType": "vignette",
    "question": "Supervisor X actively audits real-time quality logs every afternoon to catch minor deviations and correct workflows BEFORE defects reach clients; Supervisor Y ignores operations completely until a furious client complaint or audit failure forces emergency discipline. Within Bass's Transactional model, Supervisors X and Y practice respectively:",
    "options": {
      "a": "Transformational Intellectual Stimulation and Laissez-Faire Non-Leadership",
      "b": "Management-by-Exception Passive (MBE-P) and Contingent Transactional Reward (CTR)",
      "c": "Management-by-Exception Active (MBE-A) and Management-by-Exception Passive (MBE-P)",
      "d": "Contingent Transactional Reward (CTR) and Ethical Idealized Influence"
    },
    "answer": "c",
    "explanation": "MBE-Active proactively monitors metrics to intercept errors early before failure escalates, whereas MBE-Passive remains uninvolved until standards collapse or serious problems force corrective intervention (approaching Laissez-Faire avoidance)."
  },
  {
    "id": "io_045",
    "topic": "leadership_models",
    "unit": "I/O Psychology",
    "part": "B",
    "difficulty": "moderate",
    "qType": "concept",
    "question": "How does Robert Greenleaf's Servant Leadership fundamentally reorient leader priorities compared to traditional Transformational Leadership?",
    "options": {
      "a": "Servant leadership suspends ethical accountability to pursue aggressive quarterly market-share targets across business divisions",
      "b": "Servant leadership prioritizes follower well-being and growth first, rather than mobilizing followers chiefly for corporate goals",
      "c": "Servant leadership requires leaders to remain anonymous behind automated systems without offering personal mentoring",
      "d": "Servant leadership relies exclusively on legitimate position authority rather than cultivating follower trust or empathy"
    },
    "answer": "b",
    "explanation": "While Transformational leaders inspire followers primarily to transcend self-interest for the organization's mission, Servant Leaders prioritize serving followers' own growth, empowerment, autonomy, and community stewardship as an end in itself."
  },
  {
    "id": "io_046",
    "topic": "leadership_models",
    "unit": "I/O Psychology",
    "part": "B",
    "difficulty": "hard",
    "qType": "vignette",
    "question": "Although objective metrics show a soft-spoken, reflective female engineering lead outperforms her peers on delivery and retention, senior executives overlook her for VP promotion because she fails to match their unconscious mental prototype of an 'assertive, tall, commanding executive.' Implicit Leadership Theories (ILTs) explain this bias as:",
    "options": {
      "a": "Evaluators judging leadership fitness against cognitive stereotypes ('leader prototypes') rather than actual effectiveness data",
      "b": "Leaders shifting from High-LPC relationship focus to Low-LPC task rigidity under moderate situational control",
      "c": "Subordinates displaying social loafing whenever emergent prototypes conflict with team norms",
      "d": "Followers withdrawing continuance commitment whenever transformational leaders rely on intellectual stimulation"
    },
    "answer": "a",
    "explanation": "Implicit Leadership Theories (Lord & Maher) describe followers' and executives' internalized cognitive prototypes of what a 'typical leader' looks and sounds like—biasing promotion and recognition against effective leaders who diverge from traditional prototypes."
  },
  {
    "id": "io_047",
    "topic": "leadership_models",
    "unit": "I/O Psychology",
    "part": "B",
    "difficulty": "moderate",
    "qType": "vignette",
    "question": "When a software team faces a mission-critical server outage, members willingly work overnight at the request of a principal engineer—who holds zero hiring/firing title over them—solely because they deeply respect her unmatched cloud architecture mastery and calm integrity. In French and Raven's taxonomy, this engineer relies on:",
    "options": {
      "a": "Coercive power and Expert power (mixed deterrence)",
      "b": "Expert power and Referent power (personal power bases)",
      "c": "Reward power and Legitimate power (formal power bases)",
      "d": "Legitimate power and Coercive power (position power bases)"
    },
    "answer": "b",
    "explanation": "French & Raven divide power into Formal/Position bases (Legitimate, Reward, Coercive) and Personal bases (Expert—specialized rare competence; Referent—admiration/respect). Personal bases consistently generate true commitment rather than reluctant compliance or resistance."
  },
  {
    "id": "io_048",
    "topic": "leadership_models",
    "unit": "I/O Psychology",
    "part": "B",
    "difficulty": "moderate",
    "qType": "vignette",
    "question": "When Product and Legal clash over launching a new AI diagnostic feature—Product demands rapid release while Legal demands airtight privacy compliance—both leads invest hours together to engineer a privacy-preserving edge-computing module that ships on time AND clears every legal audit. In the Thomas–Kilmann Conflict Model, this approach exemplifies:",
    "options": {
      "a": "Competing (high assertiveness, low cooperativeness — zero-sum forcing)",
      "b": "Accommodating (low assertiveness, high cooperativeness — unilateral yielding)",
      "c": "Collaborating (high assertiveness, high cooperativeness — win/win integration)",
      "d": "Compromising (moderate assertiveness, moderate cooperativeness — splitting differences)"
    },
    "answer": "c",
    "explanation": "Collaborating combines high concern for one's own goals (assertiveness) with high concern for the other party's goals (cooperativeness) to invent an integrative win-win solution satisfying both parties completely, rather than settling for partial mutual concessions (compromising)."
  },
  {
    "id": "io_049",
    "topic": "culture_stress",
    "unit": "I/O Psychology",
    "part": "B",
    "difficulty": "moderate",
    "qType": "vignette",
    "question": "Two weeks after forming a cross-functional task force, polite introductions abruptly give way to tense arguments over who owns final sign-off authority, clashing work habits, and competing sub-goals. Bruce Tuckman's five-stage group model identifies this turbulent period—and the cohesive role-clarifying stage that resolves it—as:",
    "options": {
      "a": "Norming followed by Adjourning",
      "b": "Performing followed by Storming",
      "c": "Storming followed by Norming",
      "d": "Forming followed by Performing"
    },
    "answer": "c",
    "explanation": "Tuckman's model progresses from Forming (polite orientation) → Storming (intragroup power and role conflict) → Norming (shared norms, cohesion, clear roles) → Performing (synergistic execution) → Adjourning (disbanding)."
  },
  {
    "id": "io_050",
    "topic": "culture_stress",
    "unit": "I/O Psychology",
    "part": "B",
    "difficulty": "hard",
    "qType": "vignette",
    "question": "An OB researcher tracks six temporary 8-week student consulting teams. All six teams drift slowly with unfocused exploratory chatter across Weeks 1–4; then, precisely around the end of Week 4 regardless of how little or much work was finished, every team experiences an urgent crisis meeting, drops weak ideas, and accelerates sharply through Week 8. Which model captures this pattern?",
    "options": {
      "a": "Connie Gersick's Punctuated Equilibrium Model",
      "b": "Irving Janis's Groupthink Cascade Model",
      "c": "Kurt Lewin's Unfreeze–Refreeze Force Model",
      "d": "Bruce Tuckman's Linear Five-Stage Model"
    },
    "answer": "a",
    "explanation": "Connie Gersick's Punctuated Equilibrium Model showed temporary project groups with fixed deadlines display inertia throughout Phase 1 until the exact CALENDAR MIDPOINT triggers a sudden revolutionary transition into focused Phase 2 execution."
  },
  {
    "id": "io_051",
    "topic": "culture_stress",
    "unit": "I/O Psychology",
    "part": "B",
    "difficulty": "moderate",
    "qType": "concept",
    "question": "In organizational psychology (Robbins & Judge / OpenStax OB), what separates a true 'Work Team' from a mere 'Work Group'?",
    "options": {
      "a": "Work groups require shared mutual accountability and cross-trained roles, whereas work teams rely solely on isolated individual KPIs",
      "b": "Work teams generate positive synergy through coordinated complementary skills and mutual accountability, whereas work groups share information for individual outputs",
      "c": "Work teams always exhibit social loafing and neutral synergy, whereas work groups generate positive multiplicative performance gains",
      "d": "Work teams exist strictly in temporary informal social settings, whereas work groups operate exclusively on corporate executive boards"
    },
    "answer": "b",
    "explanation": "A Work Group interacts primarily to share information and make decisions aiding each member's individual accountability (neutral/sum synergy). A Work Team coordinates complementary skills toward collective work products with mutual + individual accountability and positive synergy."
  },
  {
    "id": "io_052",
    "topic": "culture_stress",
    "unit": "I/O Psychology",
    "part": "B",
    "difficulty": "moderate",
    "qType": "vignette",
    "question": "Walking into a tech campus, a visitor sees beanbag lounges, casual hoodies, and posters declaring 'Move Fast and Speak Truth'—yet quickly notices employees never contradict executives in meetings because an unspoken taboo says 'dissent equals disloyalty.' In Edgar Schein's 3-level culture model, the hoodies/posters, stated motto, and unspoken taboo correspond respectively to:",
    "options": {
      "a": "Basic Assumptions, Artifacts, and Espoused Values",
      "b": "Organizational Climate, Surface Norms, and Market Culture",
      "c": "Artifacts, Espoused Values, and Basic Underlying Assumptions",
      "d": "Espoused Values, Artifacts, and Organizational Climate"
    },
    "answer": "c",
    "explanation": "Schein's 3 levels move from surface to core: (1) visible Artifacts (dress, office layout), (2) consciously stated Espoused Values (posters, official credos), and (3) deep unconscious taken-for-granted Basic Assumptions (the unspoken rule actually governing behavior)."
  },
  {
    "id": "io_053",
    "topic": "culture_stress",
    "unit": "I/O Psychology",
    "part": "B",
    "difficulty": "hard",
    "qType": "vignette",
    "question": "In Cameron and Quinn's Competing Values Framework (OpenStax OB), Company X emphasizes rapid disruptive experimentation, risk-taking, and visionary entrepreneurship (e.g., testing cloud drones), while Company Y emphasizes precision cost-control, strict standardized SOPs, and error elimination internally. Companies X and Y represent respectively:",
    "options": {
      "a": "Clan Culture and Market Culture",
      "b": "Adhocracy Culture and Hierarchy Culture",
      "c": "Hierarchy Culture and Clan Culture",
      "d": "Market Culture and Adhocracy Culture"
    },
    "answer": "b",
    "explanation": "The Competing Values Framework crosses Flexibility vs. Stability with Internal vs. External focus: Adhocracy (External + Flexible = innovation/risk-taking), Hierarchy (Internal + Control = efficiency/SOPs), Clan (Internal + Flexible = mentoring/family), and Market (External + Control = aggressive results/competition)."
  },
  {
    "id": "io_054",
    "topic": "culture_stress",
    "unit": "I/O Psychology",
    "part": "B",
    "difficulty": "hard",
    "qType": "assertion_reason",
    "question": "Assertion (A): Deep Organizational Culture shifts almost overnight after minor HR policy tweaks, whereas surface Organizational Climate takes decades of socialization to alter.\nReason (R): Organizational Climate reflects shared surface perceptions of current practices and reward norms, whereas Culture embeds enduring unconscious assumptions formed over years.\nChoose the correct option:",
    "options": {
      "a": "Both A and R are true, and R correctly explains A",
      "b": "Both A and R are true, but R fails to explain A",
      "c": "A is true as stated, whereas R is factually false",
      "d": "A is factually false, whereas R is true as stated"
    },
    "answer": "d",
    "explanation": "A reverses reality and is factually false: Climate reflects observable, malleable shared perceptions (R, true), so Climate shifts much more rapidly than deep, long-sedimented Organizational Culture."
  },
  {
    "id": "io_055",
    "topic": "culture_stress",
    "unit": "I/O Psychology",
    "part": "B",
    "difficulty": "hard",
    "qType": "vignette",
    "question": "A healthcare network tries forcing physicians to adopt a new electronic charting portal strictly through compliance threats and bonuses ('pushing driving forces'), triggering fierce union pushback; an OD advisor instead fixes software lag, adds scribes, and cuts duplicate logins ('weakening restraining forces'). Under Kurt Lewin's Force-Field Analysis, why does the second strategy work better?",
    "options": {
      "a": "Increasing driving forces automatically refreezes behaviors before unfreezing occurs",
      "b": "Eliminating restraining forces removes the need for training or system feedback completely",
      "c": "Reducing restraining forces lowers resistance without provoking counter-pressure and defensiveness",
      "d": "Force-Field Analysis forbids strengthening any motivating incentives during change"
    },
    "answer": "c",
    "explanation": "Lewin's Force-Field Analysis shows equilibrium holds between Driving and Restraining forces: escalating driving pressure alone often triggers equal-and-opposite defensive resistance, whereas diagnosing and removing restraining barriers lowers friction smoothly during Unfreezing and Change."
  },
  {
    "id": "io_056",
    "topic": "culture_stress",
    "unit": "I/O Psychology",
    "part": "B",
    "difficulty": "moderate",
    "qType": "multi_statement",
    "question": "Evaluate the core principles of John Kotter's 8-Step Model for Leading Organizational Change:\nI. Establishing a genuine sense of urgency is the critical first step before forming a powerful guiding coalition.\nII. Communicating the change vision consistently across channels builds shared buy-in and empowers broad-based action.\nIII. Generating visible short-term wins sustains momentum and disarms skeptics before full transformation finishes.\nIV. Leaders should skip short-term wins and wait five years to institutionalize new practices in organizational culture.\nWhich statements are CORRECT?",
    "options": {
      "a": "I, II, and IV only",
      "b": "I, II, and III only",
      "c": "II, III, and IV only",
      "d": "I, III, and IV only"
    },
    "answer": "b",
    "explanation": "Kotter's 8 steps run sequentially: (1) Urgency, (2) Guiding Coalition, (3) Vision/Strategy, (4) Communicate Vision, (5) Empower Action, (6) Short-Term Wins, (7) Consolidate Gains, and (8) Anchor in Culture—explicitly emphasizing early short-term wins to sustain coalition morale."
  },
  {
    "id": "io_057",
    "topic": "culture_stress",
    "unit": "I/O Psychology",
    "part": "B",
    "difficulty": "hard",
    "qType": "matching",
    "question": "Match each Organizational Development (OD) intervention (List I) with its signature behavioral methodology (List II):\nList I: (P) Appreciative Inquiry (AI)  (Q) Process Consultation (Schein)  (R) Sensitivity Training (T-Groups)  (S) Survey Feedback\nList II: (1) Unstructured small-group dialogue surfacing interpersonal impact and emotional awareness  (2) Collecting org-wide questionnaire data and feeding unit results back for joint problem-solving  (3) Positive 4-D cycle (Discovery, Dream, Design, Destiny) amplifying existing peak strengths  (4) Helping client managers diagnose communication/group dynamics themselves rather than imposing fixes",
    "options": {
      "a": "P-4, Q-3, R-2, S-1",
      "b": "P-3, Q-1, R-4, S-2",
      "c": "P-2, Q-4, R-1, S-3",
      "d": "P-3, Q-4, R-1, S-2"
    },
    "answer": "d",
    "explanation": "Appreciative Inquiry (Cooperrider) uses the strength-based 4-D cycle; Schein's Process Consultation builds client capacity to observe/fix human processes; T-Groups foster candid interpersonal feedback; Survey Feedback engages units around empirical survey results."
  },
  {
    "id": "io_058",
    "topic": "culture_stress",
    "unit": "I/O Psychology",
    "part": "B",
    "difficulty": "hard",
    "qType": "vignette",
    "question": "In Robert Karasek's Job Demand–Control (JDC) Model, Paramedic Team 1 handles high emergency call loads with strict scripted rules and zero scheduling discretion, whereas ER Physician Team 2 handles equally intense trauma loads while exercising high clinical autonomy and decision latitude. JDC classifies Teams 1 and 2 respectively as:",
    "options": {
      "a": "High-strain job (highest burnout risk) and Active job (high learning/engagement)",
      "b": "Active job (high engagement) and High-strain job (highest cardiovascular risk)",
      "c": "Low-strain job (relaxed pacing) and Effort–Reward Imbalance job (precarious)",
      "d": "Passive job (low demands/control) and Low-strain job (low-demand autonomy)"
    },
    "answer": "a",
    "explanation": "Karasek's 2×2 JDC grid predicts severe health strain in High-Strain jobs (High Demands + Low Control—Team 1), whereas pairing High Demands with High Decision Control creates an Active job fostering skill mastery and resilience (Team 2)."
  },
  {
    "id": "io_059",
    "topic": "culture_stress",
    "unit": "I/O Psychology",
    "part": "B",
    "difficulty": "moderate",
    "qType": "vignette",
    "question": "An overcommitted junior resident physician works 80-hour weeks sacrificing family and sleep, yet receives minimal salary, repeated temporary contract extensions with zero career security, and harsh public criticism without esteem recognition. Which occupational stress framework explains how failed reciprocity between high expended effort and low economic/esteem/security rewards damages health?",
    "options": {
      "a": "Edgar Schein's Artifacts–Values Culture Model",
      "b": "Frederick Herzberg's Motivator-Hygiene Model",
      "c": "Johannes Siegrist's Effort–Reward Imbalance (ERI) Model",
      "d": "Hackman and Oldham's Job Characteristics Model"
    },
    "answer": "c",
    "explanation": "Siegrist's Effort–Reward Imbalance (ERI) Model posits that chronic psychological and cardiovascular strain results when high work effort (amplified by intrinsic 'overcommitment') fails to receive reciprocal rewards across pay, esteem/respect, and job security/promotion prospects."
  },
  {
    "id": "io_060",
    "topic": "culture_stress",
    "unit": "I/O Psychology",
    "part": "B",
    "difficulty": "moderate",
    "qType": "vignette",
    "question": "Flight Attendant A plasters on a bright fake smile toward rude passengers while seething internally with anger, quickly developing severe Emotional Exhaustion and Cynicism on Maslach's Burnout Inventory. Attendant B consciously reminds herself that an aggressive flyer may be terrified of flying, genuinely summoning compassion. Arlie Hochschild labels A and B's emotional labor strategies respectively:",
    "options": {
      "a": "Primary harm appraisal and secondary avoidance",
      "b": "Emotional dissonance and depersonalization",
      "c": "Deep acting and surface acting",
      "d": "Surface acting and deep acting"
    },
    "answer": "d",
    "explanation": "Hochschild's Emotional Labor framework contrasts Surface Acting (faking outward facial/vocal display rules while feeling inner conflict/emotional dissonance—strongly driving Maslach burnout) with Deep Acting (cognitive reappraisal to genuinely align internal emotion with expected compassion)."
  }
];
