// data_concepts.js — Comprehensive Syllabus Database for CHRIST M.Sc. Psychology (HRDM)
// Grounded in NCERT Class 11 & 12, OpenStax Psychology 2e & OB, APA Ethics Code (2017), and Study Guides
// Total: 40 Topics across 7 Exam Blueprint Units (Part A: 30 Topics, Part B: 10 Topics)

window.SEED_CONCEPTS = {
  // ==========================================
  // PART A: BASIC PSYCHOLOGY (30 Marks)
  // ==========================================
  "history_schools": {
    "unit": "Basic Psychology",
    "part": "A",
    "title": "History & Schools of Psychology",
    "marks": 30,
    "concepts": [
      {
        "id": "c_struct_func",
        "title": "Structuralism vs. Functionalism",
        "summary": "Structuralism (Wilhelm Wundt 1879 Leipzig lab; Edward Titchener) analyzed conscious experience into elementary sensations, feelings, and images via trained introspection. Functionalism (William James, John Dewey) drew on Darwinian evolution to study the adaptive purpose of consciousness and behavior in real environments.",
        "key_terms": ["Wilhelm Wundt (1879 Leipzig)", "Edward Titchener", "Introspection", "William James (1890)", "Functionalism"],
        "trap": "Wundt founded the first experimental laboratory (1879), whereas Titchener formally named and exported Structuralism to America.",
        "icon": "🏛️"
      },
      {
        "id": "c_gestalt",
        "title": "Gestalt Psychology & Insight Learning",
        "summary": "Founded by Max Wertheimer, Kurt Koffka, and Wolfgang Köhler. Holds that 'the whole is different from the sum of its parts.' Key demonstrations include Wertheimer's Phi phenomenon (apparent motion), perceptual organization (Prägnanz), and Köhler's insight learning in chimpanzees (Sultan) on Tenerife.",
        "key_terms": ["Phi Phenomenon", "Prägnanz (Good Form)", "Insight Learning", "Wolfgang Köhler", "Max Wertheimer"],
        "trap": "Insight learning involves sudden cognitive restructuring of the problem field, NOT gradual trial-and-error conditioning (Thorndike).",
        "icon": "🧩"
      },
      {
        "id": "c_behavior_cognition",
        "title": "Behaviorism, Humanism & Cognitive Revolution",
        "summary": "Behaviorism (Watson's 1913 manifesto; Skinner's radical behaviorism) limited psychology to observable S–R contingencies. Humanism (Rogers, Maslow) emerged as the 'Third Force' emphasizing free will and growth. The 1950s–60s Cognitive Revolution (George Miller 7±2, Ulric Neisser, Noam Chomsky) restored internal mental processes via information-processing models.",
        "key_terms": ["John B. Watson (1913)", "B.F. Skinner", "Third Force (Humanism)", "Ulric Neisser", "George Miller (7±2)"],
        "trap": "Watson launched classical behaviorism (1913), whereas Skinner pioneered radical behaviorism and operant conditioning; Neisser authored the landmark 1967 Cognitive Psychology text.",
        "icon": "🔄"
      }
    ]
  },

  "indian_psychology": {
    "unit": "Basic Psychology",
    "part": "A",
    "title": "Indian Psychology & Cultural Foundations",
    "marks": 30,
    "concepts": [
      {
        "id": "c_india_history_sinha",
        "title": "Modern Psychology in India & Durganand Sinha",
        "summary": "Calcutta University established India's first psychology lab (1915) and Department (1916) under Wundt-trained Dr. N.N. Sengupta (who co-authored the 1928 Social Psychology text with Radhakamal Mukerjee), plus Applied Psychology (1938). Girindrasekhar Bose founded the Indian Psychoanalytical Association (1922). Durganand Sinha (1986) traced Indian psychology across 4 phases (Experimental/Western mimicry → Expansion/Indian linking → Post-1960s Problem-oriented → Late-1970s Indigenisation) and proposed a two-layer Ecological Model (1977: visible upper home/school/peers vs. surrounding geographic/caste-class/amenities layers).",
        "key_terms": ["N.N. Sengupta (Calcutta 1915/1916)", "G. Bose (1922 IPA)", "Durganand Sinha (4 Phases)", "Two-Layer Ecological Model (1977)"],
        "trap": "Calcutta University's first lab was in the Philosophy Department in 1915, followed by an independent Department of Psychology in 1916 and Applied Psychology in 1938.",
        "icon": "🇮🇳"
      },
      {
        "id": "c_buddhi_gunas_self",
        "title": "Buddhi, Tridosha/Trigunas & Indian Self-Boundaries",
        "summary": "Unlike Western 'technological intelligence' (speed, abstraction, individualism), the Indian tradition views 'integral intelligence' (Sanskrit 'buddhi', J.P. Das) holistically across cognitive, social, emotional, and entrepreneurial competencies. Ayurveda's Charak Samhita classifies temperament (prakriti) via Tridosha (Vata, Pitta, Kapha), while Samkhya classifies personality via Trigunas (Sattva: discipline/truthfulness; Rajas: activity/envy; Tamas: inertia/anger). Unlike the fixed Western self-other boundary, the Indian self has shifting, permeable boundaries alternating between cosmic/group fusion and individual focus.",
        "key_terms": ["Integral Intelligence (Buddhi)", "Technological Intelligence", "Tridosha (Prakriti)", "Trigunas (Sattva/Rajas/Tamas)", "Shifting Self-Boundary"],
        "trap": "In the Indian view, the self-other boundary is SHIFTING (expanding to include family/cosmos and contracting to individual needs), whereas Western models draw a relatively fixed boundary.",
        "icon": "🪷"
      },
      {
        "id": "c_berry_acculturation",
        "title": "John Berry's Psychological Acculturation Strategies",
        "summary": "Culture-contact situations pose two independent dimensions: (1) desire to maintain one's heritage culture/identity and (2) desire to interact daily with other cultural groups. Crossing these yields four strategies: Integration (Yes culture + Yes contact), Assimilation (No culture + Yes contact), Separation (Yes culture + No contact), and Marginalisation (No culture + No contact — highest acculturative stress).",
        "key_terms": ["Integration", "Assimilation", "Separation", "Marginalisation", "Enculturation vs. Acculturation"],
        "trap": "Integration maintains heritage culture WHILE engaging with the host group; Assimilation abandons heritage identity to merge into the dominant culture.",
        "icon": "🌐"
      }
    ]
  },

  "biological_bases": {
    "unit": "Basic Psychology",
    "part": "A",
    "title": "Biological Bases & Neuropsychology",
    "marks": 30,
    "concepts": [
      {
        "id": "c_neuron_ap",
        "title": "Action Potential & Refractory Periods",
        "summary": "Resting potential sits at -70 mV (Na+/K+ pump moves 3 Na+ out, 2 K+ in). Threshold (-55 mV) opens voltage-gated Na+ channels, driving all-or-none depolarization (+30 to +40 mV), followed by K+ efflux repolarization. During the Absolute Refractory Period, no stimulus can trigger another spike; during the Relative Refractory Period (hyperpolarization), only an unusually strong stimulus can fire the neuron.",
        "key_terms": ["Resting Potential (-70 mV)", "All-or-None Law", "Absolute vs. Relative Refractory Period", "Saltatory Conduction"],
        "trap": "Stronger stimuli do NOT increase action potential amplitude; they increase firing FREQUENCY and recruit more neurons.",
        "icon": "⚡"
      },
      {
        "id": "c_neurotransmitters",
        "title": "Neurotransmitters, Agonists & Antagonists",
        "summary": "ACh enables muscle contraction and memory (depleted in Alzheimer's). Dopamine governs reward and motor control (mesolimbic excess in schizophrenia positive symptoms; nigrostriatal deficit in Parkinson's). Serotonin (5-HT) regulates mood/sleep. GABA is the main inhibitory NT; Glutamate is the main excitatory NT. Agonists mimic or enhance NTs (SSRIs block serotonin reuptake; benzodiazepines enhance GABA); Antagonists block receptor sites (e.g., haloperidol blocks D2 receptors).",
        "key_terms": ["Agonist vs. Antagonist", "SSRIs (Reuptake Inhibition)", "GABA (Inhibitory)", "Glutamate (Excitatory)", "Dopamine Pathways"],
        "trap": "An SSRI acts as an indirect AGONIST by blocking presynaptic reuptake transporters, increasing synaptic serotonin availability.",
        "icon": "🧪"
      },
      {
        "id": "c_brain_split",
        "title": "Cerebral Lobes, Split-Brain & Neuroplasticity",
        "summary": "Thalamus relays all senses EXCEPT olfaction. Frontal lobe houses motor cortex and Broca's area (non-fluent expressive aphasia); Temporal houses auditory cortex and Wernicke's area (fluent meaningless speech, poor comprehension); Parietal handles somatosensory spatial maps; Occipital handles vision. In split-brain patients (severed corpus callosum; Sperry & Gazzaniga), stimuli flashed to the left visual field project to the nonverbal right hemisphere—patients cannot name the object verbally, yet can pick it up or draw it with their left hand.",
        "key_terms": ["Split-Brain (Corpus Callosum)", "Broca's vs. Wernicke's Aphasia", "Thalamus vs. Olfaction", "Neuroplasticity"],
        "trap": "Because visual pathways cross at the optic chiasm, the LEFT visual field projects to the RIGHT hemisphere (controlling the left hand), whereas speech centers typically reside in the LEFT hemisphere.",
        "icon": "🧠"
      }
    ]
  },

  "consciousness_sleep": {
    "unit": "Basic Psychology",
    "part": "A",
    "title": "Consciousness, Circadian Rhythms & Sleep",
    "marks": 30,
    "concepts": [
      {
        "id": "c_circadian_scn",
        "title": "Suprachiasmatic Nucleus (SCN) & Melatonin",
        "summary": "The suprachiasmatic nucleus (SCN) in the hypothalamus serves as the master circadian (~24-hour) pacemaker, synchronized by light projections from retinal ganglion cells. The pineal gland secretes melatonin—stimulated by darkness and inhibited by light—to signal sleep onset.",
        "key_terms": ["Suprachiasmatic Nucleus (SCN)", "Pineal Gland", "Melatonin", "Circadian Rhythm"],
        "trap": "Bright blue light at night INHIBITS pineal melatonin release via the retinohypothalamic-SCN pathway, delaying sleep phase.",
        "icon": "🌙"
      },
      {
        "id": "c_sleep_stages",
        "title": "Sleep Architecture, EEG Waves & Disorders",
        "summary": "Awake alertness shows Beta waves (13–30 Hz); relaxed wakefulness shows Alpha waves (8–12 Hz). NREM Stage 1 transitions to Theta waves (4–7 Hz). NREM Stage 2 features Theta waves punctuated by Sleep Spindles (memory consolidation) and K-complexes (high-amplitude bursts). NREM Stage 3 (slow-wave/deep sleep) exhibits Delta waves (<3 Hz, highest amplitude; sleepwalking/night terrors occur here). REM sleep ('paradoxical sleep') shows wake-like desynchronized EEG, vivid dreaming, and skeletal muscle atonia; REM deprivation triggers REM rebound.",
        "key_terms": ["Sleep Spindles & K-Complexes (NREM 2)", "Delta Slow-Wave Sleep (NREM 3)", "Paradoxical REM Sleep", "REM Rebound", "Narcolepsy (Cataplexy)"],
        "trap": "Night terrors and somnambulism occur during deep NREM Stage 3 (Delta) sleep early in the night, whereas nightmares and muscle atonia occur during REM sleep.",
        "icon": "💤"
      }
    ]
  },

  "sensation_perception": {
    "unit": "Basic Psychology",
    "part": "A",
    "title": "Sensation, Attention & Perception",
    "marks": 30,
    "concepts": [
      {
        "id": "c_thresholds_weber",
        "title": "Weber's Law, Fechner's Law & Signal Detection",
        "summary": "Absolute threshold = 50% detection intensity. Weber's Law (ΔI / I = k) states JND scales proportionally with baseline intensity; Fechner's Law (S = k log I) relates subjective sensation logarithmically to physical intensity. Signal Detection Theory (SDT) separates sensory sensitivity (d') from observer response bias/criterion (β) across Hit, Miss, False Alarm, and Correct Rejection.",
        "key_terms": ["Weber's Law (ΔI/I = k)", "Fechner's Law (S = k log I)", "Signal Detection Theory", "d' (Sensitivity) & β (Criterion)", "False Alarm vs. Miss"],
        "trap": "Reporting a signal when none is present (e.g., an overly cautious radar operator or loose β criterion) is a FALSE ALARM, not a Miss.",
        "icon": "👁️"
      },
      {
        "id": "c_attention_models",
        "title": "Selective Attention: Broadbent, Treisman & Multimode",
        "summary": "Broadbent's Filter Model (1958) posits an early all-or-none bottleneck filtering by physical features (pitch/ear). Treisman's Attenuation Theory (1964) argues unattended channels are merely weakened (attenuated), allowing low-threshold salient words like one's own name ('Cocktail Party Effect') to break through. Johnston & Heinz's Multimode Theory (1978) proposes flexible selection across Stage 1 (sensory), Stage 2 (semantic), or Stage 3 (conscious awareness), with deeper stages demanding greater cognitive capacity.",
        "key_terms": ["Broadbent Early Filter", "Treisman Attenuation Theory", "Cocktail Party Effect", "Johnston & Heinz Multimode Theory"],
        "trap": "Under Johnston & Heinz's Multimode Theory, late semantic selection provides maximum flexibility at the cost of higher mental effort/capacity.",
        "icon": "🎧"
      },
      {
        "id": "c_eye_ear_constancy",
        "title": "Photopigments, Organ of Corti, Depth & Constancies",
        "summary": "Rods contain rhodopsin (visual purple), mediate scotopic night vision, and regenerate slowly during dark adaptation; cones contain iodopsin, mediate photopic/color vision at the fovea. Young-Helmholtz Trichromatic (3 cone types) operates at receptors; Hering's Opponent-Process (R-G, B-Y, B-W) at ganglion/LGN level explains negative afterimages. In the inner ear's cochlea, sound vibrates endolymph and the basilar membrane, bending hair cells of the Organ of Corti (chief auditory receptor organ). Perceptual constancies (size, shape, brightness) and Gestalt rules (Prägnanz, Closure, Proximity) stabilize perception, though illusions (Müller-Lyer, Ponzo) exploit depth cues.",
        "key_terms": ["Rhodopsin (Rods) & Iodopsin (Cones)", "Organ of Corti", "Opponent-Process Afterimages", "Motion Parallax (Monocular)", "Perceptual Constancy"],
        "trap": "Motion parallax and linear perspective are MONOCULAR cues; only retinal disparity and convergence require two eyes.",
        "icon": "🔭"
      }
    ]
  },

  "learning_theories": {
    "unit": "Basic Psychology",
    "part": "A",
    "title": "Conditioning and Learning",
    "marks": 30,
    "concepts": [
      {
        "id": "c_classical_cond",
        "title": "Classical Conditioning & Preparedness",
        "summary": "UCS reflexively elicits UCR; pairing neutral CS just prior to UCS (delayed conditioning is optimal) produces CR. Extinction suppresses CR via repeated unreinforced CS presentations (inhibitory learning, evidenced by spontaneous recovery and renewal). Garcia's conditioned taste aversion demonstrates biological preparedness: a single pairing of taste (CS) with nausea hours later creates rapid aversion.",
        "key_terms": ["Delayed vs. Trace Conditioning", "Spontaneous Recovery", "Stimulus Generalization vs. Discrimination", "Garcia Taste Aversion"],
        "trap": "Extinction does NOT erase the CS–UCS association; it builds new inhibitory learning, which is why Spontaneous Recovery occurs after a rest interval.",
        "icon": "🔔"
      },
      {
        "id": "c_operant_cond",
        "title": "Operant Contingencies & Schedules",
        "summary": "Reinforcement INCREASES behavior (Positive = present appetitive stimulus; Negative = terminate/escape/avoid aversive stimulus). Punishment DECREASES behavior (Positive = apply aversive stimulus; Negative / Response Cost = remove desired stimulus). Extinction withholds the maintaining reinforcer (producing an initial extinction burst). Schedules: VR yields highest steady rate & resistance to extinction; FR produces high rate + post-reinforcement pause; FI produces scalloped curve; VI produces moderate steady rate.",
        "key_terms": ["Negative Reinforcement vs. Response Cost", "Extinction Burst", "Variable Ratio (VR)", "Fixed Interval Scallop", "Shaping (Successive Approximations)"],
        "trap": "Removing a bonus or privilege (response cost/negative punishment) DECREASES behavior, whereas removing an annoying noise/penalty when a behavior occurs (negative reinforcement) INCREASES behavior.",
        "icon": "🐀"
      },
      {
        "id": "c_cognitive_observational",
        "title": "Latent Learning, Insight & Observational Modeling",
        "summary": "Edward Tolman proved learning occurs without immediate reinforcement ('latent learning') via internal cognitive maps—latent knowledge appears once an incentive is introduced. Bandura's observational learning requires Attention, Retention, Motor Reproduction, and Motivation (plus vicarious reinforcement). Seligman's learned helplessness arises when uncontrollable aversive events generalize into passive resignation.",
        "key_terms": ["Tolman Cognitive Maps", "Latent Learning", "Bandura ARRM Model", "Vicarious Reinforcement", "Learned Helplessness"],
        "trap": "Tolman's latent learning disproved strict radical behaviorism by demonstrating a clear distinction between internal LEARNING and observable PERFORMANCE.",
        "icon": "👥"
      }
    ]
  },

  "memory_forgetting": {
    "unit": "Basic Psychology",
    "part": "A",
    "title": "Memory, Working Memory & Forgetting",
    "marks": 30,
    "concepts": [
      {
        "id": "c_multi_store_wm",
        "title": "Working Memory & Levels of Processing",
        "summary": "Atkinson-Shiffrin: Sensory (Iconic <0.5s; Echoic 3–4s) → STM (Miller 7±2 chunks; ~15–30s) → LTM. Baddeley & Hitch replaced passive STM with Central Executive (attention control), Phonological Loop (articulatory rehearsal), Visuospatial Sketchpad, and Episodic Buffer (2000; multimodal LTM integration). Craik & Lockhart's Levels of Processing shows deep semantic elaboration yields far better retention than shallow structural or phonemic processing.",
        "key_terms": ["Iconic & Echoic Memory", "Baddeley Episodic Buffer", "Phonological Loop", "Craik & Lockhart Levels of Processing"],
        "trap": "Repeating a word's appearance (structural) or rhyme (phonemic) uses shallow maintenance rehearsal; linking it to personal meaning (self-reference/semantic) drives deep retention.",
        "icon": "💾"
      },
      {
        "id": "c_interference_forgetting",
        "title": "Interference vs. Amnesia Traps",
        "summary": "Proactive Interference: OLD memories disrupt NEW learning (Old → New). Retroactive Interference: NEW learning disrupts OLD memories (New → Old). Retrograde Amnesia: inability to retrieve memories formed BEFORE brain trauma. Anterograde Amnesia (Patient H.M. after bilateral hippocampal removal): inability to consolidate NEW explicit memories AFTER trauma, while implicit procedural skills remain intact.",
        "key_terms": ["Proactive vs. Retroactive Interference", "Retrograde vs. Anterograde Amnesia", "Patient H.M. (Hippocampus)", "Encoding Specificity (Tulving)"],
        "trap": "Do not confuse Retroactive Interference (new material blocks recall of old material) with Retrograde Amnesia (trauma erases access to pre-trauma memories).",
        "icon": "📉"
      },
      {
        "id": "c_ltm_systems",
        "title": "Declarative vs. Non-Declarative & Reconstruction",
        "summary": "Explicit/Declarative LTM (Episodic autobiographical events; Semantic world facts) relies on the medial temporal lobe/hippocampus. Implicit/Non-Declarative LTM (Procedural motor habits via basal ganglia/cerebellum, Priming, Conditioning) operates unconsciously. Serial Position Effect combines Primacy (LTM transfer) and Recency (still in WM). Loftus demonstrated memory is reconstructive and distorted by post-event misinformation.",
        "key_terms": ["Episodic vs. Semantic", "Procedural Memory (Basal Ganglia)", "Serial Position (Primacy/Recency)", "Misinformation Effect (Loftus)"],
        "trap": "Introducing a brief mental arithmetic delay after a word list eliminates the RECENCY effect (clearing working memory) while leaving the PRIMACY effect intact.",
        "icon": "🗄️"
      }
    ]
  },

  "cognition_intelligence": {
    "unit": "Basic Psychology",
    "part": "A",
    "title": "Cognition, Intelligence & Assessment",
    "marks": 30,
    "concepts": [
      {
        "id": "c_heuristics_biases",
        "title": "Heuristics, Biases & Problem-Solving Barriers",
        "summary": "Availability Heuristic judges frequency by ease of memory retrieval; Representativeness Heuristic judges category membership by prototype similarity (causing Base-Rate Neglect and Conjunction Fallacy). Anchoring adjusts insufficiently from an initial value. Functional Fixedness blocks seeing novel uses for familiar objects; Mental Set (Einstellung) rigidly repeats past problem formulas.",
        "key_terms": ["Availability vs. Representativeness", "Base-Rate Neglect", "Functional Fixedness", "Mental Set", "Divergent Thinking (Guilford)"],
        "trap": "Judging someone to be an academic rather than a truck driver purely because they wear glasses and read poetry—ignoring that truck drivers vastly outnumber classics professors—illustrates Representativeness + Base-Rate Neglect.",
        "icon": "💡"
      },
      {
        "id": "c_intelligence_theories",
        "title": "Intelligence Models: Spearman, Guilford, Cattell & PASS",
        "summary": "Spearman: g + s factors. Thurstone: 7 Primary Mental Abilities. Guilford's Structure-of-Intellect (1988 revision in NCERT): 6 Operations × 5 Contents × 6 Products = 180 intellectual cells. Cattell-Horn: Fluid Gf (novel reasoning, peaks ~20s) vs. Crystallized Gc (accumulated knowledge, grows/stable). Sternberg's Triarchic Theory: Componential (Analytical), Experiential (Creative), Contextual (Practical). Gardner: 8 Multiple Intelligences. Das, Naglieri & Kirby's PASS Model: Planning, Attention–Arousal, Simultaneous, and Successive processing (measured via CAS).",
        "key_terms": ["Guilford SOI (180 Cells)", "PASS Model (Das, Naglieri & Kirby)", "Fluid (Gf) vs. Crystallized (Gc)", "Sternberg Triarchic", "Jensen Level I vs. Level II"],
        "trap": "Guilford's revised Structure-of-Intellect model has 6 × 5 × 6 = 180 cells (up from the earlier 120-cell version), as cited in NCERT Class 12.",
        "icon": "🎯"
      },
      {
        "id": "c_iq_indian_tests",
        "title": "IQ Calculation, Language & Indian Intelligence Tests",
        "summary": "Stern/Terman Ratio IQ = (MA / CA) × 100; Wechsler Deviation IQ uses M = 100, SD = 15. Chomsky proposed an innate Language Acquisition Device (LAD) and Universal Grammar, contrasting with Skinner's operant view; Sapir-Whorf proposes linguistic relativity. Key Indian tests (NCERT Class 12 Table 1.2): Bhatia's Battery of Performance Tests (Kohs Block, Passalong, Pattern Drawing, Immediate Memory, Picture Construction), S.M. Mohsin (Bihar Test), S. Jalota, Prayag Mehta, Uday Shankar, Pramila Pathak (Draw-a-Man).",
        "key_terms": ["Deviation IQ (M=100, SD=15)", "Bhatia's Battery of Performance Tests", "Chomsky LAD", "Sapir-Whorf Hypothesis"],
        "trap": "Bhatia's Battery is an individual PERFORMANCE test battery designed to minimize verbal/literacy bias in India, not a verbal group paper-pencil test.",
        "icon": "📐"
      }
    ]
  },

  "motivation_emotion": {
    "unit": "Basic Psychology",
    "part": "A",
    "title": "Motivation and Emotion",
    "marks": 30,
    "concepts": [
      {
        "id": "c_theories_emotion",
        "title": "Theories of Emotion & Appraisal",
        "summary": "James-Lange: Stimulus → Arousal → Emotion (autonomic feedback precedes feeling). Cannon-Bard: Thalamus routes stimulus simultaneously to cortex (emotion) and ANS (arousal). Schachter-Singer Two-Factor: Unexplained physiological arousal + contextual cognitive label → Emotion. Lazarus Cognitive-Mediational: Rapid cognitive appraisal precedes both emotion and physiological arousal. Ekman identified 6–7 culturally universal facial expressions.",
        "key_terms": ["James-Lange", "Cannon-Bard (Simultaneous)", "Schachter-Singer Two-Factor", "Lazarus Cognitive-Mediational", "Paul Ekman"],
        "trap": "Lazarus places cognitive appraisal BEFORE arousal and emotion, whereas Schachter-Singer places cognitive labeling AFTER non-specific physiological arousal.",
        "icon": "❤️"
      },
      {
        "id": "c_maslow_sdt",
        "title": "Drive-Reduction, Yerkes-Dodson & Self-Determination",
        "summary": "Hull's Drive-Reduction links biological needs to homeostatic tension reduction. Yerkes-Dodson Law shows an inverted-U curve where optimal arousal is LOWER for complex/novel tasks and HIGHER for simple endurance tasks. Deci & Ryan's Self-Determination Theory (SDT) identifies 3 basic needs: Autonomy, Competence, Relatedness. Paying someone for an intrinsically enjoyed activity can reduce intrinsic motivation via the Overjustification Effect.",
        "key_terms": ["Yerkes-Dodson Law", "Self-Determination Theory (Deci & Ryan)", "Overjustification Effect", "Hull Drive-Reduction"],
        "trap": "The Overjustification Effect undermines intrinsic motivation when expected tangible rewards shift perceived causality from internal enjoyment to external control.",
        "icon": "🧗"
      }
    ]
  },

  "developmental_psych": {
    "unit": "Basic Psychology",
    "part": "A",
    "title": "Developmental Psychology",
    "marks": 30,
    "concepts": [
      {
        "id": "c_piaget_vygotsky",
        "title": "Piaget's Stages vs. Vygotsky's Sociocultural Model",
        "summary": "Piaget: Sensorimotor (0–2y: object permanence, A-not-B error) → Preoperational (2–7y: symbolic play, egocentrism, animism, centration, fails conservation) → Concrete Operational (7–11y: conservation, reversibility, seriation, class inclusion) → Formal Operational (12y+: hypothetical-deductive logic). Vygotsky stressed cultural mediation, the Zone of Proximal Development (ZPD), Scaffolding (Wood/Bruner), and private speech as cognitive self-regulation.",
        "key_terms": ["Assimilation vs. Accommodation", "Centration & Conservation", "Zone of Proximal Development (ZPD)", "Scaffolding", "Private Speech"],
        "trap": "Piaget viewed children's 'egocentric speech' as immature and fading; Vygotsky viewed 'private speech' as vital cognitive self-guidance that later becomes inner speech.",
        "icon": "🌱"
      },
      {
        "id": "c_erikson_ainsworth_baumrind",
        "title": "Erikson, Kohlberg, Ainsworth & Baumrind",
        "summary": "Erikson: Trust/Mistrust → Autonomy/Shame → Initiative/Guilt → Industry/Inferiority → Identity/Role Confusion → Intimacy/Isolation → Generativity/Stagnation → Integrity/Despair. Kohlberg: Preconventional (obedience/self-interest) → Conventional (approval/law-order) → Postconventional (social contract/universal ethics); Carol Gilligan critiqued his justice bias, proposing care ethics. Ainsworth Strange Situation: Secure, Insecure-Avoidant, Insecure-Resistant/Ambivalent, Disorganized. Baumrind: Authoritative (high warmth + high control), Authoritarian (low warmth + high control), Permissive (high warmth + low control), Uninvolved.",
        "key_terms": ["Erikson Generativity vs. Stagnation", "Kohlberg & Gilligan Critique", "Ainsworth Strange Situation", "Baumrind Parenting Styles"],
        "trap": "Kohlberg scores the underlying MORAL REASONING structure, not the yes/no choice itself (e.g., Heinz stealing or not stealing can both be scored at different stages depending on the justification).",
        "icon": "⚖️"
      }
    ]
  },

  "personality_theories": {
    "unit": "Basic Psychology",
    "part": "A",
    "title": "Personality Theories & Assessment",
    "marks": 30,
    "concepts": [
      {
        "id": "c_freud_neofreud",
        "title": "Psychodynamic Structure, Defenses & Neo-Freudians",
        "summary": "Id (pleasure principle), Ego (reality principle), Superego (morality). Key defenses: Repression, Projection, Reaction Formation, Displacement, Regression, Rationalization, Sublimation (mature). Neo-Freudians: Carl Jung (Collective Unconscious & Archetypes: Persona, Shadow, Anima/Animus), Alfred Adler (Individual Psychology, inferiority complex, striving for superiority), Karen Horney (basic anxiety; moving toward, against, or away from people), Julian Rotter (Internal vs. External Locus of Control).",
        "key_terms": ["Reaction Formation vs. Projection", "Sublimation", "Carl Jung Archetypes", "Alfred Adler", "Rotter Locus of Control"],
        "trap": "Projection attributes one's unacceptable urge to others ('they hate me'); Reaction Formation behaves in the exaggerated opposite manner ('showering a hated rival with praise').",
        "icon": "🎭"
      },
      {
        "id": "c_traits_assessment",
        "title": "Trait Models (Allport, Cattell, Eysenck, OCEAN) & Tests",
        "summary": "Allport: Cardinal, Central, Secondary traits. Cattell: 16PF source traits via factor analysis. Eysenck: PEN model (Psychoticism, Extraversion linked to ARAS cortical arousal, Neuroticism). Costa & McCrae Big Five (OCEAN): Conscientiousness best predicts overall job performance. Self-reports (MMPI-2 567 items/10 clinical scales; JMPI by Mallick & Joshi) risk Social Desirability and Acquiescence bias. Projective tests: Rorschach (10 inkblots: 5 B&W, 2 red+B&W, 3 pastel; Performance Proper + Inquiry), TAT (Morgan & Murray; Uma Chaudhury Indian adaptation), Rosenzweig P-F Study (aggression direction; Pareek adaptation), Draw-a-Person.",
        "key_terms": ["Big Five (OCEAN)", "Eysenck PEN & ARAS", "MMPI-2 & JMPI (Mallick & Joshi)", "Rorschach & TAT", "Rosenzweig P-F Study (Pareek)"],
        "trap": "Acquiescence is agreeing with test items regardless of content ('yea-saying'), whereas Social Desirability is endorsing items solely to appear socially favorable.",
        "icon": "📊"
      }
    ]
  },

  "stress_health": {
    "unit": "Basic Psychology",
    "part": "A",
    "title": "Stress, Coping & Health Psychology",
    "marks": 30,
    "concepts": [
      {
        "id": "c_selye_lazarus",
        "title": "Selye's GAS & Lazarus's Transactional Appraisal",
        "summary": "Hans Selye's General Adaptation Syndrome (GAS) unfolds in 3 stages: (1) Alarm Reaction (sympathetic-adrenal activation, catecholamines & cortisol), (2) Resistance (parasympathetic conservation & coping), and (3) Exhaustion (physiological depletion, disease vulnerability). Richard Lazarus's Transactional Model defines Primary Appraisal (evaluating an event as positive, neutral, or negative—harm, threat, or challenge) and Secondary Appraisal (evaluating one's personal, physical, and social coping resources).",
        "key_terms": ["Selye GAS (Alarm, Resistance, Exhaustion)", "Primary Appraisal (Harm/Threat/Challenge)", "Secondary Appraisal", "HPA Axis (Cortisol)"],
        "trap": "Harm assesses damage ALREADY done; Threat assesses POSSIBLE future damage; Challenge expects mastery and potential gain from the stressor.",
        "icon": "🫀"
      },
      {
        "id": "c_coping_hardiness_pni",
        "title": "Coping Styles, Hardiness & Psychoneuroimmunology (PNI)",
        "summary": "Lazarus & Folkman distinguish Problem-focused (altering the stressor) from Emotion-focused coping (regulating distress). Endler & Parker identify three coping strategies: Task-oriented, Emotion-oriented, and Avoidance-oriented. Suzanne Kobasa's Stress-Resistant 'Hardiness' comprises the 3 Cs: Commitment, Control, and Challenge. Psychoneuroimmunology (PNI) studies mind-brain-immune links: chronic stress impairs white blood cell functioning—T cells (destroy invaders; T-helper targeted by HIV), B cells (produce antibodies), and Natural Killer (NK) cells (fight viruses and tumors).",
        "key_terms": ["Endler & Parker (Task/Emotion/Avoidance)", "Kobasa Hardiness (3 Cs)", "Psychoneuroimmunology (PNI)", "NK, T, & B Cells", "Meichenbaum Stress Inoculation"],
        "trap": "In Endler & Parker's taxonomy, Avoidance-oriented coping (denial, distraction, social diversion) is a distinct third dimension alongside Task- and Emotion-oriented coping.",
        "icon": "🛡️"
      }
    ]
  },

  "social_psychology": {
    "unit": "Basic Psychology",
    "part": "A",
    "title": "Social Psychology & Group Influence",
    "marks": 30,
    "concepts": [
      {
        "id": "c_attribution_kelley",
        "title": "Kelley's Covariation Model & Attribution Biases",
        "summary": "Harold Kelley's Covariation Model predicts internal (person) vs. external (stimulus/circumstance) attributions from Consensus (do others react similarly?), Distinctiveness (does the person react differently across stimuli?), and Consistency (does the person react the same over time?). High Consistency + Low Consensus + Low Distinctiveness → Internal attribution; High on all three → External stimulus attribution. Classic biases: FAE (dispositional bias for others), Actor-Observer, Self-Serving Bias.",
        "key_terms": ["Kelley Covariation (Consensus/Consistency/Distinctiveness)", "Fundamental Attribution Error", "Actor-Observer Bias", "Self-Serving Bias"],
        "trap": "In Kelley's model, LOW Consensus + LOW Distinctiveness + HIGH Consistency points to an INTERNAL (person) cause, whereas HIGH Consensus + HIGH Distinctiveness + HIGH Consistency points to an EXTERNAL (stimulus) cause.",
        "icon": "🪞"
      },
      {
        "id": "c_dissonance_balance_persuasion",
        "title": "Heider Balance, Cognitive Dissonance & Compliance",
        "summary": "Heider's P–O–X Balance Theory states triads are balanced when the product of three sentiment/unit signs is positive (3 positives, or 1 positive + 2 negatives). Festinger's Cognitive Dissonance ($1 vs. $20 study) peaks under insufficient external justification. Compliance techniques: Foot-in-the-Door (small accepted request → large target, commitment), Door-in-the-Face (large rejected request → moderate target, reciprocity). Persuasion via Petty & Cacioppo's ELM: Central route (argument quality) vs. Peripheral route (celebrity/cues).",
        "key_terms": ["Heider P-O-X Balance Theory", "Festinger ($1 vs. $20)", "Foot-in-the-Door vs. Door-in-the-Face", "Elaboration Likelihood Model (ELM)"],
        "trap": "Foot-in-the-Door relies on self-perception/consistency after a small initial 'yes', whereas Door-in-the-Face relies on reciprocal concession after an initial 'no'.",
        "icon": "💬"
      },
      {
        "id": "c_conformity_groups",
        "title": "Conformity, Obedience & Group Dynamics",
        "summary": "Asch's line study (~75% conformed at least once; ~37% overall trials) showed Normative vs. Informational social influence. Milgram: 65% delivered 450V under authority. Zimbardo: role conformity/deindividuation. Zajonc's Social Facilitation boosts performance on well-learned/simple tasks due to arousal, but impairs complex/novel tasks (Social Inhibition). Social Loafing drops individual effort when pooled. Janis's Groupthink suppresses dissent in cohesive groups; Group Polarization intensifies initial group leanings; Darley & Latané's Bystander Effect stems from diffusion of responsibility & pluralistic ignorance.",
        "key_terms": ["Asch Conformity", "Milgram 65% Obedience", "Social Facilitation vs. Inhibition", "Groupthink (Janis)", "Group Polarization"],
        "trap": "Group Polarization does NOT mean the group splits into two opposing camps; it means group discussion shifts the group's average opinion further in the direction it ALREADY leaned.",
        "icon": "👥"
      }
    ]
  },

  "abnormal_psychology": {
    "unit": "Basic Psychology",
    "part": "A",
    "title": "Abnormal Psychology & DSM-5/ICD-11",
    "marks": 30,
    "concepts": [
      {
        "id": "c_anxiety_mood",
        "title": "Mood, Anxiety, OCD & Trauma Disorders",
        "summary": "MDD requires ≥2 weeks of depressed mood or anhedonia plus neurovegetative symptoms; Persistent Depressive Disorder (Dysthymia) requires ≥2 years. Bipolar I requires ≥1 full manic episode (≥1 week or hospitalization; depression not strictly required); Bipolar II requires hypomania (≥4 days, no psychosis/hospitalization) + MDE. PTSD (>1 month symptoms) vs. Acute Stress Disorder (3 days to 1 month). OCD pairs intrusive ego-dystonic obsessions with anxiety-neutralizing compulsions.",
        "key_terms": ["MDD (≥2 wks) vs. PDD (≥2 yrs)", "Bipolar I vs. Bipolar II", "PTSD vs. Acute Stress Disorder", "OCD (Ego-dystonic)"],
        "trap": "A single manic episode suffices for Bipolar I even without a history of Major Depressive Disorder, whereas Bipolar II strictly requires BOTH a hypomanic episode and a Major Depressive episode.",
        "icon": "🌧️"
      },
      {
        "id": "c_schizo_personality",
        "title": "Schizophrenia Spectrum, Dissociative & Personality Clusters",
        "summary": "Schizophrenia (≥6 months continuous disturbance, ≥1 month active symptoms): Positive symptoms (hallucinations, delusions, disorganized speech; mesolimbic DA hyperactivity) vs. Negative symptoms (flat affect, avolition, alogia, anhedonia; mesocortical DA deficit). Personality Clusters: Cluster A (Paranoid, Schizoid—indifferent/solitary, Schizotypal—odd/magical thinking); Cluster B (Antisocial, Borderline—abandonment fear/splitting/impulsivity, Histrionic, Narcissistic); Cluster C (Avoidant—desires closeness but fears rejection, Dependent, OCPD—ego-syntonic perfectionism/rigidity).",
        "key_terms": ["Mesolimbic vs. Mesocortical DA", "Schizoid vs. Avoidant PD", "Borderline vs. Antisocial PD", "OCPD (Ego-syntonic) vs. OCD"],
        "trap": "Schizoid PD avoids relationships out of genuine detachment and indifference; Avoidant PD desperately desires relationships but avoids them due to intense fear of rejection and inadequacy.",
        "icon": "🧩"
      }
    ]
  },

  "psychotherapies": {
    "unit": "Basic Psychology",
    "part": "A",
    "title": "Psychotherapies & Clinical Interventions",
    "marks": 30,
    "concepts": [
      {
        "id": "c_behavioral_cbt",
        "title": "Behavior Therapy, REBT & Beck's Cognitive Therapy",
        "summary": "Joseph Wolpe's Systematic Desensitization treats phobias via Reciprocal Inhibition (pairing relaxation with an anxiety hierarchy, because relaxation and anxiety are physiologically incompatible). Flooding uses prolonged intense exposure without escape to extinguish fear. Token economies use secondary operant reinforcers. Albert Ellis's REBT uses the ABC model (Activating event → irrational Beliefs → emotional Consequences; Disputation challenges 'musts'). Aaron Beck's Cognitive Therapy targets automatic thoughts, cognitive distortions (catastrophizing, all-or-nothing), and the Negative Cognitive Triad (self, world, future).",
        "key_terms": ["Systematic Desensitization (Wolpe)", "Reciprocal Inhibition", "REBT ABC Model (Ellis)", "Beck's Cognitive Triad", "Token Economy"],
        "trap": "In Ellis's REBT, 'B' (irrational Beliefs/interpretations)—NOT 'A' (the activating event)—directly causes 'C' (maladaptive emotional distress).",
        "icon": "🛋️"
      },
      {
        "id": "c_psychodynamic_humanistic",
        "title": "Psychodynamic, Humanistic-Existential & Biomedical",
        "summary": "Freudian Psychodynamic therapy uses free association, dream analysis (manifest vs. latent content), analyzing Resistance (unconscious blocks), and resolving Transference (client projecting past relational feelings onto therapist). Carl Rogers's Client-Centered Therapy relies on non-directive empathy, congruence/genuineness, and Unconditional Positive Regard (UPR). Viktor Frankl's Logotherapy treats existential vacuum by helping clients discover personal meaning. Biomedical treatments include SSRIs (depression/OCD), atypical antipsychotics (5-HT2A/D2), lithium (bipolar mood stabilizer), and ECT (severe refractory depression).",
        "key_terms": ["Transference vs. Countertransference", "Resistance", "Client-Centered (Rogers UPR)", "Logotherapy (Viktor Frankl)"],
        "trap": "Transference occurs when the CLIENT projects feelings from past significant figures onto the therapist; when the THERAPIST projects personal unresolved feelings onto the client, it is Countertransference.",
        "icon": "🕊️"
      }
    ]
  },

  // ==========================================
  // PART A: RESEARCH APTITUDE (15 Marks)
  // ==========================================
  "research_designs": {
    "unit": "Research Aptitude",
    "part": "A",
    "title": "Research Designs & Internal Validity",
    "marks": 15,
    "concepts": [
      {
        "id": "c_exp_designs",
        "title": "True, Quasi, Ex Post Facto & Solomon Four-Group",
        "summary": "True Experiments require IV manipulation + control + random assignment (establishing causality). Quasi-Experiments manipulate an IV across intact non-equivalent groups without random assignment. Ex Post Facto studies examine pre-existing attribute differences (e.g., smokers vs. non-smokers) retroactively without manipulation. The Solomon Four-Group Design combines two pretested and two unpretested groups to explicitly isolate and control pretest sensitization (testing threats).",
        "key_terms": ["True vs. Quasi-Experiment", "Ex Post Facto Design", "Solomon Four-Group Design", "Random Selection vs. Random Assignment"],
        "trap": "Random SELECTION (sampling) supports External Validity (generalizability); Random ASSIGNMENT (allocation) supports Internal Validity (causal inference).",
        "icon": "🔬"
      },
      {
        "id": "c_validity_threats",
        "title": "Between/Within Designs & Threats to Internal Validity",
        "summary": "Within-subjects designs boost statistical power by removing individual-difference error variance, but risk order/carryover effects controlled via counterbalancing (e.g., Latin Square). Key threats to internal validity: History (external events during study), Maturation (natural aging/fatigue), Testing (practice from pretest), Instrumentation (calibrated tool/observer drift), Statistical Regression (extreme pretest scores drifting toward the mean), Selection bias, and Differential Attrition/Mortality.",
        "key_terms": ["Counterbalancing (Latin Square)", "Regression to the Mean", "Instrumentation Threat", "History vs. Maturation", "Cohort Effect"],
        "trap": "Selecting only the lowest-scoring 10% on a noisy pretest and seeing them improve on retest without treatment is most likely STATISTICAL REGRESSION TO THE MEAN, not true intervention efficacy.",
        "icon": "🔄"
      }
    ]
  },

  "variables_hypotheses": {
    "unit": "Research Aptitude",
    "part": "A",
    "title": "Variables, Hypotheses & Statistical Errors",
    "marks": 15,
    "concepts": [
      {
        "id": "c_var_types",
        "title": "Mediators, Moderators & Confounding Variables",
        "summary": "IV = presumed cause; DV = measured outcome; Confounder = extraneous variable covarying systematically with IV to create spurious causation. Mediator (M) transmits the causal mechanism from X to Y (X → M → Y; explains HOW/WHY). Moderator (Z) alters the strength or direction of the X–Y slope (interaction term X × Z; specifies WHEN/FOR WHOM).",
        "key_terms": ["Confounding Variable", "Mediator (Process/Mechanism)", "Moderator (Interaction/Boundary)", "Operational Definition"],
        "trap": "A Mediator sits on the causal pathway between IV and DV (partial/full mediation drops the direct X→Y path), whereas a Moderator interacts with the IV without necessarily being caused by it.",
        "icon": "📐"
      },
      {
        "id": "c_type1_type2",
        "title": "Type I/II Errors, Alpha & Statistical Power",
        "summary": "Type I Error (α): False Positive — rejecting a true H0. Type II Error (β): False Negative — failing to reject a false H0. Statistical Power (1 − β) is the probability of correctly detecting a real effect. Tightening α from 0.05 to 0.01 reduces Type I error risk but INCREASES Type II error (β) and lowers Power unless sample size (N) is increased. One-tailed tests increase power in the predicted direction but cannot detect effects in the opposite direction.",
        "key_terms": ["Type I Error (α)", "Type II Error (β)", "Statistical Power (1 - β)", "α–β Trade-off", "One-Tailed vs. Two-Tailed"],
        "trap": "Reducing α (e.g., 0.05 → 0.01) WITHOUT increasing N lowers Statistical Power (1 − β) and increases Type II error (β).",
        "icon": "⚠️"
      }
    ]
  },

  "sampling_techniques": {
    "unit": "Research Aptitude",
    "part": "A",
    "title": "Sampling Techniques & Sampling Error",
    "marks": 15,
    "concepts": [
      {
        "id": "c_prob_sampling",
        "title": "Probability Sampling & Central Limit Theorem",
        "summary": "Simple Random gives equal independent chance. Systematic samples every k-th unit (k = N/n; risks periodicity bias). Stratified Random partitions into homogeneous strata and randomly draws within each (reduces sampling error). Cluster Sampling randomly picks intact heterogeneous geographic clusters and tests members within. By the Central Limit Theorem (CLT), as sample size n increases (typically ≥30), the sampling distribution of means approaches normality with Standard Error SE = σ / √n.",
        "key_terms": ["Stratified (Homogeneous Strata)", "Cluster (Heterogeneous Clusters)", "Systematic Periodicity", "Standard Error (σ/√n)", "Central Limit Theorem"],
        "trap": "To reduce Standard Error by half, you must QUADRUPLE (4×) the sample size because SE scales inversely with √n.",
        "icon": "🎲"
      },
      {
        "id": "c_nonprob_sampling",
        "title": "Non-Probability Sampling Designs",
        "summary": "Convenience (accidental/haphazard): easiest accessible sample. Purposive (Judgmental): researcher intentionally selects information-rich experts or clinical cases. Quota: fills fixed demographic subgroup targets via non-random convenience selection. Snowball (Chain-referral): initial participants recruit peers from hidden, stigmatized, or hard-to-reach populations (e.g., whistleblowers, illicit drug users).",
        "key_terms": ["Purposive Sampling", "Quota vs. Stratified", "Snowball Sampling", "Convenience Sampling"],
        "trap": "Quota sampling mirrors Stratified sampling in targeting fixed demographic proportions, but differs crucially by using NON-RANDOM selection inside each quota.",
        "icon": "❄️"
      }
    ]
  },

  "psychometrics": {
    "unit": "Research Aptitude",
    "part": "A",
    "title": "Measurement, Reliability & Validity",
    "marks": 15,
    "concepts": [
      {
        "id": "c_scales_noir",
        "title": "Stevens' NOIR Scales & Tricky Edge Cases",
        "summary": "Nominal: arbitrary category labels/IDs (mode only). Ordinal: ordered ranks with unequal intervals (class rank, single Likert item; median/IQR). Interval: equal intervals, arbitrary zero (Celsius/Fahrenheit, calendar years, standardized IQ/z-scores; mean/SD valid, ratios invalid). Ratio: equal intervals + absolute true zero (reaction time, Kelvin, error counts, salary; ratios valid).",
        "key_terms": ["Nominal vs. Ordinal", "Interval (Arbitrary Zero)", "Ratio (True Zero)", "Stevens (1946)"],
        "trap": "100°C is NOT 'twice as hot' as 50°C (Celsius is Interval), whereas 200 Kelvin IS twice the thermal kinetic energy of 100 Kelvin (Kelvin is Ratio).",
        "icon": "📏"
      },
      {
        "id": "c_reliability_validity",
        "title": "Reliability (KR-20, α, κ) & Construct Validity",
        "summary": "Classical Test Theory: X = T + E. Reliability estimates: Test-Retest (temporal stability), Alternate Forms, Split-Half adjusted via Spearman–Brown prophecy formula r_full = 2r / (1 + r), Cronbach's α (multi-point internal consistency), Kuder-Richardson 20 (KR-20 for dichotomous right/wrong items), and Cohen's Kappa κ (chance-corrected inter-rater agreement for categorical ratings). Validity: Face (superficial), Content (domain sampling), Criterion (Concurrent vs. Predictive), Construct (Convergent high r with same trait + Discriminant low r with distinct traits; MTMM matrix). Reliability is a necessary but insufficient condition for validity (max validity ≤ √reliability).",
        "key_terms": ["Spearman-Brown Formula", "KR-20 vs. Cronbach's Alpha", "Cohen's Kappa (κ)", "Convergent vs. Discriminant Validity", "Reliability Upper Limit"],
        "trap": "KR-20 is specifically for dichotomous (0/1) items, whereas Cronbach's alpha generalizes to multi-point Likert items; Cohen's kappa adjusts categorical inter-rater agreement for chance agreement.",
        "icon": "🎯"
      }
    ]
  },

  "statistics": {
    "unit": "Research Aptitude",
    "part": "A",
    "title": "Descriptive & Inferential Statistics",
    "marks": 15,
    "concepts": [
      {
        "id": "c_skew_zscore",
        "title": "Normal Curve, Skewness, Z-Scores & T-Scores",
        "summary": "Normal distribution: Mean = Median = Mode; ~68.26% within ±1σ (34.13% each side), ~95.44% within ±2σ, ~99.74% within ±3σ. Positive Skew (tail right): Mode < Median < Mean. Negative Skew (tail left): Mean < Median < Mode. Kurtosis: Leptokurtic (peaked/heavy tails), Mesokurtic, Platykurtic (flat). Standard scores: z = (X − μ) / σ; T-score = 50 + 10z (always Mean = 50, SD = 10).",
        "key_terms": ["Empirical Rule (68-95-99.7)", "Skewness Direction", "z-score & T-score (50 + 10z)", "Kurtosis"],
        "trap": "Knowing ~68% lie within ±1σ and ~95% within ±2σ lets you compute one-tail areas: e.g., scores above +1σ account for ~15.87% (≈16%), and between +1σ and +2σ account for ~13.6%.",
        "icon": "📊"
      },
      {
        "id": "c_parametric_tests",
        "title": "Parametric vs. Non-Parametric Decision Matrix",
        "summary": "Two independent groups: Independent t-test (Parametric) vs. Mann–Whitney U (Non-parametric). Two paired/repeated measures: Paired t-test vs. Wilcoxon Signed-Rank. Three+ independent groups: One-Way ANOVA (avoids family-wise Type I inflation) vs. Kruskal–Wallis H. Three+ repeated measures: Repeated-Measures ANOVA vs. Friedman test. Two+ IVs: Factorial ANOVA (tests main effects + interactions). Bivariate linear association: Pearson r vs. Spearman rho (ρ); r² = proportion of variance shared. Categorical frequency independence/fit: Chi-Square (χ²).",
        "key_terms": ["Mann-Whitney U vs. Wilcoxon", "Kruskal-Wallis vs. Friedman", "Factorial ANOVA Interaction", "Chi-Square (χ²)", "Coefficient of Determination (r²)"],
        "trap": "Wilcoxon Signed-Rank compares two RELATED/PAIRED ordinal/non-normal samples; Mann–Whitney U compares two INDEPENDENT samples; Friedman is the repeated-measures analog of Kruskal–Wallis.",
        "icon": "🧮"
      }
    ]
  },

  // ==========================================
  // PART A: ETHICAL CONCERNS (15 Marks)
  // ==========================================
  "apa_principles": {
    "unit": "Ethical Concerns",
    "part": "A",
    "title": "APA Principles, Resolution & Competence",
    "marks": 15,
    "concepts": [
      {
        "id": "c_apa_5_principles",
        "title": "General Principles (A–E) vs. Enforceable Standards",
        "summary": "The Preamble and 5 General Principles (A: Beneficence & Nonmaleficence, B: Fidelity & Responsibility, C: Integrity, D: Justice, E: Respect for People's Rights & Dignity) are ASPIRATIONAL ideals and cannot form the basis for imposing sanctions. Only the 10 Ethical Standards are enforceable rules.",
        "key_terms": ["Principle A–E (Aspirational)", "Enforceable Standards", "Pro Bono (Principle B)", "Self-Determination (Principle E)"],
        "trap": "Sanctions can ONLY be imposed for violating Enforceable Ethical Standards, never directly for failing an aspirational General Principle.",
        "icon": "📜"
      },
      {
        "id": "c_std1_std2",
        "title": "Standards 1 & 2: Ethical Conflicts, Reporting & Competence",
        "summary": "Standards 1.02 & 1.03 (2010 Amendment): When ethics conflict with law or organizational demands, psychologists clarify the conflict, state commitment to the Ethics Code, and take steps to resolve it; under NO circumstances may 1.02/1.03 be used to justify violating human rights. Standard 1.04 favors informal collegial resolution first for minor violations if confidentiality permits; Standard 1.05 requires formal reporting (licensing board/ethics committee) if substantial harm occurred/is likely and informal resolution failed or is inappropriate. Standard 2.01 limits practice to competence; 2.02 permits emergency services only until the emergency ends or appropriate services arrive; 2.06 requires limiting/suspending work if personal problems impair competence.",
        "key_terms": ["Standards 1.02 & 1.03 (Human Rights Ban)", "Standard 1.04 Informal vs. 1.05 Formal", "Standard 2.02 Emergencies", "Standard 2.06 Personal Impairment"],
        "trap": "Do NOT skip informal resolution (1.04) for minor infractions, and NEVER breach client confidentiality to file a report under 1.05 when doing so violates confidentiality rights.",
        "icon": "⚖️"
      }
    ]
  },

  "consent_deception": {
    "unit": "Ethical Concerns",
    "part": "A",
    "title": "Research Ethics, Consent & Publication (Std 8)",
    "marks": 15,
    "concepts": [
      {
        "id": "c_consent_waivers",
        "title": "IRB, Informed Consent, Waivers & Inducements (8.01–8.06)",
        "summary": "8.01 requires IRB approval prior to research. 8.02 mandates plain-language consent (purpose, duration, right to withdraw, risks, confidentiality limits, incentives, contacts). 3.10(b) requires guardian permission + minor's assent. 8.04 requires equitable alternative activities if research is a course requirement/extra credit. 8.05 allows dispensing with consent ONLY if no distress/harm is expected AND research involves normal educational practices, anonymous surveys/naturalistic public observation/archival data with no employability/legal risk, or non-risky organizational effectiveness studies.",
        "key_terms": ["Standard 8.01 IRB", "Standard 8.02 Informed Consent", "Standard 8.04 Equitable Alternatives", "Standard 8.05 Consent Waivers", "Belmont Report (1979)"],
        "trap": "Consent CANNOT be waived under 8.05 merely for researcher convenience; the study must cause no distress/harm AND fall under specific educational, anonymous/archival, or safe organizational exemptions.",
        "icon": "✍️"
      },
      {
        "id": "c_deception_publication",
        "title": "Deception, Debriefing, Authorship & Data Sharing (8.07–8.15)",
        "summary": "8.07 permits deception ONLY when scientifically justified AND nondeceptive alternatives are unfeasible—NEVER about physical pain or severe emotional distress. 8.08 requires prompt debriefing (and correcting misconceptions; allowing data withdrawal under 8.07c). 8.10–8.11 forbid data fabrication and plagiarism (even if occasionally cited) and mandate correcting published errors. 8.12 assigns authorship strictly by scientific contribution (department chair status does NOT earn authorship; students are normally first author on dissertation articles). 8.14 requires sharing data post-publication for verification reanalysis if confidentiality is protected; 8.15 binds peer reviewers to confidentiality.",
        "key_terms": ["Standard 8.07 Deception Ban (Pain/Distress)", "Standard 8.08 Debriefing", "Standard 8.12 Dissertation Authorship", "Standard 8.14 Data Verification"],
        "trap": "A doctoral student is normally listed as PRINCIPAL (first) author on any multiple-authored paper substantially based on their dissertation—even if the advisor secured funding (8.12c).",
        "icon": "🔬"
      }
    ]
  },

  "confidentiality_integrity": {
    "unit": "Ethical Concerns",
    "part": "A",
    "title": "Human Relations & Confidentiality (Std 3 & 4)",
    "marks": 15,
    "concepts": [
      {
        "id": "c_multiple_rel_org",
        "title": "Multiple Relationships, COI & Organizational Services (3.04–3.11)",
        "summary": "3.04(b) (2016 Amendment) strictly prohibits torture or cruel/inhuman treatment. 3.05 Multiple Relationships are unethical ONLY when they risk impairment, loss of objectivity, or exploitation (e.g., supervising and counseling the same subordinate). 3.06 prohibits conflicts of interest. 3.07 (Third-Party Requests) and 3.11 (Services Delivered to/through Organizations) require clarifying upfront who the client is, the psychologist's role, probable data uses, who has access, and limits of confidentiality.",
        "key_terms": ["Standard 3.04(b) Torture Ban", "Standard 3.05 Multiple Relationships", "Standard 3.07 Third-Party Requests", "Standard 3.11 Organizational Services"],
        "trap": "Not every multiple relationship is automatically forbidden under 3.05—it becomes unethical when it impairs objectivity/competence or risks harm or exploitation.",
        "icon": "🤝"
      },
      {
        "id": "c_confidentiality_tarasoff",
        "title": "Confidentiality Limits, Tarasoff & Didactic Disguising (Std 4)",
        "summary": "4.01 & 4.02 mandate protecting confidentiality and discussing its limits at the outset (including electronic/telepsychology risks under 4.02c). 4.03 requires permission before recording. 4.04 limits reports to germane information. 4.05 permits unconsented disclosure only when legally mandated/permitted (e.g., Tarasoff Duty to Protect an identifiable endangered victim, child/elder abuse reporting, court subpoena). 4.06 protects identity in peer consultations; 4.07 bars disclosing identifiable client/org details in lectures or publications unless adequately disguised, consented in writing, or legally authorized.",
        "key_terms": ["Standard 4.02 Limits at Outset", "Standard 4.04 Germane Info Only", "Tarasoff v. Regents (4.05)", "Standard 4.07 Didactic Disguising"],
        "trap": "Even when disclosing for billing/collection (4.05b/6.04e) or peer consultation (4.06), disclosure must be minimized to the strictly necessary information.",
        "icon": "🛡️"
      }
    ]
  },

  "assessment_therapy_ethics": {
    "unit": "Ethical Concerns",
    "part": "A",
    "title": "Fees, Training, Assessment & Therapy Ethics (Std 5–10)",
    "marks": 15,
    "concepts": [
      {
        "id": "c_records_barter_edu",
        "title": "Advertising, Records, Barter & Education (Std 5, 6, 7)",
        "summary": "5.05 bans soliciting testimonials from vulnerable current therapy clients. 6.03 prohibits withholding records needed for a client's EMERGENCY treatment solely for nonpayment. 6.04(e) requires prior notice before using collection agencies. 6.05 permits barter ONLY if not clinically contraindicated and not exploitative. 6.07 bans fee-splitting based solely on referrals. 7.05 mandates students in required program therapy can choose unaffiliated therapists, and evaluating faculty CANNOT serve as their therapists. 7.07 strictly bars sexual relationships with students/supervisees over whom one has evaluative authority.",
        "key_terms": ["Standard 6.03 Emergency Records", "Standard 6.05 Barter", "Standard 7.05 Student Therapy", "Standard 7.07 Evaluative Authority"],
        "trap": "Barter is NOT totally banned under Standard 6.05, and withholding records for nonpayment is explicitly illegal/unethical under 6.03 when needed for EMERGENCY care.",
        "icon": "📁"
      },
      {
        "id": "c_assessment_therapy_rules",
        "title": "Assessment Security & Therapy Boundaries (Std 9 & 10)",
        "summary": "9.04 distinguishes 'Test Data' (raw/scaled scores, client responses, notes—releasable upon client release unless harmful) from 9.11 'Test Materials' (manuals, questions, protocols—must NOT be released to protect test security). 9.07 bans unqualified test use; 9.08 forbids obsolete tests/outdated scores; 9.10 requires explaining results EXCEPT when precluded and disclosed beforehand (e.g., pre-employment or security screenings, forensic exams). Standard 10: 10.05 bans sexual intimacy with current clients; 10.06 bans intimacy with close relatives/partners of current clients (and prohibits terminating therapy to circumvent this); 10.07 bans accepting former sexual partners as clients; 10.08 bars intimacy with former clients for at least 2 years (and afterward requires proving zero exploitation); 10.10 requires pretermination counseling/referrals unless threatened.",
        "key_terms": ["Test Data (9.04) vs. Test Materials (9.11)", "Pre-employment Feedback Exception (9.10)", "Obsolete Tests (9.08)", "2-Year Post-Termination Rule (10.08)"],
        "trap": "Under Standard 9.10, a pre-employment psychologist is NOT obligated to explain test results to job applicants PROVIDED that this limitation was clearly disclosed in advance.",
        "icon": "🔐"
      }
    ]
  },

  // ==========================================
  // PART A: GENERAL APTITUDE (15 Marks)
  // ==========================================
  "quantitative": {
    "unit": "General Aptitude",
    "part": "A",
    "title": "Quantitative Aptitude & Data Interpretation",
    "marks": 15,
    "concepts": [
      {
        "id": "c_math_formulas",
        "title": "Core Arithmetic, Rates & Probability",
        "summary": "Percentage change divides by OLD value; Base trap: if A is 25% more than B, B is 20% less than A (25/125). Successive % changes a% and b%: net = a + b + ab/100%. Profit% is on Cost Price (CP); Discount% is on Marked Price (MP). CI: A = P(1 + R/100)^n. Harmonic Average Speed for equal distances = 2xy/(x+y); km/h × 5/18 = m/s. Combined Work = (xy)/(x+y) days. Probability: P(at least one) = 1 − P(none).",
        "key_terms": ["Successive % Formula", "Percentage Base Trap", "Harmonic Mean Speed", "Compound Interest", "Complement Probability"],
        "trap": "If a score increases by 20% and then drops by 20%, the net change is NOT 0%—it is -4% because the second percentage operates on the inflated base.",
        "icon": "🔢"
      },
      {
        "id": "c_data_interpretation",
        "title": "Data Interpretation (Tables, Ratios & Pie Charts)",
        "summary": "Pie charts map 100% = 360° (so 1% = 3.6° and 10% = 36°). Distinguish Percentage Points from Relative Percent Change: shifting from 20% attrition to 30% is a +10 percentage-point rise, but a +50% relative increase ((30−20)/20 × 100). Weighted average combines subgroup means weighted by subgroup headcounts.",
        "key_terms": ["Pie Chart (1% = 3.6°)", "Percentage Points vs. % Change", "Weighted Average", "Ratio Scaling"],
        "trap": "Never average two group means directly when group sizes differ; weight each mean by its respective sample size.",
        "icon": "📈"
      }
    ]
  },

  "logical_reasoning": {
    "unit": "General Aptitude",
    "part": "A",
    "title": "Logical & Analytical Reasoning",
    "marks": 15,
    "concepts": [
      {
        "id": "c_logic_syllogisms",
        "title": "Syllogisms, Either-Or & Critical Reasoning",
        "summary": "Treat premises as strictly true regardless of real-world plausibility. 'All A are B' implies 'Some A are B' and 'Some B are A', NOT 'All B are A'. 'No A is B' implies 'No B is A' and 'Some A are not B'. The Either-Or rule applies ONLY when two uncertain conclusions share identical subject/predicate and form a complementary pair (Some + No, or All + Some Not). Assumptions must be unstated necessary premises; Courses of Action must be practical and non-harmful.",
        "key_terms": ["Venn Syllogisms", "Either-Or Complementary Pair", "Necessary Assumption", "Course of Action"],
        "trap": "A conclusion in syllogisms is 'definitely true' ONLY if it holds across EVERY valid Venn diagram consistent with the premises.",
        "icon": "🧭"
      },
      {
        "id": "c_series_seating_dir",
        "title": "Series, Seating, Blood Relations & Direction Sense",
        "summary": "Letter coding: EJOTY (5, 10, 15, 20, 25) and opposite pairs sum to 27 (A=1 & Z=26). Circular seating facing center: clockwise = left, counterclockwise = right. Ranking: Total = Left + Right − 1. Direction sense: right turn = 90° CW, left turn = 90° CCW; Pythagoras triples (3-4-5, 5-12-13, 8-15-17). Shadow rule: at sunrise (East), shadows fall West; at sunset (West), shadows fall East.",
        "key_terms": ["EJOTY & Opposite Sum 27", "Pythagorean Triples", "Sunrise/Sunset Shadow Rule", "Total = L + R - 1"],
        "trap": "Never assume a person's gender in blood-relation puzzles from their name alone unless the relationship explicitly fixes gender.",
        "icon": "🧩"
      }
    ]
  },

  "verbal_ability": {
    "unit": "General Aptitude",
    "part": "A",
    "title": "Verbal Ability & Micro-Reading Comprehension",
    "marks": 15,
    "concepts": [
      {
        "id": "c_grammar_traps",
        "title": "High-Frequency Grammar & Sentence Correction",
        "summary": "Subject–Verb Agreement: nouns linked by 'along with', 'as well as', 'together with' agree with the FIRST subject; 'neither...nor' / 'either...or' agrees with the NEAREST subject; 'Each/Everyone/One of the [plural]' takes a singular verb. Parallelism aligns grammatical forms in lists. Misplaced modifiers must directly precede the noun they modify. Countable 'fewer' vs. uncountable 'less'; 'between' (distinct entities) vs. 'among' (3+ collectively).",
        "key_terms": ["Along With vs. Neither-Nor", "Parallelism", "Misplaced Modifiers", "Fewer vs. Less", "Subjunctive (Were)"],
        "trap": "In 'The professor, along with her interns, ___ attending', the singular subject 'professor' governs the verb ('is'), ignoring the prepositional phrase.",
        "icon": "✍️"
      },
      {
        "id": "c_rc_parajumbles",
        "title": "Micro-RC Inference, Tone & Para-Jumbles",
        "summary": "Academic RC distinguishes direct claims from textually warranted inferences, watching contrast pivots ('however', 'nevertheless', 'yet') and avoiding unsupported extreme options ('always', 'never', 'exclusively'). Para-jumbles locate an independent topic opener, pair acronym expansions/pronoun antecedents/cause-effect links, and place summary connectors ('thus', 'therefore') last.",
        "key_terms": ["Warranted Inference", "Authorial Tone", "Contrast Pivots", "Para-Jumble Antecedents"],
        "trap": "In RC questions, an option that is factually true in the real world is STILL incorrect if it is not supported by the passage itself.",
        "icon": "📖"
      }
    ]
  },

  // ==========================================
  // PART A: CURRENT AFFAIRS & GK (15 Marks)
  // ==========================================
  "mental_health_policies": {
    "unit": "Current Affairs & GK",
    "part": "A",
    "title": "Mental Health, Psych & Labour Laws (India)",
    "marks": 15,
    "concepts": [
      {
        "id": "c_tele_manas_act",
        "title": "MHCA 2017, Tele-MANAS, RCI, RPwD 2016 & NEP 2020",
        "summary": "Mental Healthcare Act (2017): guarantees access to mental healthcare, introduces Advance Directives (Sec 5) and Nominated Representatives, sets up Mental Health Review Boards, bans unmodified ECT (must use anesthesia/muscle relaxants), and under Section 115 presumes severe stress to decriminalize suicide attempts (IPC 309). Tele-MANAS (2022, toll-free 14416) has NIMHANS Bengaluru as its apex nodal center. RCI Act (1992) regulates Clinical & Rehabilitation Psychologists. RPwD Act (2016) expanded disabilities from 7 to 21 (4% govt job reservation). NEP 2020 shifts schooling to 5+3+3+4 and promotes student counseling (MANODARPAN).",
        "key_terms": ["Mental Healthcare Act 2017 (Sec 115)", "Advance Directives", "Tele-MANAS (14416 / NIMHANS)", "RCI Act 1992", "RPwD Act 2016 (21 Categories, 4%)"],
        "trap": "Under the MHCA 2017, electroconvulsive therapy is NOT completely banned—it is strictly prohibited WITHOUT general anesthesia and muscle relaxants (and barred for minors without Board approval).",
        "icon": "🏥"
      },
      {
        "id": "c_labour_posh_workplace",
        "title": "POSH 2013, 4 Labour Codes, ICD-11 & Workplace Psych",
        "summary": "POSH Act (2013) mandates an Internal Complaints Committee (ICC) for workplaces with ≥10 employees (3-month complaint window, mandatory external NGO/legal member). India's 4 Labour Codes (Code on Wages 2019; Industrial Relations, Social Security, and OSHWC Codes 2020) consolidate 29 central laws—Social Security Code 2020 recognizes gig/platform workers; Maternity Benefit (Amendment) 2017 mandates crèche for ≥50 workers. Supreme Court Puttaswamy (2017) affirmed Privacy as a Fundamental Right. WHO's ICD-11 classifies Burnout as an occupational phenomenon (not a disease) and added Gaming Disorder. Workplace psych: Amy Edmondson's Psychological Safety, Presenteeism, Quiet Quitting/Thriving, EAP, Neurodiversity.",
        "key_terms": ["POSH Act 2013 (ICC / ≥10 Workers)", "4 Labour Codes (Gig Workers)", "ICD-11 Occupational Burnout", "Psychological Safety (Edmondson)", "Puttaswamy Privacy Ruling"],
        "trap": "WHO ICD-11 explicitly classifies Burnout as an OCCUPATIONAL PHENOMENON resulting from unmanaged chronic workplace stress—NOT as a medical disorder or clinical disease.",
        "icon": "⚖️"
      }
    ]
  },

  "indian_polity_history": {
    "unit": "Current Affairs & GK",
    "part": "A",
    "title": "Indian Polity, Constitution & History",
    "marks": 15,
    "concepts": [
      {
        "id": "c_constitution_rights",
        "title": "Constitution, Fundamental Rights, DPSP & Duties",
        "summary": "Adopted 26 Nov 1949, enforced 26 Jan 1950; Dr. B.R. Ambedkar chaired the Drafting Committee. Part III (Art. 12–35) holds 6 Fundamental Rights: Equality (14–18), Freedom (19–22), Exploitation (23–24), Religion (25–28), Cultural/Educational (29–30), Constitutional Remedies (Art. 32—Ambedkar's 'Heart and Soul'). Part IV DPSP (Art. 36–51, borrowed from Ireland) are non-justiciable welfare guidelines. Part IVA (Art. 51A) holds 11 Fundamental Duties (10 added by 42nd Amendment 1976 via Swaran Singh Committee; 11th added by 86th Amendment 2002).",
        "key_terms": ["Article 32 (Heart & Soul)", "DPSP (Part IV / Ireland)", "Fundamental Duties (42nd & 86th)", "Drafting Committee (Ambedkar)"],
        "trap": "Fundamental Rights are JUSTICIABLE (enforceable in courts via Art. 32/226), whereas Directive Principles (DPSP) and Fundamental Duties are NON-JUSTICIABLE.",
        "icon": "📜"
      },
      {
        "id": "c_parliament_history",
        "title": "Parliament, Constitutional Bodies & Freedom Milestones",
        "summary": "Parliament = President + Rajya Sabha (permanent upper house, 6-yr term, Vice President ex-officio Chairman) + Lok Sabha (lower house, 5-yr term, Money Bills originate exclusively here). Constitutional bodies: Election Commission (Art. 324), CAG (Art. 148), UPSC (Art. 315), Finance Commission (Art. 280). Key milestones: 1857 First War of Independence, 1885 Indian National Congress founded, 1920 Non-Cooperation Movement, 1930 Dandi March (Civil Disobedience), 1942 Quit India Movement, 1947 Independence.",
        "key_terms": ["Money Bills (Lok Sabha Only)", "ECI (324), CAG (148), UPSC (315), FC (280)", "Rajya Sabha (VP Chairman)", "1920 / 1930 / 1942 Milestones"],
        "trap": "The Vice President of India serves as ex-officio Chairman of the Rajya Sabha, whereas the Lok Sabha elects its own Speaker from among its members.",
        "icon": "🏛️"
      }
    ]
  },

  "economy_science_global": {
    "unit": "Current Affairs & GK",
    "part": "A",
    "title": "Economy, Global Bodies, Treaties & Nobels",
    "marks": 15,
    "concepts": [
      {
        "id": "c_rbi_niti_un",
        "title": "RBI Monetary Tools, NITI Aayog & Global Institutions",
        "summary": "RBI (est. 1935, nationalized 1949, HQ Mumbai) manages Repo Rate (rate RBI lends to banks), Reverse Repo, CRR (cash parked with RBI), and SLR (liquid assets kept by banks). NITI Aayog (Jan 2015, chaired by PM) replaced the Planning Commission. UN (24 Oct 1945, New York; 5 permanent UNSC members: USA, UK, France, Russia, China); WHO & WTO (Geneva); UNESCO (Paris); IMF & World Bank (Bretton Woods 1944, Washington D.C.). Green Treaties: Ramsar Convention (1971 wetlands), Montreal Protocol (1987 ozone-depleting substances), Paris Agreement (2015 <2°C/1.5°C). UN SDG 3 = Good Health & Well-Being.",
        "key_terms": ["RBI (Repo, CRR, SLR)", "NITI Aayog (2015)", "WHO/WTO (Geneva) vs. UNESCO (Paris)", "Montreal (1987) & Ramsar (1971)", "UN SDG 3"],
        "trap": "WHO and WTO are headquartered in Geneva, UNESCO is in Paris, and the IMF & World Bank (Bretton Woods twins) are in Washington, D.C.",
        "icon": "🌍"
      },
      {
        "id": "c_nobel_science",
        "title": "Landmark Nobel Prizes in Psych, Econ & Neuroscience",
        "summary": "Economics: Daniel Kahneman (2002, Prospect Theory/heuristics), Richard Thaler (2017, Behavioral Economics & Nudge Theory), Claudia Goldin (2023, women's labor market gaps), Joel Mokyr, Philippe Aghion & Peter Howitt (2025, innovation-driven growth & creative destruction). Medicine/Neuroscience: Victor Ambros & Gary Ruvkun (2024, microRNA gene regulation), Mary Brunkow, Fred Ramsdell & Shimon Sakaguchi (2025, peripheral immune tolerance), Karl Deisseroth, Peter Hegemann & Georg Nagel (2026, optogenetics enabling light-controlled neuron switching).",
        "key_terms": ["Kahneman (2002) & Thaler (2017)", "Claudia Goldin (2023)", "Ambros & Ruvkun (2024 microRNA)", "2026 Medicine (Optogenetics)"],
        "trap": "Richard Thaler won in 2017 for Behavioral Economics (Nudges/mental accounting), whereas Claudia Goldin won in 2023 for historical gender labor market outcomes.",
        "icon": "🏅"
      }
    ]
  },

  // ==========================================
  // PART B: HUMAN RESOURCE MANAGEMENT (15 Marks)
  // ==========================================
  "hr_planning_job_analysis": {
    "unit": "Human Resource Management",
    "part": "B",
    "title": "HRP, Job Analysis & Job Design",
    "marks": 15,
    "concepts": [
      {
        "id": "c_jd_vs_js",
        "title": "Job Analysis (PAQ, CIT), JD vs. JS & HRP",
        "summary": "Job Analysis produces Job Description (JD: task-oriented duties, conditions, reporting lines) and Job Specification (JS: person-oriented KSAOs—Knowledge, Skills, Abilities, Other). Structured methods: Position Analysis Questionnaire (PAQ; McCormick, Jeanneret & Mecham—quantitative worker-oriented behaviors) and Critical Incident Technique (CIT; Flanagan—observed effective vs. ineffective behavioral incidents). HRP uses Delphi (expert demand forecasting), Markov Analysis (internal transition probability matrices tracking promotions/exits), Succession Planning, and Recruitment Yield Ratios.",
        "key_terms": ["JD (Tasks) vs. JS (KSAOs)", "PAQ (McCormick)", "CIT (Flanagan)", "Markov Analysis", "Yield Ratio"],
        "trap": "Markov Analysis models INTERNAL workforce supply transitions across job levels over time, NOT external labor market demand.",
        "icon": "📋"
      },
      {
        "id": "c_job_design",
        "title": "Job Simplification, Rotation, Enlargement & Enrichment",
        "summary": "Job Simplification breaks roles into repetitive micro-tasks (Taylorism). Job Rotation periodically shifts workers across lateral tasks. Job Enlargement (horizontal loading) adds more tasks of similar skill/authority. Job Enrichment (vertical loading; Herzberg) adds planning autonomy, decision control, and ownership.",
        "key_terms": ["Job Enlargement (Horizontal)", "Job Enrichment (Vertical)", "Job Rotation", "Job Simplification"],
        "trap": "Giving an assembly worker three more routine inspection steps at the same authority level is Enlargement; letting them schedule work and sign off on quality defects is Enrichment.",
        "icon": "🔄"
      }
    ]
  },

  "talent_acquisition": {
    "unit": "Human Resource Management",
    "part": "B",
    "title": "Recruitment, Selection & Legal Fairness",
    "marks": 15,
    "concepts": [
      {
        "id": "c_selection_methods",
        "title": "RJP, Structured/STAR Interviews & Assessment Centers",
        "summary": "Realistic Job Previews (RJP; Wanous) present positive and negative job realities upfront, lowering early voluntary turnover without reducing applicant quality. Structured interviews use standardized questions and behaviorally anchored rubrics, yielding far higher validity than unstructured interviews. Behavioral Description Interviews (BDI; STAR—Situation, Task, Action, Result) probe past behavior; Situational interviews pose hypothetical future dilemmas. GMA tests, Work Samples, and Assessment Centers (In-Basket administrative prioritization + Leaderless Group Discussions) show top criterion validity.",
        "key_terms": ["Realistic Job Preview (Wanous)", "BDI (STAR) vs. Situational", "In-Basket Exercise", "Work Sample Test"],
        "trap": "BDI asks about ACTUAL past episodes ('Tell me about a time...'), whereas Situational interviews ask about HYPOTHETICAL future actions ('What would you do if...').",
        "icon": "🤝"
      },
      {
        "id": "c_selection_metrics_law",
        "title": "Selection Ratio, Base Rate, Banding & Adverse Impact",
        "summary": "Selection Ratio (SR) = Hired / Applicants (lower SR yields greater selectivity/utility). Base Rate = proportion of current hires succeeding without the test. Banding treats score differences within the Standard Error of Measurement (SEM) as statistically equivalent to reduce adverse impact while preserving merit. Under Griggs v. Duke Power (1971), Disparate Treatment is intentional discrimination, whereas Disparate (Adverse) Impact occurs when a facially neutral test disproportionately screens out a protected group (4/5ths or 80% rule: subgroup selection rate < 80% of highest group's rate) without proven job-relatedness/business necessity.",
        "key_terms": ["Selection Ratio & Base Rate", "Sliding Banding (SEM)", "Griggs v. Duke Power", "4/5ths Adverse Impact Rule"],
        "trap": "Even if an employer has ZERO discriminatory intent, a selection test failing the 4/5ths (80%) rule triggers Disparate/Adverse Impact liability unless validated as job-related.",
        "icon": "⚖️"
      }
    ]
  },

  "training_development": {
    "unit": "Human Resource Management",
    "part": "B",
    "title": "Training Needs, Design & Evaluation",
    "marks": 15,
    "concepts": [
      {
        "id": "c_tna_addie_kirkpatrick",
        "title": "TNA (3 Levels), ADDIE & Kirkpatrick Evaluation",
        "summary": "Training Needs Analysis (TNA) diagnoses (1) Organizational (strategy/climate/resources), (2) Task/Operational (KSAOs needed for the job), and (3) Person (who needs training vs. non-training motivation/tool gaps). ADDIE = Analysis → Design → Development → Implementation → Evaluation. Kirkpatrick's 4 Levels: (1) Reaction (satisfaction smile sheets), (2) Learning (pre/post knowledge/skill acquisition), (3) Behavior (on-the-job transfer over months), (4) Results (business KPIs, ROI, turnover reduction).",
        "key_terms": ["TNA (Org, Task, Person)", "ADDIE Cycle", "Kirkpatrick 4 Levels", "Level 3 (Transfer) vs. Level 2 (Learning)"],
        "trap": "High Level 2 post-test scores immediately after a workshop do NOT guarantee Level 3 Behavior change if supervisor support and transfer climate on the job are hostile.",
        "icon": "📈"
      },
      {
        "id": "c_andragogy_transfer_bmt",
        "title": "Andragogy, Transfer of Training & Behavior Modeling",
        "summary": "Malcolm Knowles's Andragogy posits adult learners are self-directed, problem-centered, experience-rich, and internally motivated to learn immediately applicable skills. Transfer of Training includes Near Transfer (exact practiced tasks) vs. Far Transfer (adapting principles to novel problems) and Transfer Climate. Behavior Modeling Training (BMT; Bandura-based) sequences: (1) Modeling/instructional video, (2) Role-play practice, (3) Social reinforcement/feedback, and (4) Transfer planning. Vestibule training uses realistic off-line equipment simulators.",
        "key_terms": ["Knowles Andragogy", "Near vs. Far Transfer", "Behavior Modeling Training (BMT)", "Vestibule Training"],
        "trap": "Vestibule training simulates exact workplace machinery in a separate safe room off the production line—combining high physical fidelity with zero production risk.",
        "icon": "🛠️"
      }
    ]
  },

  "performance_management": {
    "unit": "Human Resource Management",
    "part": "B",
    "title": "Performance Management & Appraisal",
    "marks": 15,
    "concepts": [
      {
        "id": "c_bars_mbo_bsc",
        "title": "BARS, MBO, 360°, Forced Distribution & Balanced Scorecard",
        "summary": "BARS (Smith & Kendall) anchors numerical scale points with specific critical-incident behavioral descriptors. MBO (Drucker) aligns manager and employee through jointly agreed SMART targets. 360-Degree Feedback synthesizes multi-source ratings (self, supervisor, peers, subordinates, clients) best suited for development. Forced Distribution (Welch's Vitality Curve) ranks employees into fixed percentile buckets (e.g., 20-70-10). Balanced Scorecard (Kaplan & Norton) tracks 4 perspectives: Financial, Customer, Internal Processes, and Learning & Growth.",
        "key_terms": ["BARS (Critical Incidents)", "MBO (Drucker)", "360-Degree Feedback", "Forced Distribution", "Balanced Scorecard (4 Perspectives)"],
        "trap": "Using 360-degree peer/subordinate ratings strictly for administrative pay/firing decisions often breeds collusive inflation or retaliation; it achieves highest validity for developmental feedback.",
        "icon": "⚖️"
      },
      {
        "id": "c_rater_errors",
        "title": "Rater Biases & Cognitive Appraisal Errors",
        "summary": "Halo Effect: one standout positive trait inflates all unrelated ratings. Horn Effect: one negative flaw depresses all other dimensions. Central Tendency: clustering everyone around the midpoint. Leniency / Severity: uniformly rating too high or too harsh. Recency Error: disproportionately weighting the last few weeks over the full year. Contrast Error: distorting a candidate's rating upward or downward because of comparison to an immediately preceding candidate. Similar-to-Me Bias: favoring ratees sharing demographic/background traits.",
        "key_terms": ["Halo vs. Horn Effect", "Central Tendency", "Leniency vs. Severity", "Recency Error", "Contrast Error"],
        "trap": "An average performer rated poorly solely because they were evaluated right after a superstar suffers from CONTRAST ERROR, not the Horn Effect.",
        "icon": "👁️"
      }
    ]
  },

  "compensation_relations": {
    "unit": "Human Resource Management",
    "part": "B",
    "title": "Compensation, Equity & Industrial Relations",
    "marks": 15,
    "concepts": [
      {
        "id": "c_job_eval_pay",
        "title": "Job Evaluation, Broadbanding, Gainsharing & ESOPs",
        "summary": "Job Evaluation establishes INTERNAL pay equity by pricing job worth via Ranking, Classification/Grading, Factor Comparison, or Point-Factor (allocating weighted points across compensable factors like skill, effort, responsibility). Market salary surveys establish EXTERNAL equity. Broadbanding collapses numerous narrow pay grades into a few wide bands to encourage lateral skill growth. Gainsharing (Scanlon Plan, Rucker) shares facility-wide productivity/cost savings with employees; Profit-sharing ties payouts to firm net profits; ESOPs grant company equity ownership.",
        "key_terms": ["Point-Factor Method", "Internal vs. External Equity", "Broadbanding", "Gainsharing (Scanlon Plan)", "ESOPs"],
        "trap": "Gainsharing rewards group-level operational cost/productivity savings (even if overall corporate profits dip), whereas Profit-sharing distributes a share of bottom-line corporate profits.",
        "icon": "💰"
      },
      {
        "id": "c_ir_disputes",
        "title": "Collective Bargaining & Dispute Resolution",
        "summary": "Collective bargaining negotiates wages/conditions via Distributive (zero-sum) or Integrative (win-win) approaches. Third-party dispute resolution escalation: Conciliation (neutral third party facilitates communication between sides without proposing solutions), Mediation (neutral mediator actively recommends non-binding settlement terms), and Arbitration (neutral arbitrator holds hearings and issues a legally BINDING award).",
        "key_terms": ["Conciliation", "Mediation (Non-binding)", "Arbitration (Binding Award)", "Collective Bargaining", "EPF / Gratuity / ESI"],
        "trap": "Unlike Mediation (advisory/non-binding), Arbitration empowers the neutral third party to render a final, legally binding decision.",
        "icon": "🤝"
      }
    ]
  },

  // ==========================================
  // PART B: I/O PSYCHOLOGY (15 Marks)
  // ==========================================
  "io_history": {
    "unit": "I/O Psychology",
    "part": "B",
    "title": "History & Foundations of I/O Psychology",
    "marks": 15,
    "concepts": [
      {
        "id": "c_classical_io",
        "title": "Taylorism, Gilbreths, Fayol, Weber & Münsterberg",
        "summary": "F.W. Taylor's Scientific Management sought 'one best way' via time studies and piece-rate incentives. Frank & Lillian Gilbreth pioneered motion studies and 'Therbligs' (18 elemental motions) plus ergonomics. Henri Fayol defined 5 management functions (Planning, Organizing, Commanding, Coordinating, Controlling) and 14 principles; Max Weber theorized rational-legal Bureaucracy (rules, hierarchy, merit). Hugo Münsterberg ('Father of I/O Psychology') published Psychology and Industrial Efficiency (1913). Yerkes developed WWI Army Alpha (literate) & Beta (illiterate/non-English); WWII introduced the Army General Classification Test (AGCT).",
        "key_terms": ["Taylorism vs. Gilbreths (Therbligs)", "Fayol (14 Principles) & Weber", "Hugo Münsterberg (1913)", "Army Alpha/Beta & AGCT"],
        "trap": "While Taylor emphasized time study and piece-rate output, Frank and Lillian Gilbreth broke tasks into micro-motions ('Therbligs') to minimize fatigue; Lillian held a PhD in psychology.",
        "icon": "⏱️"
      },
      {
        "id": "c_hawthorne_studies",
        "title": "Hawthorne Studies & Bank Wiring Observation Room",
        "summary": "At Western Electric (1924–1932), Elton Mayo and Fritz Roethlisberger observed the Illumination and Relay Assembly Test Room studies—coining the Hawthorne Effect (social attention and observation raised productivity). Crucially, in the Bank Wiring Observation Room, workers informally enforced output norms, punishing over-producers ('rate-busters') and under-producers ('chisellers') despite piece-rate pay—proving informal group norms can override financial incentives.",
        "key_terms": ["Hawthorne Effect (Mayo)", "Relay Assembly Room", "Bank Wiring Room (Rate-Busters)", "Human Relations Movement"],
        "trap": "The Bank Wiring Observation Room showed workers RESTRICTED output to enforce informal social norms—disproving Taylor's purely economic-man incentive assumption.",
        "icon": "💡"
      }
    ]
  },

  "work_motivation": {
    "unit": "I/O Psychology",
    "part": "B",
    "title": "Work Motivation & Job Characteristics",
    "marks": 15,
    "concepts": [
      {
        "id": "c_content_theories",
        "title": "Maslow, Alderfer ERG, Herzberg, McClelland & Argyris",
        "summary": "Alderfer's ERG collapses Maslow into Existence, Relatedness, and Growth, allowing simultaneous needs AND Frustration–Regression (blocked higher needs trigger regression to lower needs). Herzberg: Hygiene factors prevent dissatisfaction; Motivators drive satisfaction. McClelland's Learned Needs: High nAch prefers moderate (50/50) calculated risks and rapid feedback; High nPow (institutionalized vs. personalized) seeks influence; High nAff seeks harmony. McGregor contrasted Theory X (coercive control) with Theory Y (self-direction). Chris Argyris's Basic Incongruity Thesis argues rigid bureaucratic controls force mature adults into passive, dependent, childlike roles.",
        "key_terms": ["Alderfer ERG (Frustration-Regression)", "McClelland (nAch/nPow/nAff)", "Herzberg Two-Factor", "McGregor Theory X/Y", "Argyris Basic Incongruity Thesis"],
        "trap": "High nAch employees do NOT want impossibly hard goals (too risky) or easy goals (no achievement pride)—they seek MODERATE, ~50% probability challenges with direct feedback.",
        "icon": "⚡"
      },
      {
        "id": "c_process_jcm",
        "title": "Vroom VIE, Adams Equity/Justice, Locke-Latham & JCM",
        "summary": "Vroom: Motivation = E × I × V (multiplicative: if any factor = 0, Motivation = 0). Adams' Equity Theory compares Output/Input to referent others (underpayment → anger/reduced input; overpayment → guilt/higher quality); Organizational Justice spans Distributive (outcome fairness), Procedural (decision rule consistency/voice), and Interactional (dignity & explanations). Locke & Latham: Specific, difficult goals + feedback + commitment outperform 'do your best'. Hackman-Oldham JCM: MPS = [(Skill Variety + Task Identity + Task Significance) / 3] × Autonomy × Feedback (zero Autonomy or Feedback collapses MPS to 0!).",
        "key_terms": ["Vroom (E × I × V)", "Organizational Justice (DPI)", "Locke & Latham Goal-Setting", "JCM MPS Formula"],
        "trap": "In Hackman-Oldham's MPS formula, Skill Variety, Task Identity, and Task Significance are AVERAGED, whereas Autonomy and Feedback are MULTIPLIED directly—so zero Autonomy yields MPS = 0.",
        "icon": "⚙️"
      }
    ]
  },

  "job_attitudes": {
    "unit": "I/O Psychology",
    "part": "B",
    "title": "Job Attitudes, Commitment, Values & OCB",
    "marks": 15,
    "concepts": [
      {
        "id": "c_jdi_commitment_pc",
        "title": "JDI, MSQ, Meyer-Allen Commitment & Psychological Contract",
        "summary": "Job satisfaction is measured via the Job Descriptive Index (JDI: 5 facets—work, pay, promotion, supervision, coworkers) and Minnesota Satisfaction Questionnaire (MSQ). Job satisfaction correlates moderately with job performance (r ≈ 0.30, stronger in complex roles; Judge et al.). Meyer & Allen: Affective ('want to'), Continuance ('need to' / sunk costs), Normative ('ought to'). Denise Rousseau's Psychological Contract distinguishes Transactional (short-term economic exchange) from Relational (long-term mutual loyalty) contracts; perceived Breach (cognitive gap) can escalate into Violation (intense anger/betrayal).",
        "key_terms": ["JDI (5 Facets) & MSQ", "Meyer & Allen (ACN)", "Psychological Contract (Rousseau)", "Breach vs. Violation", "Satisfaction–Performance (r ≈ 0.30)"],
        "trap": "Psychological Contract Breach is the cognitive recognition of an unfulfilled promise, whereas Violation is the intense emotional reaction of anger and betrayal that follows.",
        "icon": "🤝"
      },
      {
        "id": "c_ocb_cwb_values",
        "title": "Organ's 5 OCBs, CWB-I/O, Rokeach Values & SIP",
        "summary": "Dennis Organ's 5 OCB dimensions: Altruism (helping coworkers), Conscientiousness (exceeding attendance/rule norms), Courtesy (preventing work problems for others), Sportsmanship (tolerating inconveniences without complaining), and Civic Virtue (participating in firm governance). CWB splits into CWB-I (targeted at individuals: gossip, bullying) and CWB-O (targeted at organization: theft, sabotage, time-theft). Milton Rokeach separated Terminal Values (desired end-states like wisdom/security) from Instrumental Values (preferred modes of conduct like honesty/ambition). Salancik & Pfeffer's Social Information Processing (SIP) argues coworkers' social cues shape job attitudes.",
        "key_terms": ["Organ's 5 OCB Dimensions", "CWB-I vs. CWB-O", "Rokeach (Terminal vs. Instrumental)", "Social Information Processing (SIP)"],
        "trap": "Courtesy prevents future problems for others (e.g., giving advance notice before taking leave), whereas Altruism helps an already overloaded coworker in real time.",
        "icon": "🌟"
      }
    ]
  },

  "leadership_models": {
    "unit": "I/O Psychology",
    "part": "B",
    "title": "Leadership, Power & Conflict Management",
    "marks": 15,
    "concepts": [
      {
        "id": "c_behavior_contingency",
        "title": "Behavioral, Contingency, Path-Goal & Vroom-Yetton-Jago",
        "summary": "Traits predict leader emergence better than effectiveness. Ohio State (Initiating Structure vs. Consideration) & Michigan (Production vs. Employee-oriented) informed Blake & Mouton's Managerial Grid (9,9 Team Management; 9,1 Authority-Compliance; 1,9 Country Club; 1,1 Impoverished; 5,5 Middle-of-the-Road). Fiedler's LPC is fixed (Low LPC task-oriented excels in very high/low control; High LPC relationship-oriented excels in moderate control). Hersey-Blanchard SLT adapts Telling/Selling/Participating/Delegating to follower readiness (R1–R4). House's Path-Goal adjusts Directive/Supportive/Participative/Achievement styles to task ambiguity and follower locus of control. Vroom-Yetton-Jago guides decision participation (AI/AII/CI/CII/GII).",
        "key_terms": ["Blake-Mouton Grid (9,9)", "Fiedler LPC (Moderate Control)", "Hersey-Blanchard SLT (R1–R4)", "House Path-Goal", "Vroom-Yetton-Jago"],
        "trap": "Under House's Path-Goal Theory, Directive leadership HELPS when tasks are ambiguous, but becomes redundant and lowers satisfaction when highly experienced employees face clear, structured tasks.",
        "icon": "👑"
      },
      {
        "id": "c_transform_power_conflict",
        "title": "Transformational/LMX, Power Bases & Conflict Styles",
        "summary": "Bass Transformational (4 I's: Idealized Influence, Inspirational Motivation, Intellectual Stimulation, Individualized Consideration) vs. Transactional (Contingent Reward, MBE-Active monitors for errors, MBE-Passive intervenes only after problems). LMX (Graen): In-group vs. Out-group. Greenleaf: Servant Leadership. Implicit Leadership Theories (ILTs): follower cognitive prototypes. French & Raven's 5 Power Bases: Legitimate, Reward, Coercive (formal) vs. Expert, Referent (personal—drive commitment). Thomas-Kilmann Conflict (Assertiveness × Cooperativeness): Competing, Collaborating (win-win), Compromising, Avoiding, Accommodating. Negotiation: Distributive (fixed-pie) vs. Integrative (expanding value).",
        "key_terms": ["Bass 4 I's & MBE-A/MBE-P", "LMX Theory", "French & Raven (5 Bases)", "Thomas-Kilmann (5 Styles)", "Integrative vs. Distributive"],
        "trap": "Management-by-Exception Active (MBE-A) proactively watches for deviations to fix them early, whereas MBE-Passive waits until standards fail before intervening.",
        "icon": "🚀"
      }
    ]
  },

  "culture_stress": {
    "unit": "I/O Psychology",
    "part": "B",
    "title": "Teams, Culture, Change & Occupational Stress",
    "marks": 15,
    "concepts": [
      {
        "id": "c_teams_culture_cvf",
        "title": "Teams (Tuckman/Gersick), Schein & Competing Values (CVF)",
        "summary": "Tuckman: Forming → Storming → Norming → Performing → Adjourning. Gersick's Punctuated Equilibrium: temporary groups show inertia through Phase 1 until the exact temporal midpoint triggers radical restructuring into Phase 2. Work Group (neutral synergy, individual accountability) vs. Work Team (positive synergy, mutual accountability). Schein's 3 Culture Levels: Artifacts → Espoused Values → Basic Underlying Assumptions. Cameron & Quinn's Competing Values Framework (CVF) crosses Internal/External × Flexibility/Control: Clan (collaborative), Adhocracy (innovative), Market (competitive/results), Hierarchy (process/control). Climate = shared perceptions of policies; Culture = deeper assumptions.",
        "key_terms": ["Tuckman vs. Gersick Midpoint", "Schein 3 Levels", "Competing Values Framework (CVF)", "Climate vs. Culture"],
        "trap": "In Gersick's Punctuated Equilibrium Model, the transition burst happens at the MIDPOINT of the project's calendar deadline, regardless of how much work has been completed.",
        "icon": "🏢"
      },
      {
        "id": "c_change_od_stress",
        "title": "Change (Lewin/Kotter), OD & Job Strain (JDC/ERI/MBI)",
        "summary": "Lewin's 3-Step (Unfreeze → Change → Refreeze) & Force-Field Analysis (weakening restraining forces causes less defensiveness than merely pushing driving forces). Kotter's 8-Step starts with Urgency & Guiding Coalition. OD Interventions: Appreciative Inquiry (4-D strength-based: Discovery, Dream, Design, Destiny), T-Groups (sensitivity), Process Consultation (Schein), Survey Feedback. Stress models: Karasek's Job Demand–Control (high demands + low control = max strain), Siegrist's Effort–Reward Imbalance (high effort + low pay/esteem/security), Maslach Burnout (Emotional Exhaustion, Depersonalization, Reduced Personal Accomplishment), Hochschild's Emotional Labor (Surface Acting faking expressions vs. Deep Acting shifting inner feelings), and Amy Edmondson's Psychological Safety.",
        "key_terms": ["Lewin Force-Field & Kotter", "Appreciative Inquiry", "Karasek JDC & Siegrist ERI", "Maslach MBI (3 Dimensions)", "Surface vs. Deep Acting"],
        "trap": "In Force-Field Analysis, increasing driving forces alone often escalates counter-resistance; reducing RESTRAINING forces achieves smoother equilibrium shifts.",
        "icon": "🔥"
      }
    ]
  }
};
