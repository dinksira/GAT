// Auto-imported from UoG-GAT-DOC.pdf
// Format per question: [prompt, options, correctIndex, explanation, optionalContext]
window.GAT_QUANTITATIVE = {
  "id": "quantitative",
  "name": "Quantitative",
  "label": "Quantitative Reasoning",
  "source": "UoG-GAT-DOC.pdf (Part II)",
  "topics": [
    {
      "t": "Arithmetic & Number Patterns",
      "n": [
        "Apply order of operations (BODMAS/PEMDAS) carefully.",
        "Check differences, ratios, and alternating rules for sequences."
      ],
      "isPassage": false,
      "q": [
        [
          "(49 ÷ 7 + 5 − 4 × 6) + 18 × 6 − 5 = -------",
          [
            "91",
            "81",
            "71",
            "101"
          ],
          0,
          "(49 ÷ 7 + 5 − 4 × 6) + 18 × 6 − 5 = 7 + 5 − 24 + (108 − 5) = 12 − 24 + 103 = −12 + 103 = 91."
        ],
        [
          "Identify the next number in the sequence 3,8,18,38,78,…",
          [
            "138",
            "156",
            "148",
            "158"
          ],
          3,
          "Let 3,8,18,38,78, … be a sequence. The pattern between each term is as follows: 5,10,20,40,80,… . so the next term will be 78+80 = 158."
        ],
        [
          "Find the missing number in the following three triangles (top vertex, left & right base vertices, and center value):",
          [
            "126",
            "127",
            "130",
            "120"
          ],
          1,
          "9 × 2 × 5 − 9 + 2 + 5 = 90 − 16 = 74 4 × 3 × 7 − 4 + 3 + 7 = 84 − 14 = 70 6 × 8 × 3 − 6 + 8 + 3 = 144 − 17 = 127. So the missing part is 127.",
          "Triangle 1: top = 9, bottom-left = 2, bottom-right = 5 → center = 70\nTriangle 2: top = 4, bottom-left = 3, bottom-right = 7 → center = ?\nTriangle 3: top = 6, bottom-left = 8, bottom-right = 3 → center = 74"
        ],
        [
          "For real numbers a and b , a2 + b − 3 2 = 0. Then the value of a + b = _____?",
          [
            "4",
            "2",
            "3",
            "5"
          ],
          2,
          "We know that a2 + b2 = 0 then a = b = 0. For a2 + b − 3 2 = 0, a2 = 0 and (b − 3)2 = 0 . Thus a = 0 and b = 3. Hence a+b = 0+3 = 3."
        ],
        [
          "Define a ⊗ b = lcm a, b + gcd⁡(a, b) and a ⊕ b = ab + ba . What is the value of (1⨁2) ⨂ (3⨁4)?",
          [
            "286",
            "145",
            "572",
            "436"
          ],
          3,
          "using the given definition a ⊗ b = lcm a, b + gcd⁡(a, b) and a ⊕ b = ab + ba . Thus (1⨁2) ⨂ (3⨁4) = (12 + 21) ⊗ (34 + 43) = (1 + 2) ⊗ (81 + 64) = (3 ⊗ 145) = lcm(3,145) + gcd⁡(3,145) = 435 + 1 = 436."
        ],
        [
          "A point of the form (−a, a) always lies on which of the following line?",
          [
            "x + y = 0",
            "y − x = 0",
            "y = −a",
            "x = a"
          ],
          0,
          "x + y = 0 implies that y = −x. Thus, one the negative of the other."
        ],
        [
          "A school is planning to increase the number of students from 40 to 60 per class. How much is the percentage?",
          [
            "20%",
            "40%",
            "50%",
            "60%"
          ],
          2,
          "When increasing the number of students by 20 in each class, 20 40 × 100% = 50%."
        ],
        [
          "A father wants to divide birr 480 to his two children A and B in the ratio 11:13. How much money child A and child B get respectively?",
          [
            "110 and 130",
            "220 and 260",
            "200 and 280",
            "210 and 230"
          ],
          1,
          "Let x be the money that has been assigned. Then 11x + 13x = 480 and hence x = 20. Thus children A has 20 × 11 = 220 birr and children B has 20 × 13 = 260 birr."
        ],
        [
          "A retail store buys a shoe for 90 birr and sells at 50% profit. What is the selling price of the shoe?",
          [
            "120",
            "115",
            "135",
            "125"
          ],
          2,
          "Selling price = buying price + profit. Thus Selling price = 90 birr + 45 birr = 135 birr."
        ],
        [
          "A bus is carring 60 passengers of which 40 are females. What is the ratio of male to female passenger?",
          [
            "2:3",
            "3:2",
            "2:1",
            "1:2"
          ],
          3,
          "Number males = total number passengers – number females. Thus Number males = 60-40 = 20. So, the ratio is 1:2."
        ],
        [
          "If the sum of two integers is 36 and their difference is 14, then the largest integer is",
          [
            "11",
            "14",
            "36",
            "25"
          ],
          3,
          "Let a and b be integers. Then a + b = 36 and a − b = 14. By the adding the two equations, we get 2a = 50 and hence a = 25. Similarly, b = 11. So, the largest integer is 25."
        ],
        [
          "Let the product of two natural numbers is 24 and their least common multiple is 12. What is their highest common factor?",
          [
            "3",
            "2",
            "1",
            "5"
          ],
          1,
          "Let x and y be natural numbers. Since LCM x, y ∗ HCF x, y = xy, and LCM x, y = 12 and xy = 24. Then HCF x, y = 2."
        ],
        [
          "Which number completes the sequence: 2, 6, 12, 20, 30 ?",
          [
            "36",
            "40",
            "42",
            "50"
          ],
          2,
          "The given sequence is given by 2, 6, 12, 20, 30. The difference between each term is as follows 4,6,8,10. This patterns shows that the next term will be obtained by adding the term before it plus 2. In our case, the 6th term is the 5th + 10 +2; that is, 6th term = 30 + 10 + 2 = 42, where 10 is the difference between 5th term and 4th term."
        ],
        [
          "If a person walks 8 km to the north, then 6 km to the east, how far is he from the starting point?",
          [
            "8 km",
            "10 km",
            "12 km",
            "14 km"
          ],
          1,
          "Q 6 km R 8 km P Since we are given that PQ = 8 km and QR = 6 km. Then find PR? By using the Pythagoras Theorem, PR = PQ2 + QR2 = (8)2 + (6)2 = 64 + 36 = 100 = 10 km."
        ],
        [
          "If the sum of two natural numbers is 28 and their difference is 4, then what is the smallest number?",
          [
            "12",
            "14",
            "16",
            "18"
          ],
          0,
          "Let x and y be natural numbers. Then x + y = 28 and x − y = 4. If we add the two equations, then we get 2x = 32 and hence x = 16. By the substituting the value of x, then y = 12. So, the smallest number is 12."
        ],
        [
          "In a class, the ratio of boys to girls is 3:5. If there are 24 boys, then how many girls are there?",
          [
            "64",
            "40",
            "24",
            "30"
          ],
          1,
          "Let x be the numbers in a class. Then 3x is boys in a class, which is 24 and so, x = 8. Thus, the number of girl students in a class is 5x and hence the number of girl students in a class is 40."
        ],
        [
          "In the above question 16, what is the total number of students in a class?",
          [
            "64",
            "40",
            "24",
            "30"
          ],
          0,
          "In the above question, the number of boy students is 24 and girl students is 40. Then the total number of students in a class is 64."
        ],
        [
          "A mother is 4 times asold as her child. In 8 years, the mother will be twice as old as her child. How old is the mother now?",
          [
            "4",
            "8",
            "16",
            "10"
          ],
          2,
          "Let m represent a mother age and c represent an age of child. Then m = 4c and m + 8 = 2(c + 8). Then 4c + 8 = 2c + 16 and c = 4. Thus m = 16."
        ],
        [
          "If 3 workers can complete a task in 12 days, how many days will it take for 6 workers to complete the same task, assuming they work at the same rate?",
          [
            "4",
            "6",
            "8",
            "9"
          ],
          1,
          "Total work required = 3×12 =36 worker-days. If 6 workers do the job:36 ÷ 6=6 days. Thus, the answer is 6 days."
        ],
        [
          "What is 25% of 80?",
          [
            "10",
            "15",
            "20",
            "25"
          ],
          2,
          "25% of 80 is 25 100 × 80 = 20."
        ],
        [
          "In a group of 30 people, 18 have an engineering degree, 12 have a management degree, and 7 have both. How many people have neither degree?",
          [
            "5",
            "7",
            "8",
            "10"
          ],
          1,
          "Let E be people have an engineering degree and M have a management degree. Then the number of people have only engineering degree 11, only management degree 5, since 7 people have both degrees. So, 30-(11+7+5)= 7, which is the number of people have no degree."
        ],
        [
          "What is the least common multiple of 12 and 15?",
          [
            "45",
            "30",
            "60",
            "90"
          ],
          2,
          "By using prime factorization, 12 = 22 × 3 and 15 = 3 × 5. Then LCM of 12 and 15 is given by 22 × 3 × 5 = 60."
        ],
        [
          "If p is a direct proportional toq, and if q = 12 when p = 10, then what is the value of p when q = 18?",
          [
            "13",
            "11",
            "15",
            "14"
          ],
          2,
          "p = 18×10 12 = 15"
        ],
        [
          "A man can wash his car in 12 minutes, while his son Alemu takes twice as long as him to do the same job. If they work together, how many minutes with the job takes for them?",
          [
            "6",
            "7",
            "10",
            "8"
          ],
          3,
          "The wash rate of man is 1 12 and wash rate of Alemu is 1 24. Then 1 12 + 1 24 = 2+1 24 = 3 24 = 1 8. So, if they work together, then they will complete within 8 minutes."
        ],
        [
          "Find the number of divisors of 1420?",
          [
            "12",
            "13",
            "14",
            "15"
          ],
          0,
          "1420 = 2 × 2 × 5 × 71. Then number of divisors = 2 + 1 1 + 1 1 + 1 = 3 × 2 × 2 = 12."
        ]
      ]
    },
    {
      "t": "Algebra & Word Problems",
      "n": [
        "Translate word problems into equations before solving.",
        "Remember: (a+b)(a−b) = a² − b², and x = 10^(log x) for base 10."
      ],
      "isPassage": false,
      "q": [
        [
          "Divide 50 in two parts such that the sum of the reciprocal is 1 12 . What are the numbers?",
          [
            "20,30",
            "24,26",
            "28,22",
            "36,14"
          ],
          0,
          "Let one part is x and another part would be 50 − x. Then 1 x + 1 50 − x = 1 12 ⟹ 50 x 50 − x = 1 12 ⟹ x 50 − x = 600 ⟹ x2 − 50x + 600 = 0 ⟹ x x − 30 − 20 x − 30 = 0 ⟹ x − 30 x − 20 = 0 ⟹ x = 30 or x = 20."
        ],
        [
          "Let the difference of the square of two consecutive even numbers is 84. What is the sum of these two numbers?",
          [
            "20",
            "22",
            "30",
            "42"
          ],
          3,
          "Let x and y be two consecutive even numbers. Without lose of generality we can assume that y comes next to x. i.e. y = x+2.Now y2 − x2 = (x + 2)2 − x2 = 84 . This implies 4x+4 = 84, x = 20. So y = 22. Therefore x+y = 20+22 = 42"
        ],
        [
          "If the 10th term of an Arithmetic progression is 84 and its common difference is 8, then what is the first term?",
          [
            "10",
            "13",
            "12",
            "14"
          ],
          2,
          "The nth term of an Arithmetic progression with common difference d is given by An = A1+ (n-1)d . So in our case n =10, A10 = A1+ (10-1)8 = A1+ (9)8. This gives us A1 = 84 – 72 = 12"
        ],
        [
          "The difference between the squares of two consecutive odd integers is always divisible by which number?",
          [
            "6",
            "7",
            "5",
            "8"
          ],
          3,
          "let the two consecutive odd numbers be 2n+1 and 2n+3 respectively. This implies (2n + 3)2 − (2n + 1)2 = 2n + 3 + 2n + 1 2n + 3 − 2n − 1 = 4n + 4 2 = 8(n + 1). Therefore it is divisible by 8."
        ],
        [
          "A container contains 50 liters of milk. From those container 5 liters of milk was taken out and replaced by water in three times. How much milk is now contained by the container?",
          [
            "35.23",
            "36.45",
            "30.34",
            "34.45"
          ],
          1,
          "The amount of mixture remain after n operation x(1 − y x)n , where x is initial quantity, y is amount taken out at a time and n is the number of operation taken place. So using this the amount of milk remain at the container after 3 operation = 50(1 − 5 50)3 = 50(.9)3 = 36.45"
        ],
        [
          "How many numbers between 100 and 200 divisible by three?",
          [
            "40",
            "35",
            "33",
            "30"
          ],
          2,
          "The first number divisible by 3 is 102 and the last number divisible by 3 is 198. Hence total numbers divisible by 3 between 100 and 200 = 198−102 3 + 1 = 33"
        ],
        [
          "If x,y,z are in Arithmetic progression, then x + 2y − z 2y + z − x z + x − y = _____",
          [
            "2xyz",
            "4xyz",
            "xyz",
            "3xyz"
          ],
          1,
          "Since x,y,z be in Arithmetic progression, y = x+z 2 and 2y = x + z Now x + 2y − z 2y + z − x z + x − y = x + x + z − z x + z + z − x 2y − y = 2x 2z y = 4xyz"
        ],
        [
          "Let N be a two digit number and the product of its digits is 8. If we add 18 to the number the numbers on the digits will be reversed. What is the number?",
          [
            "24",
            "42",
            "36",
            "40"
          ],
          0,
          "2x4 = 8 and 24+18 = 42 which reverses numbers on 24. Hence N = 24."
        ],
        [
          "Find the sum of the series 1 + 1 3 + 1 32 + 1 33 + ⋯",
          [
            "2 3",
            "4 3",
            "3 4",
            "3 2"
          ],
          3,
          "In Geometric series if r< 1 then s = G1 1−r, where G1 is the first term and r is the common ratio. So in our case since r = 1 3 < 1 , S = G1 1−r = 1 1−1 3 = 3 2."
        ],
        [
          "If 2a + b = x and −2a + b = y, then which of the following expression is equal to ab?",
          [
            "x+y 2",
            "x−y 4",
            "x 2+y 2 8",
            "x 2−y 2 8"
          ],
          3,
          "If we addthe equations2a + b = x and −2a + b = y, then we get 2b = x + y and hence b = x+y 2 . If we substitute the value of b in either of the above equations, we get that a = x−y 4 . So, ab = x+y 2 x−y 4 = x 2−y 2 8 ."
        ],
        [
          "If x2 = 15, then x + 2 x − 2 is",
          [
            "10",
            "15",
            "11",
            "4"
          ],
          2,
          "x + 2 x − 2 = x2 − 4. But we are given x2 = 15, then x + 2 x − 2 = x2 − 4 = 15 − 4 = 11."
        ],
        [
          "If 3a + 6b = 11 and 2a + 7b = 9, then 5a+13b 5 is",
          [
            "20",
            "18",
            "9",
            "4"
          ],
          3,
          "If we add two equations 3a + 6b = 11 and 2a + 7b = 9, then we get that 5a + 13b = 20 and hence 5a +13b 5 = 4."
        ],
        [
          "If x3 = 27, then what is the value x?",
          [
            "1",
            "3",
            "9",
            "-27"
          ],
          1,
          "x3 = 27 = 33. So that x = 3."
        ],
        [
          "If 4 1 6 % x = 45, then what is the value of x?",
          [
            "1.08",
            "216",
            "10.8",
            "1080"
          ],
          3,
          "4 1 6 % x = 45 ⟺ 25 6 1 100 x = 45 ⟺ 1 24 x = 45 ⟺ x = 1080."
        ],
        [
          "If log x = 2, then what is the value of x?",
          [
            "10",
            "20",
            "100",
            "80"
          ],
          2,
          "Since logarithm is the inverse of exponential; that is, loga x = y if and only if x = ay . Again, since log x = log10 x(common logarithm). Thus log x = 2 ⇔ x = 102 = 100."
        ],
        [
          "What is the sum of the roots of the equation x2 − 7x + 10 = 0?",
          [
            "5",
            "7",
            "10",
            "17"
          ],
          1,
          "x2 − 7x + 10 = x2— 2x − 5x + 10 = x x − 2 − 5 x − 2 ⇒ x − 2 x − 5=0. Thus x=2, 5 and hence 2+5=7."
        ],
        [
          "What is the simplification of 98 − 50 ?",
          [
            "4 3",
            "2 2",
            "4 2",
            "2 3"
          ],
          1,
          "98 − 50 = 2 × 49 − 2 × 25 = 7 2 − 5 2 = 2 2."
        ],
        [
          "If a + b = 24, then the maximum value of ab is",
          [
            "120",
            "124",
            "144",
            "240"
          ],
          2,
          "When the value of a and b are equal, ab attains its maximum value. So the value of a and b are 12. Thus, the maximum value of ab is 144."
        ],
        [
          "If x − y = 2 and x + y = 14, then xy is",
          [
            "46",
            "28",
            "48",
            "48"
          ],
          3,
          "When we add both equations and simplify it we get x = 8 and y = 6. So, xy = 48."
        ],
        [
          "If a + 1 1+ 1 2+1 3 = 3 then what is the value of a?",
          [
            "8 21",
            "23 10",
            "10 3",
            "3 8"
          ],
          1,
          "After simplifying from down to up we get a + 7 10 = 3 and a = 23 10"
        ],
        [
          "The value of 16log 4 5 is ____",
          [
            "24",
            "25",
            "32",
            "20"
          ],
          1,
          "16log 4 5 = (42)log 4 5 = 42log 4 5 = 4log 4 52 = 52 = 25."
        ],
        [
          "If log 8 x = 3 1 3 , then what is the value of x?",
          [
            "24",
            "64",
            "32",
            "42"
          ],
          2,
          "log 8 x = 3 1 3 = 10 3 ⟹ x = 8 10/3 = (23/2)10/3 = 25 = 32."
        ],
        [
          "If ( 9 4)x( 8 27)x−1 = 2 3 then x = ______.",
          [
            "1",
            "2",
            "3",
            "4"
          ],
          3,
          "( 9 4)x( 8 27)x−1 = 2 3 ⟹ ( 3 2)2x( 2 3)3x−3 = 2 3 ⟹ (2 3)−2x +3x−3 = 2 3 ⟹ (2 3)x−3 = 2 3 ⟹ x − 3 = 1 ⟹ x = 4."
        ],
        [
          "The angles of a triangle are in the ratio 9:7:4. What is the measure of the largest angle?",
          [
            "36°",
            "9°",
            "63°",
            "81°"
          ],
          3,
          "Let α be one of the angle of triangle and the sum of the angle of the triangle is180°. Then 9α + 7α + 4α = 180° and hence 20α = 180°. Thus, α = 9°. So the measure of the largest angle = 9(α ) = 9(9°) = 81°"
        ]
      ]
    },
    {
      "t": "Geometry, Measurements & Sets",
      "n": [
        "Right triangle: a² + b² = c². Cube: SA = 6l², V = l³.",
        "A ∪ B includes elements in either set; B ∩ C includes elements common to both."
      ],
      "isPassage": false,
      "q": [
        [
          "A triangle has sides of lengths 7, 10 and 5. What type of triangle is it?",
          [
            "Equilateral",
            "Isosceles",
            "Scalene",
            "Right-angled"
          ],
          2,
          "If all the length of the sides of the triangle are equal, then the triangle is equilateral. If the length of the two sides of the triangle are equal, then the triangle is isosceles.If all the length of the sides of the triangle are not equal, then the triangle is scalene. Thus in our case, the length of the sides of the triangle are not equal, then the triangle is scalene."
        ],
        [
          "What is the area of a circle with radius of 6cm?",
          [
            "36πcm2",
            "12πcm2",
            "72πcm2",
            "18πcm2"
          ],
          0,
          "Since the area of a circle with radius r is given by πr2 and r = 6 cm. So, the area of a circle is 36πcm2."
        ],
        [
          "The perimeter of a rectangle is 48 cm and its length is twice its width. What is the width of the rectangle?",
          [
            "8 cm",
            "12 cm",
            "16 cm",
            "18 cm"
          ],
          0,
          "Since the perimeter of a rectangle with length l and width w is given by 2l + 2w = 48 cm and l = 2w. Then, 2 2w + 2w = 4w + 2w = 6w = 48 cm. So, w = 8 cm."
        ],
        [
          "What is the volume of a cube with side length of 4 cm?",
          [
            "16 cm3",
            "32 cm3",
            "64 cm3",
            "128 cm3"
          ],
          0,
          "Since the volume of a cube with side length l is given by l3 and l = 4 cm. Thus the volume of a cube is 6 cm3."
        ],
        [
          "A right circular cone has a base radius of 3 cm and height of 4 cm. What is its volume?",
          [
            "12πcm3",
            "16πcm3",
            "18πcm3",
            "36πcm3"
          ],
          0,
          "Since the volume of a right circular cone has a base radius r and height is given by πhr 2 3 , and h = 4 cm and r = 3 cm. So the volume of a right circular cone is 12πcm2."
        ],
        [
          "If a car travels 180 miles in 3 hours, then what is its average speed?",
          [
            "30 mph",
            "50 mph",
            "60 mph",
            "90 mph"
          ],
          2,
          "Since the average speed is given by distance travel over time take and d = 180 miles and t = 3 hours. Then average speed is 180 miles 3hrs = 60 mile per hour."
        ],
        [
          "If the area of a square side x is 5, then what is the area of a square side 3x?",
          [
            "15",
            "45",
            "95",
            "75"
          ],
          1,
          "A= x2 = 5 ⟹ x = 5 . Then A = (3x)2 = 9x2 = 9( 5)2 = 45."
        ],
        [
          "A 5 by 12 rectangle is inscribed in a circle. What is the radius of the circle?",
          [
            "13",
            "6.5",
            "8.5",
            "7"
          ],
          1,
          "By using Pythagoras theorem, 52 + 122 = 25 + 144 = 169 and hence the diameter of the circle is 13. So, the radius of the circle is 13 2 = 6.5."
        ],
        [
          "In the figure below , If AB //CD and AO = 2OD then the area of triangle OAB is bigger than the area of triangle OCD by a factor of ----",
          [
            "3",
            "4 C D",
            "1",
            "6 O A B"
          ],
          1,
          "LetOD = x, CD //AB . Thus < COD =< AOB and < DCO =< ABO. Triangles OCD and OBA are symmetric triangles. Hence Area of triangle OAB Area of triangle OCD = ( 2 1)2 = 4."
        ],
        [
          "In the figure below, < ABC = π 2 and AD = DE = EB. What is the ratio of the area of triangle ADC to that of triangle CDB?",
          [
            "1:2",
            "1;3",
            "1:1",
            "1:4 A D E B"
          ],
          0,
          "Area of triangle ADC = area of triangle ABC – Area of triangle DBC = 1 2 h 3x − 2x = 1 2 hx. Area of triangle CDB = 1 2 2x h = hx. Thus Area of triangle ADC Area of triangle CDB = 1 2hx hx = 1 2 1 = 1: 2."
        ],
        [
          "Of all the triangles that can be inscribed in a semicircle of radius r with the diameter as one side, what is the area of the biggest triangle ? A r O r B",
          [
            "2r2",
            "3r2",
            "r2 5 12 12",
            "2r2 C"
          ],
          2,
          "Area of triangle ABC = 1 2 AB. OC = 1 2 2r r = r2."
        ],
        [
          "In the figure below < ABC = π 2, I ,II and III are areas of semicircles on the sides of opposite angles B, A and C respectively. Which of the following is always true. A",
          [
            "II2 + III2 = I2",
            "II2 + III2 > I2",
            "II + III < I III I",
            "II + III = I B II C"
          ],
          3,
          "Let length of AB is k and length of BC is h. Since triangle ABC is a right angled triangle using Pythagoras theorem, AC = h2 + k2. Then, Area of I = π 2 ( h 2+k 2 2 )2 = π 2 ( h 2+k 2 4 ) Area of II = π 2 ( h 2)2 = π 2 ( h 2 4 ) Area of III = π 2 ( k 2)2 = π 2 ( k 2 4 ) Area of II + Area of III = π 2 h 2 4 + k 2 4 = Area of I."
        ],
        [
          "In two triangles, ratio of the areas is 4:3 and ratio of their height is 3:4. Find the ratio of their bases.",
          [
            "9:16",
            "16:9",
            "12:9",
            "9:12"
          ],
          1,
          "Let the base of the two triangles be x and y and their height be 3h and 4h respectively. Then 1 2 x 3h 1 2 y 4h = 4 3 ⟹ x y = 4 3 4 3 = 16 9 ."
        ],
        [
          "The surface area of the cube is 726 cm2 . Find the volume of the cube?",
          [
            "1314 cm3",
            "1331 cm3",
            "1741 cm3",
            "726 cm3"
          ],
          1,
          "In a cube volume V = l3 and surface area S = 6l2. Since S = 6l2, then l = ( S 6) 1 2. Thus V = l3 = ( S 6) 3 2 = ( 726 6 ) 3 2 = 1331."
        ],
        [
          "A cone, a hemisphere and cylinder stand on equal bases and have the same height. Find the ratio of their volumes?",
          [
            "1:2:5",
            "1:3:2",
            "1:2:3",
            "3:2:1"
          ],
          2,
          "Let r be the radius of each. Then the ratio of volume Cone:Hemisphere: Cylinder = 1 3 πr3: 2 3 πr3: πr2 × r = 1: 2: 3."
        ],
        [
          "What is the value of A ∪ B?",
          [
            "4, 5,6,8",
            "1, 4,5,6,7,8,9",
            "2,4,5,6,7,8,9",
            "1,3,4,5,6,7,8,9"
          ],
          3,
          "The union of two sets A and B is a set which contains elements which belongs to either of the two sets.",
          "Given sets: A = {4, 3, 6, 7, 1, 9}, B = {5, 6, 8, 4}, and C = {5, 8, 4}."
        ],
        [
          "What is the value of B ∩ C?",
          [
            "4, 5,6,8",
            "4, 5,8",
            "4",
            "4,6,8"
          ],
          1,
          "The intersection of two sets A and B is a set which contains elements which belongs to both sets A and B",
          "Given sets: A = {4, 3, 6, 7, 1, 9}, B = {5, 6, 8, 4}, and C = {5, 8, 4}."
        ]
      ]
    },
    {
      "t": "Basic Statistics & Data",
      "n": [
        "Adding/subtracting a constant c shifts the mean by c, while SD and variance stay unchanged.",
        "Class width = Upper class boundary − Lower class boundary."
      ],
      "isPassage": false,
      "q": [
        [
          "A data set has a mean of 62. If each data point is decreased by a constant value of 7, what will the new mean be?",
          [
            "52",
            "53",
            "55",
            "50"
          ],
          2,
          "Let m be the mean of data. If each data is decreased by a constant k, then the new mean will be given by the old mean m, m − k. So, new mean is 62-7 = 55."
        ],
        [
          "Suppose that you are asked ten of your classmates about their weight. On the basis of this information, you computed the average and stated the average weight of all students in your college is 60 kg is an example of:",
          [
            "Descriptive Statistics",
            "Inferential Statistics",
            "Population",
            "None of the above"
          ],
          1,
          "Since it generalizes from sample (ten classmates) to the entire class (all students), the answer is inferential statistics."
        ],
        [
          "Which of the following is a qualitative variable:",
          [
            "Ages of people living in a personal care home",
            "Number of students joining university every year",
            "Marital status of employees in a company",
            "Height of students measured in centimeter"
          ],
          2,
          "Based on information contained, variable can be classified as quantitative (numerical) and qualitative (categorical), so from the given alternatives, choice C is the correct answer, the others are quantitative type of variables."
        ],
        [
          "Which of the following is classified as ratio scale of measurement?",
          [
            "Economic status classified as low, middle or upper",
            "Sex of person",
            "Eye color of individual",
            "Number of students in a class"
          ],
          3,
          "Based on the properties of order, distance and fixed zero there are four types of measurement scale. Ratio scale of measurement includes, the property of order, distance and fixed zero, from the given alternatives choice D is the correct answer."
        ],
        [
          "Questionnaire method is used to collect:",
          [
            "Primary data",
            "Secondary data",
            "A and B",
            "None of the above"
          ],
          0,
          "There are two ways of collecting primary data, these are: i. Questionnaire and Interview: in this case based on the materials we use to collect the data on the survey we have three methods. A. PAPI= Paper Assisted Personal Interview B. CAPI= Computer Assisted Personal Interview C. TAPI= Telephone Assisted Personal Interview ii. Experimental and observation"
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
          "diagrams are appropriate for presenting discrete as well as qualitative data types whereas graphs are appropriate presenting for continues data types."
        ],
        [
          "The average age of 8 boys is 15 years. If the ages of two of the boys are 16 and 20, what is the average age of the other 6?",
          [
            "14",
            "15",
            "18",
            "20"
          ],
          0,
          "The total age of the 6 boys can be calculated as 15 =8 x , or x = 8*15 = 120. From 120, remove 14 and 16, and the remaining total age of the other four boys is 90. 14. =6 90"
        ],
        [
          "The mean salary paid to 10 employees of an establishment was found to be 200. Later on after disbursement of the salary it was discovered that the salary of one employee was wrongly entered as 180 instead of 240. What is the correct average salary of workers?",
          [
            "194",
            "200",
            "206",
            "210"
          ],
          2,
          "Corrected mean = wrong mean + (corrected value – wrong value)/n = 200 + (240 – 180)/10 = 200 + 6 = 206"
        ],
        [
          "In a class there are 40 females and 60 males. If females averaged 25 in an examination and boys averaged 35, then what is the mean for the entire class?",
          [
            "50",
            "31",
            "30",
            "28"
          ],
          2,
          "35=x ,60=n and25=x ,40=nLet 2211 31100 3100 6040 )35(60)25(40 2 1 2 1 21 2211         c i i i ii c X n nX nn nXnXX"
        ],
        [
          "A student obtained results 60, 75, 63, 59, and 55 in English, Biology, Mathematics, Physics and Chemistry examinations respectively. Find the students weighted mean if weights 1, 2, 1, 3, 3 respectively are allotted to the subjects.",
          [
            "62.4",
            "61.5",
            "59",
            "63"
          ],
          1,
          "X w = (60*1 +75*2 + 63*1 + 59*3 + 55*3)/ (1+2+1+3+3) = 615/10 = 61.5."
        ],
        [
          "In how many way of arrangement of the letters of the word \"APPLE\" are there?",
          [
            "600",
            "240",
            "120",
            "60"
          ],
          3,
          "n = 5, 1 = A, 2 = P, 1 = L, 1 = E, thus the total arrangements can be done by using permutation: 60 = 3*4*5 =!1!2!1 !2*3*4*5 =!1!2!1 !5"
        ],
        [
          "The standard deviation of 5,5,5,5,5,5 will be _________",
          [
            "1",
            "0",
            "5",
            "None"
          ],
          1,
          "Since the given numbers are constant, the standard deviation is 0."
        ],
        [
          "If two unbiased coins are tossed simultaneously the probability of getting at least one heads is:",
          [
            "2 1",
            "3 2",
            "4 1",
            "4 3"
          ],
          3,
          "If two unbiased coins are tossed simultaneously, then the sample space will be S. S:{HH,HT,TH,TT} n(S)=4 E: At least one head is obtained {HH,HT,TH} n(E)=3 Hence, 4 3 =4 3 =n(S) n(E) =)headoneleastP(at"
        ],
        [
          "If a variable takes the values: x+4, x-7, x-5, x-3, x-2, x+1, x-1, and x+6, where x is any real number, then what is the median of the value:",
          [
            "x-3/2",
            "x-5/2",
            "x+3/2",
            "x+5/2"
          ],
          0,
          "First arrange the data in ascending order: x − 7, x − 5, x − 3, x − 2, x − 1, x + 1, x + 4, x + 6. Then median = 1 2 xn 2 − xn 2+1 = 1 2 x − 2 + x − 1 = 1 2 2x − 3 = x − 3 2."
        ],
        [
          "A single letter is selected at random from the word 'MATHEMATICS'. What is the probability that the chosen letter is a vowel?",
          [
            "10 3",
            "11 3",
            "11 4",
            "10 4"
          ],
          2,
          "Total number of letters in the word 'MATHEMATICS' = 11 Number of vowels in the word = A, E, A, I = 4 ∴ The probability of getting a vowel = Number of favorable outcomes/Total number of possible outcomes 11 4 ="
        ],
        [
          "From a class of 12 girls and 18 boys, two students are chosen randomly. What is the probability that both of them are girls?",
          [
            "15 1",
            "145 22",
            "15 13",
            "18 1"
          ],
          1,
          "Number of ways of selecting 2 students from 30 students =       2 30 ways 29)*(15 =2 29)* (30 =!2!28 !30 = ways Number of ways of selecting 2 girls from 12 girls =       2 12 ways 11)*(6 =2 11)* (12 =!2!10 !12 = ways Thus, probability that both selected students are girls = 145 22 =)29*15( )11*6("
        ],
        [
          "The mean of 20 numbers is zero. Of them, at the most, how many numbers may be greater than zero?",
          [
            "0",
            "1",
            "10",
            "19"
          ],
          3,
          "Average of 20 number = 0. Therefore, sum of 20 numbers(0 x 20) = 0. It is quite possible that 19 of these numbers may be positive and if their sum is a then 20th number is (-a)."
        ],
        [
          "If a coin is tossed four times, what is the probability that two heads and two tails will be the result?",
          [
            "8 1",
            "8 2",
            "8 7",
            "8 3"
          ],
          3,
          "Probability of head = probability of Tails = 2 1 Probability of 2 heads and two tails: And, if we have 2 heads, obviously there will be 2 tails, So, by binomial probability distribution, required probability is: 8 3=16 6=2 16=2 1 2 1 2 4= 422                   "
        ],
        [
          "There are 8 teams in a certain league and each team plays each of the other teams exactly once. If each game is played by 2 teams, what is the total number of games played?",
          [
            "56",
            "28",
            "15",
            "6"
          ],
          1,
          "By using combination rule: 28=2 7*8=6!2! 6!*7*8=6!2! 8!=2 8 =       Or we can also solve this question by picking any one team, naming it as team 1 and the rest as 2 to 8. Since none of the team can play the game with itself, so team 1 will be playing only seven games. Now, we will come to team 2 and as team 2 has already played a game with team 1, so only six games will be left. Thus, continuing in the same manner, we can find the total number of matches by adding the matches played by each team. 7+6+5+4+3+2+1=28 Hence, the total number of games played is 28."
        ],
        [
          "In how many different ways can 5 people sit in 3 chairs?",
          [
            "10",
            "6",
            "16",
            "60"
          ],
          3,
          "This can be done by permutation rule: The total number of ways can be calculated as: Total ways =  35 P Calculating each part:   60 =2! 2!*3*4*5=3)!-(5 5!=P35 Therefore, there are 60 different ways for 5 people to sit in 3 chairs."
        ],
        [
          "How many 6−digit numbers can be formed using the digits 1, 2, 3,2,4,2 and 4?",
          [
            "60",
            "36",
            "420",
            "360"
          ],
          0,
          "There are 6 digits 1, 2, 3, 2, 4, 2, 4 in which 2 occurs 3 times, 4 occurs 2 times. Number of 6 digit numbers = 60=!2!3 !6 Hence, the required number of 6 digit numbers= 60."
        ],
        [
          "What is the mean of the data:",
          [
            "2",
            "3",
            "4",
            "3.5"
          ],
          1,
          "Mean = 3 =10 30=10 8)66 6 8 (2=1)1 24(2 1)*(81)*(64)*(22)*(1 =f xf i ii     ",
          "Frequency distribution data (for questions 89–91):\nValue:     1  |  2  |  3  |  6  |  8\nFrequency: 2  |  4  |  2  |  1  |  1"
        ],
        [
          "What is the median of the data:",
          [
            "1",
            "2.5",
            "2",
            "3"
          ],
          2,
          "1st arrange the data is ascending order, 1, 1, 2, 2, 2, 2, 3, 3, 6, 8. Thus, median = 2.",
          "Frequency distribution data (for questions 89–91):\nValue:     1  |  2  |  3  |  6  |  8\nFrequency: 2  |  4  |  2  |  1  |  1"
        ],
        [
          "What is the mode of the data:",
          [
            "3",
            "2",
            "1",
            "6"
          ],
          3,
          "Mode is the most frequented value, thus mode = 2.",
          "Frequency distribution data (for questions 89–91):\nValue:     1  |  2  |  3  |  6  |  8\nFrequency: 2  |  4  |  2  |  1  |  1"
        ],
        [
          "The class width for this distribution is:",
          [
            "9",
            "10",
            "39",
            "Varies from class to class"
          ],
          1,
          "Width = 10=0.5-10.5=ii LCBUCB ",
          "Hours worked per week by 400 graduated students (for questions 92–96):\n• 1–10 hours:   20 students\n• 11–20 hours:  80 students\n• 21–30 hours: 200 students\n• 31–40 hours: 100 students"
        ],
        [
          "The number of students working 20 hours or less is:",
          [
            "80",
            "100",
            "180",
            "300"
          ],
          1,
          "20 + 80 = 100",
          "Hours worked per week by 400 graduated students (for questions 92–96):\n• 1–10 hours:   20 students\n• 11–20 hours:  80 students\n• 21–30 hours: 200 students\n• 31–40 hours: 100 students"
        ],
        [
          "The relative frequency of students working 10 hours or less is:",
          [
            "20",
            "100",
            "0.95",
            "0.05"
          ],
          3,
          "0.05 =400 20=n f=r",
          "Hours worked per week by 400 graduated students (for questions 92–96):\n• 1–10 hours:   20 students\n• 11–20 hours:  80 students\n• 21–30 hours: 200 students\n• 31–40 hours: 100 students"
        ],
        [
          "The percentage of students working 20 hours or less is:",
          [
            "20%",
            "25%",
            "75%",
            "80%"
          ],
          1,
          "Percentage (<= 20) = 100/400 = 0.25 = 25",
          "Hours worked per week by 400 graduated students (for questions 92–96):\n• 1–10 hours:   20 students\n• 11–20 hours:  80 students\n• 21–30 hours: 200 students\n• 31–40 hours: 100 students"
        ],
        [
          "The percentage of students who work at least 11 hours per week is:",
          [
            "50%",
            "5%",
            "95%",
            "100%"
          ],
          2,
          "Percentage (at least 11) = (80+200+100)/400 = 0.95 = 95%.",
          "Hours worked per week by 400 graduated students (for questions 92–96):\n• 1–10 hours:   20 students\n• 11–20 hours:  80 students\n• 21–30 hours: 200 students\n• 31–40 hours: 100 students"
        ],
        [
          "If the range and relative range of a series are 4 and 0.25 respectively, then the value of largest and smallest observations, respectively are:",
          [
            "16 and 12",
            "10 and 6",
            "20 and 16",
            "12 and 6"
          ],
          1,
          "Range = 4 Relative range = 0.25 R = largest values - smallest value = 4 => L = 4+S (1) RR = (L –S)/(L+S) = R/(L+S) = 4/(L+S) = 0.25 (2) Thus, from (1) 4/(4+S+S) = 0.25 Thus S = 6 and L = 10."
        ],
        [
          "If one student is selected at random from the 100 students, what is the probability that this student has never visited Gondar?",
          [
            "0.15",
            "0.25",
            "0.55",
            "0.75"
          ],
          3,
          "75/100 = 0.75",
          "Two-way survey table (100 University of Gondar students, 2016 E.C.):\n• Male (M):   Visited = 15 | Never visited = 36 | Total = 51\n• Female (F): Visited = 10 | Never visited = 39 | Total = 49\n• Total:      Visited = 25 | Never visited = 75 | Total = 100"
        ],
        [
          "Based on the table, what is the probability that the selected student is a male given that the student has never visited Gondar?",
          [
            "0.375",
            "0.25",
            "0.48",
            "0.65"
          ],
          2,
          "Identify the relevant values from the table: Total males with never visited: 36 Total females with never visited: 39 Total never visited: 75 (36 + 39) Thus, 0.48 =75 36 =tednever visi ofnumber Total dnon visite with male ofNumber = r visited)(Male/Neve P",
          "Two-way survey table (100 University of Gondar students, 2016 E.C.):\n• Male (M):   Visited = 15 | Never visited = 36 | Total = 51\n• Female (F): Visited = 10 | Never visited = 39 | Total = 49\n• Total:      Visited = 25 | Never visited = 75 | Total = 100"
        ],
        [
          "A researcher divided subjects into two groups according to gender and the selected members from each group for his/her sample. The sampling method used was:",
          [
            "Cluster sampling",
            "Simple random sampling",
            "Stratified sampling",
            "None of the above"
          ],
          2,
          "Since the subjects are heterogonous and we are divided into subgroups (homogenous) the applied sampling technique is stratified random sampling techniques."
        ],
        [
          "Which of the following is different from the other:",
          [
            "Quota sampling",
            "Convenience sampling",
            "Judgment sampling",
            "Systematic sampling"
          ],
          3,
          "Systematic sampling is a type of probability sampling techniques, whereas the remaining is non-probability sampling techniques."
        ],
        [
          "The instructor of a course decided to add one point to everyone\"s score. The effect of this would be:",
          [
            "The mean would increase by 1",
            "The standard deviation would increase by 1.",
            "The variance would increase by 1.",
            "Both the standard deviation and variance would increase by 1."
          ],
          0,
          "When we add a number to each value, the mean is changed but the variance and standard deviation is remains the same."
        ]
      ]
    },
    {
      "t": "Probability & Counting",
      "n": [
        "For mutually exclusive events: P(A ∪ B) = P(A) + P(B).",
        "For independent events: P(A ∩ B) = P(A) × P(B)."
      ],
      "isPassage": false,
      "q": [
        [
          "A tutoring service specializes in preparing students for entrance equivalent test. Among all the students seeking help from the service, 55% need help in Mathematics, 35% need help in English, and 25% need help in both Mathematics and English. What is the percentage of students who need help in Mathematics, but not English?",
          [
            "0.65",
            "0.30",
            "0.10",
            "0.80"
          ],
          1,
          "Let P (M) = 0.55, P(E) = 0.35, P(MnE) = 0.25, the required is P (MnE\") P (M n E\") = P (M) n P (1-E) = P (M) – P(MnE) = 0.55 – 0.25 = 0.30"
        ],
        [
          "When a single fair die is rolled once, what is the probability of getting an even number or a number less than 4?",
          [
            "2/3",
            "5/6",
            "1/6",
            "1/2"
          ],
          1,
          "S = (1, 2 3 4 5 6) A = getting even number =(2, 4, 6) B = getting less than 4 = (1, 2, 3, 4) A and B = (2,4) P(AUB) = P(A)+P(B)P(AnB) = 3/6 + 4/6 – 2/6 = (7-2)/6 = 5/6"
        ],
        [
          "If event A and event B are the conditional events and if P(A/B)=1/3 and P(AnB)=1/6, then what is the P(B)?",
          [
            "1/2",
            "1/3",
            "1",
            "0"
          ],
          0,
          "2 1 =6 3 =1/3 1/6 =P(A/B) B)P(A=P(B) =P(B) B)P(A=P(A/B) "
        ],
        [
          "Let A and B two independent events with an experiment and if P(B) = 0.40 and P(A) = 0.50, then what is the probability of event A or B?",
          [
            "0.20",
            "0.90",
            "0.70",
            "0.10"
          ],
          2,
          "0.70=20.040.050.0= B)P(A- P(B)P(A)=B)P(A "
        ],
        [
          "In a class there are 15 boys and 10 girls, two students are selected at random. What is the probability of selecting one bay and one girl, if boy is selected first?",
          [
            "3/5",
            "5/12",
            "1/4",
            "2/5"
          ],
          2,
          "Probability of selection of a boy = 15/25 Probability of selection of a girl after a boy has already been selected = 10/24 Probability of selection of a boy and a girl = 15/25 * 10/24=1/4"
        ],
        [
          "Let A and B two mutually exclusive events with an experiment and if P(B) = 0.28 and P(A\") = 0.47, then what is the probability of event A or B?",
          [
            "0.78",
            "0.81",
            "0.79",
            "0.84"
          ],
          1,
          "PDF answer key lists B (0.81). Note: Since A and B are mutually exclusive, P(A) = 1 − P(A') = 1 − 0.47 = 0.53, so P(A or B) = P(A) + P(B) = 0.53 + 0.28 = 0.81."
        ],
        [
          "Two balls are to be drawn from a bag containing 8 white and 3 blue balls. What is the probability that they will both be blue?",
          [
            "3/55",
            "1/5",
            "11/15",
            "14/45"
          ],
          0,
          "The probability that all will be blue is = 55 3= 2 11 2 3            "
        ],
        [
          "Two unbiased dice are tossed. The probability that the sum score is prime number is?",
          [
            "1/6",
            "5/12",
            "1/2",
            "7/9"
          ],
          1,
          "From the total sample space the, event that sum is a prim number: 1,1 , 1,2 , 1,4 , 1,6 , 2,1 , 2,3 , 2,5 , 3,2 , 3,4 , ( 4,1 , 4,3 , 5,2 , 5,6 , 6,1 , (6,5) Total events favorable for prim number = 15. Total number of sample space is 36. Probability = 15/36 = 5/12"
        ],
        [
          "A box contains 20 electric bulbs, out of which 4 are defective. If two bulbs are chosen at random from the box. The probability that at least one of these is defective is:",
          [
            "12/19",
            "21/95",
            "7/19",
            "4/19"
          ],
          2,
          "Probability of (No defective bulbs) = 19 12= 2 20 2 16             Probability of (at least one defective bulb) = 19 7=19 121"
        ],
        [
          "Four persons are chosen at random from a group of 3 men, 2 women and 4 children. What is the probability that exactly two of them are children is:",
          [
            "10/21",
            "1/12",
            "1/5",
            "1/9"
          ],
          0,
          "Number of ways choosing 4 persons out of nine= 126=5!*4! 5!*6*7*8*9=4 9       Number of ways of choosing two children out of 4 and 2 persons out of (3 + 2) persons = 60=2 5*2 4            "
        ]
      ]
    }
  ]
};
