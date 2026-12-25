// AAU GAT Practice Bank — MEDIUM Level (200 original questions)
// Authentic Addis Ababa University / Ethiopian National GAT (NGAT) 3-hour exam difficulty:
// Verbal (80), Quantitative (70), Analytical & Logical (50)
// Format per question: [prompt, options, correctIndex, explanation, optionalContext]
window.GAT_MEDIUM = {
  id: "medium",
  label: "Medium",
  title: "AAU GAT — Medium",
  durationSec: 180 * 60,
  sections: [
    {
      id: "med-verbal",
      name: "Verbal",
      label: "Verbal Reasoning",
      topics: [
        {
          t: "Synonyms & Antonyms",
          n: [
            "Look at root words and prefixes (e.g., pre- = before, im-/in- = not, bene- = good, mal- = bad).",
            "Watch carefully whether the question asks for same or opposite meaning."
          ],
          isPassage: false,
          q: [
            [
              "Choose the word closest in meaning to PRAGMATIC.",
              ["Idealistic", "Practical", "Reckless", "Indifferent"],
              1,
              "Pragmatic means dealing with things sensibly and realistically based on practical considerations."
            ],
            [
              "Choose the word closest in meaning to AMBIGUOUS.",
              ["Certain", "Open to multiple interpretations", "Outdated", "Excessive"],
              1,
              "Ambiguous means unclear or capable of being understood in more than one way."
            ],
            [
              "Choose the word most opposite in meaning to CANDID.",
              ["Honest", "Direct", "Secretive", "Polite"],
              2,
              "Candid means frank and open; 'Secretive' (evasive or hiding the truth) is the opposite."
            ],
            [
              "Choose the word most opposite in meaning to ALLEVIATE.",
              ["Relieve", "Aggravate", "Clarify", "Postpone"],
              1,
              "Alleviate means to make suffering or a problem less severe; aggravate means to make it worse."
            ],
            [
              "Choose the word closest in meaning to METICULOUS.",
              ["Careless", "Thorough", "Hasty", "Indifferent"],
              1,
              "Meticulous means showing great attention to detail, which matches 'Thorough'."
            ],
            [
              "Choose the word closest in meaning to MITIGATE.",
              ["Worsen", "Lessen", "Ignore", "Provoke"],
              1,
              "To mitigate is to make something less severe or painful, so 'Lessen' is closest."
            ],
            [
              "Choose the word closest in meaning to COHERENT.",
              ["Logical", "Fragmented", "Obscure", "Arbitrary"],
              0,
              "Coherent means clear, consistent, and logically connected."
            ],
            [
              "Choose the word closest in meaning to FEASIBLE.",
              ["Impossible", "Workable", "Hazardous", "Irrelevant"],
              1,
              "Feasible means possible and practical to achieve, matching 'Workable'."
            ],
            [
              "Choose the word closest in meaning to RESILIENT.",
              ["Brittle", "Adaptable", "Passive", "Timid"],
              1,
              "Resilient means able to recover quickly from difficulties, which aligns with 'Adaptable'."
            ],
            [
              "Choose the word closest in meaning to SCRUTINIZE.",
              ["Glance", "Examine", "Dismiss", "Conceal"],
              1,
              "To scrutinize is to examine or inspect closely and thoroughly."
            ],
            [
              "Choose the word closest in meaning to UNANIMOUS.",
              ["Divided", "Agreed by all", "Uncertain", "Delayed"],
              1,
              "Unanimous means all people involved are in full agreement."
            ],
            [
              "Choose the word closest in meaning to PRECEDENT.",
              ["Aftermath", "Prior example", "Prediction", "Obstacle"],
              1,
              "A precedent is an earlier event or decision that serves as a guide or example."
            ],
            [
              "Choose the word most opposite in meaning to BENEVOLENT.",
              ["Charitable", "Malicious", "Generous", "Sympathetic"],
              1,
              "Benevolent means kind and well-meaning; 'Malicious' means intending harm."
            ],
            [
              "Choose the word most opposite in meaning to CONCISE.",
              ["Brief", "Wordy", "Exact", "Clear"],
              1,
              "Concise means expressing much in few words; 'Wordy' means using too many words."
            ],
            [
              "Choose the word most opposite in meaning to PROSPER.",
              ["Thrive", "Decline", "Expand", "Succeed"],
              1,
              "To prosper is to flourish or succeed; to 'Decline' is to weaken or fail."
            ],
            [
              "Choose the word most opposite in meaning to TRANSPARENT.",
              ["Clear", "Opaque", "Fragile", "Honest"],
              1,
              "Transparent means clear or easy to see through; 'Opaque' means not letting light or clarity through."
            ],
            [
              "Choose the word most opposite in meaning to NOVICE.",
              ["Beginner", "Expert", "Student", "Assistant"],
              1,
              "A novice is a beginner; the opposite is an 'Expert'."
            ],
            [
              "Choose the word most opposite in meaning to MANDATORY.",
              ["Required", "Voluntary", "Urgent", "Official"],
              1,
              "Mandatory means required by rule; 'Voluntary' means done by choice."
            ],
            [
              "Choose the word most opposite in meaning to SCARCE.",
              ["Limited", "Plentiful", "Costly", "Hidden"],
              1,
              "Scarce means rare or insufficient; 'Plentiful' means existing in large quantities."
            ],
            [
              "Choose the word most opposite in meaning to VALIDATE.",
              ["Confirm", "Refute", "Support", "Approve"],
              1,
              "To validate is to confirm as true; to 'Refute' is to prove false."
            ]
          ]
        },
        {
          t: "Analogies",
          n: [
            "Identify the exact relationship type: degree, part-to-whole, cause-effect, worker-tool, or antonym."
          ],
          isPassage: false,
          q: [
            [
              "Architect : Blueprint :: Composer : ____",
              ["Stage", "Score", "Violin", "Audience"],
              1,
              "An architect creates a blueprint as the written plan for a building; a composer creates a musical score as the written plan for music."
            ],
            [
              "Drought : Famine :: Neglect : ____",
              ["Repair", "Deterioration", "Growth", "Celebration"],
              1,
              "Cause-and-effect relationship: prolonged drought causes famine, just as ongoing neglect causes deterioration."
            ],
            [
              "Chapter : Novel :: Scene : ____",
              ["Author", "Play", "Ticket", "Critic"],
              1,
              "Part-to-whole relationship: a chapter is a section of a novel; a scene is a section of a play."
            ],
            [
              "Thermometer : Temperature :: Barometer : ____",
              ["Humidity", "Air pressure", "Wind speed", "Rainfall"],
              1,
              "A thermometer measures temperature; a barometer measures atmospheric (air) pressure."
            ],
            [
              "Judge : Courtroom :: Curator : ____",
              ["Hospital", "Museum", "Laboratory", "Stadium"],
              1,
              "A judge presides in a courtroom; a curator manages collections in a museum."
            ],
            [
              "Frugal : Miserly :: Confident : ____",
              ["Timid", "Arrogant", "Honest", "Careful"],
              1,
              "Degree relationship: miserly is an extreme, negative form of frugal; arrogant is an extreme, negative form of confident."
            ],
            [
              "Vaccine : Disease :: Firewall : ____",
              ["Electricity", "Cyberattack", "Keyboard", "Printer"],
              1,
              "Protection relationship: a vaccine protects against disease; a firewall protects against cyberattack."
            ],
            [
              "Stanza : Poem :: Movement : ____",
              ["Sculpture", "Symphony", "Painting", "Novel"],
              1,
              "A stanza is a major division of a poem; a movement is a major division of a symphony."
            ],
            [
              "Opaque : Light :: Waterproof : ____",
              ["Sound", "Water", "Heat", "Air"],
              1,
              "Opaque blocks light from passing through; waterproof blocks water from passing through."
            ],
            [
              "Catalyst : Reaction :: Spark : ____",
              ["Ash", "Fire", "Smoke", "Water"],
              1,
              "A catalyst initiates or speeds up a reaction; a spark initiates a fire."
            ],
            [
              "Cartographer : Map :: Lexicographer : ____",
              ["Bridge", "Dictionary", "Telescope", "Calendar"],
              1,
              "A cartographer compiles maps; a lexicographer compiles dictionaries."
            ],
            [
              "Epilogue : Book :: Encore : ____",
              ["Rehearsal", "Concert", "Ticket", "Intermission"],
              1,
              "An epilogue comes at the end of a book; an encore comes at the end of a concert."
            ],
            [
              "Tributary : River :: Branch : ____",
              ["Root", "Tree", "Soil", "Leaf"],
              1,
              "A tributary flows into a larger river; a branch grows out from a tree."
            ],
            [
              "Amnesia : Memory :: Insomnia : ____",
              ["Appetite", "Sleep", "Vision", "Balance"],
              1,
              "Amnesia is the loss or lack of memory; insomnia is the inability to sleep."
            ],
            [
              "Scale : Weight :: Protractor : ____",
              ["Length", "Angle", "Volume", "Speed"],
              1,
              "A scale measures weight; a protractor measures angles."
            ],
            [
              "Hypothesis : Experiment :: Blueprint : ____",
              ["Demolition", "Construction", "Inspection", "Decoration"],
              1,
              "A hypothesis guides an experiment; a blueprint guides construction."
            ],
            [
              "Benevolent : Kind :: Malevolent : ____",
              ["Generous", "Cruel", "Cautious", "Polite"],
              1,
              "Benevolent is synonymous with kind; malevolent is synonymous with cruel or ill-willed."
            ],
            [
              "Oasis : Desert :: Island : ____",
              ["Mountain", "Ocean", "Forest", "Valley"],
              1,
              "An oasis is a fertile spot surrounded by desert; an island is land surrounded by ocean."
            ],
            [
              "Editorial : Newspaper :: Aria : ____",
              ["Opera", "Library", "Museum", "Gallery"],
              0,
              "An editorial is a featured piece in a newspaper; an aria is a featured solo piece in an opera."
            ],
            [
              "Friction : Motion :: Resistance : ____",
              ["Mass", "Current", "Color", "Volume"],
              1,
              "Friction opposes physical motion; electrical resistance opposes electric current."
            ]
          ]
        },
        {
          t: "Sentence Completion",
          n: [
            "Check both blanks together when a sentence has two blanks; a single mismatch eliminates the choice."
          ],
          isPassage: false,
          q: [
            [
              "Although the pilot study produced ____ results, the researchers cautioned that the sample size was too small to make ____ claims.",
              [
                "promising ... definitive",
                "alarming ... tentative",
                "identical ... brief",
                "irrelevant ... modest"
              ],
              0,
              "'Although' signals contrast: encouraging ('promising') early findings still cannot justify final ('definitive') claims with a tiny sample."
            ],
            [
              "Because the policy was drafted in haste, several ____ clauses forced administrators to issue repeated clarifications.",
              ["concise", "vague", "transparent", "routine"],
              1,
              "Clauses requiring repeated clarification must be unclear or 'vague'."
            ],
            [
              "Far from being ____ by the criticism, the engineering team treated the feedback as an opportunity to ____ its prototype.",
              [
                "encouraged ... abandon",
                "discouraged ... refine",
                "impressed ... ignore",
                "confused ... duplicate"
              ],
              1,
              "'Far from being' signals contrast with positive action: not discouraged, they used feedback to refine (improve) the prototype."
            ],
            [
              "Despite the ____ forecast, the field survey team proceeded with its measurements and completed the work ahead of schedule.",
              ["encouraging", "bleak", "accurate", "mild"],
              1,
              "'Despite' introduces contrast with completing work ahead of schedule, so the forecast was 'bleak' (unfavorable)."
            ],
            [
              "The dean's memo was praised for its ____: in just three paragraphs, it answered every question students had raised.",
              ["ambiguity", "brevity", "redundancy", "hesitation"],
              1,
              "Answering every question in just three paragraphs demonstrates 'brevity' (conciseness)."
            ],
            [
              "While the first witness offered a ____ account full of exact dates, the second speaker remained ____ about the timeline.",
              ["detailed ... vague", "brief ... thorough", "confused ... precise", "silent ... vocal"],
              0,
              "'While' contrasts a 'detailed' account (exact dates) with a 'vague' (unclear) one."
            ],
            [
              "To prevent bias in clinical trials, neither the patients nor the doctors knew who received the active drug—a ____ design.",
              ["single-step", "double-blind", "short-term", "open-label"],
              1,
              "When neither participants nor researchers know treatment assignments, it is a 'double-blind' design."
            ],
            [
              "The committee did not reject the proposal outright; instead, it ____ the vote until more budget figures were provided.",
              ["celebrated", "deferred", "enforced", "accelerated"],
              1,
              "Waiting for more budget figures means the committee 'deferred' (postponed) the vote."
            ],
            [
              "Her argument was ____ by recent satellite data, which confirmed the exact deforestation rates she had predicted.",
              ["undermined", "corroborated", "ignored", "complicated"],
              1,
              "Data confirming her prediction 'corroborated' (supported with evidence) her argument."
            ],
            [
              "Even a ____ error in the calibration of the telescope can ____ measurements of distant stars.",
              ["minor ... distort", "major ... verify", "frequent ... stabilize", "rare ... simplify"],
              0,
              "Even a minor calibration error can distort (skew) sensitive astronomical measurements."
            ],
            [
              "The new irrigation canal transformed once-____ farmland into a productive valley.",
              ["fertile", "arid", "crowded", "coastal"],
              1,
              "Irrigation is needed to transform 'arid' (dry) land into productive farmland."
            ],
            [
              "Because the two theories rely on ____ assumptions, they cannot both be completely true at the same time.",
              ["compatible", "contradictory", "identical", "flexible"],
              1,
              "If two theories cannot both be true simultaneously, their assumptions are 'contradictory'."
            ],
            [
              "Rather than ____ the symptoms of traffic congestion, planners must address its root causes.",
              ["worsening", "treating", "studying", "measuring"],
              1,
              "The contrast is between merely 'treating' surface symptoms and addressing root causes."
            ],
            [
              "The historian warned against ____ modern values onto ancient societies without understanding their context.",
              ["projecting", "removing", "hiding", "forgetting"],
              0,
              "'Projecting' modern values onto the past is the standard term for anachronistic judgment."
            ],
            [
              "Although the software update promised faster performance, users found it ____ and difficult to navigate.",
              ["intuitive", "cumbersome", "seamless", "compact"],
              1,
              "'Although' contrasts promised speed with being 'cumbersome' (clumsy/difficult to use)."
            ],
            [
              "Strict quality control ensures that ____ products are removed before shipment.",
              ["defective", "durable", "popular", "affordable"],
              0,
              "Quality control removes 'defective' (flawed) products."
            ],
            [
              "The speaker's ____ tone alienated listeners who had hoped for a cooperative discussion.",
              ["conciliatory", "combative", "welcoming", "modest"],
              1,
              "A 'combative' (hostile/argumentative) tone alienates people hoping for cooperation."
            ],
            [
              "In economics, scarcity forces societies to make ____ about how to allocate limited resources.",
              ["choices", "accidents", "delays", "promises"],
              0,
              "Scarcity of resources requires making 'choices' about allocation."
            ],
            [
              "The museum's restoration team worked to ____ the faded manuscript without altering its original ink.",
              ["preserve", "erase", "conceal", "replace"],
              0,
              "Restoration aims to 'preserve' fragile historical documents."
            ],
            [
              "Given the ____ of reliable rainfall in the region, drought-resistant crops are essential.",
              ["abundance", "scarcity", "predictability", "excess"],
              1,
              "Drought-resistant crops are needed when reliable rainfall is scarce ('scarcity')."
            ]
          ]
        },
        {
          t: "Reading Comprehension (1)",
          n: [
            "Directions: Read the passage carefully and answer the five questions based solely on what is stated or implied.",
            "Urban expansion in rapidly growing African capitals often outpaces the development of public transit systems. As cities spread outward, low-income residents frequently settle in peripheral neighborhoods where housing is more affordable, yet commutes to central job districts become longer and more expensive.",
            "Transportation economists argue that investing solely in wider roads rarely solves congestion in the long run. Instead, when road capacity expands without reliable mass transit, more drivers enter the network—a pattern known as induced demand. Cities that pair affordable housing policies with high-frequency bus rapid transit or rail corridors generally achieve more equitable mobility and lower emissions per passenger."
          ],
          isPassage: true,
          q: [
            [
              "Which statement best summarizes the author's primary argument?",
              [
                "Wider roads permanently eliminate traffic in growing cities.",
                "Addressing urban mobility requires combining mass transit with thoughtful housing policy rather than relying only on road expansion.",
                "Low-income residents prefer living far from their workplaces.",
                "Rail corridors are always cheaper than bus systems."
              ],
              1,
              "The passage argues against road-only expansion and endorses pairing affordable housing with reliable mass transit."
            ],
            [
              "Based on the passage, 'induced demand' occurs when:",
              [
                "Housing prices drop after new highways are built.",
                "Expanded road capacity encourages more people to drive, keeping congestion high.",
                "Commuters switch permanently from cars to bicycles.",
                "Employers relocate to peripheral neighborhoods."
              ],
              1,
              "Paragraph 2 defines induced demand as the pattern where adding road capacity without mass transit draws more drivers onto the network."
            ],
            [
              "What can be inferred about peripheral neighborhoods from the first paragraph?",
              [
                "They always have faster transit than city centers.",
                "They offer cheaper housing but often impose higher time and money costs for commuting.",
                "They contain most of the city's central job districts.",
                "They produce higher emissions because buses refuse to stop there."
              ],
              1,
              "Paragraph 1 contrasts affordable housing in outer areas with longer, more expensive commutes to central jobs."
            ],
            [
              "The tone of the passage is best described as:",
              ["sarcastic", "analytical and informative", "panicked", "nostalgic"],
              1,
              "The author calmly explains economic observations and policy trade-offs using neutral, evidence-based language."
            ],
            [
              "According to the passage, what two outcomes do cities achieve when they pair affordable housing with high-frequency mass transit?",
              [
                "Higher road tolls and slower trains",
                "More equitable mobility and lower emissions per passenger",
                "Smaller central job districts and higher fuel taxes",
                "Elimination of all private vehicles"
              ],
              1,
              "The final sentence states that such cities achieve more equitable mobility and lower emissions per passenger."
            ]
          ]
        },
        {
          t: "Reading Comprehension (2)",
          n: [
            "Directions: Read the passage carefully and answer the five questions based solely on what is stated or implied.",
            "Antibiotic resistance has emerged as one of the most urgent challenges in modern public health. When bacteria are exposed to antibiotics repeatedly—especially when patients stop taking prescribed doses early or when antibiotics are overused in livestock—strains that survive the treatment multiply and pass on protective genetic traits.",
            "Public health researchers emphasize that developing new drugs alone will not solve the problem because bacteria can evolve resistance to new compounds as well. Instead, hospitals and agricultural ministries must combine strict prescription stewardship, improved sanitation to prevent infections, and rapid diagnostic tests that distinguish bacterial illnesses from viral ones."
          ],
          isPassage: true,
          q: [
            [
              "What is the main cause of antibiotic resistance described in the first paragraph?",
              [
                "Using rapid diagnostic tests in clinics",
                "Repeated exposure of bacteria to antibiotics, including incomplete doses and livestock overuse",
                "Improved sanitation in hospitals",
                "Viral infections mutating into bacteria"
              ],
              1,
              "Paragraph 1 explains that repeated exposure—such as stopping doses early or overuse in livestock—allows resistant strains to survive and multiply."
            ],
            [
              "Why do researchers say developing new antibiotics alone is insufficient?",
              [
                "New antibiotics cannot be stored in hospitals.",
                "Bacteria can evolve resistance to new compounds too.",
                "Patients refuse to take new medications.",
                "Viral illnesses are cured by old antibiotics."
              ],
              1,
              "Paragraph 2 states that bacteria can evolve resistance to new compounds as well."
            ],
            [
              "What role do rapid diagnostic tests play in combating resistance?",
              [
                "They replace sanitation protocols.",
                "They help distinguish bacterial illnesses from viral ones so antibiotics are not misused.",
                "They speed up bacterial mutation.",
                "They increase antibiotic sales in agriculture."
              ],
              1,
              "Distinguishing bacterial from viral illnesses prevents unnecessary antibiotic prescriptions for viruses."
            ],
            [
              "In the second paragraph, 'stewardship' most nearly means:",
              ["careless distribution", "responsible management", "complete prohibition", "secretive pricing"],
              1,
              "'Prescription stewardship' refers to careful, responsible management of how antibiotics are prescribed."
            ],
            [
              "Which strategy is NOT mentioned in the passage as part of the solution?",
              [
                "Strict prescription stewardship",
                "Improved sanitation",
                "Rapid diagnostic testing",
                "Mandatory quarantine of all livestock"
              ],
              3,
              "Stewardship, sanitation, and rapid diagnostics are mentioned; mandatory quarantine of all livestock is not."
            ]
          ]
        },
        {
          t: "Reading Comprehension (3)",
          n: [
            "Directions: Read the passage carefully and answer the five questions based solely on what is stated or implied.",
            "Peer review is the cornerstone of academic publishing, yet scholars have long debated its limitations. In the traditional single-blind model, reviewers know the authors' identities while authors do not know who reviewed their manuscript. Critics point out that knowing an author's name or prestigious institution can unconsciously bias a reviewer's evaluation.",
            "To reduce such bias, many journals have adopted double-blind peer review, concealing both author and reviewer identities. While double-blind review improves fairness for early-career researchers and scholars from smaller institutions, it is not foolproof: in specialized subfields, reviewers can sometimes guess an author's identity from cited datasets or distinctive writing styles."
          ],
          isPassage: true,
          q: [
            [
              "What is the primary difference between single-blind and double-blind peer review?",
              [
                "Single-blind review pays reviewers, while double-blind does not.",
                "In single-blind review, reviewers know the authors' identities; in double-blind, both sides' identities are concealed.",
                "Double-blind review removes the need for editors.",
                "Single-blind review publishes papers before checking them."
              ],
              1,
              "Paragraph 1 and 2 contrast single-blind (reviewers know authors) with double-blind (both identities concealed)."
            ],
            [
              "Who particularly benefits from double-blind peer review according to the passage?",
              [
                "Only senior professors at large universities",
                "Early-career researchers and scholars from smaller institutions",
                "Journal advertisers",
                "Authors who refuse to cite datasets"
              ],
              1,
              "Paragraph 2 states that double-blind review improves fairness for early-career researchers and scholars from smaller institutions."
            ],
            [
              "Why is double-blind review described as 'not foolproof'?",
              [
                "Authors always reveal their names in the title.",
                "Reviewers in specialized subfields can sometimes guess the author from cited datasets or writing style.",
                "Editors refuse to hide author names.",
                "It takes ten years to complete."
              ],
              1,
              "The final sentence notes that reviewers may still guess identities from cited datasets or distinctive writing styles."
            ],
            [
              "In the first paragraph, 'prestigious' is closest in meaning to:",
              ["unknown", "highly respected", "underfunded", "temporary"],
              1,
              "A prestigious institution is one that is widely respected and renowned."
            ],
            [
              "The author's attitude toward double-blind peer review is best described as:",
              [
                "Enthusiastically uncritical",
                "Balanced, recognizing both its benefits and its practical limits",
                "Completely dismissive",
                "Indifferent"
              ],
              1,
              "The author notes that it improves fairness while acknowledging it is not foolproof."
            ]
          ]
        },
        {
          t: "Reading Comprehension (4)",
          n: [
            "Directions: Read the passage carefully and answer the five questions based solely on what is stated or implied.",
            "Highland wetlands act as natural sponges during seasonal monsoons, absorbing heavy rainfall and releasing water gradually into downstream rivers throughout the dry season. When wetlands are drained for construction or intensive farming, peak floodwaters surge more rapidly after storms, and dry-season streamflows drop sharply.",
            "Hydrologists studying watershed restoration have found that protecting remaining marshes is far more cost-effective than building concrete floodwalls downstream. Restoring native sedges and restricting drainage ditches not only stabilizes water supply for rural communities but also filters agricultural runoff before it reaches municipal reservoirs."
          ],
          isPassage: true,
          q: [
            [
              "Why does the author compare highland wetlands to 'natural sponges'?",
              [
                "Because they are soft to walk on",
                "Because they absorb heavy seasonal rainfall and release it gradually during dry months",
                "Because they grow only near oceans",
                "Because they evaporate all rainwater immediately"
              ],
              1,
              "Paragraph 1 explains that wetlands absorb heavy rain and release water gradually into rivers during the dry season."
            ],
            [
              "What happens when highland wetlands are drained?",
              [
                "Dry-season streamflows increase.",
                "Peak floodwaters surge faster after storms and dry-season flows drop.",
                "Concrete floodwalls become unnecessary.",
                "Agricultural runoff disappears."
              ],
              1,
              "Paragraph 1 states that draining wetlands causes peak floodwaters to surge more rapidly and dry-season streamflows to drop sharply."
            ],
            [
              "According to hydrologists, how does protecting marshes compare to building concrete floodwalls?",
              [
                "Marshes are more expensive to maintain.",
                "Protecting marshes is far more cost-effective.",
                "Concrete floodwalls filter agricultural runoff better.",
                "Both cost the exact same amount."
              ],
              1,
              "Paragraph 2 states that protecting remaining marshes is far more cost-effective than building concrete floodwalls."
            ],
            [
              "Which additional benefit of wetland restoration is mentioned in the final sentence?",
              [
                "Generating hydroelectric power",
                "Filtering agricultural runoff before it reaches municipal reservoirs",
                "Creating shipping ports for large vessels",
                "Increasing monsoon rainfall"
              ],
              1,
              "The final sentence notes that restoration filters agricultural runoff before it reaches municipal reservoirs."
            ],
            [
              "In the second paragraph, 'stabilizes' most nearly means:",
              ["makes steady and reliable", "eliminates completely", "pollutes", "doubles in cost"],
              0,
              "'Stabilizes water supply' means making the water supply steady and reliable across seasons."
            ]
          ]
        }
      ]
    },
    {
      id: "med-quant",
      name: "Quantitative",
      label: "Quantitative Reasoning",
      topics: [
        {
          t: "Arithmetic & Word Problems",
          n: [
            "Successive percent changes multiply: a +20% then −10% change gives 1.20 × 0.90 = 1.08 (+8%).",
            "Work rate formula: Combined rate = 1/a + 1/b."
          ],
          isPassage: false,
          q: [
            [
              "A laptop's price increases by 20% in July and then decreases by 10% in September. Compared with its original price, the final price is:",
              ["8% higher", "10% higher", "12% higher", "Equal to the original"],
              0,
              "1.20 × 0.90 = 1.08, which is 8% higher than the original price."
            ],
            [
              "Pipe A fills a tank in 6 hours and Pipe B fills the same tank in 3 hours. Working together, how many hours do they take to fill the tank?",
              ["1.5 hours", "2 hours", "2.5 hours", "4.5 hours"],
              1,
              "Combined rate = 1/6 + 1/3 = 1/6 + 2/6 = 3/6 = 1/2 tank per hour, so time = 2 hours."
            ],
            [
              "Two cars leave the same point traveling in opposite directions at 55 km/h and 65 km/h. After how many hours will they be 300 km apart?",
              ["2 hours", "2.5 hours", "3 hours", "3.5 hours"],
              1,
              "Relative speed = 55 + 65 = 120 km/h. Time = 300 ÷ 120 = 2.5 hours."
            ],
            [
              "The average of five test scores is 78. After a sixth score is added, the average rises to 80. What was the sixth score?",
              ["84", "86", "88", "90"],
              3,
              "Total for 5 scores = 5 × 78 = 390. Total for 6 scores = 6 × 80 = 480. Sixth score = 480 − 390 = 90."
            ],
            [
              "A merchant buys an item for 400 birr and sells it for 500 birr. What is the percentage profit?",
              ["20%", "25%", "30%", "40%"],
              1,
              "Profit = 500 − 400 = 100 birr. Percentage profit = (100 ÷ 400) × 100% = 25%."
            ],
            [
              "If 3/5 of a number is 45, what is 2/3 of that same number?",
              ["40", "45", "50", "55"],
              2,
              "Number = 45 × (5/3) = 75. Then (2/3) × 75 = 50."
            ],
            [
              "A sum of 2,000 birr is invested at 8% simple annual interest. How much total interest is earned after 3 years?",
              ["400 birr", "440 birr", "480 birr", "520 birr"],
              2,
              "Simple interest = P × r × t = 2000 × 0.08 × 3 = 480 birr."
            ],
            [
              "A mixture of 40 liters of milk and water contains 15% water. How many liters of milk are in the mixture?",
              ["6 liters", "30 liters", "34 liters", "36 liters"],
              2,
              "Water = 0.15 × 40 = 6 liters. Milk = 40 − 6 = 34 liters."
            ],
            [
              "Twelve workers can pave a road in 10 days. Working at the same rate, how many days would 15 workers take?",
              ["6 days", "7.5 days", "8 days", "12.5 days"],
              2,
              "Total worker-days = 12 × 10 = 120. With 15 workers: 120 ÷ 15 = 8 days."
            ],
            [
              "If a : b = 3 : 4 and b : c = 2 : 5, what is the ratio a : c?",
              ["3 : 5", "3 : 10", "6 : 15", "4 : 5"],
              1,
              "Multiply b : c by 2 so b matches: b : c = 4 : 10. Thus a : b : c = 3 : 4 : 10, so a : c = 3 : 10."
            ],
            [
              "A train 150 m long passes a utility pole in 10 seconds. What is the train's speed in km/h?",
              ["36 km/h", "45 km/h", "54 km/h", "60 km/h"],
              2,
              "Speed = 150 ÷ 10 = 15 m/s. Convert to km/h: 15 × (3600 ÷ 1000) = 15 × 3.6 = 54 km/h."
            ],
            [
              "After a 20% discount, a textbook costs 360 birr. What was its original price before the discount?",
              ["420 birr", "432 birr", "450 birr", "480 birr"],
              2,
              "80% of original = 360 ⇒ Original = 360 ÷ 0.80 = 450 birr."
            ],
            [
              "What is the unit (ones) digit of 7⁴ + 3²?",
              ["0", "2", "4", "8"],
              0,
              "7⁴ = 2401 (ends in 1) and 3² = 9 (ends in 9). 1 + 9 = 10, so the unit digit is 0."
            ],
            [
              "A cyclist rides 24 km at 12 km/h and returns along the same route at 8 km/h. What is the average speed for the round trip?",
              ["9.2 km/h", "9.6 km/h", "10.0 km/h", "10.4 km/h"],
              1,
              "Total distance = 48 km. Time = 24/12 + 24/8 = 2 + 3 = 5 hours. Average speed = 48 ÷ 5 = 9.6 km/h."
            ],
            [
              "If the numerator of a fraction is increased by 20% and the denominator is decreased by 20%, the new fraction is what multiple of the original?",
              ["1.0", "1.2", "1.5", "1.6"],
              2,
              "New / Original = 1.20 / 0.80 = 1.5."
            ],
            [
              "A student spends 1/3 of her allowance on books and 1/4 on transport, leaving 250 birr. What was her total allowance?",
              ["500 birr", "550 birr", "600 birr", "750 birr"],
              2,
              "Fraction spent = 1/3 + 1/4 = 7/12. Remaining 5/12 = 250 ⇒ Total = 250 × (12/5) = 600 birr."
            ],
            [
              "How many integers between 1 and 100 inclusive are divisible by both 3 and 4?",
              ["6", "8", "9", "12"],
              1,
              "Divisible by both 3 and 4 means divisible by LCM(3, 4) = 12. Multiples of 12 up to 100: 12, 24, ..., 96 (100 ÷ 12 = 8)."
            ],
            [
              "A machine produces 180 bottles in 45 minutes. How many bottles does it produce in 2 hours and 15 minutes?",
              ["480", "520", "540", "600"],
              2,
              "Rate = 180 ÷ 45 = 4 bottles/min. 2 hours 15 minutes = 135 minutes. 135 × 4 = 540 bottles."
            ],
            [
              "If x is 25% greater than y, then y is what percent less than x?",
              ["15%", "20%", "25%", "30%"],
              1,
              "Let y = 100, then x = 125. Difference = 25. Percent less than x = (25 ÷ 125) × 100% = 20%."
            ],
            [
              "Three friends share 1,350 birr in the ratio 2 : 3 : 4. What is the difference between the largest and smallest shares?",
              ["150 birr", "250 birr", "300 birr", "450 birr"],
              2,
              "Total parts = 9. 1 part = 1350 ÷ 9 = 150. Difference = (4 − 2) × 150 = 300 birr."
            ],
            [
              "A pump fills a pool in 4 hours, while a drain empties it in 12 hours. If both are open, how long does it take to fill the pool?",
              ["5 hours", "6 hours", "8 hours", "9 hours"],
              1,
              "Net rate = 1/4 − 1/12 = 2/12 = 1/6 pool/hour, so it takes 6 hours."
            ],
            [
              "The population of a town grows by 10% per year. If it is 10,000 today, what will it be in 2 years?",
              ["12,000", "12,100", "12,200", "12,500"],
              1,
              "10,000 × 1.10 × 1.10 = 12,100."
            ],
            [
              "What is the value of (0.25 × 48) + (0.75 × 48)?",
              ["36", "40", "48", "54"],
              2,
              "Factor out 48: (0.25 + 0.75) × 48 = 1 × 48 = 48."
            ],
            [
              "A shopkeeper sells two phones for 2,400 birr each: one at a 20% profit and the other at a 20% loss. What is the overall net result?",
              ["No profit, no loss", "200 birr profit", "200 birr loss", "100 birr loss"],
              2,
              "Cost 1 = 2400 / 1.2 = 2000; Cost 2 = 2400 / 0.8 = 3000. Total cost = 5000, total revenue = 4800 ⇒ 200 birr loss."
            ],
            [
              "If 4^(x) = 64, what is the value of 2^(x + 1)?",
              ["8", "12", "16", "32"],
              2,
              "4³ = 64 ⇒ x = 3. Then 2^(3+1) = 2⁴ = 16."
            ]
          ]
        },
        {
          t: "Algebra & Geometry",
          n: [
            "Factor quadratics as (x − r1)(x − r2) = 0; sum of roots = −b/a and product = c/a.",
            "Right triangle Pythagorean theorem: a² + b² = c²."
          ],
          isPassage: false,
          q: [
            [
              "If 2x + y = 13 and x − y = 2, what is the value of y?",
              ["2", "3", "4", "5"],
              1,
              "Add both equations: 3x = 15 ⇒ x = 5. Substitute into x − y = 2: 5 − y = 2 ⇒ y = 3."
            ],
            [
              "What is the sum of the roots of the quadratic equation x² − 9x + 14 = 0?",
              ["−9", "7", "9", "14"],
              2,
              "Factoring gives (x − 7)(x − 2) = 0, so roots are 7 and 2. Their sum is 7 + 2 = 9."
            ],
            [
              "A right triangle has legs of length 9 cm and 12 cm. What is the length of its hypotenuse?",
              ["13 cm", "14 cm", "15 cm", "18 cm"],
              2,
              "By Pythagoras: c² = 9² + 12² = 81 + 144 = 225, so c = √225 = 15 cm."
            ],
            [
              "A cylinder has radius 3 cm and height 10 cm. In terms of π, what is its volume?",
              ["30π cm³", "60π cm³", "90π cm³", "100π cm³"],
              2,
              "Volume = πr²h = π × 3² × 10 = 90π cm³."
            ],
            [
              "If x + y = 10 and xy = 21, what is x² + y²?",
              ["42", "58", "79", "100"],
              1,
              "x² + y² = (x + y)² − 2xy = 10² − 2(21) = 100 − 42 = 58."
            ],
            [
              "What is the slope of the line passing through (2, 5) and (6, 17)?",
              ["2", "3", "4", "6"],
              1,
              "Slope = (17 − 5) ÷ (6 − 2) = 12 ÷ 4 = 3."
            ],
            [
              "If |2x − 5| = 9, what is the sum of all possible values of x?",
              ["2", "5", "7", "9"],
              1,
              "2x − 5 = 9 ⇒ x = 7, or 2x − 5 = −9 ⇒ x = −2. Sum = 7 + (−2) = 5."
            ],
            [
              "A rectangle's length is 3 cm more than its width. If its perimeter is 34 cm, what is its area?",
              ["60 cm²", "66 cm²", "70 cm²", "72 cm²"],
              2,
              "2(w + w + 3) = 34 ⇒ 2w + 3 = 17 ⇒ w = 7, l = 10. Area = 7 × 10 = 70 cm²."
            ],
            [
              "What is the sum of the interior angles of a regular hexagon (6-sided polygon)?",
              ["540°", "600°", "720°", "900°"],
              2,
              "Sum = (n − 2) × 180° = (6 − 2) × 180° = 720°."
            ],
            [
              "If f(x) = 3x² − 2x + 1, what is f(−2)?",
              ["9", "13", "17", "21"],
              2,
              "f(−2) = 3(4) − 2(−2) + 1 = 12 + 4 + 1 = 17."
            ],
            [
              "The radius of a circle is doubled. By what factor does its area increase?",
              ["2", "3", "4", "8"],
              2,
              "Area = πr². Doubling r multiplies r² by 2² = 4."
            ],
            [
              "Solve for x: (x − 1)/2 + (x − 1)/3 = 5.",
              ["5", "6", "7", "8"],
              2,
              "Combine fractions: 5(x − 1)/6 = 5 ⇒ x − 1 = 6 ⇒ x = 7."
            ],
            [
              "A ladder 10 m long leans against a vertical wall with its base 6 m from the wall. How high up the wall does it reach?",
              ["4 m", "7 m", "8 m", "9 m"],
              2,
              "By Pythagoras: h = √(10² − 6²) = √(100 − 36) = √64 = 8 m."
            ],
            [
              "If 2x − 3y = 12 and x = 9, what is the value of y?",
              ["1", "2", "3", "4"],
              1,
              "2(9) − 3y = 12 ⇒ 18 − 3y = 12 ⇒ 3y = 6 ⇒ y = 2."
            ],
            [
              "What is the perimeter of an equilateral triangle whose area is 9√3 cm²?",
              ["9 cm", "12 cm", "18 cm", "27 cm"],
              2,
              "Area = (√3/4)s² = 9√3 ⇒ s² = 36 ⇒ s = 6 cm. Perimeter = 3 × 6 = 18 cm."
            ],
            [
              "What is the x-intercept of the line 3x + 4y = 24?",
              ["(6, 0)", "(8, 0)", "(0, 6)", "(0, 8)"],
              1,
              "Set y = 0: 3x = 24 ⇒ x = 8, so the x-intercept is (8, 0)."
            ],
            [
              "If the product of two consecutive even integers is 48, what is their sum (assuming both are positive)?",
              ["12", "14", "16", "18"],
              1,
              "6 × 8 = 48, so the integers are 6 and 8. Their sum is 6 + 8 = 14."
            ],
            [
              "A circle is inscribed in a square of side 10 cm. What is the area of the circle in terms of π?",
              ["10π cm²", "25π cm²", "50π cm²", "100π cm²"],
              1,
              "Diameter = 10 cm, so radius r = 5 cm. Area = πr² = 25π cm²."
            ],
            [
              "If 3^(2x) = 81, what is x?",
              ["1", "2", "3", "4"],
              1,
              "81 = 3⁴, so 2x = 4 ⇒ x = 2."
            ],
            [
              "A trapezoid has parallel bases of 8 cm and 14 cm and height 5 cm. What is its area?",
              ["45 cm²", "55 cm²", "65 cm²", "110 cm²"],
              1,
              "Area = ((8 + 14) / 2) × 5 = 11 × 5 = 55 cm²."
            ],
            [
              "If (x + 2)² = 49 and x > 0, what is x?",
              ["3", "5", "7", "9"],
              1,
              "x + 2 = 7 (since x > 0), so x = 5."
            ],
            [
              "What is the distance between the points (1, 2) and (4, 6) in the coordinate plane?",
              ["3", "4", "5", "7"],
              2,
              "Distance = √((4 − 1)² + (6 − 2)²) = √(3² + 4²) = √25 = 5."
            ],
            [
              "A cube has a total surface area of 150 cm². What is its volume?",
              ["25 cm³", "100 cm³", "125 cm³", "150 cm³"],
              2,
              "6s² = 150 ⇒ s² = 25 ⇒ s = 5 cm. Volume = 5³ = 125 cm³."
            ],
            [
              "Solve the inequality: 5 − 2x ≤ 11.",
              ["x ≥ −3", "x ≤ −3", "x ≥ 3", "x ≤ 3"],
              0,
              "−2x ≤ 6 ⇒ divide by −2 and flip inequality: x ≥ −3."
            ],
            [
              "In a 30°-60°-90° right triangle, the side opposite 30° is 5 cm. What is the length of the hypotenuse?",
              ["5 cm", "5√3 cm", "10 cm", "15 cm"],
              2,
              "In a 30°-60°-90° triangle, the hypotenuse is twice the side opposite 30°: 2 × 5 = 10 cm."
            ]
          ]
        },
        {
          t: "Statistics & Probability",
          n: [
            "For independent events, P(A and B) = P(A) × P(B).",
            "Combinations C(n, k) count selections where order does not matter."
          ],
          isPassage: false,
          q: [
            [
              "If a dataset has variance 25, what is its standard deviation after adding 10 to every data value?",
              ["5", "10", "15", "35"],
              0,
              "Adding a constant shifts every value equally and does not change spread. Standard deviation = √25 = 5."
            ],
            [
              "A committee of 2 students is chosen from 6 applicants. How many different committees are possible?",
              ["12", "15", "30", "36"],
              1,
              "Order does not matter: C(6, 2) = (6 × 5) ÷ 2 = 15."
            ],
            [
              "Based on the table, what percentage of the surveyed graduates passed the exam?",
              ["60%", "65%", "70%", "75%"],
              2,
              "Total passed = 54 + 86 = 140. Total surveyed = 200. Percentage = 140 ÷ 200 = 70%.",
              "Mock GAT Results Table (200 Graduates):\n• Science:    Passed = 54 | Failed = 26 | Total = 80\n• Social Sci: Passed = 86 | Failed = 34 | Total = 120\n• Total:      Passed = 140| Failed = 60 | Total = 200"
            ],
            [
              "Using the same table, if one graduate is selected at random from those who failed, what is the probability the graduate is from Science?",
              ["13/30", "26/80", "26/200", "17/30"],
              0,
              "Among the 60 graduates who failed, 26 are from Science. P(Science | Failed) = 26/60 = 13/30."
            ],
            [
              "Two fair six-sided dice are rolled. What is the probability that the sum of the two dice is 7?",
              ["1/12", "1/9", "1/6", "7/36"],
              2,
              "Pairs summing to 7: (1,6), (2,5), (3,4), (4,3), (5,2), (6,1) — 6 out of 36 outcomes = 1/6."
            ],
            [
              "A fair coin is flipped 3 times. What is the probability of getting all 3 heads?",
              ["1/8", "1/6", "1/4", "3/8"],
              0,
              "P(HHH) = (1/2) × (1/2) × (1/2) = 1/8."
            ],
            [
              "How many 3-letter codes can be formed from the letters A, B, C, D, E if repetition of letters is NOT allowed?",
              ["15", "60", "120", "125"],
              1,
              "5 × 4 × 3 = 60."
            ],
            [
              "The mean of 8 numbers is 15. If one number, 29, is removed, what is the mean of the remaining 7 numbers?",
              ["12", "13", "14", "15"],
              1,
              "Total of 8 numbers = 8 × 15 = 120. After removing 29, sum = 91. New mean = 91 ÷ 7 = 13."
            ],
            [
              "A box contains 5 red and 3 blue balls. Two balls are drawn without replacement. What is the probability both are red?",
              ["5/14", "25/64", "5/16", "3/14"],
              0,
              "P(both red) = (5/8) × (4/7) = 20/56 = 5/14."
            ],
            [
              "If every value in a dataset is multiplied by 3, how does the standard deviation change?",
              ["It stays the same.", "It increases by 3.", "It is multiplied by 3.", "It is multiplied by 9."],
              2,
              "Multiplying all data values by k multiplies the standard deviation by |k|, so it is multiplied by 3."
            ],
            [
              "In a class of 50 students, 30 study French, 25 study Arabic, and 10 study both. If a student is chosen at random, what is the probability the student studies at least one of these languages?",
              ["0.75", "0.80", "0.90", "0.95"],
              2,
              "At least one = 30 + 25 − 10 = 45. Probability = 45/50 = 0.90."
            ],
            [
              "How many ways can 4 people sit in a row of 4 chairs?",
              ["12", "16", "24", "32"],
              2,
              "4! = 4 × 3 × 2 × 1 = 24."
            ],
            [
              "A card is drawn from a standard 52-card deck. What is the probability it is a heart OR a king?",
              ["13/52", "16/52", "17/52", "4/52"],
              1,
              "13 hearts + 4 kings − 1 king of hearts = 16 favorable cards, so 16/52."
            ],
            [
              "For the dataset {2, 4, 4, 6, 8, 12}, which statement is true?",
              ["Mean > Median", "Mean < Median", "Mean = Median", "Mode > Mean"],
              0,
              "Mean = 36/6 = 6. Median = (4 + 6)/2 = 5. Thus Mean > Median."
            ],
            [
              "A student answers 2 multiple-choice questions by guessing; each has 4 choices. What is the probability of getting both right?",
              ["1/4", "1/8", "1/16", "1/2"],
              2,
              "(1/4) × (1/4) = 1/16."
            ],
            [
              "A committee of 3 is to be chosen from 5 women and 4 men, with 2 women and 1 man. How many committees are possible?",
              ["20", "30", "40", "60"],
              2,
              "C(5, 2) × C(4, 1) = 10 × 4 = 40."
            ],
            [
              "The probability that Team A wins is 0.6, and the probability that Team B wins in a separate match is 0.5 (independent). What is the probability that at least one wins?",
              ["0.30", "0.70", "0.80", "0.90"],
              2,
              "P(at least one) = 1 − P(neither) = 1 − (0.4 × 0.5) = 1 − 0.20 = 0.80."
            ],
            [
              "In a weighted average, Homework is 30% and Exam is 70%. A student scores 90 on Homework and 80 on the Exam. What is the final score?",
              ["82", "83", "84", "85"],
              1,
              "0.30(90) + 0.70(80) = 27 + 56 = 83."
            ],
            [
              "What is the interquartile range (IQR) if Q1 = 22, Median = 30, and Q3 = 41?",
              ["8", "11", "19", "22"],
              2,
              "IQR = Q3 − Q1 = 41 − 22 = 19."
            ],
            [
              "A jar has 6 green and 4 white marbles. One marble is drawn, NOT replaced, and a second is drawn. What is the probability the first is green and the second is white?",
              ["4/15", "6/25", "1/3", "2/5"],
              0,
              "(6/10) × (4/9) = 24/90 = 4/15."
            ]
          ]
        }
      ]
    },
    {
      id: "med-logical",
      name: "Logical & Analytical",
      label: "Analytical & Logical Reasoning",
      topics: [
        {
          t: "Ordering & Grouping Games",
          n: [
            "Write out the slots (1–5) and apply 'before/after' and 'not adjacent' rules strictly."
          ],
          isPassage: false,
          q: [
            [
              "Which of the following is a valid order of presentations from 1st to 5th?",
              [
                "P, Q, R, S, T",
                "Q, S, P, T, R",
                "S, P, Q, T, R",
                "P, S, T, Q, R"
              ],
              2,
              "In 'S, P, Q, T, R': P is immediately before Q, R is after T, and S is not 3rd (it is 1st). All other choices violate at least one rule.",
              "Scheduling Rules (5 presentations: P, Q, R, S, T):\n• P must be presented immediately before Q (PQ block).\n• R must be presented sometime after T.\n• S cannot be 3rd."
            ],
            [
              "Using the same rules, if T is scheduled 1st and S is scheduled 4th, which presentation must be 5th?",
              ["P", "Q", "R", "T"],
              2,
              "With T in slot 1 and S in slot 4, the PQ block must take slots 2–3. That leaves only slot 5 for R (which is also after T)."
            ],
            [
              "Using the same rules, what is the latest slot the PQ block's first member (P) can occupy if R is 5th?",
              ["1st", "2nd", "3rd", "4th"],
              2,
              "Since P is immediately before Q and R is 5th, PQ can occupy slots 3–4 at the latest (leaving T and S for slots 1–2 with S ≠ 3). Thus P is at latest 3rd."
            ],
            [
              "Using the same rules (P immediately before Q; R after T; S ≠ 3rd), if S is 1st and T is 2nd, which presentation CANNOT be 3rd?",
              ["P", "Q", "R", "S"],
              1,
              "Slots 1–2 are S and T. Since P must be immediately before Q, Q cannot be 3rd because slot 2 is already taken by T."
            ],
            [
              "Five books (History, Law, Math, Physics, Sociology) are placed on a shelf from left (1) to right (5). Law is 1st. Math is somewhere to the right of Physics. History is immediately left of Sociology. If Physics is 4th, which book is 5th?",
              ["History", "Math", "Sociology", "Law"],
              1,
              "Law is 1st and Physics is 4th. The adjacent pair History–Sociology must take slots 2–3, leaving slot 5 for Math (which is to the right of Physics)."
            ],
            [
              "Four workshops (A, B, C, D) are held on Monday, Tuesday, Wednesday, and Thursday (one per day). B is before C. A is not on Monday. D is on Thursday. Which workshop MUST be on Monday?",
              ["A", "B", "C", "D"],
              1,
              "D is Thursday, and A is not Monday. C is after B, so C cannot be Monday. Thus B is the only workshop that can be on Monday."
            ],
            [
              "Six runners (F, G, H, J, K, L) finish a race with no ties. G finishes ahead of F and H. J finishes behind F. L finishes immediately ahead of G. K finishes behind J. Who finishes first?",
              ["F", "G", "L", "H"],
              2,
              "L is immediately ahead of G, and G is ahead of F and H; J is behind F and K is behind J. Thus L must be 1st."
            ],
            [
              "Three researchers (M, N, O) are assigned to two labs (Lab 1 and Lab 2), with at least one in each lab. M and N cannot be in the same lab. If O is in Lab 1 with M, who MUST be in Lab 2?",
              ["M", "N", "O", "Cannot be determined"],
              1,
              "M is in Lab 1 and M cannot be with N, so N must be in Lab 2."
            ],
            [
              "Five speakers (U, V, W, X, Y) speak one after another. W speaks 3rd. U speaks before V. X speaks immediately after W. Y speaks before U. Who speaks 5th?",
              ["U", "V", "W", "Y"],
              1,
              "W is 3rd, so X is 4th. Y < U < V must fill slots 1, 2, 5, so Y is 1st, U is 2nd, and V is 5th."
            ],
            [
              "Four cars (Red, Blue, Green, White) are parked in spots 1–4. Green is next to White. Blue is in spot 1. Red is not next to Green. If Green is in spot 4, where is White?",
              ["Spot 1", "Spot 2", "Spot 3", "Spot 4"],
              2,
              "Blue is in spot 1 and Green is in spot 4. White must be next to Green, so White is in spot 3, leaving Red in spot 2 (not next to Green)."
            ],
            [
              "A committee of 3 must be chosen from A, B, C, D, E. If A is chosen, B cannot be chosen. If C is chosen, D must also be chosen. If A and C are both chosen, who is the third member?",
              ["B", "D", "E", "Cannot be determined"],
              1,
              "Since C is chosen, D must also be chosen, making the 3-person committee {A, C, D}."
            ],
            [
              "Five offices (101 to 105) are in a row. Finance is in 101. HR is next to IT. Legal is in 105. Marketing is not next to Finance. Which office is Marketing in if HR is in 102?",
              ["102", "103", "104", "105"],
              2,
              "101 = Finance, 102 = HR, 105 = Legal. IT must be next to HR, so IT = 103, leaving 104 for Marketing."
            ],
            [
              "Four flights (F1, F2, F3, F4) depart at 8:00, 9:00, 10:00, and 11:00. F2 departs after F1. F4 departs at 9:00. F3 departs immediately before F2. When does F1 depart?",
              ["8:00", "9:00", "10:00", "11:00"],
              0,
              "F4 is at 9:00. The adjacent pair F3–F2 must take 10:00–11:00, leaving 8:00 for F1."
            ],
            [
              "Two teams (Team X and Team Y) are formed from 6 players: P, Q, R, S, T, U (3 per team). P and Q are on different teams. R is with P. S is with Q. T is with S. Which team is U on?",
              ["The same team as P", "The same team as Q", "Either team", "Neither team"],
              0,
              "Q, S, T already form a complete 3-player team, so U must join P and R on the other team."
            ],
            [
              "Four meals (A, B, C, D) are served Monday to Thursday. A is served earlier than B. C is served on Monday. D is served immediately after A. On which day is B served?",
              ["Monday", "Tuesday", "Wednesday", "Thursday"],
              3,
              "C is Monday. The consecutive pair A–D takes Tuesday–Wednesday, leaving Thursday for B (which is after A)."
            ]
          ]
        },
        {
          t: "Syllogisms & Arguments",
          n: [
            "Test conclusions with counterexamples (Venn diagrams): if a conclusion can be false while premises are true, it does NOT follow."
          ],
          isPassage: false,
          q: [
            [
              "Premises: (1) All researchers read journals. (2) Some students are researchers. Which conclusion MUST be true?",
              [
                "All students read journals.",
                "Some students read journals.",
                "No student reads journals.",
                "All journal readers are students."
              ],
              1,
              "The overlap group of students who are researchers must all read journals, so 'Some students read journals' definitely follows."
            ],
            [
              "Premises: (1) No fragile item is shipped without padding. (2) Parcel K was shipped without padding. Which conclusion MUST follow?",
              [
                "Parcel K is expensive.",
                "Parcel K is not fragile.",
                "Parcel K arrived damaged.",
                "Some fragile items have no padding."
              ],
              1,
              "Because every fragile item has padding and Parcel K lacks padding, Parcel K cannot be fragile."
            ],
            [
              "A university reduced late library fees, and overdue books dropped by 25%. Which assumption strengthens the claim that the fee change caused the drop?",
              [
                "The library bought new chairs that same semester.",
                "No other return-reminder campaign or policy change occurred during that period.",
                "Students prefer reading at home.",
                "The library closes earlier on weekends."
              ],
              1,
              "Ruling out alternative causes (like reminder campaigns or policy changes) strengthens the causal link between lower fees and fewer overdue books."
            ],
            [
              "Statement: 'Cities should ban private cars downtown to reduce pollution.' Which response most weakens this argument?",
              [
                "Air pollution affects public health.",
                "Buses and trains currently lack capacity, so a sudden ban would trap commuters without viable alternatives.",
                "Some cities have bike lanes.",
                "Cars use fuel."
              ],
              1,
              "Showing a severe practical barrier (insufficient transit capacity) undermines the feasibility of the proposed policy."
            ],
            [
              "Premises: (1) All economists read data reports. (2) No poet reads data reports. Which conclusion MUST follow?",
              [
                "No economist is a poet.",
                "Some poets are economists.",
                "All data readers are economists.",
                "Some economists are poets."
              ],
              0,
              "Since economists all read data reports and no poet does, the two groups cannot overlap: no economist is a poet."
            ],
            [
              "A city installed brighter streetlights on Main Street, and nighttime accidents fell by 30%. Which fact would most WEAKEN the claim that the streetlights caused the drop?",
              [
                "Main Street is two kilometers long.",
                "During the same months, a major bridge feeding Main Street was closed for repairs, cutting nighttime traffic in half.",
                "The new streetlights use LED bulbs.",
                "Daytime accidents stayed the same."
              ],
              1,
              "A 50% drop in nighttime traffic from a bridge closure provides a strong alternative explanation for fewer accidents."
            ],
            [
              "Premises: (1) If a student passes the thesis defense, they graduate in July. (2) Selam did not graduate in July. What MUST be true?",
              [
                "Selam did not pass the thesis defense.",
                "Selam passed the thesis defense.",
                "Selam graduated in June.",
                "Selam is a first-year student."
              ],
              0,
              "By modus tollens (contrapositive): P ⇒ Q and ¬Q implies ¬P, so Selam did not pass the thesis defense."
            ],
            [
              "Statement: 'Online courses will completely replace physical university campuses within five years because video lectures are cheaper.' Which option identifies a flaw in this argument?",
              [
                "It ignores that laboratories, clinical training, and face-to-face mentoring cannot be easily replicated by video alone.",
                "It mentions the cost of video lectures.",
                "It assumes universities exist.",
                "It uses a five-year timeframe."
              ],
              0,
              "Reducing a campus solely to video lectures overlooks essential physical labs, clinicals, and in-person mentoring."
            ],
            [
              "Premises: (1) Some managers are engineers. (2) All engineers have technical degrees. Which conclusion MUST follow?",
              [
                "All managers have technical degrees.",
                "Some managers have technical degrees.",
                "No manager has a technical degree.",
                "Everyone with a technical degree is a manager."
              ],
              1,
              "The managers who are engineers must have technical degrees, so some managers have technical degrees."
            ],
            [
              "A coffee shop introduced reusable cup discounts and saw disposable cup use fall by 40%. Which evidence would most STRENGTHEN the conclusion that the discount caused the change?",
              [
                "The shop also raised coffee prices by 10%.",
                "A nearby competing café with the same customer base offered no discount and saw no drop in disposable cup use.",
                "The shop painted its walls green.",
                "Reusable cups are sold at supermarkets."
              ],
              1,
              "A comparison group (the nearby café without the discount) showing no change rules out broader external trends."
            ],
            [
              "Premises: (1) Either the server is down or the password is wrong. (2) The server is not down. What MUST be true?",
              [
                "The password is wrong.",
                "The password is correct.",
                "Both are false.",
                "The internet is fast."
              ],
              0,
              "By disjunctive syllogism: (P or Q) and (not P) implies Q."
            ],
            [
              "Argument: 'Since 90% of top marathon runners eat pasta, eating pasta will make anyone a top marathon runner.' What logical fallacy is committed?",
              [
                "Confusing correlation or a common habit with a sufficient cause",
                "Appeal to authority",
                "Circular definition",
                "False dilemma"
              ],
              0,
              "Even if top runners eat pasta, pasta alone does not cause elite marathon performance."
            ],
            [
              "Premises: (1) All accredited labs follow safety standard S. (2) Lab Z does not follow safety standard S. What follows?",
              [
                "Lab Z is an accredited lab.",
                "Lab Z is not an accredited lab.",
                "Lab Z is newly built.",
                "Some accredited labs ignore standard S."
              ],
              1,
              "By contrapositive: failing to follow standard S means Lab Z cannot be accredited."
            ],
            [
              "A survey shows that households with solar panels spend less on grid electricity. Which assumption is required to conclude that installing solar panels reduces electricity bills?",
              [
                "Solar panels are blue.",
                "Households with solar panels did not already consume far less electricity before installation.",
                "Electricity prices never change.",
                "Every house has a flat roof."
              ],
              1,
              "To attribute lower bills to solar panels, those households must not have simply been low-consumption households beforehand."
            ],
            [
              "Premises: (1) No reptile has fur. (2) All snakes are reptiles. Which conclusion MUST follow?",
              [
                "Some snakes have fur.",
                "No snake has fur.",
                "All animals without fur are snakes.",
                "Some reptiles are not snakes."
              ],
              1,
              "Since snakes are a subset of reptiles and no reptile has fur, no snake has fur."
            ],
            [
              "Statement: 'Library attendance fell after we stopped buying fiction novels; therefore, students only visit the library for fiction.' Which option best points out the flaw?",
              [
                "A drop in attendance does not prove fiction was the only reason students visited; many still come for textbooks and study space.",
                "Fiction novels are expensive.",
                "Libraries have computers.",
                "Students read slowly."
              ],
              0,
              "Declining attendance shows fiction attracted some visitors, not that it was the sole reason anyone visited."
            ],
            [
              "Premises: (1) If the alarm rings, the gate locks. (2) If the gate locks, no vehicle can exit. (3) The alarm rings. What MUST follow?",
              [
                "No vehicle can exit.",
                "The alarm was tested.",
                "Vehicles can exit slowly.",
                "The gate is broken."
              ],
              0,
              "By hypothetical syllogism (chain rule): Alarm rings ⇒ Gate locks ⇒ No vehicle can exit."
            ],
            [
              "A factory replaced old motors with high-efficiency motors and its monthly power bill dropped. Which finding would most WEAKEN the claim that the new motors caused the savings?",
              [
                "The factory operated only half as many shifts that month due to a holiday.",
                "The new motors were painted gray.",
                "Electricity is billed monthly.",
                "The old motors were ten years old."
              ],
              0,
              "Operating half as many shifts explains a lower power bill independently of motor efficiency."
            ],
            [
              "Premises: (1) Some scholarships are merit-based. (2) All merit-based awards require a 3.5 GPA. Which conclusion MUST follow?",
              [
                "All scholarships require a 3.5 GPA.",
                "Some scholarships require a 3.5 GPA.",
                "No scholarship requires a 3.5 GPA.",
                "Anyone with a 3.5 GPA gets a scholarship."
              ],
              1,
              "The scholarships that are merit-based must require a 3.5 GPA, so some scholarships require a 3.5 GPA."
            ],
            [
              "Argument: 'Every time I carry an umbrella, it does not rain; therefore, my umbrella prevents rain.' This illustrates:",
              [
                "Post hoc / false cause reasoning",
                "Valid deductive proof",
                "Statistical sampling",
                "Contrapositive logic"
              ],
              0,
              "Assuming coincidence or correlation implies causation is the false cause fallacy."
            ]
          ]
        },
        {
          t: "Clocks, Patterns & Venn",
          n: [
            "Clock angle = |30H − 5.5M| degrees.",
            "For two overlapping sets: |A ∪ B| = |A| + |B| − |A ∩ B|."
          ],
          isPassage: false,
          q: [
            [
              "What is the smaller angle between the hour and minute hands of a clock at 4:20?",
              ["0°", "10°", "15°", "20°"],
              1,
              "Angle = |30(4) − 5.5(20)| = |120 − 110| = 10°."
            ],
            [
              "Find the missing number in the pattern: 5, 11, 23, 47, ____",
              ["71", "85", "95", "96"],
              2,
              "Each term follows ×2 + 1: 5→11→23→47→(47×2+1) = 95."
            ],
            [
              "In a cohort of 60 graduate students, 38 take Statistics, 32 take Research Methods, and 15 take both. How many take NEITHER course?",
              ["5", "10", "12", "15"],
              0,
              "Taking at least one = 38 + 32 − 15 = 55. Taking neither = 60 − 55 = 5."
            ],
            [
              "What is the smaller angle between the hour and minute hands of a clock at 2:30?",
              ["90°", "105°", "115°", "120°"],
              1,
              "Angle = |30(2) − 5.5(30)| = |60 − 165| = 105°."
            ],
            [
              "What is the smaller angle between the hour and minute hands of a clock at 8:20?",
              ["110°", "120°", "130°", "140°"],
              2,
              "Angle = |30(8) − 5.5(20)| = |240 − 110| = 130°."
            ],
            [
              "Find the next number in the pattern: 2, 6, 12, 20, 30, ____",
              ["38", "40", "42", "44"],
              2,
              "Differences are +4, +6, +8, +10, so next is +12: 30 + 12 = 42 (also n(n+1): 6×7 = 42)."
            ],
            [
              "Find the next number in the pattern: 3, 9, 27, 81, ____",
              ["162", "216", "243", "324"],
              2,
              "Each term is multiplied by 3: 81 × 3 = 243."
            ],
            [
              "In a group of 80 applicants, 45 know Python, 35 know R, and 12 know both. How many know ONLY Python?",
              ["23", "33", "35", "45"],
              1,
              "Only Python = 45 − 12 = 33."
            ],
            [
              "In a survey of 100 people, 60 drink tea, 50 drink coffee, and 20 drink neither. How many drink BOTH tea and coffee?",
              ["10", "20", "30", "40"],
              2,
              "At least one = 100 − 20 = 80. Both = 60 + 50 − 80 = 30."
            ],
            [
              "At what time between 3:00 and 4:00 do the hour and minute hands coincide (overlap)?",
              ["3:15", "3:16 4/11", "3:18", "3:20"],
              1,
              "30(3) = 5.5M ⇒ M = 90 / 5.5 = 180/11 = 16 4/11 minutes past 3."
            ],
            [
              "Find the missing term: 1, 8, 27, 64, ____, 216.",
              ["100", "125", "128", "144"],
              1,
              "Consecutive cubes (1³, 2³, 3³, 4³, 5³, 6³): 5³ = 125."
            ],
            [
              "If a clock loses 4 minutes every hour and is set correctly at 12:00 noon, what time will it show when the true time is 6:00 PM?",
              ["5:24 PM", "5:36 PM", "5:40 PM", "6:24 PM"],
              1,
              "In 6 true hours, it loses 6 × 4 = 24 minutes, so it shows 6:00 − 24 min = 5:36 PM."
            ],
            [
              "Find the next number in the sequence: 4, 7, 13, 25, 49, ____",
              ["73", "85", "97", "98"],
              2,
              "Each term follows ×2 − 1: 49 × 2 − 1 = 97."
            ],
            [
              "Among 70 researchers, 40 use SPSS, 35 use Stata, and every researcher uses at least one. How many use BOTH?",
              ["5", "10", "15", "20"],
              0,
              "Both = 40 + 35 − 70 = 5."
            ],
            [
              "How many degrees does the hour hand of a clock move in 40 minutes?",
              ["15°", "20°", "25°", "30°"],
              1,
              "The hour hand moves 30° per hour = 0.5° per minute. In 40 minutes: 40 × 0.5° = 20°."
            ]
          ]
        }
      ]
    }
  ]
};
