// AAU GAT Practice Bank — HARD Level (200 original questions)
// High-challenge Addis Ababa University / Ethiopian National GAT (NGAT) 3-hour preparation:
// Verbal (80), Quantitative (70), Analytical & Logical (50)
// Format per question: [prompt, options, correctIndex, explanation, optionalContext]
window.GAT_HARD = {
  id: "hard",
  label: "Hard",
  title: "AAU GAT — Hard",
  durationSec: 180 * 60,
  sections: [
    {
      id: "hard-verbal",
      name: "Verbal",
      label: "Verbal Reasoning",
      topics: [
        {
          t: "Advanced Vocabulary",
          n: [
            "At the Hard level, distinguish near-synonyms by subtle connotation, intensity, and academic register."
          ],
          isPassage: false,
          q: [
            [
              "Choose the word closest in meaning to EQUIVOCAL.",
              ["Decisive", "Ambiguous", "Generous", "Trivial"],
              1,
              "Equivocal means deliberately vague or open to two or more interpretations—synonymous with 'Ambiguous'."
            ],
            [
              "Choose the word closest in meaning to EPHEMERAL.",
              ["Permanent", "Short-lived", "Hostile", "Complex"],
              1,
              "Ephemeral describes something that lasts for only a very brief time."
            ],
            [
              "Choose the word most opposite in meaning to LACONIC.",
              ["Concise", "Verbose", "Reluctant", "Skeptical"],
              1,
              "Laconic means using very few words; its opposite is 'Verbose' (using more words than necessary)."
            ],
            [
              "Choose the word most opposite in meaning to OBSTINATE.",
              ["Stubborn", "Yielding", "Cautious", "Resentful"],
              1,
              "Obstinate means rigidly refusing to change one's opinion; 'Yielding' (flexible, willing to give way) is the antonym."
            ],
            [
              "Choose the word closest in meaning to PERNICIOUS.",
              ["Harmless", "Destructive", "Temporary", "Obscure"],
              1,
              "Pernicious means having a harmful effect, especially in a gradual or subtle way—closest to 'Destructive'."
            ],
            [
              "Choose the word closest in meaning to UBIQUITOUS.",
              ["Rare", "Omnipresent", "Outdated", "Fragile"],
              1,
              "Ubiquitous means present, appearing, or found everywhere, matching 'Omnipresent'."
            ],
            [
              "Choose the word closest in meaning to FASTIDIOUS.",
              ["Careless", "Meticulous", "Indifferent", "Impulsive"],
              1,
              "Fastidious means very attentive to accuracy and detail, matching 'Meticulous'."
            ],
            [
              "Choose the word closest in meaning to DISPARATE.",
              ["Identical", "Distinct", "Adjacent", "Harmonious"],
              1,
              "Disparate means essentially different in kind and not able to be compared, matching 'Distinct'."
            ],
            [
              "Choose the word closest in meaning to RECALCITRANT.",
              ["Compliant", "Defiant", "Timid", "Generous"],
              1,
              "Recalcitrant means having an obstinately uncooperative attitude toward authority, matching 'Defiant'."
            ],
            [
              "Choose the word closest in meaning to LUCID.",
              ["Murky", "Clear", "Verbose", "Archaic"],
              1,
              "Lucid means expressed clearly and easy to understand."
            ],
            [
              "Choose the word closest in meaning to SANGUINE.",
              ["Pessimistic", "Optimistic", "Indifferent", "Hostile"],
              1,
              "Sanguine means optimistic or positive, especially in a difficult situation."
            ],
            [
              "Choose the word closest in meaning to CORROBORATE.",
              ["Contradict", "Substantiate", "Fabricate", "Omit"],
              1,
              "To corroborate is to confirm or give support to a statement or theory, matching 'Substantiate'."
            ],
            [
              "Choose the word most opposite in meaning to PROLIFIC.",
              ["Productive", "Barren", "Creative", "Abundant"],
              1,
              "Prolific means producing much fruit, work, or results; 'Barren' (unproductive) is the antonym."
            ],
            [
              "Choose the word most opposite in meaning to ESOTERIC.",
              ["Cryptic", "Mainstream", "Scholarly", "Arcane"],
              1,
              "Esoteric means intended for or understood by only a small, specialized group; 'Mainstream' is the opposite."
            ],
            [
              "Choose the word most opposite in meaning to MAGNANIMOUS.",
              ["Generous", "Petty", "Courageous", "Dignified"],
              1,
              "Magnanimous means generous and forgiving; 'Petty' (small-minded or spiteful) is the opposite."
            ],
            [
              "Choose the word most opposite in meaning to EXACERBATE.",
              ["Worsen", "Ameliorate", "Provoke", "Amplify"],
              1,
              "Exacerbate means to make a problem worse; 'Ameliorate' means to make a bad situation better."
            ],
            [
              "Choose the word most opposite in meaning to TRENCHANT.",
              ["Incisive", "Vague", "Forceful", "Penetrating"],
              1,
              "Trenchant means vigorous and incisive in expression; 'Vague' is the opposite."
            ],
            [
              "Choose the word most opposite in meaning to INTRANSIGENT.",
              ["Uncompromising", "Conciliatory", "Stubborn", "Dogmatic"],
              1,
              "Intransigent means unwilling to change views or compromise; 'Conciliatory' means willing to placate or compromise."
            ],
            [
              "Choose the word most opposite in meaning to SPURIOUS.",
              ["Counterfeit", "Authentic", "Speculative", "Trivial"],
              1,
              "Spurious means false or not being what it purports to be; 'Authentic' is the antonym."
            ],
            [
              "Choose the word most opposite in meaning to TORPID.",
              ["Sluggish", "Energetic", "Dormant", "Apathetic"],
              1,
              "Torpid means mentally or physically inactive and sluggish; 'Energetic' is the opposite."
            ]
          ]
        },
        {
          t: "Analogies & Completions",
          n: [
            "Precision matters: test whether the relationship is 'prevents,' 'measures,' 'lacks,' or 'intensifies.'"
          ],
          isPassage: false,
          q: [
            [
              "Skeptic : Credulity :: Miser : ____",
              ["Wealth", "Generosity", "Courage", "Silence"],
              1,
              "Defining-lack relationship: a skeptic lacks credulity (readiness to believe), just as a miser lacks generosity."
            ],
            [
              "Catalyst : Reaction :: Friction : ____",
              ["Motion", "Speed", "Deceleration", "Gravity"],
              2,
              "A catalyst accelerates/drives a reaction; friction causes deceleration (opposes motion)."
            ],
            [
              "Despite the report's ____ tone, its data revealed a ____ discrepancy that invalidated the committee's primary forecast.",
              [
                "measured ... glaring",
                "alarmist ... negligible",
                "erratic ... subtle",
                "jubilant ... familiar"
              ],
              0,
              "'Despite' sets up contrast: even though the report sounded calm and 'measured,' its numbers exposed a 'glaring' (unmistakable) discrepancy."
            ],
            [
              "Her methodology was praised not for being entirely ____, but for synthesizing disparate traditions into a ____ analytical framework.",
              [
                "novel ... coherent",
                "orthodox ... fragmented",
                "derivative ... rigid",
                "obsolete ... volatile"
              ],
              0,
              "'Not for X, but for Y' contrasts completely original ('novel') with combining existing traditions into a unified, logical ('coherent') framework."
            ],
            [
              "Iconoclast : Tradition :: Innovator : ____",
              ["Novelty", "Convention", "Progress", "Invention"],
              1,
              "An iconoclast attacks or overturns cherished tradition; an innovator breaks with established convention."
            ],
            [
              "Palliative : Cure :: Cosmetic : ____",
              ["Ornamental", "Structural", "Superficial", "Temporary"],
              1,
              "A palliative eases symptoms without providing a full cure; a cosmetic change alters surface appearance rather than structural substance."
            ],
            [
              "Ascetic : Indulgence :: Stoic : ____",
              ["Wisdom", "Emotion", "Virtue", "Discipline"],
              1,
              "An ascetic avoids bodily indulgence; a stoic suppresses outward displays of emotion."
            ],
            [
              "Euphemism : Bluntness :: Buffer : ____",
              ["Collision", "Shock", "Velocity", "Noise"],
              1,
              "A euphemism softens bluntness in speech; a buffer absorbs or softens physical or financial shock."
            ],
            [
              "Axiom : Proof :: Premise : ____",
              ["Deduction", "Fallacy", "Doubt", "Refutation"],
              0,
              "An axiom is an accepted starting point used to build a proof; a premise is an assumed starting point used to build a deduction."
            ],
            [
              "Prologue : Epilogue :: Genesis : ____",
              ["Origin", "Culmination", "Prelude", "Chronicle"],
              1,
              "Prologue is the opening and epilogue is the closing; genesis is the beginning and culmination is the final peak or end."
            ],
            [
              "Quixotic : Pragmatism :: Reckless : ____",
              ["Danger", "Prudence", "Speed", "Ambition"],
              1,
              "Quixotic describes someone lacking pragmatism; reckless describes someone lacking prudence."
            ],
            [
              "Panacea : Ailment :: Universal solvent : ____",
              ["Metal", "Substance", "Mixture", "Acid"],
              1,
              "A panacea supposedly cures every ailment; a universal solvent dissolves every substance."
            ],
            [
              "Although the treatise was ____ in its citation of archival manuscripts, its central thesis remained ____, failing to explain why the reforms collapsed.",
              [
                "exhaustive ... underdetermined",
                "cursory ... irrefutable",
                "pedantic ... transparent",
                "negligent ... persuasive"
              ],
              0,
              "'Although' contrasts thorough ('exhaustive') archival citations with a thesis that is still not adequately supported ('underdetermined')."
            ],
            [
              "Far from ____ the regional trade imbalance, the sudden tariff ____ existing supply bottlenecks.",
              [
                "alleviating ... exacerbated",
                "worsening ... resolved",
                "studying ... concealed",
                "ignoring ... eliminated"
              ],
              0,
              "'Far from' signals contrast: instead of relieving ('alleviating') the imbalance, the tariff made bottlenecks worse ('exacerbated')."
            ],
            [
              "The physicist's reputation rested not on ____ breakthroughs, which were rare in his field, but on ____ experimental verification that settled decades-old disputes.",
              [
                "flashy ... painstaking",
                "gradual ... careless",
                "modest ... impulsive",
                "routine ... hasty"
              ],
              0,
              "'Not on X, but on Y' contrasts dramatic ('flashy') breakthroughs with careful, thorough ('painstaking') verification."
            ],
            [
              "Because the senator's remarks were deliberately ____, both factions claimed she had ____ their opposing platforms.",
              [
                "equivocal ... endorsed",
                "candid ... rejected",
                "lucid ... undermined",
                "terse ... forgotten"
              ],
              0,
              "Deliberately ambiguous ('equivocal') remarks allow opposing sides to claim she 'endorsed' their views."
            ],
            [
              "What initially appeared to be an ____ anomaly in the telemetry data turned out to be a ____ indicator of sensor fatigue.",
              [
                "inconsequential ... reliable",
                "alarming ... trivial",
                "unavoidable ... random",
                "enduring ... fleeting"
              ],
              0,
              "Something initially dismissed as minor ('inconsequential') proved to be a 'reliable' early warning."
            ],
            [
              "The biographer avoided both ____ praise and bitter cynicism, aiming instead for a ____ portrait of a complex leader.",
              [
                "sycophantic ... nuanced",
                "measured ... distorted",
                "reluctant ... glowing",
                "hostile ... superficial"
              ],
              0,
              "Avoiding excessive flattery ('sycophantic' praise) and cynicism yields a balanced, 'nuanced' portrait."
            ],
            [
              "In an era of ____ attention spans, the novelist's six-hundred-page meditation on memory seemed almost ____.",
              [
                "diminishing ... anachronistic",
                "expanding ... obsolete",
                "fleeting ... effortless",
                "durable ... hasty"
              ],
              0,
              "A 600-page slow meditation feels out of its time ('anachronistic') when attention spans are shrinking ('diminishing')."
            ],
            [
              "Rather than offering a ____ solution to urban water scarcity, the panel proposed an ____ strategy combining pricing reform, leak detection, and aquifer recharge.",
              [
                "monolithic ... multifaceted",
                "comprehensive ... narrow",
                "fragmented ... singular",
                "viable ... impractical"
              ],
              0,
              "Contrast between a single rigid ('monolithic') fix and a multi-part ('multifaceted') strategy."
            ]
          ]
        },
        {
          t: "Critical Reasoning",
          n: [
            "Identify unstated premises, logical flaws (correlation ≠ causation, hasty generalization), and what specifically strengthens or weakens the claim."
          ],
          isPassage: false,
          q: [
            [
              "Argument: 'Regions with more public libraries also record higher rates of small-business survival. Therefore, opening more libraries directly prevents small businesses from failing.' Which flaw best describes this reasoning?",
              [
                "Equivocation on the word 'business'",
                "Confusing correlation with causation",
                "Circular reasoning",
                "Appeal to authority"
              ],
              1,
              "Two trends occurring together (libraries and business survival) may both stem from a third factor such as local economic vitality; correlation alone does not prove causation."
            ],
            [
              "Argument: 'Since the new software update was installed on Monday, server outages tripled. Clearly, the update caused the outages.' Which fact would MOST weaken this conclusion?",
              [
                "Three developers were on vacation on Monday.",
                "A regional power-grid malfunction hit the data center daily starting Monday morning.",
                "The previous software version was released two years ago.",
                "Users liked the redesigned login screen."
              ],
              1,
              "A simultaneous power-grid malfunction provides a strong alternative cause for the outages, undermining the claim that the update caused them."
            ],
            [
              "Policy Analyst: 'Subsidizing electric buses will cut citywide carbon emissions immediately because electric motors emit zero tailpipe CO₂.' Which consideration, if true, most seriously WEAKENS the analyst's prediction?",
              [
                "Electric buses require quieter tires.",
                "The city's electricity grid is currently powered 90% by aging coal plants with high transmission losses.",
                "Bus drivers prefer automatic transmissions.",
                "Private car ownership is banned in one historic plaza."
              ],
              1,
              "If the electricity charging the buses comes from high-emission coal plants, total citywide emissions may not drop immediately."
            ],
            [
              "Historian: 'No surviving letters from 14th-century Guild X mention female apprentices; therefore, women were strictly barred from Guild X.' Which flaw undermines the historian's inference?",
              [
                "Treating the absence of surviving written evidence as proof of a formal prohibition",
                "Relying on translations rather than original ink",
                "Assuming guilds existed in the 14th century",
                "Ignoring economic trends in the 19th century"
              ],
              0,
              "Argument from ignorance: lack of surviving records does not prove a rule barring women existed."
            ],
            [
              "Editorial: 'Graduates who complete paid internships earn 18% more in their first job than those who do not. Hence, universities should make paid internships mandatory for all students.' Which assumption is necessary for this recommendation?",
              [
                "All graduates want the exact same salary.",
                "The wage advantage reflects skills gained in internships rather than employers simply selecting already-stronger students, and enough paid positions exist.",
                "Unpaid internships are illegal everywhere.",
                "First-job salaries never change over a career."
              ],
              1,
              "If selection bias explains the 18% gap or insufficient paid slots exist, a mandate would not produce the claimed benefit."
            ],
            [
              "Economist: 'Whenever Country M lowers corporate taxes, tax revenue rises within two years. Thus, lowering corporate taxes always increases government revenue.' Which analogy best exposes the flaw in this reasoning?",
              [
                "Because watering a dry plant helps it grow, flooding it with ten times as much water will make it grow ten times faster.",
                "Because two clocks show the same time, they must be made in the same factory.",
                "Because one bridge collapsed, all bridges are unsafe.",
                "Because winter is cold, summer must be wet."
              ],
              0,
              "Overgeneralizing a local/bounded relationship ('lowering from a high rate') to 'always' ignores diminishing or reversing returns at lower rates."
            ],
            [
              "Medical Researcher: 'Patients taking Supplement Z reported fewer colds than a control group, even though Supplement Z showed no antiviral activity in lab tests.' Which hypothesis best resolves this apparent paradox?",
              [
                "Supplement Z tastes slightly bitter.",
                "Patients who chose to take Supplement Z also washed their hands more frequently and slept longer than the control group.",
                "Lab tests are always inaccurate.",
                "Colds are caused by cold air alone."
              ],
              1,
              "Confounding behavioral differences (hygiene and sleep) explain fewer colds without requiring antiviral activity."
            ],
            [
              "Dean: 'Average exam scores in Biology rose 12% after we introduced weekly quizzes; therefore, weekly quizzes improved student mastery.' Which finding would MOST strengthen the Dean's conclusion?",
              [
                "The final exam was written by an external board and maintained the exact same difficulty and grading rubric as prior years.",
                "Students complained about having more quizzes.",
                "Biology enrollment increased by 5%.",
                "The Chemistry department did not use quizzes."
              ],
              0,
              "Holding exam difficulty and grading constant rules out grade inflation or an easier test as an alternative explanation."
            ],
            [
              "Critic: 'This novel cannot be considered great literature because its plot is predictable.' Which unstated premise is the critic relying on?",
              [
                "All great literature has an unpredictable plot.",
                "Predictable plots are popular with readers.",
                "Only long novels are great literature.",
                "Critics never disagree about novels."
              ],
              0,
              "To conclude that predictability disqualifies a novel from being great literature, the critic must assume great literature cannot have a predictable plot."
            ],
            [
              "Urban Planner: 'Adding a new lane to Highway 4 reduced travel time by 15% during the first month, proving highway expansion permanently cures congestion.' Which observation most weakens this claim?",
              [
                "By month eighteen, new housing developments along Highway 4 attracted enough additional commuters to restore the original delays.",
                "Highway 4 has bright lane markings.",
                "Some drivers listen to radio traffic reports.",
                "Fuel prices remained stable during the first month."
              ],
              0,
              "Long-term induced traffic restoring original delays directly refutes the claim of a 'permanent' cure."
            ],
            [
              "Journalist: 'Ninety percent of respondents to our website poll opposed the new transit fee, showing overwhelming public opposition.' What is the primary methodological flaw?",
              [
                "Self-selection bias: visitors motivated to click an online poll rarely represent the broader public.",
                "Ninety percent is less than one hundred percent.",
                "The transit fee was announced on a Tuesday.",
                "Public polls should never use percentages."
              ],
              0,
              "Voluntary website polls suffer from self-selection bias and cannot be generalized to the whole public."
            ],
            [
              "Agronomist: 'Farm A used organic compost and achieved higher yields than Farm B, which used synthetic fertilizer.' Which question is most important to ask before concluding organic compost outperforms synthetic fertilizer?",
              [
                "Did Farm A also have richer baseline soil, better irrigation, or different crop varieties than Farm B?",
                "What color were the tractors on Farm A?",
                "How many years has Farm B existed?",
                "Did Farm A sell its crops at a local market?"
              ],
              0,
              "Evaluating confounding variables (soil quality, irrigation, crop variety) is essential before attributing the yield difference to compost."
            ],
            [
              "Philosopher: 'If every event has a prior cause, then either the universe has an infinite chain of causes or there is a first uncaused cause.' This statement is an example of:",
              [
                "A deductive disjunction outlining exhaustive logical alternatives under a premise",
                "An ad hominem attack",
                "A circular definition",
                "An appeal to popularity"
              ],
              0,
              "Given the premise, the two options (infinite regress or an uncaused first cause) are logically exhaustive alternatives."
            ],
            [
              "Manager: 'Our top three salespersons all attended the regional workshop, so sending every employee to the workshop will triple company sales.' Which flaw does this exhibit?",
              [
                "Ignoring survivorship/selection bias and assuming what correlates with top performers scales identically to everyone",
                "Using exact dollar figures",
                "Confusing profit with revenue",
                "Appealing to tradition"
              ],
              0,
              "Top performers may have self-selected into the workshop or succeeded for other reasons; scaling it to everyone need not triple sales."
            ],
            [
              "Climate Scientist: 'Global average temperatures rose even during years with slightly lower solar output, demonstrating that solar variation alone cannot account for recent warming.' What role does the solar-output observation play?",
              [
                "It serves as evidence eliminating solar variation as the sole cause of recent warming.",
                "It proves solar output causes cooling.",
                "It contradicts the claim that temperatures rose.",
                "It is an irrelevant anecdote."
              ],
              0,
              "Temperatures rising while solar output dipped falsifies the hypothesis that solar output alone drives the warming trend."
            ],
            [
              "Lawyer: 'My client could not have been at the bank at 3:00 PM because security footage shows him boarding a train 40 kilometers away at 2:50 PM.' What assumption is required for this alibi to hold?",
              [
                "The security camera timestamp is accurate and the person cannot travel 40 km in 10 minutes by any available means.",
                "The bank was closed at 3:00 PM.",
                "Trains always run on time.",
                "The client has never visited a bank."
              ],
              0,
              "The alibi depends on timestamp accuracy and physical impossibility of covering 40 km in 10 minutes."
            ],
            [
              "Economist: 'City P raised its minimum wage and lost retail jobs; therefore, minimum wage increases always reduce total employment.' Which response best challenges this conclusion?",
              [
                "A single city's retail sector during one period may reflect local shocks or automation rather than a universal law across all industries and regions.",
                "Retail jobs are mostly part-time.",
                "City P has a large population.",
                "Wages are paid monthly."
              ],
              0,
              "Hasty generalization from one city and one sector fails to establish a universal rule."
            ],
            [
              "Reviewer: 'The author cites only studies published before 2010 to argue that solar battery costs make grid storage impractical.' Why is this a serious weakness?",
              [
                "Battery costs fell dramatically after 2010, so outdated data cannot support a present-day claim about impracticality.",
                "Studies before 2010 were printed on paper.",
                "Grid storage only works at night.",
                "All 2010 studies were written in English."
              ],
              0,
              "Relying on obsolete cost data invalidates claims about current economic feasibility."
            ],
            [
              "Logician: 'If all A are B, and some C are not B, then it is impossible for all C to be A.' Is this reasoning valid?",
              [
                "Yes; if all C were A, then since all A are B, all C would have to be B, contradicting that some C are not B.",
                "No; some C could still be A and not B simultaneously.",
                "No; it confuses 'all' with 'none'.",
                "Only if B and C are identical sets."
              ],
              0,
              "By modus tollens / Venn logic: (All A ⊆ B) and (∃c ∈ C, c ∉ B) ⇒ c ∉ A, so not all C are A."
            ],
            [
              "Director: 'Because our hospital's mortality rate is higher than Clinic B's, our surgeons must be less skilled.' Which fact would most decisively REFUTE the director's conclusion?",
              [
                "The hospital specializes in high-risk trauma and late-stage referrals, whereas Clinic B treats only routine outpatient cases.",
                "Clinic B has newer waiting-room furniture.",
                "The hospital has more beds than Clinic B.",
                "Surgeons at both facilities graduated from the same university."
              ],
              0,
              "Case-mix / severity bias explains higher mortality at a trauma referral center without implying lower surgical skill."
            ]
          ]
        },
        {
          t: "Academic Reading Comprehension (1)",
          n: [
            "Directions: Read the passage carefully and answer the five questions that follow.",
            "Academic peer review is often portrayed as an infallible filter separating sound scholarship from error. In practice, historians of science point out that peer review functions less like a courtroom verdict and more like a provisional safeguard. Reviewers working under time constraints can verify whether an argument is coherent and properly situated in existing literature, yet they rarely replicate underlying datasets or re-run laboratory experiments themselves.",
            "Consequently, the durability of a scientific finding depends on post-publication scrutiny: independent replication, open code and data sharing, and critical debate across institutions. Ironically, reforms that treat peer review as the final stamp of authority risk discouraging readers from exercising the skepticism that actually sustains cumulative knowledge."
          ],
          isPassage: true,
          q: [
            [
              "The author compares peer review to a 'provisional safeguard' rather than a 'courtroom verdict' primarily to emphasize that:",
              [
                "Reviewers are legally accountable for errors in published papers.",
                "Peer review provides an initial quality check rather than a final guarantee of truth.",
                "Most published studies are deliberately fabricated.",
                "Scientists should abandon journals entirely."
              ],
              1,
              "The contrast shows peer review is a useful early filter—not an absolute, final certification of validity."
            ],
            [
              "Which of the following is NOT mentioned as a contributor to post-publication scrutiny?",
              [
                "Independent replication",
                "Open data and code sharing",
                "Critical debate across institutions",
                "Confidential voting by university presidents"
              ],
              3,
              "Paragraph 2 names independent replication, open code/data sharing, and cross-institutional debate, never voting by university presidents."
            ],
            [
              "What irony does the author identify in the final sentence?",
              [
                "Overstating peer review's authority may erode the skepticism that scientific progress requires.",
                "Open data prevents replication from happening.",
                "Historians rarely read peer-reviewed articles.",
                "Time constraints make journals more accurate."
              ],
              0,
              "Treating peer review as definitive paradoxically weakens the active skepticism that makes science self-correcting."
            ],
            [
              "Which inference is best supported by the passage?",
              [
                "A paper that passes peer review may still contain errors undetectable without raw data or replication.",
                "Reviewers routinely re-run every experiment before accepting a manuscript.",
                "Existing literature is irrelevant to peer reviewers.",
                "Post-publication criticism weakens cumulative knowledge."
              ],
              0,
              "Because reviewers rarely replicate datasets or experiments, subtle errors can remain until independent verification occurs."
            ],
            [
              "In the first paragraph, 'situated in existing literature' most nearly means:",
              [
                "Printed in a hardcover journal",
                "Connected appropriately to prior published research in the field",
                "Written in literary prose rather than technical language",
                "Translated into multiple languages"
              ],
              1,
              "Reviewers check whether the paper properly engages with and builds upon prior published studies."
            ]
          ]
        },
        {
          t: "Academic Reading Comprehension (2)",
          n: [
            "Directions: Read the passage carefully and answer the five questions that follow.",
            "Linguists studying endangered languages often confront a subtle tension between documentation and revitalization. Documentation aims to record grammar, lexicon, and oral narratives with scientific precision before fluent elders pass away. Revitalization, by contrast, seeks to restore the language as a living medium of everyday communication among younger generations.",
            "While both goals appear complementary, limited funding frequently forces communities to prioritize one over the other. An archive of high-resolution audio recordings preserves invaluable data for future scholars, yet without community-led immersion schools and practical incentives for youth to speak the language, even the most exhaustive archive becomes a museum rather than a living tradition."
          ],
          isPassage: true,
          q: [
            [
              "What central tension does the passage describe?",
              [
                "Whether elders should be paid more than linguists",
                "Allocating scarce resources between scholarly recording (documentation) and everyday community revival (revitalization)",
                "Choosing between audio recordings and printed dictionaries",
                "Teaching foreign languages instead of local languages"
              ],
              1,
              "Paragraph 1–2 explain that while both are valuable, limited funding often forces a choice between scientific documentation and living revitalization."
            ],
            [
              "Why does the author compare an exhaustive archive without immersion schools to a 'museum'?",
              [
                "Because archives are always housed inside museum buildings",
                "Because preserved recordings alone do not keep a language actively spoken as a living tradition",
                "Because museums charge admission fees for recordings",
                "Because younger generations prefer visiting museums"
              ],
              1,
              "The metaphor contrasts static preservation ('a museum') with active daily use ('a living tradition')."
            ],
            [
              "According to the passage, what is required for revitalization to succeed?",
              [
                "High-resolution audio recordings alone",
                "Community-led immersion schools and practical incentives for youth",
                "Replacing oral narratives with written exams",
                "Waiting until elders pass away"
              ],
              1,
              "Paragraph 2 explicitly names community-led immersion schools and practical incentives for youth."
            ],
            [
              "In the second paragraph, 'complementary' is closest in meaning to:",
              ["mutually hostile", "mutually supportive", "financially identical", "historically unrelated"],
              1,
              "Goals that appear complementary work well together or support one another."
            ],
            [
              "Which statement best reflects the author's view?",
              [
                "Documentation is useless and should be abandoned.",
                "Archives are valuable for scholarship, but active community use is essential to keep a language alive.",
                "Only linguists can decide how communities speak.",
                "Endangered languages cannot be recorded accurately."
              ],
              1,
              "The author calls archives 'invaluable data for future scholars' while stressing that living transmission requires community immersion."
            ]
          ]
        },
        {
          t: "Academic Reading Comprehension (3)",
          n: [
            "Directions: Read the passage carefully and answer the five questions that follow.",
            "Behavioral economists have repeatedly demonstrated that human decisions diverge from classical models of pure self-interest. In 'ultimatum game' experiments, one player proposes how to split a sum of money, and a second player can either accept the split or reject it—in which case neither receives anything. Classical theory predicts the responder will accept any positive offer, since even a tiny sum exceeds zero.",
            "Across diverse cultures, however, responders routinely reject offers below 20–30% of the total, sacrificing guaranteed money to punish perceived unfairness. Researchers conclude that fairness norms and social reputation are not irrational quirks; rather, they stabilize long-term cooperation by deterring exploitation."
          ],
          isPassage: true,
          q: [
            [
              "What does classical economic theory predict in the ultimatum game?",
              [
                "Responders will reject any offer below 50%.",
                "Responders will accept any positive offer because something is better than nothing.",
                "Proposers will always keep 100% of the money.",
                "Players will refuse to participate."
              ],
              1,
              "Paragraph 1 states that classical theory predicts responders accept any positive offer since any positive sum exceeds zero."
            ],
            [
              "How do real participants typically behave when offered less than 20–30%?",
              [
                "They always accept gratefully.",
                "They routinely reject the offer, giving up money to punish perceived unfairness.",
                "They ask to switch roles.",
                "They donate the money to researchers."
              ],
              1,
              "Paragraph 2 notes that responders routinely reject low offers to punish perceived unfairness."
            ],
            [
              "According to researchers, why do fairness norms persist?",
              [
                "Because people cannot do basic arithmetic",
                "Because they deter exploitation and stabilize long-term cooperation",
                "Because classical economists enforce them",
                "Because money has no value in experiments"
              ],
              1,
              "The final sentence explains that fairness norms stabilize long-term cooperation by deterring exploitation."
            ],
            [
              "In the first paragraph, 'diverge from' most nearly means:",
              ["confirm", "depart from", "duplicate", "accelerate"],
              1,
              "Human decisions 'diverge from' (depart or differ from) classical models."
            ],
            [
              "Which title best captures the main point of the passage?",
              [
                "Why Mathematicians Disagree on Probability",
                "Fairness Norms and Cooperation Beyond Pure Self-Interest",
                "How to Win Every Financial Negotiation",
                "The History of Currency"
              ],
              1,
              "The passage uses the ultimatum game to show how fairness norms shape real economic behavior."
            ]
          ]
        },
        {
          t: "Academic Reading Comprehension (4)",
          n: [
            "Directions: Read the passage carefully and answer the five questions that follow.",
            "In high-altitude ecosystems such as Ethiopia's Bale Mountains, endemic plants and animals have evolved specialized traits to survive nightly frosts followed by intense daytime solar radiation. Giant lobelias, for instance, fold their leaves inward at night to insulate their delicate growing buds, while Afroalpine rodents construct deep burrow networks that buffer extreme surface temperature swings.",
            "Because these species are finely tuned to cool mountain climates, rising global temperatures pose a unique threat known as the 'escalator to extinction.' As warming pushes lowland species upslope, cold-adapted mountain endemics must retreat to ever-higher elevations—until they run out of mountain summit."
          ],
          isPassage: true,
          q: [
            [
              "What daily environmental challenge do Bale Mountains species face?",
              [
                "Constant flooding year-round",
                "Nightly frosts followed by intense daytime solar radiation",
                "Complete absence of sunlight",
                "High ocean salinity"
              ],
              1,
              "Paragraph 1 describes nightly frosts followed by intense daytime solar radiation."
            ],
            [
              "How do giant lobelias survive freezing nights according to the passage?",
              [
                "By shedding all their roots",
                "By folding their leaves inward to insulate their growing buds",
                "By migrating to the lowlands",
                "By growing inside rodent burrows"
              ],
              1,
              "Paragraph 1 states that giant lobelias fold their leaves inward at night to insulate delicate growing buds."
            ],
            [
              "What does the 'escalator to extinction' metaphor refer to?",
              [
                "Building tourist cable cars on mountains",
                "Cold-adapted species being pushed upslope by warming until no higher habitat remains",
                "Rodents digging deeper burrows every winter",
                "Rapidly increasing rainfall in deserts"
              ],
              1,
              "Paragraph 2 explains that warming forces cold-adapted species upslope until they run out of mountain summit."
            ],
            [
              "In the first paragraph, 'endemic' most nearly means:",
              ["introduced from abroad", "native and restricted to a specific region", "extinct", "cultivated in greenhouses"],
              1,
              "Endemic species are native to and found exclusively within a particular region."
            ],
            [
              "Why are Afroalpine rodents' burrow networks adaptive?",
              [
                "They attract lowland predators.",
                "They buffer extreme surface temperature swings.",
                "They store rainwater for giant lobelias.",
                "They increase daytime solar radiation."
              ],
              1,
              "Paragraph 1 states that deep burrow networks buffer extreme surface temperature swings."
            ]
          ]
        }
      ]
    },
    {
      id: "hard-quant",
      name: "Quantitative",
      label: "Quantitative Reasoning",
      topics: [
        {
          t: "Advanced Algebra & Rates",
          n: [
            "For mixtures: Total solute = c1V1 + c2V2 = c_final(V1 + V2).",
            "For relative speed/work problems, write rates per 1 unit of time."
          ],
          isPassage: false,
          q: [
            [
              "How many liters of a 20% saline solution must be mixed with 6 liters of a 50% saline solution to obtain a 30% saline solution?",
              ["8 liters", "10 liters", "12 liters", "15 liters"],
              2,
              "Let x be liters of 20% solution: 0.20x + 0.50(6) = 0.30(x + 6) ⇒ 0.20x + 3 = 0.30x + 1.8 ⇒ 1.2 = 0.10x ⇒ x = 12 liters."
            ],
            [
              "If x + 1/x = 5, what is the value of x² + 1/x²?",
              ["21", "23", "25", "27"],
              1,
              "Square both sides: (x + 1/x)² = x² + 2 + 1/x² = 25. Subtract 2: x² + 1/x² = 23."
            ],
            [
              "Worker A finishes a task in 12 days and Worker B in 18 days. A works alone for 4 days, then B joins A until completion. How many additional days do they work together?",
              ["4 days", "4.8 days", "5 days", "6 days"],
              1,
              "A completes 4/12 = 1/3 in 4 days, leaving 2/3. Combined rate = 1/12 + 1/18 = 5/36 per day. Time = (2/3) ÷ (5/36) = (2/3)(36/5) = 24/5 = 4.8 days."
            ],
            [
              "What is the smallest positive integer that leaves a remainder of 2 when divided by 5, 6, and 9?",
              ["88", "92", "98", "182"],
              1,
              "LCM(5, 6, 9) = 90. Adding the common remainder 2 gives 92."
            ],
            [
              "If log₂(x) + log₂(x − 2) = 3, what is the value of x?",
              ["2", "4", "6", "8"],
              1,
              "log₂(x(x − 2)) = 3 ⇒ x² − 2x = 8 ⇒ x² − 2x − 8 = 0 ⇒ (x − 4)(x + 2) = 0. Since x > 2, x = 4."
            ],
            [
              "A boat travels 36 km downstream in 2 hours and returns upstream in 3 hours. What is the speed of the river current?",
              ["3 km/h", "4 km/h", "5 km/h", "6 km/h"],
              0,
              "Downstream speed = 36/2 = 18 km/h; upstream speed = 36/3 = 12 km/h. Current = (18 − 12) ÷ 2 = 3 km/h."
            ],
            [
              "If x² − y² = 45 and x − y = 5, what is the value of x + y?",
              ["5", "7", "9", "11"],
              2,
              "x² − y² = (x − y)(x + y) ⇒ 45 = 5(x + y) ⇒ x + y = 9."
            ],
            [
              "How many liters of pure acid must be added to 20 liters of a 15% acid solution to raise the concentration to 30%?",
              ["3.5 liters", "4.0 liters", "4.29 liters", "5.0 liters"],
              2,
              "0.15(20) + x = 0.30(20 + x) ⇒ 3 + x = 6 + 0.3x ⇒ 0.7x = 3 ⇒ x = 30/7 ≈ 4.29 liters."
            ],
            [
              "If 2^(a) = 3 and 3^(b) = 8, what is the value of a × b?",
              ["2", "3", "4", "6"],
              1,
              "Substitute 3 = 2^a into 3^b = 8: (2^a)^b = 2^(ab) = 2³ ⇒ ab = 3."
            ],
            [
              "A sum of money doubles in 6 years at simple interest. At the same rate, in how many years will it become 5 times itself?",
              ["18 years", "20 years", "24 years", "30 years"],
              2,
              "Doubling adds 100% interest in 6 years (16.67%/yr). Becoming 5× requires +400% interest, taking 4 × 6 = 24 years."
            ],
            [
              "If the roots of 2x² − kx + 8 = 0 are equal (a repeated root) and k > 0, what is k?",
              ["4", "6", "8", "16"],
              2,
              "Discriminant = 0: k² − 4(2)(8) = 0 ⇒ k² = 64 ⇒ k = 8 (since k > 0)."
            ],
            [
              "Pipe A fills a tank in 10 hours, Pipe B in 15 hours, and Pipe C empties it in 30 hours. If all three are opened together, how many hours will it take to fill the tank?",
              ["6 hours", "7.5 hours", "8 hours", "10 hours"],
              1,
              "Net rate = 1/10 + 1/15 − 1/30 = (3 + 2 − 1)/30 = 4/30 = 2/15 per hour. Time = 15/2 = 7.5 hours."
            ],
            [
              "If f(x) = (2x + 1)/(x − 3), what is f⁻¹(5)?",
              ["4", "16/3", "11/2", "6"],
              1,
              "Set (2x + 1)/(x − 3) = 5 ⇒ 2x + 1 = 5x − 15 ⇒ 3x = 16 ⇒ x = 16/3."
            ],
            [
              "Two trains 180 m and 220 m long run on parallel tracks in opposite directions at 54 km/h and 90 km/h. How many seconds does it take them to completely pass each other?",
              ["8 seconds", "10 seconds", "12 seconds", "15 seconds"],
              1,
              "Total length = 400 m. Relative speed = 144 km/h = 144 ÷ 3.6 = 40 m/s. Time = 400 ÷ 40 = 10 seconds."
            ],
            [
              "If a + b = 7 and a³ + b³ = 133, what is the value of ab?",
              ["8", "10", "12", "14"],
              1,
              "a³ + b³ = (a + b)³ − 3ab(a + b) ⇒ 133 = 343 − 21ab ⇒ 21ab = 210 ⇒ ab = 10."
            ],
            [
              "What is the remainder when x³ − 4x² + 5x + 7 is divided by (x − 2)?",
              ["5", "7", "9", "11"],
              2,
              "By Remainder Theorem, plug in x = 2: 2³ − 4(2)² + 5(2) + 7 = 8 − 16 + 10 + 7 = 9."
            ],
            [
              "A car covers the first third of a distance at 30 km/h, the second third at 40 km/h, and the final third at 60 km/h. What is its average speed?",
              ["40 km/h", "42 km/h", "43.3 km/h", "45 km/h"],
              0,
              "Let total distance = 360 km (120 km each). Times: 120/30 + 120/40 + 120/60 = 4 + 3 + 2 = 9 h. Avg = 360 ÷ 9 = 40 km/h."
            ],
            [
              "If 3^x − 3^(x−2) = 24, what is the value of x?",
              ["2", "3", "4", "5"],
              1,
              "3^(x−2)(3² − 1) = 24 ⇒ 3^(x−2) × 8 = 24 ⇒ 3^(x−2) = 3¹ ⇒ x − 2 = 1 ⇒ x = 3."
            ],
            [
              "What is the minimum value of the quadratic function g(x) = 2x² − 12x + 23?",
              ["3", "5", "7", "11"],
              1,
              "Complete the square: 2(x² − 6x + 9) + 23 − 18 = 2(x − 3)² + 5. Minimum value is 5."
            ],
            [
              "A 2-digit number has digits summing to 11. When the digits are reversed, the new number is 27 more than the original. What is the original number?",
              ["38", "47", "56", "74"],
              1,
              "Let number be 10t + u. t + u = 11 and (10u + t) − (10t + u) = 27 ⇒ u − t = 3. Thus u = 7, t = 4, number = 47."
            ],
            [
              "If x > 0 and √(x + √(x + √(x + ...))) = 4, what is the value of x?",
              ["8", "10", "12", "16"],
              2,
              "Let y = 4. Then √(x + y) = 4 ⇒ x + 4 = 16 ⇒ x = 12."
            ],
            [
              "An investment grows from 5,000 birr to 6,050 birr in 2 years with annual compounding. What is the annual interest rate?",
              ["8%", "9%", "10%", "10.5%"],
              2,
              "(1 + r)² = 6050 / 5000 = 1.21 ⇒ 1 + r = 1.10 ⇒ r = 10%."
            ],
            [
              "If |x − 3| + |x + 2| = 7, how many integer solutions exist for x?",
              ["0", "1", "2", "3"],
              2,
              "For x ≥ 3: (x−3)+(x+2)=7 ⇒ 2x=8 ⇒ x=4. For x ≤ −2: (3−x)+(−x−2)=7 ⇒ −2x=6 ⇒ x=−3. For −2 < x < 3, sum is 5 ≠ 7. Thus 2 integer solutions (4 and −3)."
            ],
            [
              "If a : b = 2 : 3, b : c = 4 : 5, and c : d = 6 : 7, what is a : d?",
              ["16 : 35", "8 : 21", "12 : 35", "16 : 25"],
              0,
              "a/d = (a/b)(b/c)(c/d) = (2/3)(4/5)(6/7) = 48/105 = 16/35."
            ],
            [
              "How many positive divisors does 360 have?",
              ["18", "20", "24", "30"],
              2,
              "360 = 2³ × 3² × 5¹. Number of divisors = (3 + 1)(2 + 1)(1 + 1) = 4 × 3 × 2 = 24."
            ]
          ]
        },
        {
          t: "Geometry & Sequences",
          n: [
            "Triangle area ratio of similar figures equals the square of the side ratio (k²).",
            "Sum of first n integers = n(n+1)/2."
          ],
          isPassage: false,
          q: [
            [
              "If the radius of a circle is increased by 20%, by what percentage does its area increase?",
              ["20%", "40%", "44%", "48%"],
              2,
              "New area factor = (1.20)² = 1.44, so the area increases by 44%."
            ],
            [
              "Two similar triangles have corresponding side lengths in the ratio 3 : 5. If the smaller triangle has area 27 cm², what is the area of the larger triangle?",
              ["45 cm²", "60 cm²", "75 cm²", "90 cm²"],
              2,
              "Area ratio = (3/5)² = 9/25. Larger area = 27 × (25/9) = 75 cm²."
            ],
            [
              "What is the sum of all integers from 1 to 60 inclusive?",
              ["1,770", "1,800", "1,830", "1,860"],
              2,
              "Sum = n(n + 1)/2 = 60 × 61 ÷ 2 = 30 × 61 = 1,830."
            ],
            [
              "A rectangle's length exceeds its width by 4 cm, and its diagonal is 20 cm. What is its area?",
              ["160 cm²", "180 cm²", "192 cm²", "210 cm²"],
              2,
              "Let width = w, length = w + 4. w² + (w+4)² = 400 ⇒ 2w² + 8w − 384 = 0 ⇒ w² + 4w − 192 = 0 ⇒ (w+16)(w−12)=0. Thus w=12, l=16, Area = 12×16 = 192 cm²."
            ],
            [
              "An arithmetic sequence has a₁ = 7 and a₁₀ = 43. What is the sum of the first 10 terms?",
              ["230", "240", "250", "260"],
              2,
              "Sum = (n/2)(a₁ + a₁₀) = 5 × (7 + 43) = 250."
            ],
            [
              "What is the sum of the infinite geometric series 12 + 4 + 4/3 + 4/9 + ...?",
              ["16", "18", "20", "24"],
              1,
              "First term a = 12, common ratio r = 1/3. Sum = a / (1 − r) = 12 / (2/3) = 18."
            ],
            [
              "A right circular cone has base radius 6 cm and slant height 10 cm. What is its volume in terms of π?",
              ["72π cm³", "96π cm³", "120π cm³", "288π cm³"],
              1,
              "Height h = √(10² − 6²) = 8 cm. Volume = (1/3)πr²h = (1/3)π(36)(8) = 96π cm³."
            ],
            [
              "What is the area of a triangle with side lengths 13 cm, 14 cm, and 15 cm?",
              ["78 cm²", "84 cm²", "91 cm²", "96 cm²"],
              1,
              "Semi-perimeter s = (13+14+15)/2 = 21. By Heron's formula: √(21 × 8 × 7 × 6) = √7056 = 84 cm²."
            ],
            [
              "A chord of length 16 cm is at a perpendicular distance of 6 cm from the center of a circle. What is the radius of the circle?",
              ["8 cm", "10 cm", "12 cm", "14 cm"],
              1,
              "Half-chord = 8 cm. By Pythagoras: r = √(8² + 6²) = √100 = 10 cm."
            ],
            [
              "In a geometric sequence, the 2nd term is 6 and the 5th term is 48. What is the 1st term?",
              ["1.5", "2", "3", "4"],
              2,
              "r³ = 48 / 6 = 8 ⇒ r = 2. Thus a₁ = 6 ÷ 2 = 3."
            ],
            [
              "A sector of a circle of radius 12 cm has a central angle of 60°. What is the area of the sector?",
              ["12π cm²", "18π cm²", "24π cm²", "36π cm²"],
              2,
              "Area = (60/360) × π(12²) = (1/6) × 144π = 24π cm²."
            ],
            [
              "Each interior angle of a regular polygon measures 150°. How many sides does the polygon have?",
              ["10", "12", "14", "15"],
              1,
              "Exterior angle = 180° − 150° = 30°. Number of sides = 360° ÷ 30° = 12."
            ],
            [
              "A sphere has surface area 100π cm². What is its radius?",
              ["4 cm", "5 cm", "6 cm", "10 cm"],
              1,
              "4πr² = 100π ⇒ r² = 25 ⇒ r = 5 cm."
            ],
            [
              "What is the shortest distance from the point (3, 4) to the line 3x + 4y − 5 = 0?",
              ["2", "3", "4", "5"],
              2,
              "Distance = |3(3) + 4(4) − 5| / √(3² + 4²) = |9 + 16 − 5| / 5 = 20 / 5 = 4."
            ],
            [
              "In a sequence defined by aₙ = aₙ₋₁ + 2n with a₁ = 3, what is a₅?",
              ["25", "29", "31", "33"],
              2,
              "a₂ = 3+4=7, a₃ = 7+6=13, a₄ = 13+8=21, a₅ = 21+10=31."
            ],
            [
              "A rectangular prism has edge lengths in the ratio 1 : 2 : 3 and total surface area 88 cm². What is its volume?",
              ["24 cm³", "36 cm³", "48 cm³", "64 cm³"],
              2,
              "Edges x, 2x, 3x. Surface area = 2(2x² + 6x² + 3x²) = 22x² = 88 ⇒ x² = 4 ⇒ x = 2. Edges: 2, 4, 6; Volume = 48 cm³."
            ],
            [
              "Two tangents from an external point P touch a circle of radius 5 cm at points A and B. If OP = 13 cm (where O is the center), what is the length PA?",
              ["8 cm", "10 cm", "12 cm", "12.5 cm"],
              2,
              "Tangent is perpendicular to radius, so PA = √(13² − 5²) = √144 = 12 cm."
            ],
            [
              "What is the sum of the first 20 odd positive integers (1 + 3 + 5 + ... + 39)?",
              ["360", "380", "400", "420"],
              2,
              "Sum of the first n odd positive integers is n² = 20² = 400."
            ],
            [
              "A circle has equation x² − 6x + y² + 8y = 0. What is its radius?",
              ["4", "5", "6", "10"],
              1,
              "Complete the square: (x − 3)² + (y + 4)² = 9 + 16 = 25, so radius = √25 = 5."
            ],
            [
              "If a triangle has vertices at (0, 0), (6, 0), and (2, 5), what is its area?",
              ["10", "15", "20", "30"],
              1,
              "Base along x-axis is 6, height is y-coordinate 5. Area = (1/2) × 6 × 5 = 15."
            ],
            [
              "A metal cube of side 6 cm is melted and recast into small cubes of side 2 cm. How many small cubes are formed?",
              ["9", "18", "27", "36"],
              2,
              "Volume ratio = 6³ / 2³ = 216 / 8 = 27 small cubes."
            ],
            [
              "In an arithmetic sequence, the 4th term is 19 and the 9th term is 39. What is the 15th term?",
              ["59", "61", "63", "67"],
              2,
              "5d = 39 − 19 = 20 ⇒ d = 4. a₁₅ = a₉ + 6d = 39 + 24 = 63."
            ],
            [
              "Two perpendicular lines have slopes m and −2/3. What is the value of m?",
              ["−3/2", "2/3", "3/2", "−2/3"],
              2,
              "Perpendicular slopes satisfy m₁ × m₂ = −1, so m = 3/2."
            ],
            [
              "A cylinder and a cone have equal base radii and equal volumes. What is the ratio of the cylinder's height to the cone's height?",
              ["1 : 3", "1 : 2", "2 : 3", "3 : 1"],
              0,
              "πr²h_cyl = (1/3)πr²h_cone ⇒ h_cyl / h_cone = 1/3 (1 : 3)."
            ],
            [
              "If the diagonal of a cube is 6√3 cm, what is its total surface area?",
              ["108 cm²", "144 cm²", "216 cm²", "256 cm²"],
              2,
              "Space diagonal = s√3 = 6√3 ⇒ s = 6 cm. Surface area = 6s² = 6 × 36 = 216 cm²."
            ]
          ]
        },
        {
          t: "Counting, Probability & Data",
          n: [
            "For 'at least one' probability problems, use the complement: 1 − P(none).",
            "Conditional probability: P(A | B) = P(A ∩ B) ÷ P(B)."
          ],
          isPassage: false,
          q: [
            [
              "In how many ways can a president, a secretary, and a treasurer be selected from a group of 8 members if no person holds more than one role?",
              ["56", "168", "336", "512"],
              2,
              "Order/roles matter (permutation): P(8, 3) = 8 × 7 × 6 = 336."
            ],
            [
              "A box contains 5 defective and 15 working chips. Two chips are drawn without replacement. What is the probability that AT LEAST ONE chip is defective?",
              ["1/4", "7/19", "17/38", "21/38"],
              2,
              "P(none defective) = (15/20) × (14/19) = (3/4)(14/19) = 42/76 = 21/38. So P(at least one) = 1 − 21/38 = 17/38."
            ],
            [
              "From 4 men and 5 women, a 3-person panel is formed at random. What is the probability it contains EXACTLY 2 women?",
              ["10/21", "5/12", "4/9", "1/2"],
              0,
              "Total ways = C(9, 3) = 84. Favorable = C(5, 2) × C(4, 1) = 10 × 4 = 40. Probability = 40/84 = 10/21."
            ],
            [
              "Based on the frequency distribution, what is the weighted mean score?",
              ["2.6", "2.8", "3.0", "3.2"],
              2,
              "Sum of (Score × Freq) = 1(2) + 2(4) + 3(6) + 4(4) + 5(2) = 2 + 8 + 18 + 16 + 10 = 54. Total freq = 18. Mean = 54 ÷ 18 = 3.0.",
              "Weighted Score Distribution:\n• Score 1: freq = 2\n• Score 2: freq = 4\n• Score 3: freq = 6\n• Score 4: freq = 4\n• Score 5: freq = 2"
            ],
            [
              "How many distinct 4-digit numbers greater than 5000 can be formed using the digits {2, 4, 5, 7, 9} without repetition?",
              ["48", "72", "96", "120"],
              1,
              "Thousands digit must be {5, 7, 9} (3 choices). Remaining 3 places: 4 × 3 × 2 = 24. Total = 3 × 24 = 72."
            ],
            [
              "A fair die is rolled 3 times. What is the probability of getting AT LEAST ONE 6?",
              ["91/216", "125/216", "1/2", "1/3"],
              0,
              "P(no 6 in 3 rolls) = (5/6)³ = 125/216. P(at least one 6) = 1 − 125/216 = 91/216."
            ],
            [
              "In a class, 60% of students are female. 25% of females and 40% of males wear glasses. If a randomly chosen student wears glasses, what is the probability the student is female?",
              ["15/31", "1/2", "16/31", "3/5"],
              0,
              "P(F ∩ G) = 0.60 × 0.25 = 0.15; P(M ∩ G) = 0.40 × 0.40 = 0.16. P(F | G) = 0.15 / (0.15 + 0.16) = 15/31."
            ],
            [
              "How many distinguishable permutations can be formed from all the letters of the word 'STATISTICS'?",
              ["50,400", "75,600", "151,200", "302,400"],
              0,
              "10 letters: S(3), T(3), I(2), A(1), C(1). Permutations = 10! / (3! 3! 2!) = 3,628,800 / 72 = 50,400."
            ],
            [
              "A bag has 4 red, 5 blue, and 3 green balls. Three balls are drawn at random without replacement. What is the probability all three are of DIFFERENT colors?",
              ["3/11", "4/11", "5/22", "6/11"],
              0,
              "Total ways = C(12, 3) = 220. Favorable = 4 × 5 × 3 = 60. Probability = 60/220 = 3/11."
            ],
            [
              "The mean of 10 observations is 24. Two new observations, 30 and 42, are added. What is the new mean?",
              ["25", "26", "27", "28"],
              1,
              "New sum = 10(24) + 30 + 42 = 312. New mean = 312 ÷ 12 = 26."
            ],
            [
              "How many ways can 6 people be seated around a circular table if two specific people, A and B, must sit next to each other?",
              ["24", "48", "96", "120"],
              1,
              "Treat AB as 1 block: (5 − 1)! = 24 circular arrangements, times 2! = 2 internal orders for AB = 48."
            ],
            [
              "If P(A) = 0.5, P(B) = 0.4, and P(A ∪ B) = 0.7, what is P(A | B)?",
              ["0.20", "0.40", "0.50", "0.60"],
              2,
              "P(A ∩ B) = 0.5 + 0.4 − 0.7 = 0.2. P(A | B) = 0.2 / 0.4 = 0.50."
            ],
            [
              "A committee of 4 is chosen from 6 men and 4 women. How many committees have AT LEAST 3 women?",
              ["25", "24", "28", "30"],
              0,
              "3 women + 1 man: C(4,3)×C(6,1) = 4×6 = 24. 4 women: C(4,4) = 1. Total = 24 + 1 = 25."
            ],
            [
              "For a normally distributed dataset with mean 70 and standard deviation 8, what z-score corresponds to a value of 82?",
              ["1.25", "1.50", "1.75", "2.00"],
              1,
              "z = (82 − 70) / 8 = 12 / 8 = 1.50."
            ],
            [
              "Three fair coins are tossed. Given that at least one is heads, what is the probability that all three are heads?",
              ["1/8", "1/7", "1/4", "3/7"],
              1,
              "Out of 8 outcomes, 7 have at least one head; only 1 (HHH) has all three heads, so 1/7."
            ],
            [
              "How many 4-letter strings from {A, B, C, D, E} contain at least one repeated letter?",
              ["120", "505", "625", "745"],
              1,
              "Total strings = 5⁴ = 625. Strings with all distinct letters = 5×4×3×2 = 120. At least one repeat = 625 − 120 = 505."
            ],
            [
              "A dataset {2, 4, 6, 8, 10} has population variance 8. What is the population variance of {6, 12, 18, 24, 30}?",
              ["16", "24", "48", "72"],
              3,
              "Each value is multiplied by 3, so variance is multiplied by 3² = 9: 8 × 9 = 72."
            ],
            [
              "Two archers hit a target independently with probabilities 0.7 and 0.8. What is the probability that EXACTLY ONE of them hits the target?",
              ["0.38", "0.42", "0.56", "0.94"],
              0,
              "P(only first) + P(only second) = (0.7×0.2) + (0.3×0.8) = 0.14 + 0.24 = 0.38."
            ],
            [
              "How many integer solutions (x, y, z) with x, y, z ≥ 0 satisfy x + y + z = 7?",
              ["28", "36", "45", "56"],
              1,
              "Stars and bars: C(7 + 3 − 1, 3 − 1) = C(9, 2) = 36."
            ],
            [
              "Two cards are drawn without replacement from a standard 52-card deck. What is the probability that both are Aces?",
              ["1/221", "1/169", "4/663", "1/13"],
              0,
              "(4/52) × (3/51) = (1/13) × (1/17) = 1/221."
            ]
          ]
        }
      ]
    },
    {
      id: "hard-logical",
      name: "Logical & Analytical",
      label: "Analytical & Logical Reasoning",
      topics: [
        {
          t: "Constraint Logic Games",
          n: [
            "Test each rule systematically against the answer options or lock in forced pairs first."
          ],
          isPassage: false,
          q: [
            [
              "Using the seating constraints, if K sits directly across from O, who (besides J) MUST sit immediately next to M?",
              ["N", "O", "P", "K"],
              1,
              "Fix K at seat 1 and O at seat 4 around the circle. Since P sits next to K and N cannot sit next to K, P and N occupy opposite sides of the table (e.g., P=6, N=5 or mirror P=2, N=3). Because M sits directly opposite P and next to J, the only two valid circular orders are K–J–M–O–N–P and K–P–N–O–M–J. In both cases, M sits immediately between J and O.",
              "Circular Table Rules (6 researchers: J, K, M, N, O, P):\n• K sits directly opposite O.\n• P sits immediately next to K.\n• N cannot sit next to K.\n• J sits immediately next to M.\n• M sits directly opposite P."
            ],
            [
              "Five seminars (A, B, C, D, E) run Monday through Friday, one per day. B is immediately before D. E is NOT on Friday. C is scheduled earlier than A. If A is on Friday, which seminar CANNOT be on Monday?",
              ["B", "C", "D", "E"],
              2,
              "Since B must be immediately before D, D can never be on Monday (there is no day before Monday for B)."
            ],
            [
              "Using the same five seminars (A on Friday, BD block, E ≠ Friday, C before A), if E is on Thursday, which day MUST C be on?",
              ["Monday", "Tuesday", "Wednesday", "Cannot be determined"],
              3,
              "Remaining days for the BD block and C are Mon, Tue, Wed. Either (C, B, D) = (Mon, Tue, Wed) OR (B, D, C) = (Mon, Tue, Wed) work! So C's exact day cannot be uniquely determined."
            ],
            [
              "Using the same rules (A on Friday, BD block, E ≠ Friday, C before A), if B is on Monday and C is on Wednesday, which day is E?",
              ["Monday", "Tuesday", "Wednesday", "Thursday"],
              3,
              "B=Mon forces D=Tue. C=Wed and A=Fri leave only Thursday for E."
            ],
            [
              "Using the same five seminars (A on Friday, BD block, E ≠ Friday, C before A), how many total valid schedules exist for Monday through Friday?",
              ["2", "3", "4", "6"],
              3,
              "A=Fri. The BD block + C + E occupy Mon–Thu (4 slots). BD can sit at (1,2), (2,3), or (3,4) — 3 positions — and C and E can fill the remaining 2 slots in 2! = 2 ways each, giving 3 × 2 = 6 valid schedules."
            ],
            [
              "Six candidates (F, G, H, J, K, L) are interviewed in slots 1–6. H is interviewed earlier than J. G is immediately before K. L is either 1st or 6th. F is 3rd. If L is 1st and J is 6th, which slot MUST H occupy?",
              ["Slot 2", "Slot 4", "Slot 5", "Cannot be determined"],
              0,
              "L=1, F=3, J=6. The adjacent GK block can only fit in slots 4–5, which forces H into slot 2."
            ],
            [
              "Using the same 6 candidates (L is 1st or 6th, GK block, H before J), suppose F is 4th instead of 3rd. If H is 5th, which candidate MUST be 2nd?",
              ["G", "K", "J", "L"],
              0,
              "H=5 forces J=6 (since H < J), so L must be 1st. With L=1 and F=4, the GK block must take slots 2–3, forcing G into slot 2."
            ],
            [
              "Four diplomats (A, B, C, D) are seated at a square table facing inward, one per side. A is opposite C. B is to the immediate left of A. Who is to the immediate right of C?",
              ["A", "B", "D", "Cannot be determined"],
              1,
              "If A is South, C is North (opposite). Immediate left of A (facing North) is West (B). Immediate right of C (facing South) is also West (B)."
            ],
            [
              "A project team of 4 must be chosen from 7 specialists: M, N, O, P, Q, R, S. M and N cannot both be chosen. If O is chosen, P must be chosen. Q and R must either both be chosen or neither chosen. If M and O are chosen, which pair CAN be the remaining two members?",
              ["P and S", "P and Q", "R and S", "N and P"],
              0,
              "Choosing O forces P onto the team, leaving 1 slot. Because Q and R must be chosen together, neither can take that last slot, and N cannot be chosen with M. Thus only P and S is valid."
            ],
            [
              "Five tasks (T1–T5) must be completed in order 1–5. T3 must precede T1. T2 must immediately follow T4. T5 cannot be 1st or 5th. If T4 is 1st, which task MUST be 5th?",
              ["T1", "T2", "T3", "T5"],
              0,
              "T4=1 forces T2=2. T5 cannot be 5th, and T3 must precede T1, so T1 cannot be 3rd without forcing T3 later. Thus T3 and T5 take slots 3–4 (in either order), forcing T1 into slot 5."
            ],
            [
              "Six houses (1 to 6 in a row) are painted Red, Blue, or Green, with 2 houses of each color. Adjacent houses cannot share a color. House 1 is Red and House 2 is Blue. If House 3 is Red, what color MUST House 6 be?",
              ["Red", "Blue", "Green", "Cannot be determined"],
              2,
              "Houses 1–3 use both Red houses (Red, Blue, Red). Houses 4–6 must use two Greens and one Blue without adjacent duplicates, forcing 4=Green, 5=Blue, 6=Green."
            ],
            [
              "Four students (W, X, Y, Z) each major in one of four distinct subjects: Math, Physics, Law, History. W does not major in Math or Law. X majors in Physics. Y does not major in Math. Who majors in Math?",
              ["W", "X", "Y", "Z"],
              3,
              "X has Physics. Neither W nor Y majors in Math, so Z must major in Math."
            ],
            [
              "Three boxes (1, 2, 3) contain Gold, Silver, or Bronze (one each). Box 1 is not Gold. Box 2 is not Silver. Box 3 is not Gold or Bronze. What is in Box 1?",
              ["Gold", "Silver", "Bronze", "Cannot be determined"],
              2,
              "Box 3 is neither Gold nor Bronze, so Box 3 = Silver. Box 1 is not Gold and Silver is taken, so Box 1 = Bronze (leaving Box 2 = Gold)."
            ],
            [
              "Five speakers (A, B, C, D, E) are scheduled on Mon–Fri. A is 2 days before C. B is not on Mon or Fri. D is immediately after E. If C is on Wednesday, which day is B?",
              ["Tuesday", "Thursday", "Friday", "Cannot be determined"],
              0,
              "C=Wed forces A=Mon (2 days before). Remaining days are Tue, Thu, Fri; the adjacent E–D block must take Thu–Fri, forcing B onto Tuesday."
            ],
            [
              "Six files (F1–F6) are placed in two folders: Alpha (3 files) and Beta (3 files). F1 and F2 are in different folders. F3 is in Alpha. If F4 is in Beta with F5, which file MUST be in Alpha?",
              ["F1", "F2", "F6", "Cannot be determined"],
              2,
              "Beta already has F4, F5, and one of {F1, F2} (since F1 and F2 are in different folders). That fills all 3 slots of Beta, so F6 must be in Alpha."
            ],
            [
              "Four athletes (P, Q, R, S) finish 1st–4th in two events (Sprint and Long Jump). No athlete finishes in the same place in both events. P is 1st in Sprint and 3rd in Long Jump. Q is 2nd in Sprint. R is 4th in Long Jump. If S is 4th in Sprint, who is 1st in Long Jump?",
              ["Q", "R", "S", "Cannot be determined"],
              0,
              "Sprint: 1=P, 2=Q, 3=R, 4=S. Long Jump: 3=P, 4=R. Remaining places 1 and 2 are for Q and S. Since S was 4th in Sprint (not 1st or 2nd), Q cannot be 2nd in Long Jump (same as Sprint), so Q must be 1st in Long Jump!"
            ],
            [
              "Seven books (A, B, C, D, E, F, G) are stacked 1 (bottom) to 7 (top). D is 4th. A is immediately below G. B is above D. E is 1st. F is immediately above E. Where is C?",
              ["3rd", "5th", "6th", "7th"],
              0,
              "E=1, F=2, D=4. Above D (slots 5, 6, 7) must hold B and the adjacent A–G block (in some arrangement: 5,6,7). That leaves only slot 3 for C."
            ],
            [
              "Two committees (Finance and Policy) each have 3 members chosen from {J, K, L, M, N, O}, with no overlap. J is on Finance. K and L are on the same committee. M is not on the same committee as J. If N is on Policy, who else MUST be on Finance?",
              ["K and L", "M and O", "K and O", "L and M"],
              0,
              "M and N are both on Policy, leaving 1 slot on Policy. Thus the pair K and L cannot fit on Policy and must both be on Finance with J."
            ],
            [
              "Five trains (T1–T5) arrive one at a time. T2 arrives before T5 but after T1. T4 arrives immediately before T3. If T5 is 5th and T3 is 4th, which train arrives 1st?",
              ["T1", "T2", "T3", "T4"],
              0,
              "T5=5, T3=4 forces T4=3. Slots 1–2 hold T1 before T2, so T1 arrives 1st."
            ],
            [
              "Four keys (Red, Blue, Green, Yellow) open four doors (1, 2, 3, 4). Blue opens Door 2 or 3. Red opens Door 1. Green does not open Door 4. If Blue opens Door 3, which door does Yellow open?",
              ["Door 1", "Door 2", "Door 3", "Door 4"],
              3,
              "Red=1, Blue=3. Green cannot open Door 4, so Green=2, forcing Yellow=4."
            ]
          ]
        },
        {
          t: "Formal Logic & Truth",
          n: [
            "Negating 'If P then Q' does NOT give 'If not P then not Q'. Only 'If not Q then not P' is logically equivalent."
          ],
          isPassage: false,
          q: [
            [
              "Rule: 'A grant is approved ONLY IF both the budget and timeline are verified.' Which statement MUST be true if this rule holds?",
              [
                "If the budget is verified, the grant is approved.",
                "If the timeline is not verified, the grant is not approved.",
                "If the grant is not approved, the budget was not verified.",
                "Verifying both always guarantees approval."
              ],
              1,
              "'Approved ONLY IF (B and T)' means Approved ⇒ (B and T). Its contrapositive is: (not B or not T) ⇒ not Approved. Thus if the timeline is unverified, the grant cannot be approved."
            ],
            [
              "Three boxes are labeled 'Apples', 'Oranges', and 'Mixed', and ALL three labels are WRONG. You pick one fruit from the box labeled 'Mixed' and pull out an apple. What is inside the box labeled 'Oranges'?",
              ["Only apples", "Only oranges", "Mixed (both apples and oranges)", "Cannot be determined"],
              2,
              "Since 'Mixed' is mislabeled and gave an apple, it must contain only apples. The box labeled 'Oranges' cannot contain only oranges (wrong label) and cannot be only apples (taken), so it must be Mixed."
            ],
            [
              "Statements: (1) Some X are Y. (2) No Y is Z. Which statement MUST be true?",
              [
                "No X is Z.",
                "Some X are not Z.",
                "Some Z are X.",
                "All X are Y."
              ],
              1,
              "The X items that are in Y cannot belong to Z (since no Y is Z). Therefore, at least some X are not Z."
            ],
            [
              "Statement: 'Not all researchers who publish frequently are tenured.' Which statement is logically equivalent to this?",
              [
                "No researcher who publishes frequently is tenured.",
                "At least one researcher who publishes frequently is not tenured.",
                "All tenured researchers publish frequently.",
                "No tenured researcher publishes frequently."
              ],
              1,
              "'Not all A are B' is logically equivalent to 'Some A are not B' (at least one A is not B)."
            ],
            [
              "On an island of Knights (always tell the truth) and Knaves (always lie), Person A says: 'At least one of us is a Knave.' What are A and B?",
              [
                "A is a Knight and B is a Knave.",
                "A is a Knave and B is a Knight.",
                "Both are Knights.",
                "Both are Knaves."
              ],
              0,
              "If A were a Knave, his statement would be false, meaning neither is a Knave—contradiction. So A is a Knight (telling the truth), which forces B to be a Knave."
            ],
            [
              "Premises: (1) If P, then Q. (2) If Q, then R. (3) Not R. Which of the following MUST be true?",
              [
                "P is true.",
                "Q is true.",
                "Not P.",
                "R is true."
              ],
              2,
              "By contrapositive chaining: ¬R ⇒ ¬Q ⇒ ¬P."
            ],
            [
              "Which statement is the exact negation of: 'If a student studies daily, then they pass the exam'?",
              [
                "If a student does not study daily, then they fail the exam.",
                "A student studies daily and does not pass the exam.",
                "If a student passes the exam, they studied daily.",
                "No student who studies daily passes the exam."
              ],
              1,
              "The negation of (P ⇒ Q) is (P ∧ ¬Q): the student studies daily AND does not pass."
            ],
            [
              "Three suspects (X, Y, Z) make one statement each, and EXACTLY ONE of them is telling the truth. X: 'I did not do it.' Y: 'Z did it.' Z: 'Y is lying.' Who did it (assuming only one person did it)?",
              ["X", "Y", "Z", "Cannot be determined"],
              0,
              "Y and Z contradict each other, so the single truth-teller is one of them, meaning X is lying ('I did not do it' is false). Therefore, X did it (and Z tells the truth while X and Y lie)."
            ],
            [
              "Rule: 'Only members with security clearance Level 3 may enter Vault B.' Which statement is logically equivalent to this rule?",
              [
                "If a member enters Vault B, they have security clearance Level 3.",
                "If a member has security clearance Level 3, they must enter Vault B.",
                "Everyone in the building has Level 3 clearance.",
                "If a member does not enter Vault B, they lack Level 3 clearance."
              ],
              0,
              "'Only A are B' translates to 'All B are A'—so anyone entering Vault B must have Level 3 clearance."
            ],
            [
              "Premises: (1) Either A is true or B is true (or both). (2) If A is true, then C is false. (3) C is true. What MUST follow?",
              ["A is true.", "B is true.", "B is false.", "Both A and B are true."],
              1,
              "From (3) C is true and (2) A ⇒ ¬C, by modus tollens ¬A. Combined with (1) A ∨ B, B must be true."
            ],
            [
              "In a logic puzzle, 'Unless the backup generator starts, the lab loses power.' Which conditional statement has the exact same meaning?",
              [
                "If the backup generator does not start, the lab loses power.",
                "If the lab loses power, the backup generator started.",
                "If the backup generator starts, the lab loses power.",
                "The lab never loses power."
              ],
              0,
              "'Unless P, Q' is logically equivalent to 'If not P, then Q'."
            ],
            [
              "Four cards lie on a table showing 'A', 'K', '4', and '7'. Rule: 'If a card has a vowel on one side, it has an even number on the other side.' Which TWO cards must you flip to test the rule?",
              [
                "A and 4",
                "A and 7",
                "K and 4",
                "K and 7"
              ],
              1,
              "Wason selection task: check P ('A', to verify even) and ¬Q ('7', odd, to verify it does not have a vowel on the back)."
            ],
            [
              "Premises: (1) All M are N. (2) Some N are not P. What can be validly concluded?",
              [
                "Some M are not P.",
                "No M is P.",
                "All M are P.",
                "None of the above conclusions necessarily follows."
              ],
              3,
              "The N items that are not P might all lie outside M; thus none of the specific claims about M and P is guaranteed."
            ],
            [
              "Which statement is the contrapositive of: 'If a matrix is invertible, then its determinant is nonzero'?",
              [
                "If a matrix's determinant is zero, then it is not invertible.",
                "If a matrix is not invertible, then its determinant is zero.",
                "If a matrix's determinant is nonzero, then it is invertible.",
                "Every non-invertible matrix has a nonzero determinant."
              ],
              0,
              "Contrapositive of 'Invertible ⇒ Det ≠ 0' is 'Det = 0 ⇒ Not invertible'."
            ],
            [
              "A witness says: 'If I saw the blue car, then the streetlamp was on.' Later it is proven that the streetlamp was OFF, yet the witness told the truth. What MUST be true?",
              [
                "The witness saw the blue car.",
                "The witness did not see the blue car.",
                "The streetlamp was broken.",
                "Another car was blue."
              ],
              1,
              "By modus tollens: (Saw ⇒ Lamp on) and (¬Lamp on) implies ¬Saw (the witness did not see the blue car)."
            ]
          ]
        },
        {
          t: "Complex Patterns & Venn",
          n: [
            "Look for second-order differences, alternating formulas, or inclusion-exclusion with three sets."
          ],
          isPassage: false,
          q: [
            [
              "Find the next term in the series: 2, 5, 11, 20, 32, ____",
              ["44", "45", "47", "49"],
              2,
              "First differences are 3, 6, 9, 12 (increasing by 3 each time). The next difference is 15, so 32 + 15 = 47."
            ],
            [
              "At what time between 2:00 and 3:00 do the hour and minute hands of a clock coincide (overlap exactly)?",
              ["2:10", "2:10 10/11", "2:12", "2:11 1/11"],
              1,
              "Solve 30(2) + 0.5M = 6M ⇒ 60 = 5.5M ⇒ M = 120/11 = 10 10/11 minutes past 2."
            ],
            [
              "In a survey of 100 applicants: 55 know Python, 48 know R, 42 know SQL, 22 know Python & R, 18 know R & SQL, 20 know Python & SQL, and 8 know all three. How many know NONE of the three tools?",
              ["5", "7", "9", "12"],
              1,
              "By inclusion–exclusion: |P∪R∪S| = (55+48+42) − (22+18+20) + 8 = 145 − 60 + 8 = 93. Knowing none = 100 − 93 = 7."
            ],
            [
              "Find the next number in the sequence: 1, 2, 6, 24, 120, ____",
              ["240", "600", "720", "840"],
              2,
              "Factorial sequence (n!): 1!, 2!, 3!, 4!, 5!, so next is 6! = 720."
            ],
            [
              "Find the next number in the sequence: 3, 5, 9, 17, 33, ____",
              ["49", "57", "65", "67"],
              2,
              "Differences double each step: +2, +4, +8, +16, so next is +32: 33 + 32 = 65."
            ],
            [
              "Find the missing number: 4, 10, 22, 46, ____, 190.",
              ["88", "92", "94", "96"],
              2,
              "Rule: ×2 + 2. 46 × 2 + 2 = 94, and 94 × 2 + 2 = 190."
            ],
            [
              "Find the next term in the alternating sequence: 2, 10, 6, 30, 26, ____",
              ["52", "104", "130", "156"],
              2,
              "Alternating operations: ×5, −4, ×5, −4, so next is 26 × 5 = 130."
            ],
            [
              "How many times in a 12-hour period do the hour and minute hands of a clock form a 90° (right) angle?",
              ["11", "12", "22", "24"],
              2,
              "They form a right angle twice per hour, except around 3:00 and 9:00 where two coincide, giving 22 times in 12 hours."
            ],
            [
              "At what time between 7:00 and 8:00 are the hour and minute hands pointing in EXACTLY opposite directions (180° apart)?",
              ["7:05", "7:05 5/11", "7:10", "7:38 2/11"],
              1,
              "Solve |30(7) − 5.5M| = 180 ⇒ 210 − 5.5M = 180 ⇒ 5.5M = 30 ⇒ M = 60/11 = 5 5/11 minutes past 7."
            ],
            [
              "A clock gains 5 minutes every hour. It is set right at 6:00 AM. What is the TRUE time when the clock shows 12:30 PM the same day?",
              ["11:55 AM", "12:00 PM", "12:05 PM", "12:10 PM"],
              1,
              "The faulty clock runs at 65 minutes per true hour. From 6:00 AM to 12:30 PM is 6.5 faulty hours = 390 faulty minutes. True hours = 390 ÷ 65 = 6 hours ⇒ 12:00 PM."
            ],
            [
              "In a survey of 120 students: 70 take Math, 65 take Physics, 50 take Chemistry, 35 take Math & Physics, 25 take Physics & Chemistry, 30 take Math & Chemistry, and 15 take all three. How many take ONLY Math?",
              ["15", "20", "25", "30"],
              1,
              "Only Math = 70 − (35 + 30 − 15) = 70 − 50 = 20."
            ],
            [
              "Using the same survey (120 students: M=70, P=65, C=50, M∩P=35, P∩C=25, M∩C=30, M∩P∩C=15), how many students take NONE of the three subjects?",
              ["5", "10", "15", "20"],
              1,
              "|M∪P∪C| = (70+65+50) − (35+25+30) + 15 = 185 − 90 + 15 = 110. None = 120 − 110 = 10."
            ],
            [
              "Find the next number: 0, 6, 24, 60, 120, ____",
              ["180", "210", "216", "240"],
              1,
              "Formula n³ − n for n = 1, 2, 3, 4, 5: 6³ − 6 = 216 − 6 = 210."
            ],
            [
              "In a coding scheme, CAT = 24 and DOG = 26 (sum of A=1..Z=26). What is the code for HORSE?",
              ["55", "60", "65", "70"],
              2,
              "H(8) + O(15) + R(18) + S(19) + E(5) = 65."
            ],
            [
              "In a group of 90 researchers, 50 speak Amharic, 45 speak Oromo, 35 speak Tigrigna, and 10 speak all three. Everyone speaks at least one. How many speak EXACTLY TWO of these languages?",
              ["15", "20", "25", "30"],
              1,
              "Let x = sum of pairwise intersections. 90 = (50+45+35) − x + 10 ⇒ 90 = 140 − x ⇒ x = 50. Exactly two = x − 3(10) = 50 − 30 = 20."
            ]
          ]
        }
      ]
    }
  ]
};
