// Auto-imported from UoG-GAT-DOC.pdf
// Format per question: [prompt, options, correctIndex, explanation, optionalContext]
window.GAT_LOGICAL = {
  "id": "logical",
  "name": "Logical & Analytical",
  "label": "Analytical & Logical Reasoning",
  "source": "UoG-GAT-DOC.pdf (Part III)",
  "topics": [
    {
      "t": "Deductive, Coding & Relations",
      "n": [
        "Draw quick diagrams for family trees and seating arrangements.",
        "Map letters to alphabet positions (A=1..Z=26) for coding problems."
      ],
      "isPassage": false,
      "q": [
        [
          "If X ⊆ Y, Y ⊆ X and Z ⊆ Y, then which of the following is true?",
          [
            "Z ⊆ X",
            "X = Z",
            "Y = Z",
            "X ⊆ Z"
          ],
          0,
          "Since X ⊆ Y, Y ⊆ X, then X = Y and since Z ⊆ Y is given. Then clearly, Z ⊆ X."
        ],
        [
          "In a certain code, if CAT is written as 3120, how could DOG be written?",
          [
            "4156",
            "4175",
            "4167",
            "4157"
          ],
          3,
          "By using English alphabet order; that is, A,B,C,…. In the word CAT, we have 3 letters, C,A, and T, where C have 3 value, which is the 3rd place, A have 1 value and T have 20 value. So, CAT = 3120. Similarly, DOG= 4157 (that is, D have 4 value, which is at the 4th place, O have 15 value,which is at the 15th place and G have 7 value, which is at the 7th place in English alphabet)."
        ],
        [
          "Find the missing number in the sequence: 2, 6, 12, 20, ?, 42",
          [
            "20",
            "30",
            "22",
            "32"
          ],
          1,
          "use the formula n2+n for n ≥1 from natural number."
        ],
        [
          "How is F related to J?",
          [
            "Son",
            "Daughter-in-law",
            "Sister",
            "Wife"
          ],
          1,
          "F is the daughter-in-law of J, so the answer is (b) Daughter-in-law.",
          "Family puzzle (questions 4–5): A family consists of six members: E, F, G, H, I and J. E is married to F. G is the son of E. H is the brother of G. I is the sister of G. J is the father of E."
        ],
        [
          "How is I related to H?",
          [
            "Mother",
            "Sister",
            "Daughter",
            "Wife"
          ],
          1,
          "I is the sister of H, so the answer is (b) Sister.",
          "Family puzzle (questions 4–5): A family consists of six members: E, F, G, H, I and J. E is married to F. G is the son of E. H is the brother of G. I is the sister of G. J is the father of E."
        ],
        [
          "If E is the brother of F, F is the sister of G, and G is the father of H, how is H related to E?",
          [
            "Son",
            "Daughter",
            "Nephew/Niece",
            "Cousin"
          ],
          2,
          "From the given information: • E and F are siblings. • F and G are siblings. • Therefore, E and G are brothers. • Since G is the father of H, H is the child of G. Now, the question is: How is H related to E? Since H is G's child and E is G's brother, H is E's nephew or niece (depending on whether H is male or female)."
        ],
        [
          "Find the odd one out: 3, 5, 9, 13, 17.",
          [
            "3",
            "9",
            "13",
            "7"
          ],
          1,
          "All numbers except 9 are prime numbers.Prime numbers are those that have only two distinct positive divisors: 1 and the number itself. So, 3, 5, 13, and 17 are prime numbers, while 9 is not a prime number (since 9 is divisible by 1, 3, and 9).So, the odd one out is 9."
        ],
        [
          "Statements: All apples are fruits. Some fruits are sweet. Conclusion: I) All apples are sweet II) Some sweet things are apples.",
          [
            "Only conclusion I follows",
            "Only conclusion II follows",
            "Both I and II follow",
            "Neither I nor II follow"
          ],
          3,
          "Conclusion I do not follow because we do not have enough information to say that all apples are sweet. Conclusion II does not follow because while it's possible, the statements do not explicitly confirm that some sweet things are apples."
        ],
        [
          "A man walks 10 km towards north; turns left, and walk 5 km, then turns right and walks 10 km. In which direction is he from his starting point?",
          [
            "North-East",
            "South-East",
            "South-West",
            "North-West"
          ],
          3,
          "The man walks 10 km towards the north. He turns left (which means west) and walks 5 km. Finally, he turns right (which means north again) and walks 10 km. So, he is 20 km north and 5 km west of the starting point. This position places him in the northwest direction relative to the starting point."
        ],
        [
          "If all roses are flowers, and some flowers fade quickly, which of the following statements is true?",
          [
            "Some roses fade quickly",
            "All flowers fade quickly",
            "No rose fades quickly",
            "None of these"
          ],
          0,
          "A) Some roses fade quickly: Since all roses are flowers, and some flowers fade quickly, it's possible that some of those flowers that fade quickly could be roses. However, we do not have enough information to confirm this definitively. B) All flowers fade quickly:This is incorrect because the statement only specifies that some flowers fade quickly, not all. C) No rose fades quickly: This statement is also not necessarily true based on the given information. We know some flowers fade quickly, but we don't have information about whether any of these quick-fading flowers are roses or if none are roses."
        ],
        [
          "In a Venn diagram, the number of elements that belong to both Set E and Set F is represented by:",
          [
            "Union of E and F",
            "Intersection of E and F",
            "Difference of E and F",
            "Symmetric difference of E and F"
          ],
          1,
          "The intersection of two sets consists of all elements that are common to both sets."
        ],
        [
          "Six friends are sitting in a circle and facing the center. E is between F and G, H is to the immediate left of G, I is between J and F. Who is to the immediate left of E?",
          [
            "F",
            "G",
            "H",
            "F or G"
          ],
          3,
          "Let's work through the problem step by step. i. Arrange the friends based on the given conditions: o E is between F and G. Therefore, the arrangement of these three could be F-E-G or G-E-F. o H is to the immediate left of G. This means H is directly before G in the circle. o I is between J and F. So the arrangement for these three could be J-I-F or F-I-J. ii. Start placing E, F, and G:We don't know the exact positions yet, so let's place E between F and G in both possible ways. o If the arrangement is F-E-G, then H must be immediately to the left of G: so H is placed in the position directly before G. o If the arrangement is G-E-F, then H must be immediately to the left of G: so H is placed directly before G in this arrangement too. iii. Combine this with I, J, and F: o In both cases, we know F's position. We need to place I and J around F. Let\"s use the arrangement F-E-G, with H to the left of G: o Place H immediately to the left of G. o I is between J and F. We need to position J and I around F.This can be visualized as follows: o Place F-E-G-H in a circle. o Now position I and J around F. Since I is between J and F, one valid configuration is J-I-F. o Thus, the full arrangement in the circle is: F-E-G-H-J-I. iv. Determine the position of E: o In this circle, the person immediately to the left of E is For the before of E is G. So, the person immediately to the left of E is F or to the before of E is G.That is, F is immediately to the left of E (when moving counterclockwise) or G is immediately to the right of E (when moving clockwise)."
        ],
        [
          "Find the next pattern: 1A, 2B, 3C, 4D, __?",
          [
            "5D",
            "5E",
            "6E",
            "5F"
          ],
          1,
          "See justification in UoG-GAT-DOC.pdf."
        ],
        [
          "If the minute hand of a clock is on 6 and the hour hand is between 2 and 3, what is the time?",
          [
            "2:30",
            "3:30",
            "2:15",
            "3:15"
          ],
          0,
          "Given that the minute hand is on 6 (which indicate 30 minutes past the hour) and the hour hand is between 2 and 3, the only option that fits this description is 2:30. This is because the hour hand would be precisely between 2 and 3 at 2:30. The other times listed do not fit with the condition of the minute hand being on 6."
        ],
        [
          "Which of the following is an assumption for the argument: \"People who exercise regularly are healthier than those who do not\"?",
          [
            "Regular exercise causes good health",
            "Healthy people exercise regularly",
            "Exercise is the only factor for good health",
            "Unhealthy people do not exercise"
          ],
          0,
          "The argument implies a causal relationship between regular exercise and better health. For the argument to hold, we must assume that regular exercise is the cause of the improved health."
        ],
        [
          "You have five tasks to complete, but you only have time to do four. Which task should you prioritize?",
          [
            "The task with the earliest deadline",
            "The task that is the most important",
            "The task that is easiest to complete",
            "The task that is most interesting to you"
          ],
          1,
          "This is generally the best approach. Prioritizing the most important task ensures that you address the most significant issues or goals first, which often aligns with long- term success."
        ]
      ]
    },
    {
      "t": "Patterns, Clocks & Word Logic",
      "n": [
        "Minute hand moves 6°/min; hour hand moves 0.5°/min (30°/hr).",
        "Test only what MUST follow from the given statements."
      ],
      "isPassage": false,
      "q": [
        [
          "If you rearrange the letters of \"IMARONA,\" you get the name of:",
          [
            "A fruit",
            "A color",
            "A country",
            "A city"
          ],
          2,
          ") A country (Romania) JUSTIFICATION: Rearranging the letters of \"IMARONA\" gives you \"ROMANIA,\" which is a country."
        ],
        [
          "What comes next in the sequence? AB, BC, CD, __?",
          [
            "DE",
            "EF",
            "DF",
            "FG"
          ],
          0,
          "In the sequence AB, BC, CD, each pair of letters follows a pattern where each letter in the pair shifts one position forward in the alphabet: • AB (A is followed by B) • BC (B is followed by C) • CD (C is followed by D) Following this pattern, the next pair should be: • DE (D is followed by E) So, the next pair in the sequence is DE."
        ],
        [
          "A father is twice as old as his son. Five years ago, the father was three times as old as his son. What are their current ages son and father respectively?",
          [
            "5 and 10",
            "15 and 30",
            "10 and 20",
            "12 and 24"
          ],
          2,
          "Let the son\"s age be x and the father\"s age be 2x. Five years ago: 2x−5 = 3(x−5) Expanding: 2x−5=3x−15 Rearrange: 2x−3x=−15+5 −x = −10 X=10 Thus, the son is 10 years old, and the father is 20 years old."
        ],
        [
          "Four years ago, E was twice as old as F. If E is 40 years old now, how old is F?",
          [
            "25",
            "22",
            "21",
            "18"
          ],
          1,
          "Let\"s solve the problem step-by-step: i. Determine E's age four years ago: o E is currently 40 years old. o Four years ago, E was 40 − 4 = 36 years old. ii. E was twice as old as F four years ago: o Let F\"s age four years ago be x o Since E was twice as old as F four years ago, we have: 36 = 2x o Solving for x: x = 36/2 = 18 iii. Calculate F\"s current age: o F\"s age four years ago was 18 years. o F\"s current age: 18+4 = 22."
        ],
        [
          "A box contains 3 red balls, 2 blue balls, and 5 green balls. If you randomly pick one ball, what is the probability that it is red?",
          [
            "1/5",
            "3/10",
            "½",
            "3/8"
          ],
          1,
          "To determine the probability of picking a red ball from the box, follow these steps: i. Calculate the total number of balls: o Red balls: 3 o Blue balls: 2 o Green balls: 5 Total number of balls = 3+2+5=10 ii. Determine the number of favorable outcomes (red balls): Number of red balls = 3 iii. Calculate the probability of picking a red ball: Probability = Number of red balls Total number of balls = 3 10."
        ],
        [
          "In a certain code, \"CAT\" is written as \"DBU\". How is \"DOG\" written in that code?",
          [
            "EPH",
            "EPJ",
            "EOH",
            "EPI"
          ],
          0,
          "C + 1 step = D, A + 1 step = B and T + 1 step = U. Then D + 1 step = E, O + 1 step = P and G + 1 step = H. So, the answer is EPH."
        ],
        [
          "If in a certain language, \"LOVE\" is coded as \"MPSF\", how is \"HATE\" coded?",
          [
            "JBQF",
            "IBUE",
            "IBQF",
            "JBUE"
          ],
          2,
          "L + 1 step = M, O + 1 step = P, V - 3 step = S and E + 1 step = F. Then the code of \"HATE\" is H + 1 step = I, A + 1 step = B, T - 3 step = Q and E + 1 step = F. So, the answer is IBQF."
        ],
        [
          "In a certain code language, \"COMPUTER\" is written as \"DPNQVSF\". How would the word \"ENGINEER\" be written in that same code language?",
          [
            "FOHFFOFS",
            "FOHJJFFS",
            "FOFJFFFS",
            "FOFJFFQT"
          ],
          1,
          "First, observe the pattern used to encode \"COMPUTER\" to \"DPNQVSF\". By comparing the letters: C -> D (Shift forward by 1) O -> P (Shift forward by 1) M -> N (Shift forward by 1) P -> Q (Shift forward by 1) U -> V (Shift forward by 1) T -> S (Shift backward by 1) E -> F (Shift forward by 1) R -> S (Shift forward by 1) It seems the pattern is to shift most letters forward by 1 position in the alphabet and one letter backward. Applying the same pattern to \"ENGINEER\": E -> F (Shift forward by 1) N -> O (Shift forward by 1) G -> H (Shift forward by 1) I -> J (Shift forward by 1) N -> O (Shift forward by 1) E -> F (Shift forward by 1) E -> F (Shift forward by 1) R -> S (Shift forward by 1) So \"ENGINEER\" encoded would be \"FOHJJFFS\"."
        ],
        [
          "If some E is F and all F are G, which of the following conclusions is true?",
          [
            "Some E is G",
            "All E are G",
            "Some G is E",
            "All G are E"
          ],
          0,
          "Since some E is F and all F are G, it follows that the E that are F are also G. Therefore, some E is G because the E that overlaps with F is part of G. So, some E is G."
        ],
        [
          "A man is facing east. He turns 90 degrees clockwise and then 180 degrees anticlockwise. Which direction is he facing now?",
          [
            "North",
            "South",
            "East",
            "West"
          ],
          0,
          "Initial Direction: The man is facing east.Turn 90 degrees clockwise: From East, a 90-degree clockwise turn brings him to South. Turn 180 degrees anticlockwise: From South, a 180-degree anticlockwise turn will bring him to north."
        ],
        [
          "In a class of 40 students, 30 students study Math, 25 studies Science, and 20 studies both Math and Science. How many students study only Math?",
          [
            "15",
            "25",
            "10",
            "20"
          ],
          2,
          "To determine how many students study only Math, we can use the principle of inclusion and exclusion. Here\"s how to solve it: i. Total number of students: 40 ii. Number of students who study Math (M):30 iii. Number of students who study Science (S): 25 iv. Number of students who study both Math and Science (M ∩ S): 20. We want to find the number of students who study only Math. This is given by: Number of students studying only Math = Number of students studying Mat - Number of students studying both Math and Science = 30 -20 = 10."
        ],
        [
          "Which of the following is the odd one out?",
          [
            "Apple",
            "Banana",
            "Carrot",
            "Cherry"
          ],
          2,
          "Here's why: Apple, Banana, and Cherry are all fruits, while Carrot is a vegetable."
        ],
        [
          "If the first two statements are true, is the final statement true? • All cats are mammals. • Some mammals are not dogs. • Therefore, some cats are not dogs.",
          [
            "Yes",
            "No",
            "Cannot be determined",
            "None of the above"
          ],
          0,
          "PDF answer key lists A (Yes). Note: Strictly in formal logic, 'All cats are mammals' and 'Some mammals are not dogs' do not guarantee that any cats are excluded from dogs, though the source document marks A."
        ],
        [
          "A clock shows the time as 3:15. What is the angle between the hour and minute hands?",
          [
            "30 degrees",
            "7.5 degrees",
            "45 degrees",
            "37.5 degrees"
          ],
          1,
          "To find the angle between the hour and minute hands of a clock at 3:15: Minute Hand: At 15 minutes, the minute hand is at the 3 on the clock, which corresponds to 15×6 = 90 degrees from the 12 o'clock position. Hour Hand:At 3:00, the hour hand is exactly at 90 degrees (3 hours × 30 degrees per hour). By 3:15, the hour hand moves further. Each hour represents 30 degrees, so the hour hand moves 15 60 × 30 = 7.5 degrees past the 3 o'clock mark. Therefore, at 3:15, the hour hand is at 90 + 7.5 = 97.5 degrees from the 12 o'clock position. Angle between the Hands: The angle between the hour and minute hands is 97.5 − 90 = 7.5 degrees."
        ],
        [
          "If some books are pens and some pens are not pencils, which of the following conclusions is true?",
          [
            "Some books are pencils",
            "Some pens are books",
            "All pens are books",
            "Some books are not pencils"
          ],
          3,
          "Since some pens are not pencils and some books are pens, it follows that some books (those that are pens) could also be not pencils. Thus, this is a valid conclusion."
        ],
        [
          "Which of the following is different from the other?",
          [
            "Histogram",
            "Frequency polygon",
            "Bar chart",
            "Ogive curve"
          ],
          2,
          "diagrams are appropriate for presenting discrete as well as qualitative data typeswhereas graphs are appropriate presenting for continues data types."
        ]
      ]
    },
    {
      "t": "Venn Diagram Survey Set",
      "n": [
        "Survey data (questions 33–39): In a survey of 25 students, 15 had taken Mathematics, 12 had taken Physics, and 11 had taken Chemistry. 5 had taken Mathematics and Chemistry, 9 had taken Mathematics and Physics, 4 had taken Physics and Chemistry, and 3 had taken all three courses.",
        "Start from the innermost intersection (all three = 3) and subtract outward."
      ],
      "isPassage": true,
      "q": [
        [
          "Number of students who had taken only Mathematics:",
          [
            "2",
            "4",
            "5",
            "3"
          ],
          1,
          "Let M, C, P represent sets of students who had taken mathematics, chemistry and physics respectively. From the given information, we have: 3 = P)Cn(M 4, = P)n(C 5, = C)n(M 9, = P)n(M 12, =n(P)11, =n(C)15, = n(M)  Number of students who had taken only Mathematics = n M − n M ∩ P + n M ∩ C − n M ∩ C ∩ P = 15 − 9 + 5 − 3 = 15 − 11 = 4",
          "Survey data (questions 33–39): In a survey of 25 students, 15 had taken Mathematics, 12 had taken Physics, and 11 had taken Chemistry. 5 had taken Mathematics and Chemistry, 9 had taken Mathematics and Physics, 4 had taken Physics and Chemistry, and 3 had taken all three courses."
        ],
        [
          "Number of students who had taken only Chemistry",
          [
            "2",
            "4",
            "3",
            "5"
          ],
          3,
          "Number of students who had taken only Chemistry = n C − n M ∩ C + n C ∩ P − n M ∩ C ∩ P = 11 − 5 + 4 − 3 = 11 − 6 = 5",
          "Survey data (questions 33–39): In a survey of 25 students, 15 had taken Mathematics, 12 had taken Physics, and 11 had taken Chemistry. 5 had taken Mathematics and Chemistry, 9 had taken Mathematics and Physics, 4 had taken Physics and Chemistry, and 3 had taken all three courses."
        ],
        [
          "Number of students who had taken only Physics",
          [
            "2",
            "4",
            "5",
            "3"
          ],
          0,
          "Number of students who had taken only Physics = n P − n M ∩ P + n C ∩ P − n M ∩ C ∩ P = 12 − 9 + 4 − 3 = 12 − 10 = 2",
          "Survey data (questions 33–39): In a survey of 25 students, 15 had taken Mathematics, 12 had taken Physics, and 11 had taken Chemistry. 5 had taken Mathematics and Chemistry, 9 had taken Mathematics and Physics, 4 had taken Physics and Chemistry, and 3 had taken all three courses."
        ],
        [
          "Find how many students had taken one course only.",
          [
            "10",
            "23",
            "11",
            "38"
          ],
          2,
          "Total number of students who had taken only one course = No. of students only M + No. of students only C + No. of students only P = 4 + 5 + 2 = 11. We can present as follows by using Venn diagram: M C 5 - 3 = 211 (2 3 1) 5 15 ( 6 3 + 2) 44 – 3 =1 9 – 3 = 6 12 (6 3 1) 2 P",
          "Survey data (questions 33–39): In a survey of 25 students, 15 had taken Mathematics, 12 had taken Physics, and 11 had taken Chemistry. 5 had taken Mathematics and Chemistry, 9 had taken Mathematics and Physics, 4 had taken Physics and Chemistry, and 3 had taken all three courses."
        ],
        [
          "At least one of the three courses",
          [
            "23",
            "26",
            "27",
            "24"
          ],
          0,
          "number of students taken at least one of the three courses = 23 = 18 - 41 = 3 4 - 9 - 5 - 12 11 15 = P)Cn(M - P)n(C - P)n(M - C)n(M- n(P) C) n( n(M)= P)Cn(M  ",
          "Survey data (questions 33–39): In a survey of 25 students, 15 had taken Mathematics, 12 had taken Physics, and 11 had taken Chemistry. 5 had taken Mathematics and Chemistry, 9 had taken Mathematics and Physics, 4 had taken Physics and Chemistry, and 3 had taken all three courses."
        ],
        [
          "None of the course",
          [
            "6",
            "1",
            "3",
            "2"
          ],
          3,
          "none of the course = total – at least one = 25 – 23 = 2.",
          "Survey data (questions 33–39): In a survey of 25 students, 15 had taken Mathematics, 12 had taken Physics, and 11 had taken Chemistry. 5 had taken Mathematics and Chemistry, 9 had taken Mathematics and Physics, 4 had taken Physics and Chemistry, and 3 had taken all three courses."
        ],
        [
          "Find the number of students that had taken exactly two of the three courses.",
          [
            "9",
            "10",
            "11",
            "12"
          ],
          0,
          "Total number of student=25. Therefore, n(M)=15,n(P)=12,n(C)=11,n(M∩P)=9,n(M∩C)=5,n(P∩C)=4,n(M∩P∩C)=3 Number of student who studying mathematics and physic but not chemistry: ⇒n(M∩P)−n(M∩P∩C) ⇒9−3=6 Number of student who studying chemistry and physic but not mathematics: ⇒n(P∩C)−n(M∩P∩C) ⇒4−3=1 Number of student who studying mathematics and chemistry but not physics ⇒n(M∩C)−n(M∩P∩C) ⇒5−3=2. Therefore, number of student who had taken two of the three subjects = n(M∩P) + n(P∩C) + n(M∩C) =6+1+2=9.",
          "Survey data (questions 33–39): In a survey of 25 students, 15 had taken Mathematics, 12 had taken Physics, and 11 had taken Chemistry. 5 had taken Mathematics and Chemistry, 9 had taken Mathematics and Physics, 4 had taken Physics and Chemistry, and 3 had taken all three courses."
        ]
      ]
    }
  ]
};
