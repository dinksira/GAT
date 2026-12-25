// AAU GAT Practice Bank — EASY Level (200 original questions)
// Aligned to Addis Ababa University / Ethiopian National GAT (NGAT) 3-hour syllabus:
// Verbal (80), Quantitative (70), Analytical & Logical (50)
// Format per question: [prompt, options, correctIndex, explanation, optionalContext]
window.GAT_EASY = {
  id: "easy",
  label: "Easy",
  title: "AAU GAT — Easy",
  durationSec: 180 * 60,
  sections: [
    {
      id: "easy-verbal",
      name: "Verbal",
      label: "Verbal Reasoning",
      topics: [
        {
          t: "Synonyms & Antonyms",
          n: [
            "Read carefully to check whether the item asks for a similar (synonym) or opposite (antonym) meaning.",
            "Eliminate words that have an unrelated part of speech or tone."
          ],
          isPassage: false,
          q: [
            [
              "Choose the word closest in meaning to BRIEF.",
              ["Lengthy", "Short", "Heavy", "Unclear"],
              1,
              "Brief means lasting a short time or using few words, so 'Short' is the closest synonym."
            ],
            [
              "Choose the word closest in meaning to RELIABLE.",
              ["Careless", "Trustworthy", "Temporary", "Noisy"],
              1,
              "A reliable person or system can be depended on, which matches 'Trustworthy'."
            ],
            [
              "Choose the word most opposite in meaning to SCARCE.",
              ["Rare", "Limited", "Abundant", "Fragile"],
              2,
              "Scarce means in short supply; its direct opposite is 'Abundant' (plentiful)."
            ],
            [
              "Choose the word most opposite in meaning to PERMIT.",
              ["Allow", "Forbid", "Invite", "Support"],
              1,
              "To permit is to allow something; to forbid is to prohibit or stop it."
            ],
            [
              "Choose the word closest in meaning to DILIGENT.",
              ["Lazy", "Hardworking", "Careless", "Fragile"],
              1,
              "Diligent means showing steady, careful effort in work, which matches 'Hardworking'."
            ],
            [
              "Choose the word closest in meaning to ENORMOUS.",
              ["Tiny", "Huge", "Narrow", "Quiet"],
              1,
              "Enormous means very large in size or amount, so 'Huge' is the closest synonym."
            ],
            [
              "Choose the word closest in meaning to ASSIST.",
              ["Delay", "Help", "Refuse", "Ignore"],
              1,
              "To assist someone is to give help or support."
            ],
            [
              "Choose the word closest in meaning to ACCURATE.",
              ["Exact", "False", "Broken", "Simple"],
              0,
              "Accurate means free from error and faithful to the facts, which matches 'Exact'."
            ],
            [
              "Choose the word closest in meaning to PURCHASE.",
              ["Sell", "Buy", "Borrow", "Return"],
              1,
              "To purchase something means to buy it."
            ],
            [
              "Choose the word closest in meaning to COURAGEOUS.",
              ["Brave", "Timid", "Weak", "Polite"],
              0,
              "Courageous means having courage or being brave."
            ],
            [
              "Choose the word closest in meaning to FREQUENT.",
              ["Rare", "Common", "Silent", "Empty"],
              1,
              "Frequent means happening often, so 'Common' is the closest choice."
            ],
            [
              "Choose the word closest in meaning to EXPAND.",
              ["Shrink", "Grow", "Divide", "Hide"],
              1,
              "To expand is to become larger or make something grow."
            ],
            [
              "Choose the word closest in meaning to POLITE.",
              ["Rude", "Courteous", "Angry", "Noisy"],
              1,
              "Polite means showing good manners and respect, which is synonymous with 'Courteous'."
            ],
            [
              "Choose the word closest in meaning to ESSENTIAL.",
              ["Optional", "Necessary", "Harmful", "Uncertain"],
              1,
              "Essential means absolutely needed, which matches 'Necessary'."
            ],
            [
              "Choose the word closest in meaning to CALM.",
              ["Peaceful", "Stormy", "Furious", "Crowded"],
              0,
              "Calm means free from agitation or disturbance, so 'Peaceful' is closest."
            ],
            [
              "Choose the word most opposite in meaning to ANCIENT.",
              ["Old", "Modern", "Historic", "Dusty"],
              1,
              "Ancient refers to the distant past; its opposite is 'Modern'."
            ],
            [
              "Choose the word most opposite in meaning to GENEROUS.",
              ["Kind", "Selfish", "Wealthy", "Friendly"],
              1,
              "Generous means willing to give freely; its opposite is 'Selfish'."
            ],
            [
              "Choose the word most opposite in meaning to TEMPORARY.",
              ["Brief", "Permanent", "Sudden", "Recent"],
              1,
              "Temporary means lasting for a limited time; 'Permanent' means lasting indefinitely."
            ],
            [
              "Choose the word most opposite in meaning to VICTORY.",
              ["Success", "Defeat", "Effort", "Contest"],
              1,
              "Victory means winning; its direct opposite is 'Defeat'."
            ],
            [
              "Choose the word most opposite in meaning to BRIGHT.",
              ["Sunny", "Dim", "Clean", "Quick"],
              1,
              "Bright means giving off strong light; 'Dim' means faint or poorly lit."
            ],
            [
              "Choose the word most opposite in meaning to INCREASE.",
              ["Multiply", "Reduce", "Extend", "Improve"],
              1,
              "To increase is to become larger; to 'Reduce' is to make smaller."
            ],
            [
              "Choose the word most opposite in meaning to COMPLEX.",
              ["Simple", "Detailed", "Modern", "Heavy"],
              0,
              "Complex means having many connected parts; its opposite is 'Simple'."
            ],
            [
              "Choose the word most opposite in meaning to GUILTY.",
              ["Honest", "Innocent", "Careful", "Quiet"],
              1,
              "Guilty means responsible for a wrong; its legal and general opposite is 'Innocent'."
            ],
            [
              "Choose the word most opposite in meaning to FLEXIBLE.",
              ["Soft", "Rigid", "Smooth", "Light"],
              1,
              "Flexible means easily bent or adapted; 'Rigid' means stiff and unbending."
            ],
            [
              "Choose the word most opposite in meaning to APPROVE.",
              ["Accept", "Reject", "Praise", "Guide"],
              1,
              "To approve is to agree to or accept; to 'Reject' is to refuse."
            ]
          ]
        },
        {
          t: "Analogies & Completion",
          n: [
            "For analogies, turn the first pair into a simple sentence and apply that exact sentence to each choice.",
            "In sentence completion, watch for signal words: 'because' shows cause; 'but' and 'although' show contrast."
          ],
          isPassage: false,
          q: [
            [
              "Painter : Brush :: Writer : ____",
              ["Book", "Pen", "Story", "Library"],
              1,
              "A painter uses a brush as a tool to create art; a writer uses a pen as a tool to write."
            ],
            [
              "Thermometer : Temperature :: Clock : ____",
              ["Wall", "Time", "Hour", "Battery"],
              1,
              "A thermometer measures temperature; a clock measures time."
            ],
            [
              "Because the instructions were ____, every student finished the registration form without confusion.",
              ["vague", "clear", "missing", "lengthy"],
              1,
              "'Because' signals cause and effect: finishing without confusion requires clear instructions."
            ],
            [
              "Although the lecture started late, the professor covered all the key topics ____.",
              ["carelessly", "efficiently", "rarely", "secretly"],
              1,
              "'Although' signals contrast: despite starting late, the professor still covered everything efficiently."
            ],
            [
              "Doctor : Hospital :: Teacher : ____",
              ["Market", "School", "Factory", "Station"],
              1,
              "A doctor works in a hospital; a teacher works in a school."
            ],
            [
              "Bird : Wing :: Fish : ____",
              ["Scale", "Fin", "Hook", "River"],
              1,
              "A bird uses wings to move through air; a fish uses fins to move through water."
            ],
            [
              "Chapter : Book :: Room : ____",
              ["Door", "House", "Chair", "Roof"],
              1,
              "A chapter is a division inside a book; a room is a division inside a house."
            ],
            [
              "Hungry : Eat :: Thirsty : ____",
              ["Sleep", "Drink", "Run", "Speak"],
              1,
              "When you are hungry, you eat; when you are thirsty, you drink."
            ],
            [
              "Key : Lock :: Password : ____",
              ["Keyboard", "Account", "Screen", "Cable"],
              1,
              "A key opens a lock; a password opens or unlocks an account."
            ],
            [
              "Author : Novel :: Composer : ____",
              ["Symphony", "Stage", "Ticket", "Instrument"],
              0,
              "An author writes a novel; a composer creates a symphony."
            ],
            [
              "Seed : Tree :: Egg : ____",
              ["Nest", "Bird", "Shell", "Feather"],
              1,
              "A seed grows into a tree; an egg develops into a bird."
            ],
            [
              "Scissors : Cut :: Broom : ____",
              ["Wash", "Sweep", "Paint", "Measure"],
              1,
              "Scissors are used to cut; a broom is used to sweep."
            ],
            [
              "Glove : Hand :: Sock : ____",
              ["Shoe", "Foot", "Leg", "Hat"],
              1,
              "A glove is worn on a hand; a sock is worn on a foot."
            ],
            [
              "Library : Books :: Museum : ____",
              ["Students", "Artifacts", "Tickets", "Desks"],
              1,
              "A library houses books; a museum houses artifacts."
            ],
            [
              "She studied every evening for two months; ____, she passed the entrance exam with top marks.",
              ["however", "consequently", "otherwise", "meanwhile"],
              1,
              "'Consequently' introduces a result: studying diligently led to passing with top marks."
            ],
            [
              "The rain was heavy, ____ the football match continued until the final whistle.",
              ["because", "yet", "so", "therefore"],
              1,
              "'Yet' shows contrast between the heavy rain and the match continuing."
            ],
            [
              "Before signing the contract, be sure to ____ every clause carefully.",
              ["ignore", "read", "forget", "erase"],
              1,
              "A careful person reads every clause before signing a contract."
            ],
            [
              "The new bus route has ____ travel time for commuters living on the edge of the city.",
              ["reduced", "doubled", "delayed", "complicated"],
              0,
              "An improved bus route helps commuters by reducing travel time."
            ],
            [
              "Unlike his ____ brother who talks to everyone at gatherings, Dawit prefers to listen quietly.",
              ["shy", "talkative", "silent", "nervous"],
              1,
              "'Unlike' signals contrast with listening quietly, so his brother is 'talkative'."
            ],
            [
              "To keep laboratory equipment safe, students must ____ all safety guidelines.",
              ["violate", "follow", "avoid", "question"],
              1,
              "Safety is maintained when students follow all guidelines."
            ],
            [
              "The museum guide gave a ____ explanation that even young visitors could easily understand.",
              ["confusing", "clear", "lengthy", "technical"],
              1,
              "An explanation that young visitors can easily understand must be 'clear'."
            ],
            [
              "Because the bridge was damaged by the flood, traffic was ____ to an alternate road.",
              ["welcomed", "diverted", "invited", "expanded"],
              1,
              "When a bridge is damaged, vehicles are diverted (rerouted) to another road."
            ],
            [
              "Saving a small portion of your monthly income helps build ____ security for emergencies.",
              ["financial", "musical", "physical", "climate"],
              0,
              "Saving income builds financial security."
            ],
            [
              "The committee reached a ____ decision after every member agreed on the final proposal.",
              ["divided", "unanimous", "hesitant", "temporary"],
              1,
              "When every member agrees, the decision is 'unanimous'."
            ],
            [
              "Regular exercise not only strengthens muscles ____ improves overall mood and sleep.",
              ["but also", "instead of", "rather than", "even if"],
              0,
              "The correlative conjunction pair is 'not only ... but also'."
            ]
          ]
        },
        {
          t: "Reading Comprehension (1)",
          n: [
            "Directions: Read the passage below and answer the six questions that follow.",
            "In recent years, Addis Ababa University and other Ethiopian public universities have expanded digital library services to support graduate students. Instead of relying solely on printed journals kept inside one building, researchers can now access thousands of e-books, theses, and peer-reviewed articles from campus labs or home.",
            "University librarians note that digital access saves travel time and helps students cite more up-to-date studies. However, they also emphasize that reliable internet connectivity and training in database search skills remain essential so that students can locate credible sources rather than unverified web pages."
          ],
          isPassage: true,
          q: [
            [
              "What is the main idea of the passage?",
              [
                "Printed books are no longer useful in Ethiopia.",
                "Digital libraries help graduate students but require internet access and search skills.",
                "All university buildings are closing their libraries.",
                "Graduate students prefer social media over journals."
              ],
              1,
              "The passage presents both the benefits of expanded digital libraries and the practical needs (internet and search training) for using them well."
            ],
            [
              "According to the passage, what is one direct benefit of digital library access?",
              [
                "It removes the need for writing citations.",
                "It saves travel time and provides access to up-to-date studies.",
                "It guarantees higher exam scores automatically.",
                "It eliminates the need for librarians."
              ],
              1,
              "The second paragraph explicitly states that digital access saves travel time and helps students cite more up-to-date studies."
            ],
            [
              "In the second paragraph, the word 'credible' is closest in meaning to:",
              ["expensive", "trustworthy", "ancient", "hidden"],
              1,
              "Credible sources are contrasted with 'unverified web pages,' so credible means trustworthy or reliable."
            ],
            [
              "What do librarians say students need in addition to digital library access?",
              [
                "Larger parking lots near the library",
                "Printed copies of every website",
                "Reliable internet and training in database search skills",
                "Shorter graduate programs"
              ],
              2,
              "The final sentence names reliable internet connectivity and database search-skill training as essential."
            ],
            [
              "Where can researchers access the expanded digital library materials?",
              [
                "Only inside one main library building",
                "From campus labs or home",
                "Only at private bookstores",
                "Only during summer break"
              ],
              1,
              "The first paragraph states that researchers can access e-books, theses, and articles from campus labs or home."
            ],
            [
              "Why do librarians warn against relying on unverified web pages?",
              [
                "Because they cost too much to print",
                "Because students need credible, peer-reviewed sources for research",
                "Because unverified pages cannot be opened on campus",
                "Because they are only written in older languages"
              ],
              1,
              "Librarians emphasize search-skill training so students locate credible sources rather than unverified web pages."
            ]
          ]
        },
        {
          t: "Reading Comprehension (2)",
          n: [
            "Directions: Read the passage below and answer the six questions that follow.",
            "Teff is a tiny grain native to the Ethiopian highlands and has been cultivated for thousands of years. It is the primary ingredient in injera, the spongy flatbread that forms the centerpiece of daily meals across much of Ethiopia.",
            "Because teff thrives in a wide range of elevations and tolerates both dry spells and heavy rains better than many other cereals, it provides vital food security for smallholder farmers. In addition, teff is naturally gluten-free and rich in iron and fiber, which has increased international demand for the grain in recent decades."
          ],
          isPassage: true,
          q: [
            [
              "What is the main topic of the passage?",
              [
                "How to bake bread in commercial ovens",
                "The agricultural and nutritional importance of teff",
                "Why wheat has replaced teff in Ethiopia",
                "Weather patterns in lowland deserts"
              ],
              1,
              "The passage explains teff's role in Ethiopian food, its resilience for farmers, and its nutritional value."
            ],
            [
              "Why is teff valuable for smallholder farmers according to the second paragraph?",
              [
                "It grows only in coastal cities.",
                "It requires expensive chemical fertilizers.",
                "It grows at varied elevations and tolerates both dry spells and heavy rains.",
                "It can be harvested every two weeks."
              ],
              2,
              "The passage notes that teff thrives across elevations and tolerates both dry spells and heavy rains better than many cereals."
            ],
            [
              "Which nutritional qualities of teff are mentioned in the passage?",
              [
                "High sugar and high fat",
                "Naturally gluten-free, rich in iron and fiber",
                "Rich in vitamin C and caffeine",
                "Low in protein and minerals"
              ],
              1,
              "The final sentence states that teff is naturally gluten-free and rich in iron and fiber."
            ],
            [
              "In the passage, the word 'vital' is closest in meaning to:",
              ["unnecessary", "essential", "temporary", "expensive"],
              1,
              "'Vital food security' means essential or critically important food security."
            ],
            [
              "What has contributed to growing international demand for teff?",
              [
                "Its bright blue color",
                "Its nutritional profile, including being gluten-free",
                "Its use as animal feed only",
                "Its short shelf life"
              ],
              1,
              "The passage links increased international demand to teff being gluten-free and rich in iron and fiber."
            ],
            [
              "Where is teff native according to the first paragraph?",
              [
                "The Mediterranean coast",
                "The Ethiopian highlands",
                "Central Asia",
                "South American valleys"
              ],
              1,
              "The opening sentence states that teff is native to the Ethiopian highlands."
            ]
          ]
        },
        {
          t: "Reading Comprehension (3)",
          n: [
            "Directions: Read the passage below and answer the six questions that follow.",
            "Public buses and light rail lines play a major role in reducing traffic congestion in growing cities. A single full bus can carry as many passengers as thirty or forty private cars, taking dozens of vehicles off crowded streets and lowering fuel consumption per person.",
            "To encourage more commuters to choose public transit, city planners focus on three factors: punctual schedules, affordable fares, and safe pedestrian walkways leading to stations. When these elements work together, commuters spend less time in traffic and urban air quality improves."
          ],
          isPassage: true,
          q: [
            [
              "How does a full public bus help reduce traffic congestion?",
              [
                "It drives faster than speed limits.",
                "It carries as many passengers as thirty or forty private cars.",
                "It bans private cars from all highways.",
                "It uses more road space than forty cars."
              ],
              1,
              "The passage states that one full bus can carry as many people as thirty or forty private cars."
            ],
            [
              "Which three factors do city planners focus on to attract commuters?",
              [
                "Free snacks, Wi-Fi, and music",
                "Punctual schedules, affordable fares, and safe pedestrian walkways",
                "Wider highways, taller buildings, and fewer stops",
                "Larger parking garages and higher fuel taxes"
              ],
              1,
              "The second paragraph explicitly lists punctual schedules, affordable fares, and safe pedestrian walkways."
            ],
            [
              "What environmental benefit of public transit is mentioned?",
              [
                "Increased rainfall in cities",
                "Lower fuel consumption per person and improved air quality",
                "More trees planted inside stations",
                "Cooler winter temperatures"
              ],
              1,
              "The passage mentions lowering fuel consumption per person and improving urban air quality."
            ],
            [
              "In the second paragraph, 'punctual' most nearly means:",
              ["expensive", "on time", "crowded", "complex"],
              1,
              "Punctual schedules are schedules that run on time."
            ],
            [
              "Who are 'commuters' in the context of the passage?",
              [
                "People who build buses",
                "People who travel regularly between home and work or school",
                "Tourists visiting national parks",
                "Engineers who design bridges"
              ],
              1,
              "Commuters are daily travelers using transit to get around the city."
            ],
            [
              "What is the overall tone of the passage?",
              [
                "Humorous and fictional",
                "Informative and practical",
                "Angry and critical",
                "Mysterious and poetic"
              ],
              1,
              "The passage calmly explains practical facts about public transit and urban planning."
            ]
          ]
        },
        {
          t: "Reading Comprehension (4)",
          n: [
            "Directions: Read the passage below and answer the six questions that follow.",
            "Sleep is not merely passive rest; during sleep, the brain actively organizes memories and clears out metabolic waste products accumulated during waking hours. University students who regularly sleep seven to eight hours per night tend to recall lecture material more accurately than peers who stay awake all night before an exam.",
            "Although an all-night study session may help a student review a few extra facts in the short term, severe sleep loss weakens attention, slows reaction speed, and increases careless mistakes. Planning steady daily study sessions therefore produces stronger exam performance than last-minute cramming."
          ],
          isPassage: true,
          q: [
            [
              "What happens in the brain during sleep according to the first paragraph?",
              [
                "The brain stops all activity completely.",
                "It organizes memories and clears metabolic waste products.",
                "It forgets everything learned that day.",
                "It produces new textbooks."
              ],
              1,
              "The first sentence states that the brain organizes memories and clears out metabolic waste during sleep."
            ],
            [
              "How many hours of sleep per night are associated with better recall for university students?",
              [
                "Two to three hours",
                "Four to five hours",
                "Seven to eight hours",
                "Twelve to fourteen hours"
              ],
              2,
              "The passage mentions students who regularly sleep seven to eight hours per night."
            ],
            [
              "What is one negative effect of an all-night study session?",
              [
                "It makes the exam easier.",
                "It weakens attention and increases careless mistakes.",
                "It improves reaction speed.",
                "It guarantees higher recall."
              ],
              1,
              "The second paragraph notes that severe sleep loss weakens attention, slows reaction speed, and increases careless mistakes."
            ],
            [
              "What does the author recommend instead of last-minute cramming?",
              [
                "Skipping difficult courses",
                "Planning steady daily study sessions",
                "Studying only with friends",
                "Drinking more coffee before bed"
              ],
              1,
              "The final sentence recommends planning steady daily study sessions."
            ],
            [
              "In the first paragraph, 'merely' is closest in meaning to:",
              ["simply", "rarely", "loudly", "harmfully"],
              0,
              "'Not merely passive rest' means not simply or only passive rest."
            ],
            [
              "Which title best fits this passage?",
              [
                "The History of University Exams",
                "Why Steady Sleep Supports Academic Performance",
                "How to Write Faster Notes",
                "The Cost of Coffee on Campus"
              ],
              1,
              "The passage focuses on how sleep aids memory and why steady study beats all-night cramming."
            ]
          ]
        },
        {
          t: "Reading Comprehension (5)",
          n: [
            "Directions: Read the passage below and answer the six questions that follow.",
            "Solar mini-grids are transforming rural towns that lie far from national power transmission lines. By combining solar panels, battery banks, and local distribution wires, a mini-grid supplies steady electricity to homes, health clinics, and small workshops.",
            "With reliable power, clinics can keep vaccines refrigerated, students can study safely after sunset, and grain mills can operate throughout the day. Local technicians are also trained to maintain the panels and batteries, creating skilled jobs within the community."
          ],
          isPassage: true,
          q: [
            [
              "What problem do solar mini-grids help solve?",
              [
                "Lack of rainfall in coastal cities",
                "Lack of electricity in rural towns far from national power lines",
                "Traffic jams in capital cities",
                "Shortages of printed newspapers"
              ],
              1,
              "The first sentence explains that solar mini-grids serve rural towns far from national transmission lines."
            ],
            [
              "Which three components make up a solar mini-grid in the passage?",
              [
                "Wind turbines, dams, and coal",
                "Solar panels, battery banks, and local distribution wires",
                "Generators, diesel tanks, and highways",
                "Satellites, radios, and fiber cables"
              ],
              1,
              "The second sentence names solar panels, battery banks, and local distribution wires."
            ],
            [
              "How do rural health clinics benefit from reliable electricity?",
              [
                "They can keep vaccines refrigerated.",
                "They can close earlier in the afternoon.",
                "They no longer need doctors.",
                "They can manufacture solar panels."
              ],
              0,
              "The second paragraph notes that clinics can keep vaccines refrigerated."
            ],
            [
              "How does the mini-grid project create local employment?",
              [
                "By hiring drivers to deliver coal",
                "By training local technicians to maintain panels and batteries",
                "By building shopping malls",
                "By exporting grain abroad"
              ],
              1,
              "The final sentence states that local technicians are trained to maintain the panels and batteries."
            ],
            [
              "In the passage, 'steady' is closest in meaning to:",
              ["unpredictable", "reliable and continuous", "very expensive", "temporary"],
              1,
              "'Steady electricity' refers to consistent, reliable power."
            ],
            [
              "What is one educational benefit mentioned in the second paragraph?",
              [
                "Students can study safely after sunset.",
                "Schools receive free laptops.",
                "Teachers work fewer days.",
                "Exams are taken online only."
              ],
              0,
              "The passage explicitly states that students can study safely after sunset."
            ]
          ]
        }
      ]
    },
    {
      id: "easy-quant",
      name: "Quantitative",
      label: "Quantitative Reasoning",
      topics: [
        {
          t: "Arithmetic & Ratios",
          n: [
            "Percent of a number = (percent ÷ 100) × number.",
            "For a ratio a : b, one part equals Total ÷ (a + b)."
          ],
          isPassage: false,
          q: [
            [
              "What is 20% of 250?",
              ["25", "40", "50", "60"],
              2,
              "20% = 0.20, and 0.20 × 250 = 50."
            ],
            [
              "A jacket priced at 800 birr is discounted by 15%. What is the sale price?",
              ["640 birr", "680 birr", "700 birr", "720 birr"],
              1,
              "15% of 800 is 120 birr. 800 − 120 = 680 birr."
            ],
            [
              "The ratio of male to female graduate applicants in a room is 3 : 2. If there are 45 applicants in total, how many are male?",
              ["18", "22", "27", "30"],
              2,
              "Total parts = 3 + 2 = 5. One part = 45 ÷ 5 = 9. Male applicants = 3 × 9 = 27."
            ],
            [
              "What is the value of (18 ÷ 3) + 4 × 2?",
              ["10", "14", "16", "20"],
              1,
              "Follow order of operations: 18 ÷ 3 = 6 and 4 × 2 = 8. Then 6 + 8 = 14."
            ],
            [
              "What is 15% of 400?",
              ["45", "50", "60", "75"],
              2,
              "15% = 0.15, and 0.15 × 400 = 60."
            ],
            [
              "If 5 notebooks cost 175 birr, how much does 1 notebook cost?",
              ["25 birr", "30 birr", "35 birr", "40 birr"],
              2,
              "175 ÷ 5 = 35 birr per notebook."
            ],
            [
              "Simplify the fraction 24/36 to its lowest terms.",
              ["2/3", "3/4", "4/6", "5/6"],
              0,
              "Divide numerator and denominator by 12: 24 ÷ 12 = 2 and 36 ÷ 12 = 3, giving 2/3."
            ],
            [
              "A shirt originally costs 500 birr and its price rises by 10%. What is the new price?",
              ["510 birr", "525 birr", "550 birr", "600 birr"],
              2,
              "10% of 500 = 50 birr. New price = 500 + 50 = 550 birr."
            ],
            [
              "What is 3/4 + 1/8?",
              ["4/12", "5/8", "7/8", "1"],
              2,
              "Convert 3/4 to 6/8. Then 6/8 + 1/8 = 7/8."
            ],
            [
              "The ratio of apples to oranges in a basket is 2 : 5. If there are 14 apples, how many oranges are there?",
              ["25", "30", "35", "40"],
              2,
              "Since 2 parts = 14, 1 part = 7. Oranges = 5 × 7 = 35."
            ],
            [
              "What is the greatest common divisor (GCD) of 24 and 40?",
              ["4", "6", "8", "12"],
              2,
              "Factors of 24 are 1, 2, 3, 4, 6, 8, 12, 24; factors of 40 are 1, 2, 4, 5, 8, 10, 20, 40. The greatest common factor is 8."
            ],
            [
              "A student scored 42 out of 50 on a quiz. What percentage is that?",
              ["78%", "82%", "84%", "86%"],
              2,
              "(42 ÷ 50) × 100% = 84%."
            ],
            [
              "Calculate 0.4 × 0.5.",
              ["0.02", "0.2", "0.9", "2.0"],
              1,
              "4 × 5 = 20, and with two decimal places total, 0.4 × 0.5 = 0.20 = 0.2."
            ],
            [
              "What is the least common multiple (LCM) of 6 and 9?",
              ["12", "18", "27", "54"],
              1,
              "Multiples of 6: 6, 12, 18... Multiples of 9: 9, 18... The least common multiple is 18."
            ],
            [
              "A worker earns 120 birr per hour. How much does she earn in 7 hours?",
              ["720 birr", "800 birr", "840 birr", "960 birr"],
              2,
              "120 × 7 = 840 birr."
            ],
            [
              "Divide 120 birr between two friends in the ratio 1 : 3. What is the larger share?",
              ["30 birr", "60 birr", "90 birr", "100 birr"],
              2,
              "Total parts = 1 + 3 = 4. One part = 120 ÷ 4 = 30. Larger share = 3 × 30 = 90 birr."
            ],
            [
              "What is 25% of 80 plus 10% of 50?",
              ["20", "25", "30", "35"],
              1,
              "25% of 80 = 20, and 10% of 50 = 5. 20 + 5 = 25."
            ],
            [
              "Which fraction is the largest?",
              ["3/5", "5/8", "1/2", "4/9"],
              1,
              "As decimals: 3/5 = 0.60, 5/8 = 0.625, 1/2 = 0.50, 4/9 ≈ 0.444. Thus 5/8 is largest."
            ],
            [
              "What is the value of 5² + 3²?",
              ["16", "25", "34", "64"],
              2,
              "5² = 25 and 3² = 9. 25 + 9 = 34."
            ],
            [
              "A water tank holds 600 liters and is 3/4 full. How many liters of water are in the tank?",
              ["150 liters", "300 liters", "450 liters", "500 liters"],
              2,
              "(3/4) × 600 = 450 liters."
            ],
            [
              "If 8 pens cost 96 birr, how much do 5 pens cost?",
              ["50 birr", "55 birr", "60 birr", "65 birr"],
              2,
              "1 pen = 96 ÷ 8 = 12 birr. 5 pens = 5 × 12 = 60 birr."
            ],
            [
              "Round 47.68 to the nearest whole number.",
              ["46", "47", "48", "50"],
              2,
              "Since the tenths digit is 6 (≥ 5), 47.68 rounds up to 48."
            ],
            [
              "What is 1.25 expressed as a fraction in simplest form?",
              ["4/5", "5/4", "6/5", "3/2"],
              1,
              "1.25 = 125/100 = 5/4."
            ],
            [
              "A book has 240 pages. If Dawit reads 15 pages per day, how many days will it take him to finish?",
              ["12 days", "14 days", "16 days", "18 days"],
              2,
              "240 ÷ 15 = 16 days."
            ],
            [
              "What is the remainder when 95 is divided by 8?",
              ["3", "5", "7", "9"],
              2,
              "8 × 11 = 88, and 95 − 88 = 7."
            ]
          ]
        },
        {
          t: "Algebra & Geometry",
          n: [
            "Keep equations balanced by applying the same operation to both sides.",
            "Rectangle area = length × width; perimeter = 2(length + width)."
          ],
          isPassage: false,
          q: [
            [
              "If 4x − 5 = 19, what is the value of x?",
              ["4", "5", "6", "7"],
              2,
              "Add 5 to both sides: 4x = 24. Divide by 4: x = 6."
            ],
            [
              "A bus travels 180 km at a constant speed of 60 km/h. How long does the trip take?",
              ["2 hours", "2.5 hours", "3 hours", "3.5 hours"],
              2,
              "Time = Distance ÷ Speed = 180 ÷ 60 = 3 hours."
            ],
            [
              "A rectangular classroom is 12 m long and 8 m wide. What is its perimeter?",
              ["20 m", "40 m", "48 m", "96 m"],
              1,
              "Perimeter = 2 × (12 + 8) = 2 × 20 = 40 m."
            ],
            [
              "If 3x + 7 = 22, what is x?",
              ["3", "4", "5", "6"],
              2,
              "Subtract 7: 3x = 15. Divide by 3: x = 5."
            ],
            [
              "What is the area of a rectangle with length 9 cm and width 6 cm?",
              ["15 cm²", "30 cm²", "54 cm²", "64 cm²"],
              2,
              "Area = length × width = 9 × 6 = 54 cm²."
            ],
            [
              "If y = 2x + 3, what is y when x = 4?",
              ["9", "10", "11", "12"],
              2,
              "y = 2(4) + 3 = 8 + 3 = 11."
            ],
            [
              "A triangle has angles measuring 50° and 60°. What is the third angle?",
              ["60°", "70°", "80°", "90°"],
              1,
              "Angles in a triangle sum to 180°. 180° − (50° + 60°) = 70°."
            ],
            [
              "Solve for x: x / 4 = 9.",
              ["13", "27", "32", "36"],
              3,
              "Multiply both sides by 4: x = 9 × 4 = 36."
            ],
            [
              "What is the area of a square whose side length is 7 cm?",
              ["14 cm²", "28 cm²", "49 cm²", "56 cm²"],
              2,
              "Area of a square = side² = 7 × 7 = 49 cm²."
            ],
            [
              "A train travels 240 km in 4 hours. What is its average speed?",
              ["50 km/h", "55 km/h", "60 km/h", "65 km/h"],
              2,
              "Speed = Distance ÷ Time = 240 ÷ 4 = 60 km/h."
            ],
            [
              "What is the area of a triangle with base 10 cm and height 6 cm?",
              ["16 cm²", "30 cm²", "60 cm²", "120 cm²"],
              1,
              "Area = (1/2) × base × height = (1/2) × 10 × 6 = 30 cm²."
            ],
            [
              "Simplify the expression: 5a + 3b − 2a + b.",
              ["3a + 4b", "7a + 4b", "3a + 2b", "7a + 2b"],
              0,
              "Combine like terms: (5a − 2a) + (3b + b) = 3a + 4b."
            ],
            [
              "If 2(x + 3) = 16, what is x?",
              ["4", "5", "6", "7"],
              1,
              "Divide by 2: x + 3 = 8. Subtract 3: x = 5."
            ],
            [
              "A square has a perimeter of 36 cm. What is the length of one side?",
              ["6 cm", "8 cm", "9 cm", "12 cm"],
              2,
              "Perimeter = 4 × side, so side = 36 ÷ 4 = 9 cm."
            ],
            [
              "How many minutes are there in 2.5 hours?",
              ["120 minutes", "135 minutes", "150 minutes", "160 minutes"],
              2,
              "2.5 × 60 = 150 minutes."
            ],
            [
              "If a = 5 and b = 3, what is a² − b²?",
              ["4", "8", "16", "22"],
              2,
              "a² − b² = 25 − 9 = 16."
            ],
            [
              "Two angles on a straight line add up to 180°. If one angle is 115°, what is the other?",
              ["55°", "65°", "75°", "85°"],
              1,
              "180° − 115° = 65°."
            ],
            [
              "A cyclist rides at 15 km/h for 2 hours and 20 minutes. How far does she travel?",
              ["30 km", "33 km", "35 km", "40 km"],
              2,
              "2 hours 20 minutes = 2 + 1/3 = 7/3 hours. Distance = 15 × (7/3) = 35 km."
            ],
            [
              "Solve for n: 5n + 2 = 3n + 14.",
              ["4", "5", "6", "7"],
              2,
              "Subtract 3n: 2n + 2 = 14. Subtract 2: 2n = 12, so n = 6."
            ],
            [
              "What is the volume of a rectangular box measuring 4 cm by 3 cm by 5 cm?",
              ["12 cm³", "20 cm³", "45 cm³", "60 cm³"],
              3,
              "Volume = length × width × height = 4 × 3 × 5 = 60 cm³."
            ],
            [
              "If x − 9 = −3, what is x?",
              ["−12", "−6", "6", "12"],
              2,
              "Add 9 to both sides: x = −3 + 9 = 6."
            ],
            [
              "A circle has a radius of 7 cm. Using π ≈ 22/7, what is its circumference?",
              ["22 cm", "44 cm", "88 cm", "154 cm"],
              1,
              "Circumference = 2πr ≈ 2 × (22/7) × 7 = 44 cm."
            ],
            [
              "The sum of three consecutive integers is 33. What is the smallest of the three?",
              ["9", "10", "11", "12"],
              1,
              "Let the integers be n, n+1, n+2. 3n + 3 = 33 ⇒ 3n = 30 ⇒ n = 10."
            ],
            [
              "If 7x = 56, what is 2x + 1?",
              ["15", "16", "17", "19"],
              2,
              "x = 56 ÷ 7 = 8, so 2x + 1 = 2(8) + 1 = 17."
            ],
            [
              "A rectangle has area 48 cm² and length 8 cm. What is its width?",
              ["4 cm", "6 cm", "8 cm", "12 cm"],
              1,
              "Width = Area ÷ Length = 48 ÷ 8 = 6 cm."
            ]
          ]
        },
        {
          t: "Data & Probability",
          n: [
            "Mean = sum of values ÷ number of values.",
            "Probability = favorable outcomes ÷ total possible outcomes."
          ],
          isPassage: false,
          q: [
            [
              "What is the mean (average) of 12, 16, 20, and 24?",
              ["16", "17", "18", "19"],
              2,
              "Sum = 12 + 16 + 20 + 24 = 72. Mean = 72 ÷ 4 = 18."
            ],
            [
              "A bag contains 3 red pens and 7 blue pens. If one pen is picked at random, what is the probability that it is red?",
              ["3/7", "3/10", "7/10", "1/3"],
              1,
              "Total pens = 3 + 7 = 10. Probability of red = 3/10."
            ],
            [
              "Based on the table, which department had the largest total enrollment increase from 2024 to 2025?",
              ["Economics", "Computer Science", "Biology", "Physics"],
              1,
              "Increases: Economics = 15, Computer Science = 30, Biology = 10, Physics = 20. Computer Science grew the most (+30).",
              "Graduate Enrollment Table:\n• Economics:        2024 = 80  | 2025 = 95\n• Computer Science: 2024 = 90  | 2025 = 120\n• Biology:          2024 = 60  | 2025 = 70\n• Physics:          2024 = 50  | 2025 = 70"
            ],
            [
              "What is the mean of the numbers 5, 10, 15, 20, and 25?",
              ["12", "15", "18", "20"],
              1,
              "Sum = 5 + 10 + 15 + 20 + 25 = 75. Mean = 75 ÷ 5 = 15."
            ],
            [
              "What is the median of the data set: 3, 8, 12, 15, 21?",
              ["8", "12", "13", "15"],
              1,
              "The numbers are already in order; the middle (3rd) value is 12."
            ],
            [
              "What is the mode of the data set: 4, 7, 7, 9, 10, 7, 12?",
              ["4", "7", "9", "10"],
              1,
              "7 appears three times, more often than any other number."
            ],
            [
              "What is the range of the scores: 45, 62, 58, 90, 71?",
              ["35", "40", "45", "48"],
              2,
              "Range = Maximum − Minimum = 90 − 45 = 45."
            ],
            [
              "A fair six-sided die is rolled once. What is the probability of rolling an even number?",
              ["1/6", "1/3", "1/2", "2/3"],
              2,
              "Even outcomes are {2, 4, 6} (3 out of 6), so probability = 3/6 = 1/2."
            ],
            [
              "A fair coin is tossed once. What is the probability of getting heads?",
              ["1/4", "1/3", "1/2", "1"],
              2,
              "There are 2 equally likely outcomes (Heads, Tails), so P(Heads) = 1/2."
            ],
            [
              "A box contains 4 green marbles, 5 yellow marbles, and 1 white marble. If one marble is drawn at random, what is the probability it is yellow?",
              ["1/10", "2/5", "1/2", "4/5"],
              2,
              "Total marbles = 4 + 5 + 1 = 10. Probability of yellow = 5/10 = 1/2."
            ],
            [
              "In a class of 40 students, 16 wear glasses. If one student is chosen at random, what is the probability the student wears glasses?",
              ["1/5", "2/5", "3/5", "4/5"],
              1,
              "16/40 simplifies by dividing by 8 to 2/5."
            ],
            [
              "The average of three test scores is 80. If two of the scores are 75 and 85, what is the third score?",
              ["75", "80", "85", "90"],
              1,
              "Total sum = 3 × 80 = 240. Third score = 240 − (75 + 85) = 240 − 160 = 80."
            ],
            [
              "Based on the table, how many total books were borrowed in March and April combined?",
              ["260", "280", "300", "320"],
              2,
              "March = 140 and April = 160. Combined = 140 + 160 = 300.",
              "Library Books Borrowed:\n• January:  110\n• February: 130\n• March:    140\n• April:    160"
            ],
            [
              "Based on the table above, what is the average number of books borrowed per month from January to April?",
              ["125", "130", "135", "140"],
              2,
              "Sum = 110 + 130 + 140 + 160 = 540. Average = 540 ÷ 4 = 135.",
              "Library Books Borrowed:\n• January:  110\n• February: 130\n• March:    140\n• April:    160"
            ],
            [
              "A spinner is divided into 8 equal sections numbered 1 to 8. What is the probability of landing on a number greater than 5?",
              ["1/4", "3/8", "1/2", "5/8"],
              1,
              "Numbers greater than 5 are {6, 7, 8} (3 outcomes out of 8), so probability = 3/8."
            ],
            [
              "What is the median of the set: 10, 4, 18, 8, 14, 20?",
              ["10", "12", "14", "16"],
              1,
              "Ordered: 4, 8, 10, 14, 18, 20. The median is the average of the middle two (10 and 14): (10 + 14) ÷ 2 = 12."
            ],
            [
              "If the probability of rain tomorrow is 0.35, what is the probability that it will NOT rain tomorrow?",
              ["0.35", "0.55", "0.65", "0.75"],
              2,
              "Complementary probability = 1 − 0.35 = 0.65."
            ],
            [
              "A café sold 30 coffees on Monday, 45 on Tuesday, and 45 on Wednesday. What was the mean daily sales?",
              ["35", "40", "42", "45"],
              1,
              "Total = 30 + 45 + 45 = 120. Mean = 120 ÷ 3 = 40."
            ],
            [
              "In a survey of 100 students, 55 prefer tea, 35 prefer coffee, and the rest prefer juice. What percentage prefer juice?",
              ["5%", "10%", "15%", "20%"],
              1,
              "100 − (55 + 35) = 10 students out of 100, which is 10%."
            ],
            [
              "A bag has 2 black, 3 white, and 5 blue balls. What is the probability of NOT drawing a black ball?",
              ["1/5", "3/10", "4/5", "9/10"],
              2,
              "Total balls = 10. Non-black balls = 3 + 5 = 8. Probability = 8/10 = 4/5."
            ]
          ]
        }
      ]
    },
    {
      id: "easy-logical",
      name: "Logical & Analytical",
      label: "Analytical & Logical Reasoning",
      topics: [
        {
          t: "Patterns & Coding",
          n: [
            "Check constant differences, doubling patterns, or simple letter shifts."
          ],
          isPassage: false,
          q: [
            [
              "Find the next number in the sequence: 4, 9, 14, 19, ____",
              ["22", "23", "24", "25"],
              2,
              "Each number increases by 5: 19 + 5 = 24."
            ],
            [
              "Find the next number in the sequence: 3, 6, 12, 24, ____",
              ["30", "36", "42", "48"],
              3,
              "Each term doubles (×2): 24 × 2 = 48."
            ],
            [
              "In a simple code where each letter shifts forward by 1 (A→B, B→C, ...), how is PEN written?",
              ["QFO", "QEM", "PFO", "ODM"],
              0,
              "P→Q, E→F, N→O, so PEN becomes QFO."
            ],
            [
              "Find the next number in the sequence: 10, 17, 24, 31, ____",
              ["36", "37", "38", "39"],
              2,
              "Each term increases by 7: 31 + 7 = 38."
            ],
            [
              "Find the next number in the sequence: 80, 72, 64, 56, ____",
              ["44", "46", "48", "50"],
              2,
              "Each term decreases by 8: 56 − 8 = 48."
            ],
            [
              "Find the next number in the sequence: 2, 5, 10, 17, 26, ____",
              ["35", "36", "37", "38"],
              2,
              "Differences are +3, +5, +7, +9, so next difference is +11: 26 + 11 = 37."
            ],
            [
              "Find the next number in the sequence: 1, 4, 9, 16, 25, ____",
              ["30", "35", "36", "49"],
              2,
              "These are consecutive perfect squares (1², 2², 3², 4², 5²), so next is 6² = 36."
            ],
            [
              "Find the missing number: 5, 10, 20, ____, 80.",
              ["30", "35", "40", "50"],
              2,
              "Each term doubles: 20 × 2 = 40, and 40 × 2 = 80."
            ],
            [
              "Find the next letter in the pattern: A, C, E, G, ____",
              ["H", "I", "J", "K"],
              1,
              "Skip one letter each step (+2 in the alphabet): G → I."
            ],
            [
              "Find the next letter in the pattern: Z, X, V, T, ____",
              ["S", "R", "Q", "P"],
              1,
              "Move backward by 2 letters each step: T → R."
            ],
            [
              "If each letter shifts forward by 1 (A→B, B→C, ...), how is CAT coded?",
              ["DBU", "CBS", "DCU", "BZS"],
              0,
              "C→D, A→B, T→U, giving DBU."
            ],
            [
              "If each letter shifts backward by 1 (B→A, C→B, ...), how is DOG coded?",
              ["CNF", "EPH", "CNH", "BMF"],
              0,
              "D→C, O→N, G→F, giving CNF."
            ],
            [
              "If A = 1, B = 2, C = 3, ..., what is the sum of the letter values in BAD?",
              ["6", "7", "8", "9"],
              1,
              "B = 2, A = 1, D = 4. Sum = 2 + 1 + 4 = 7."
            ],
            [
              "If A = 1, B = 2, C = 3, ..., what word corresponds to 3 - 1 - 20?",
              ["BAT", "CAT", "CAR", "CAP"],
              1,
              "3 = C, 1 = A, 20 = T, spelling CAT."
            ],
            [
              "Find the next term: 100, 50, 25, ____",
              ["10", "12.5", "15", "20"],
              1,
              "Each term is divided by 2: 25 ÷ 2 = 12.5."
            ],
            [
              "Find the next term: 7, 14, 21, 28, ____",
              ["32", "34", "35", "36"],
              2,
              "Multiples of 7: 28 + 7 = 35."
            ],
            [
              "Find the next term in the pattern: AB, CD, EF, GH, ____",
              ["HI", "IJ", "JK", "KL"],
              1,
              "Consecutive pairs of letters in alphabetical order: GH is followed by IJ."
            ],
            [
              "In a code, 1 = Red, 2 = Blue, 3 = Green. What does 2 - 3 - 1 stand for?",
              ["Red - Blue - Green", "Blue - Green - Red", "Green - Blue - Red", "Blue - Red - Green"],
              1,
              "2 = Blue, 3 = Green, 1 = Red."
            ],
            [
              "Find the next number: 3, 4, 6, 9, 13, ____",
              ["16", "17", "18", "19"],
              2,
              "Differences increase by 1 each time: +1, +2, +3, +4, so next is +5: 13 + 5 = 18."
            ],
            [
              "Find the next number: 2, 6, 18, 54, ____",
              ["108", "148", "162", "216"],
              2,
              "Each term is multiplied by 3: 54 × 3 = 162."
            ],
            [
              "If BOOK is coded as CPPL (+1 per letter), how is DESK coded?",
              ["EFTL", "EFTM", "DFTL", "CDRJ"],
              0,
              "D→E, E→F, S→T, K→L, giving EFTL."
            ],
            [
              "Find the missing number: 12, 15, 19, 24, ____, 37.",
              ["28", "29", "30", "31"],
              2,
              "Differences are +3, +4, +5, +6, +7: 24 + 6 = 30, and 30 + 7 = 37."
            ],
            [
              "Find the next term: 64, 32, 16, 8, ____",
              ["2", "4", "6", "0"],
              1,
              "Each term is halved: 8 ÷ 2 = 4."
            ],
            [
              "If each letter shifts forward by 2 (A→C, B→D, ...), how is ACE coded?",
              ["CEG", "BDF", "DFH", "CFG"],
              0,
              "A→C, C→E, E→G, giving CEG."
            ],
            [
              "Find the next number: 1, 1, 2, 3, 5, 8, ____",
              ["11", "12", "13", "15"],
              2,
              "Fibonacci sequence (sum of previous two terms): 5 + 8 = 13."
            ]
          ]
        },
        {
          t: "Deduction & Ordering",
          n: [
            "Sketch slots from left to right and fill in the most definite clues first.",
            "Only accept conclusions that strictly follow from the stated premises."
          ],
          isPassage: false,
          q: [
            [
              "All laptops in Lab A have Wi-Fi. Device X is a laptop in Lab A. What must be true?",
              [
                "Device X is brand new.",
                "Device X has Wi-Fi.",
                "Device X is the fastest laptop.",
                "Only Lab A has laptops."
              ],
              1,
              "Since every laptop in Lab A has Wi-Fi and Device X is in Lab A, it must have Wi-Fi."
            ],
            [
              "If it is a public holiday, the university office is closed. Today the university office is open. What follows?",
              [
                "Today is a public holiday.",
                "Today is not a public holiday.",
                "Tomorrow is a public holiday.",
                "Nothing can be concluded."
              ],
              1,
              "By the contrapositive rule (If P then Q ⇒ If not Q then not P): since the office is open, it is not a public holiday."
            ],
            [
              "Four students (Abebe, Bekele, Chaltu, Dawit) sit in a row from left to right. Abebe is at the far left. Dawit is immediately right of Chaltu. Bekele is between Abebe and Chaltu. Who is at the far right?",
              ["Abebe", "Bekele", "Chaltu", "Dawit"],
              3,
              "The order from left to right is: Abebe, Bekele, Chaltu, Dawit. Dawit is at the far right."
            ],
            [
              "Sara is taller than Hana. Hana is taller than Meron. Who is the shortest of the three?",
              ["Sara", "Hana", "Meron", "Cannot be determined"],
              2,
              "From tallest to shortest: Sara > Hana > Meron. Meron is the shortest."
            ],
            [
              "Which item does NOT belong with the others?",
              ["Triangle", "Square", "Circle", "Kilogram"],
              3,
              "Triangle, Square, and Circle are geometric shapes; Kilogram is a unit of mass."
            ],
            [
              "All roses are flowers. Some flowers fade quickly. Which statement MUST be true?",
              [
                "All roses fade quickly.",
                "Some roses fade quickly.",
                "All roses are flowers.",
                "No flowers fade quickly."
              ],
              2,
              "Only 'All roses are flowers' is directly guaranteed by the premises; the 'some flowers' need not include roses."
            ],
            [
              "Five runners finish a race: A finishes ahead of B, and C finishes behind B. D finishes ahead of A, and E finishes behind C. Who won first place?",
              ["A", "B", "D", "E"],
              2,
              "Order from first to last: D > A > B > C > E. D finished first."
            ],
            [
              "If it rains, the ground gets wet. Today it rained. What must be true?",
              [
                "The ground is wet.",
                "The ground is dry.",
                "It will rain tomorrow.",
                "Nobody went outside."
              ],
              0,
              "By modus ponens (If P then Q; P is true), Q ('The ground is wet') must be true."
            ],
            [
              "Which word does NOT belong with the others?",
              ["Apple", "Banana", "Mango", "Carrot"],
              3,
              "Apple, Banana, and Mango are fruits; Carrot is a root vegetable."
            ],
            [
              "Which number does NOT belong with the others?",
              ["4", "9", "16", "20"],
              3,
              "4, 9, and 16 are perfect squares (2², 3², 4²); 20 is not a perfect square."
            ],
            [
              "Yonas is older than Selam. Selam is older than Tadesse. Who is the youngest?",
              ["Yonas", "Selam", "Tadesse", "Cannot be determined"],
              2,
              "Age order from oldest to youngest: Yonas > Selam > Tadesse. Tadesse is youngest."
            ],
            [
              "No mammals can breathe underwater without air. A dolphin is a mammal. What follows?",
              [
                "A dolphin can breathe underwater without air.",
                "A dolphin cannot breathe underwater without air.",
                "All sea animals are mammals.",
                "Dolphins are fish."
              ],
              1,
              "Since no mammals can breathe underwater without air and a dolphin is a mammal, a dolphin cannot."
            ],
            [
              "Four books (History, Math, Biology, Chemistry) are stacked. Biology is on top. Math is directly below Biology. Chemistry is at the bottom. Which book is third from the top?",
              ["Biology", "Math", "History", "Chemistry"],
              2,
              "From top to bottom: 1. Biology, 2. Math, 3. History, 4. Chemistry."
            ],
            [
              "Every student in Room 204 has a student ID card. Bereket is in Room 204. What must be true?",
              [
                "Bereket is a senior.",
                "Bereket has a student ID card.",
                "Bereket studies engineering.",
                "Only Bereket has an ID card."
              ],
              1,
              "Since every student in Room 204 has an ID card and Bereket is in Room 204, Bereket has one."
            ],
            [
              "If a store is open on Sunday, it closes early on Monday. The store is open on Sunday. What must be true?",
              [
                "The store is closed on Sunday.",
                "The store closes early on Monday.",
                "The store is open 24 hours on Tuesday.",
                "The store has a sale."
              ],
              1,
              "By direct conditional reasoning, being open on Sunday implies closing early on Monday."
            ],
            [
              "Which measurement unit does NOT belong with the others?",
              ["Meter", "Kilometer", "Centimeter", "Liter"],
              3,
              "Meter, Kilometer, and Centimeter measure length; Liter measures volume."
            ],
            [
              "Three houses (Red, Blue, Green) are in a row from left to right. The Blue house is in the middle. The Red house is to the left of the Blue house. Which house is on the far right?",
              ["Red", "Blue", "Green", "Cannot be determined"],
              2,
              "Left to right: Red, Blue, Green. The Green house is on the far right."
            ],
            [
              "All registered voters are at least 18 years old. Lensa is 16 years old. What must be true?",
              [
                "Lensa is a registered voter.",
                "Lensa is not a registered voter.",
                "Lensa will vote next week.",
                "Lensa is 18 years old."
              ],
              1,
              "To be a registered voter requires being at least 18; since Lensa is 16, she cannot be a registered voter."
            ],
            [
              "If you turn left from facing North, which direction are you facing?",
              ["East", "South", "West", "North"],
              2,
              "Facing North, right is East and left is West."
            ],
            [
              "A clock shows 3:00. What is the angle between the hour hand and the minute hand?",
              ["45°", "60°", "90°", "120°"],
              2,
              "At 3:00, the minute hand points to 12 and the hour hand points to 3, forming a 90° right angle."
            ],
            [
              "In a family, Kebede is the father of Aster, and Aster is the mother of Lidya. How is Kebede related to Lidya?",
              ["Uncle", "Brother", "Grandfather", "Cousin"],
              2,
              "Kebede is the father of Lidya's mother, making him Lidya's grandfather."
            ],
            [
              "Some doctors are researchers. All researchers read journals. Which statement MUST be true?",
              [
                "All doctors read journals.",
                "Some doctors read journals.",
                "No doctors are researchers.",
                "All journal readers are doctors."
              ],
              1,
              "The doctors who are researchers must read journals, so at least some doctors read journals."
            ],
            [
              "Monday is two days before Wednesday. What day is three days after Thursday?",
              ["Saturday", "Sunday", "Monday", "Tuesday"],
              1,
              "Thursday + 1 = Friday, + 2 = Saturday, + 3 = Sunday."
            ],
            [
              "Which instrument does NOT belong with the others?",
              ["Piano", "Guitar", "Violin", "Flute"],
              3,
              "Piano, Guitar, and Violin are stringed instruments; Flute is a wind instrument."
            ],
            [
              "Four friends (Kiros, Martha, Nati, Rahel) sit around a square table, one on each side. Kiros faces Nati. Martha is to the right of Kiros. Who is to the left of Kiros?",
              ["Nati", "Martha", "Rahel", "Cannot be determined"],
              2,
              "Kiros and Nati are opposite each other; Martha is on Kiros's right, so Rahel must be on Kiros's left."
            ]
          ]
        }
      ]
    }
  ]
};
