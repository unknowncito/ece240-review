// ECE 240 Review - concept + code reference for finals, CMU CS Academy-style.
// Scope: Unit 12 (Arrays & C-style Strings) through Unit 26 (Debugging), matching the
// "anything from C-style strings and above" request and the ece240-quiz site's coverage.
// Topic summaries and quiz questions are drawn from the course's own "Topics Covered" pages
// and official Lecture Review Questions (see postmidterm-review/content_ece240.py for sourcing notes).

const COURSE = {
  title: "ECE 240 Review: Arrays Through Debugging",
  subtitle:
    "GMU ECE 240 \u00b7 C Programming for Engineers \u00b7 Fall 2026 \u00b7 Final exam concept guide - " +
    "Units 12-26, Arrays & C-style Strings through Debugging C Programs. Each lesson explains one " +
    "idea in plain English, then shows a short runnable C example.",
  lang: "c",
  footer:
    "Personal study guide built from the ECE 240 Fall 2026 Canvas page (Units 12-26 Topics Covered " +
    "pages and official Lecture Review Questions). For personal study use only.",
  storageKey: "ece240-review-progress",
  units: [

{
  id: "u12",
  title: "Unit 12: Arrays and C-style Strings",
  intro: "Arrays can have more than one dimension, and strings in C are really just character arrays with a hidden null terminator tacked on the end.",
  lessons: [
    {
      id: "2d-array-basics",
      heading: "Declaring a 2D array: rows and columns",
      html: `<p>A regular array is a single row of boxes. A <strong>two-dimensional array</strong> is a grid of rows and columns, and you declare it with two sets of brackets: the first number is how many rows, the second is how many columns. <code class="ic">int table[8][5]</code> means 8 rows of 5 columns each.</p>
      <p>The total number of elements is just rows times columns, and the total memory used is that count times the size of one element. So <code class="ic">int table[8][5]</code> holds 8 x 5 = 40 ints, and since each <code class="ic">int</code> is 4 bytes, that works out to 160 bytes overall.</p>`,
      code: "int table[8][5];   // 8 rows, 5 columns\n\nint rows = 8;\nint cols = 5;\nint totalElements = rows * cols;\nint totalBytes = totalElements * sizeof(int);\n\nprintf(\"Elements: %d\\n\", totalElements);\nprintf(\"Bytes: %d\\n\", totalBytes);",
      output: "Elements: 40\nBytes: 160"
    },
    {
      id: "2d-array-looping",
      heading: "Looping through rows and columns",
      html: `<p>To visit every slot in a 2D array, you need two loops nested inside each other: the outer loop walks through the rows, and for each row, the inner loop walks through every column. This "row by row, column by column" pattern is the standard way to process a whole table.</p>
      <p>Remember both indices are zero-based, just like with normal arrays. So "the fourth row, second column" doesn't mean <code class="ic">table[4][2]</code> - it means row index 3 and column index 1: <code class="ic">table[3][1]</code>.</p>`,
      code: "int table[8][5];\nint r, c;\n\nfor (r = 0; r < 8; r++) {\n    for (c = 0; c < 5; c++) {\n        table[r][c] = 0;\n    }\n}\n\n// the 4th row, 2nd column means row index 3, column index 1\ntable[3][1] = 12;\n\nprintf(\"%d\", table[3][1]);",
      output: "12"
    },
    {
      id: "2d-array-initializer-lists",
      heading: "Initializing with a list (and what happens when you don't fill it all)",
      html: `<p>You can fill a 2D array with an initializer list, just like a normal array. The values are handed out in <strong>row-major order</strong>: the compiler fills row 0 completely before moving on to row 1, and so on.</p>
      <p>If you give fewer values than there are slots, you don't get an error - the compiler just fills the remaining slots with <code class="ic">0</code> (or <code class="ic">0.0</code> for floating-point types). This is a common trick, but it also means you need to count carefully to know which slots actually got real values.</p>`,
      code: "float table[3][4] = {1.1, 2.2, 3.3, 4.4, 5.5,\n                     6.6, 7.7, 8.8, 9.9, 10.0};\n\nprintf(\"%.1f\\n\", table[1][2]);\nprintf(\"%.1f\\n\", table[2][3]);",
      output: "7.7\n0.0"
    },
    {
      id: "char-arrays",
      heading: "Character arrays: declaring and initializing",
      html: `<p>A character array is just an array of <code class="ic">char</code>s, and it's how C builds strings. When you initialize one with a string literal, like <code class="ic">char words[20] = "Happy Birthday!"</code>, the compiler copies in each character plus a hidden terminating character, <code class="ic">'\0'</code>, that marks where the text ends.</p>
      <p>The array's declared size and the string's actual length are two different numbers. <code class="ic">words</code> above has room for 20 characters total, but only 15 of them are the visible text - <code class="ic">strlen()</code> counts those 15 and stops right before the <code class="ic">'\0'</code>. If you leave the brackets empty, like <code class="ic">char other[] = "Good morning."</code>, the compiler sizes the array automatically to fit the text plus that one extra terminator byte.</p>`,
      code: "char words[20] = \"Happy Birthday!\";\nchar other[] = \"Good morning.\";\n\nprintf(\"%d\\n\", (int)sizeof(words));   // declared capacity\nprintf(\"%d\\n\", (int)strlen(words));   // visible characters\nprintf(\"%d\\n\", (int)sizeof(other));   // auto-sized: 13 chars + '\\0'",
      output: "20\n15\n14"
    },
    {
      id: "string-chars-and-input",
      heading: "Accessing characters, looping, and reading strings with scanf",
      html: `<p>Since a string is just an array, you can reach any single character with an index, like <code class="ic">words[i]</code>, and you can loop over every character the same way you'd loop over any array - usually stopping as soon as you see the terminating <code class="ic">'\0'</code> rather than looping a fixed number of times.</p>
      <p>Reading a string from the keyboard has a catch, though. <code class="ic">scanf("%s", words)</code> stops as soon as it hits the first whitespace character (a space, tab, or newline). So if someone types a full sentence, you only get the first word.</p>`,
      code: "char word[] = \"Hi!\";\nint i;\nfor (i = 0; word[i] != '\\0'; i++) {\n    printf(\"%c-\", word[i]);\n}\nprintf(\"\\n\");\n\nchar line[20];\nscanf(\"%s\", line);\n// Input typed: One-hit wonder.\nprintf(\"%s\", line);",
      output: "H-i-!-\nOne-hit"
    }
  ],
  quiz: [
    {
      stem: "How many columns are in the array below?",
      code: "int table[8][5];",
      options: ["8","5","7","4","13"],
      correct: 1,
      rationale: "`int table[8][5]` has 8 rows and 5 columns - the *second* dimension is the column count."
    },
    {
      stem: "How many elements are in the array below?",
      code: "int table[8][5];",
      options: ["5","8","13","28","40"],
      correct: 4,
      rationale: "8 rows × 5 columns = 40 total `int` elements."
    },
    {
      stem: "How much memory is allocated for the array below (in bytes)?",
      code: "int table[8][5];",
      options: ["13","40","52","160","320"],
      correct: 3,
      rationale: "40 ints × 4 bytes each = 160 bytes."
    },
    {
      stem: "Which C statement correctly assigns the value 12 to the fourth row and second column of `table`?",
      code: "int table[8][5];",
      options: ["table[4][2] = 12;","table[2][4] = 12;","table[3][1] = 12;","table[1][3] = 12;","table[5][3] = 12;"],
      correct: 2,
      rationale: "Indices are zero-based: the 4th row is index 3, the 2nd column is index 1 → `table[3][1]`."
    },
    {
      stem: "How many elements are in the array below?",
      code: "float table[3][4] = {1.1, 2.2, 3.3, 4.4, 5.5,\n                     6.6, 7.7, 8.8, 9.9, 10.0};",
      options: ["3","4","7","10","12"],
      correct: 4,
      rationale: "The declared size is 3×4 = 12 slots, even though only 10 initializer values were given (the rest default to 0.0)."
    },
    {
      stem: "What value is `table[1][2]` initialized to?",
      code: "float table[3][4] = {1.1, 2.2, 3.3, 4.4, 5.5,\n                     6.6, 7.7, 8.8, 9.9, 10.0};",
      options: ["7.7","3.3","5.5","2.2","10.0"],
      correct: 0,
      rationale: "Initializers fill row-major: row 0 = {1.1,2.2,3.3,4.4}, row 1 = {5.5,6.6,7.7,8.8} → `table[1][2]` = 7.7."
    },
    {
      stem: "What value is `table[2][3]` initialized to?",
      code: "float table[3][4] = {1.1, 2.2, 3.3, 4.4, 5.5,\n                     6.6, 7.7, 8.8, 9.9, 10.0};",
      options: ["7.7","10.0","11.0","0.0","Cannot be determined."],
      correct: 3,
      rationale: "Only 10 of the 12 slots were initialized; every leftover slot (including `table[2][3]`) defaults to 0.0."
    },
    {
      stem: "How many elements are in the array below?",
      code: "char words[20] = \"Happy Birthday!\";",
      options: ["1","15","16","20","21"],
      correct: 3,
      rationale: "The declared array *size* (20) is what matters here - not the string's actual length."
    },
    {
      stem: "What is the length of the string below?",
      code: "char words[20] = \"Happy Birthday!\";",
      options: ["1","5","15","16","20"],
      correct: 2,
      rationale: "\"Happy Birthday!\" has 15 visible characters; `strlen()` doesn’t count the terminating '\\0'."
    },
    {
      stem: "How many elements are in the array below?",
      code: "char words[] = \"Good morning.\";",
      options: ["4","13","14","15","Cannot be determined."],
      correct: 2,
      rationale: "With no explicit size, the compiler sizes the array to fit the 13 characters plus the terminating '\\0': 14."
    },
    {
      stem: "What value is read from the keyboard into character array `words`?",
      code: "char words[20];\nscanf(\"%s\", words);\n// Input: One-hit wonder.",
      options: ["One","One-","One-hit","One-hit wonder.","scanf() cannot read a string from the keyboard."],
      correct: 2,
      rationale: "`%s` with `scanf()` stops at the first whitespace, so only \"One-hit\" (up to the space) is read."
    }
  ]
},
{
  id: "u13",
  title: "Unit 13: C-style Strings",
  intro: "Beyond the basics, this unit tours the standard library functions that make comparing, searching, copying, and classifying C-strings and characters practical.",
  lessons: [
    {
      id: "fgets-reading-lines",
      heading: "Reading a full line with fgets()",
      html: `<p>Back in the last unit, <code class="ic">scanf("%s", ...)</code> stopped reading the moment it hit a space - great for single words, useless for full sentences. <code class="ic">fgets()</code> is the fix: it reads an entire line of input, spaces included, stopping only at the end of the line or when its buffer is full.</p>
      <p>You call it as <code class="ic">fgets(buffer, sizeof(buffer), stdin)</code>: the array to fill in, how big that array is (so it knows not to overflow it), and where to read from - <code class="ic">stdin</code> means "the keyboard."</p>`,
      code: "char line[50];\nfgets(line, sizeof(line), stdin);\n// Input typed: One-hit wonder.\n\nprintf(\"%s\", line);",
      output: "One-hit wonder."
    },
    {
      id: "strcmp-basics",
      heading: "Comparing strings with strcmp()",
      html: `<p>The string library (<code class="ic">string.h</code>) gives you ready-made functions instead of writing everything by hand. <code class="ic">strcpy(dest, src)</code> copies one string into another, <code class="ic">strcat(dest, src)</code> appends one string onto the end of another, and <code class="ic">strtok()</code> chops a string up into pieces around a delimiter character. The one you'll reach for constantly, though, is <code class="ic">strcmp()</code>.</p>
      <p>You can't compare the contents of two C-strings with <code class="ic">==</code> - that only compares their addresses, not their characters. <code class="ic">strcmp(str1, str2)</code> compares character by character and returns <code class="ic">0</code> when the strings are identical, a <strong>negative</strong> number when <code class="ic">str1</code> comes first alphabetically, and a <strong>positive</strong> number when <code class="ic">str2</code> comes first.</p>`,
      code: "char str1[10] = \"Hi\";\nchar str2[10] = \"Hello\";\n\nif (strcmp(str1, str2) == 0) {\n    printf(\"equal\");\n} else if (strcmp(str1, str2) < 0) {\n    printf(\"str1 first\");\n} else {\n    printf(\"str2 first\");\n}",
      output: "str2 first"
    },
    {
      id: "char-classification",
      heading: "Classifying characters: isalpha, isupper, islower, isalnum",
      html: `<p><code class="ic">ctype.h</code> gives you small functions that each test one thing about a single character and return true (nonzero) or false (<code class="ic">0</code>). <code class="ic">isalpha(c)</code> asks "is this a letter?", <code class="ic">isupper(c)</code> and <code class="ic">islower(c)</code> ask about its case specifically, and <code class="ic">isalnum(c)</code> asks the broader question "is this a letter OR a digit?"</p>
      <p>So <code class="ic">islower('z')</code> is true, since 'z' is a lowercase letter. <code class="ic">isalpha('5')</code> is false, since a digit isn't a letter at all. And <code class="ic">isalnum('?')</code> is false too, since a punctuation mark is neither a letter nor a digit.</p>`,
      code: "char c1 = 'z', c2 = '5', c3 = '?';\n\nif (islower(c1)) printf(\"True \"); else printf(\"False \");\nif (isalpha(c2)) printf(\"True \"); else printf(\"False \");\nif (isalnum(c3)) printf(\"True\"); else printf(\"False\");",
      output: "True False False"
    },
    {
      id: "char-case-conversion",
      heading: "Changing case with tolower() and toupper()",
      html: `<p><code class="ic">tolower(c)</code> and <code class="ic">toupper(c)</code> each take one character and hand back that same character with its case flipped the way you asked. Anything that isn't a letter - digits, spaces, punctuation - passes through completely unchanged.</p>
      <p>A classic use is looping over an entire string and converting every character one at a time, stopping as soon as you hit the terminating <code class="ic">'\0'</code>.</p>`,
      code: "char str[10] = \"AbCd123\";\nint i;\nfor (i = 0; str[i] != '\\0'; i++) {\n    str[i] = tolower(str[i]);\n}\nprintf(\"%s\", str);",
      output: "abcd123"
    },
    {
      id: "arrays-of-strings",
      heading: "Arrays of strings: a grid of characters",
      html: `<p>An "array of strings" in C is really just a two-dimensional character array, where each row holds its own C-string. <code class="ic">char names[10][25]</code> gives you room for 10 strings, each up to 24 real characters plus its own terminating <code class="ic">'\0'</code>. Since you can't assign a string literal to an array after it's declared, you fill each row with <code class="ic">strcpy()</code>.</p>
      <p>Use a single index, like <code class="ic">names[3]</code>, to refer to the whole string (it behaves like a <code class="ic">char*</code>) - that's what you want for <code class="ic">%s</code>. Use two indices, like <code class="ic">names[3][2]</code>, to reach one specific character inside it. You can even print starting partway through a string: <code class="ic">printf("%s", &names[3][2])</code> prints from that character all the way to the next <code class="ic">'\0'</code>.</p>`,
      code: "char names[10][25];\nstrcpy(names[0], \"Bob\");\nstrcpy(names[3], \"Carol\");\n\nprintf(\"%s\\n\", names[3]);     // the whole string\nprintf(\"%c\\n\", names[3][2]);  // one character: index 2\nprintf(\"%s\\n\", &names[3][2]); // from index 2 to the end",
      output: "Carol\nr\nrol"
    }
  ],
  quiz: [
    {
      stem: "Which expression for XXX causes the message to print only when `str1` and `str2` are equal?",
      code: "if (XXX) {\n    printf(\"strings are equal\");\n}",
      options: ["str1 == str2","str1 <> str2","strcmp(str1, str2) < 0","strcmp(str1, str2) > 0","strcmp(str1, str2) == 0"],
      correct: 4,
      rationale: "`strcmp` returns 0 exactly when the two strings are equal; `==` compares addresses, not string contents."
    },
    {
      stem: "Which of the following expressions evaluates to `true`?",
      code: "char str1[10] = \"Hi\";\nchar str2[10] = \"Hello\";",
      options: ["strcmp(str1, str2) == 0","strcmp(str1, str2) < 0","strcmp(str1, str2) > 0","Syntax Error: cannot compare strings of different lengths."],
      correct: 2,
      rationale: "strcmp compares character by character: 'H'=='H', then 'i' (105) > 'e' (101), so it returns a positive value."
    },
    {
      stem: "Which expression for XXX outputs the two (lowercase) strings in alphabetical order?",
      code: "if (XXX) {\n    printf(\"%s %s\\n\", str1, str2);\n} else {\n    printf(\"%s %s\\n\", str2, str1);\n}",
      options: ["strcmp(str1, str2) != 0","strcmp(str1, str2) == 0","strcmp(str1, str2) > 0","strcmp(str1, str2) < 0"],
      correct: 3,
      rationale: "`strcmp(str1,str2) < 0` means str1 comes first alphabetically, so printing str1 then str2 is correct."
    },
    {
      stem: "What is the value of variable `length` after the code is executed?",
      code: "char str[15] = \"up-state \";\nint length = strlen(str);",
      options: ["2","8","9","10","15"],
      correct: 2,
      rationale: "\"up-state \" has 9 characters (including the trailing space); `strlen()` stops counting before the '\\0'."
    },
    {
      stem: "What is the value of variable `str` after the code is executed?",
      code: "char str[10] = \"AbCd123\";\nfor (int i = 0; str[i] != '\\0'; i++) {\n    str[i] = tolower(str[i]);\n}",
      options: ["abcd123","aBcD123","ABCD123","abcd","Syntax Error: cannot call tolower() on a digit."],
      correct: 0,
      rationale: "`tolower()` lowercases letters and leaves digits unchanged, giving \"abcd123\"."
    },
    {
      stem: "For which value of `c` will the output be `True`?",
      code: "char c;\nif (islower(c)) {\n    printf(\"True\");\n} else {\n    printf(\"False\");\n}",
      options: ["A","9","!","z","None of the above."],
      correct: 3,
      rationale: "`islower()` is true only for lowercase letters a-z; 'z' qualifies."
    },
    {
      stem: "For which value of `c` will the output be `False`?",
      code: "char c;\nif (isalpha(c)) {\n    printf(\"True\");\n} else {\n    printf(\"False\");\n}",
      options: ["a","B","5","Y","None of the above."],
      correct: 2,
      rationale: "`isalpha()` is false for digits; '5' is not a letter."
    },
    {
      stem: "For which value of `c` will the output be `False`?",
      code: "char c;\nif (isalnum(c)) {\n    printf(\"True\");\n} else {\n    printf(\"False\");\n}",
      options: ["?","1","2","w","None of the above."],
      correct: 0,
      rationale: "`isalnum()` is true only for letters and digits; '?' is neither."
    },
    {
      stem: "Which statement correctly outputs the fourth string in `names`?",
      code: "char names[10][25];\nstrcpy(names[0], \"Bob\");\nstrcpy(names[1], \"Sally\");\nstrcpy(names[2], \"John\");\nstrcpy(names[3], \"Carol\");\nstrcpy(names[4], \"Dave\");",
      options: ["printf(\"%s\\n\", names[3][0]);","printf(\"%s\\n\", names[3][1]);","printf(\"%s\\n\", names[3]);","printf(\"%s\\n\", names[4]);","printf(\"%s\\n\", names);"],
      correct: 2,
      rationale: "`names[3]` alone (a `char*`) is the 4th string, \"Carol\". `names[3][0]` is just its first character."
    },
    {
      stem: "What output is produced by the code segment below?",
      code: "char names[10][25];\nstrcpy(names[0], \"Bob\");\nstrcpy(names[1], \"Sally\");\nstrcpy(names[2], \"John\");\nstrcpy(names[3], \"Carol\");\nstrcpy(names[4], \"Dave\");\nprintf(\"%c\", names[3][2]);",
      options: ["r","n","o","Carol","John"],
      correct: 0,
      rationale: "\"Carol\" is C(0) a(1) r(2) o(3) l(4), so `names[3][2]` is the character 'r'."
    },
    {
      stem: "What output is produced by the code segment below?",
      code: "char names[10][25];\nstrcpy(names[0], \"Bob\");\nstrcpy(names[1], \"Sally\");\nstrcpy(names[2], \"John\");\nstrcpy(names[3], \"Carol\");\nstrcpy(names[4], \"Dave\");\nprintf(\"%s\", &names[3][2]);",
      options: ["John","Carol","JohnCarol","rol","rolDave"],
      correct: 3,
      rationale: "`&names[3][2]` is the address of the 3rd character of \"Carol\"; `%s` prints from there to the next '\\0': \"rol\"."
    }
  ]
},
{
  id: "u14",
  title: "Unit 14: File I/O (Text and Binary Files)",
  intro: "Programs can save data between runs using files - this unit covers opening files, and writing or reading both text and binary data.",
  lessons: [
    {
      id: "opening-files",
      heading: "Data files and opening them with fopen",
      html: `<p>So far, everything your programs compute has disappeared the moment they end - it all lived in variables that vanish when <code class="ic">main()</code> returns. A <strong>data file</strong> is storage on disk that sticks around after your program finishes, so you can save results or read in data that came from somewhere else.</p>
      <p>To work with a file, you open it with <code class="ic">fopen(filename, mode)</code>, which gives you back a <strong>file pointer</strong> - declared as <code class="ic">FILE *name;</code> - that you'll use for every later read or write. The <code class="ic">mode</code> matters a lot: <code class="ic">"r"</code> opens for reading only, <code class="ic">"w"</code> opens for writing and erases anything already there, and <code class="ic">"a"</code> opens for writing but appends onto the end instead of erasing. And if something goes wrong - like trying to read a file that doesn't exist - <code class="ic">fopen()</code> doesn't crash, it just hands back <code class="ic">NULL</code>, so you should always check for that.</p>`,
      code: "FILE *inFile;\ninFile = fopen(\"scores.txt\", \"r\");\nif (inFile == NULL) {\n    printf(\"Error\");\n} else {\n    printf(\"Opened\");\n}\n// scores.txt does not exist",
      output: "Error"
    },
    {
      id: "writing-text-files",
      heading: "Writing to a text file with fprintf",
      html: `<p><code class="ic">fprintf()</code> works just like <code class="ic">printf()</code>, except its very first argument is which file stream to write to, before the format string and the values: <code class="ic">fprintf(outFile, "%d", x)</code>.</p>
      <p>A text file stores everything as human-readable ASCII characters - the same as if you'd typed it yourself. So writing the <code class="ic">int</code> value 250 doesn't take the 4 bytes an <code class="ic">int</code> occupies in memory; it writes the three characters <code class="ic">'2'</code>, <code class="ic">'5'</code>, and <code class="ic">'0'</code>, which is only 3 bytes.</p>`,
      code: "FILE *outFile = fopen(\"data.txt\", \"w\");\nint x = 250;\nfprintf(outFile, \"%d\", x);\nfclose(outFile);",
      output: "data.txt now contains the text \"250\" - 3 bytes, not 4."
    },
    {
      id: "reading-text-files",
      heading: "Reading a text file with fscanf and checking its return value",
      html: `<p><code class="ic">fscanf()</code> is the file-reading twin of <code class="ic">scanf()</code>: give it the stream first, then a format string, then addresses to store into, like <code class="ic">fscanf(inFile, "%d", &x)</code>.</p>
      <p>Here's the detail people forget: <code class="ic">fscanf()</code>, just like <code class="ic">scanf()</code>, returns the number of items it <strong>actually</strong> matched and filled in - not the number you asked for. If the data in the file doesn't match your format, it stops right there and leaves the rest unread, so checking the return value tells you whether the read genuinely succeeded.</p>`,
      code: "int a, b, n;\nn = fscanf(inFile, \"%d %d\", &a, &b);\n// file contains: 25 abc\n\nprintf(\"%d\", n);",
      output: "1"
    },
    {
      id: "reading-until-eof",
      heading: "Looping through a file until EOF",
      html: `<p>You often don't know ahead of time how many values are sitting in a file, so a common pattern is to keep calling <code class="ic">fscanf()</code> in a loop until it fails. When there's nothing left to read, <code class="ic">fscanf()</code> returns the special value <code class="ic">EOF</code> instead of a count - and that's your cue to stop.</p>
      <p>Watch out for an off-by-one trap: the call that finally discovers the end of the file still counts as a call. A file with 4 numbers in it takes 5 calls to <code class="ic">fscanf()</code> before the loop realizes it's done - 4 successful reads, then one more that returns <code class="ic">EOF</code>.</p>`,
      code: "int x, calls = 0, rval = 0;\nwhile (rval != EOF) {\n    rval = fscanf(inFile, \"%d\", &x);\n    calls++;\n}\nprintf(\"%d\", calls);\n// file contains: 10 20 30 40",
      output: "5"
    },
    {
      id: "binary-files",
      heading: "Binary files: fwrite, fread, and the tradeoff",
      html: `<p>A <strong>binary file</strong> stores data exactly as it sits in memory - raw bytes - instead of converting it into readable text first. That makes binary I/O faster and more compact, but it comes with a real downside: a binary file is not human-readable, so opening one in a text editor just shows you garbage.</p>
      <p><code class="ic">fwrite(pointer, sizeOfEachItem, count, stream)</code> writes raw bytes straight from memory into the file, and <code class="ic">fread(pointer, sizeOfEachItem, count, stream)</code> reads them back the same way. Just like <code class="ic">fscanf()</code>, <code class="ic">fread()</code> returns how many items it <strong>actually</strong> read, which can end up less than what you asked for if the file simply doesn't have that much data.</p>`,
      code: "int data[8] = {1, 2, 3, 4, 5, 6, 7, 8};\nFILE *outFile = fopen(\"data.bin\", \"wb\");\nfwrite(data, sizeof(int), 8, outFile);\nfclose(outFile);\n\n// elsewhere, values.bin contains exactly 3 ints\nint nums[10];\nFILE *inFile = fopen(\"values.bin\", \"rb\");\nint n = fread(nums, sizeof(int), 10, inFile);\nprintf(\"%d\", n);",
      output: "3"
    }
  ],
  quiz: [
    {
      stem: "How many bytes are written to the text file `data.txt`?",
      code: "FILE *outFile = fopen(\"data.txt\", \"w\");\nint x = 250;\nfprintf(outFile, \"%d\", x);\nfclose(outFile);",
      options: ["1","2","3","4","8"],
      correct: 2,
      rationale: "`fprintf` with `%d` writes the digits of x as *text* - \"250\" is 3 characters, not the 4-byte binary size of an int."
    },
    {
      stem: "Which statement correctly declares a file buffer (file pointer) named `dataFile`?",
      code: null,
      options: ["FILE dataFile;","file *dataFile;","FILE dataFile*;","FILE *dataFile;","char *dataFile;"],
      correct: 3,
      rationale: "A file pointer is declared `FILE *name;` - `FILE` is the type, `*` makes it a pointer."
    },
    {
      stem: "The file `results.txt` already exists and contains data. Which mode for XXX erases its existing contents?",
      code: "FILE *outFile;\noutFile = fopen(\"results.txt\", XXX);",
      options: ["\"r\"","\"w\"","\"a\"","\"rb\"","None of the above - fopen() never erases a file."],
      correct: 1,
      rationale: "`\"w\"` (write) truncates an existing file to zero length before writing; `\"a\"` appends, `\"r\"` only reads."
    },
    {
      stem: "What output is produced if the file `scores.txt` does not exist?",
      code: "FILE *inFile;\ninFile = fopen(\"scores.txt\", \"r\");\nif (inFile == NULL) {\n    printf(\"Error\");\n} else {\n    printf(\"Opened\");\n}",
      options: ["Error","Opened","ErrorOpened","Nothing is output.","Runtime error: the program crashes at fopen()."],
      correct: 0,
      rationale: "Opening a missing file for reading fails gracefully - `fopen()` returns NULL instead of crashing."
    },
    {
      stem: "Which statement for XXX writes the value of variable `temp` to the file?",
      code: "float temp = 98.6;\nFILE *outFile = fopen(\"temps.txt\", \"w\");\nXXX\nfclose(outFile);",
      options: ["printf(outFile, \"%f\\n\", temp);","fprintf(\"%f\\n\", temp, outFile);","fprintf(\"temps.txt\", \"%f\\n\", temp);","fscanf(outFile, \"%f\\n\", &temp);","fprintf(outFile, \"%f\\n\", temp);"],
      correct: 4,
      rationale: "`fprintf`’s first argument is always the stream, then the format string, then the values."
    },
    {
      stem: "What is the value of variable `n` after the code is executed?",
      code: "int a, b, n;\nn = fscanf(inFile, \"%d %d\", &a, &b);\n// Input file contains: 25 abc",
      options: ["0","1","2","25","EOF"],
      correct: 1,
      rationale: "`fscanf()` returns the count of items *successfully* matched - it reads 25 into a, then fails on \"abc\" as `%d`, so only 1 succeeded."
    },
    {
      stem: "The input file contains four lines: 10, 20, 30, and 40. What output is produced?",
      code: "int x, calls = 0, rval = 0;\nwhile (rval != EOF) {\n    rval = fscanf(inFile, \"%d\", &x);\n    calls++;\n}\nprintf(\"%d\", calls);",
      options: ["3","4","5","6","Nothing; the loop never ends."],
      correct: 2,
      rationale: "`fscanf` succeeds 4 times (once per number), then a 5th call fails and returns EOF - 5 total calls before the loop exits."
    },
    {
      stem: "Which of the following is a disadvantage of binary files compared to text files?",
      code: null,
      options: ["Data must be converted to and from ASCII.","They require more storage space.","They are slower to read and write.","They cannot be easily read or edited by a person.","They cannot store floating-point values."],
      correct: 3,
      rationale: "Binary files store raw memory bytes, so a text editor shows unreadable garbage instead of human-readable text."
    },
    {
      stem: "Which statement for XXX writes all 8 elements of array `data` to the binary file?",
      code: "int data[8] = {1, 2, 3, 4, 5, 6, 7, 8};\nFILE *outFile = fopen(\"data.bin\", \"wb\");\nXXX\nfclose(outFile);",
      options: ["fwrite(data, sizeof(int), 8, outFile);","fwrite(outFile, data, sizeof(int), 8);","fwrite(&data[8], sizeof(int), 1, outFile);","fprintf(outFile, \"%d\", data);","fread(data, sizeof(int), 8, outFile);"],
      correct: 0,
      rationale: "`fwrite`’s signature is `fwrite(pointer, size_of_each_item, count, stream)`."
    },
    {
      stem: "The binary file `values.bin` contains exactly 3 int values. What is the value of `n` after the code runs?",
      code: "int nums[10];\nFILE *inFile = fopen(\"values.bin\", \"rb\");\nint n = fread(nums, sizeof(int), 10, inFile);",
      options: ["0","3","10","12","40"],
      correct: 1,
      rationale: "`fread()` returns the number of items *actually* read, not the number requested - only 3 ints exist in the file."
    }
  ]
},
{
  id: "u15",
  title: "Unit 15: Functions (1)",
  intro: "Functions package code into reusable named blocks - this unit covers defining them, declaring prototypes, and matching parameters to return types.",
  lessons: [
    {
      id: "intro-to-functions",
      heading: "What is a function, and why use one?",
      html: `<p>A function is a named, self-contained block of code that performs one task. You "call" it whenever you need that task done, instead of retyping the same code everywhere. A function can accept information from the caller (its <strong>arguments</strong>), do some work with it, and optionally hand a result back.</p>
      <p>Here's the big picture: a C program is really a web of functions calling each other. <code class="ic">main()</code> is just the function that happens to start running first - it calls other functions, which might call still others. When a function finishes, control jumps back to right after the spot where it was called.</p>`,
      code: "int Add(int a, int b) {\n    return a + b;\n}\n\nint main(void) {\n    int sum = Add(3, 4);\n    printf(\"%d\", sum);\n    return 0;\n}",
      output: "7"
    },
    {
      id: "function-anatomy",
      heading: "Anatomy of a function: return type and parameters",
      html: `<p>Every function definition starts with a <strong>return type</strong> - the type of value it hands back to whoever called it. That's the word right before the function's name: in <code class="ic">float F1(char c, int x, double z)</code>, the return type is <code class="ic">float</code>. A function that doesn't send anything back uses the return type <code class="ic">void</code>, as in <code class="ic">void F2(double a, float b, int c, char d)</code>.</p>
      <p>Inside the parentheses sit the <strong>formal parameters</strong> - local variables that get filled in with whatever the caller passes as arguments. Every parameter needs its own type spelled out, even if two parameters share the same type: <code class="ic">int F3(int x, y, z)</code> will NOT compile, since <code class="ic">y</code> and <code class="ic">z</code> are missing their types. It has to be <code class="ic">int F3(int x, int y, int z)</code>.</p>`,
      code: "float ComputeArea(float width, float height) {\n    return width * height;\n}\n\nint main(void) {\n    printf(\"%.1f\", ComputeArea(2.0, 3.5));\n    return 0;\n}",
      output: "7.0"
    },
    {
      id: "empty-and-void-parameters",
      heading: "Functions with no parameters: () vs (void)",
      html: `<p>Sometimes a function doesn't need any input at all. C lets you leave the parentheses completely empty, like <code class="ic">double F5( )</code>, and that compiles just fine - it simply means F5 takes no arguments.</p>
      <p>You'll also see <code class="ic">(void)</code> written out explicitly, like <code class="ic">void F6(void)</code>. Putting <code class="ic">void</code> inside the parentheses is standard C for "this function takes no parameters." Both styles are valid, and you'll see both used interchangeably.</p>`,
      code: "double GetPi(void) {\n    return 3.14159;\n}\n\nint main(void) {\n    printf(\"%.2f\", GetPi());\n    return 0;\n}",
      output: "3.14"
    },
    {
      id: "prototypes",
      heading: "Prototypes: telling the compiler what's coming",
      html: `<p>C reads your source file from top to bottom, so if you call a function before the compiler has seen anything about it, you get a compile error - C does not allow a function to be called before it's been declared in some form.</p>
      <p>The fix is a <strong>prototype</strong>: a one-line preview of the function's signature placed above <code class="ic">main()</code>, ending in a semicolon instead of a body, like <code class="ic">int F7(float a, double b);</code>. That tells the compiler "this function exists and looks like this," so calls to F7 inside <code class="ic">main()</code> are accepted even though the real definition appears later in the file. Leave out that semicolon (and the body), and you've written neither a valid prototype nor a valid definition - just a syntax error.</p>`,
      code: "int Square(int n);   // prototype\n\nint main(void) {\n    printf(\"%d\", Square(5));\n    return 0;\n}\n\nint Square(int n) {   // definition\n    return n * n;\n}",
      output: "25"
    },
    {
      id: "big-picture-example",
      heading: "Putting it all together",
      html: `<p>Here's the full picture in one program: a prototype up top so the compiler knows the signature early, <code class="ic">main()</code> calling the function, and the real definition further down doing the work. This layout - prototype, then <code class="ic">main()</code>, then definitions - is extremely common in C and one you'll use constantly.</p>
      <p>The prototype and the definition have to agree on the return type and the parameter types (the parameter names can differ, but the types and their order can't), since the whole point of a prototype is to let the compiler check every call against it before it's seen the real thing.</p>`,
      code: "float Average(float a, float b);   // prototype\n\nint main(void) {\n    float result = Average(4.0, 6.0);\n    printf(\"%.1f\", result);\n    return 0;\n}\n\nfloat Average(float a, float b) {   // definition\n    return (a + b) / 2;\n}",
      output: "5.0"
    }
  ],
  quiz: [
    {
      stem: "What is the data type of the value returned by the function below?",
      code: "float F1(char c, int x, double z) {\n    ...\n}",
      options: ["char","int","float","double","The function does not return a value."],
      correct: 2,
      rationale: "The return type is the keyword right before the function name: `float`."
    },
    {
      stem: "What is the data type of the value returned by the function below?",
      code: "void F2(double a, float b, int c, char d) {\n    ...\n}",
      options: ["char","int","float","double","The function does not return a value."],
      correct: 4,
      rationale: "`void` means the function returns no value at all."
    },
    {
      stem: "Is the function definition below syntactically correct?",
      code: "int F3(int x, y, z) {\n    ...\n}",
      options: ["Yes. It will compile correctly.","No. It will cause a compilation error."],
      correct: 1,
      rationale: "Every parameter needs its own type: `int F3(int x, int y, int z)`."
    },
    {
      stem: "Is the function definition below syntactically correct?",
      code: "F4(int x, int y) {\n    ...\n}",
      options: ["Yes. It will compile correctly.","No. It will cause a compilation error."],
      correct: 1,
      rationale: "A function definition must state a return type; there's none here."
    },
    {
      stem: "Is the function definition below syntactically correct?",
      code: "double F5( ) {\n    ...\n}",
      options: ["Yes. It will compile correctly.","No. It will cause a compilation error."],
      correct: 0,
      rationale: "An empty parameter list `()` is valid C - F5 simply takes no arguments."
    },
    {
      stem: "Is the function definition below syntactically correct?",
      code: "void F6(void) {\n    ...\n}",
      options: ["Yes. It will compile correctly.","No. It will cause a compilation error."],
      correct: 0,
      rationale: "`(void)` explicitly means \"no parameters\" - valid, standard C."
    },
    {
      stem: "Will the program below compile correctly?",
      code: "int main( ) {\n    ...\n    z = F7(x, y);   // x is a float, y is a double, z is an int\n    ...\n}\n\nint F7(float a, double b) {\n    ...\n}",
      options: ["Yes. It will compile correctly.","No. It will cause a compilation error."],
      correct: 1,
      rationale: "F7 is called in `main()` before any prototype or definition has been seen - implicit declarations aren't allowed."
    },
    {
      stem: "Will the program below compile correctly?",
      code: "int F7(float a, double b)\n\nint main( ) {\n    ...\n    z = F7(x, y);\n    ...\n}\n\nint F7(float a, double b) {\n    ...\n}",
      options: ["Yes. It will compile correctly.","No. It will cause a compilation error."],
      correct: 1,
      rationale: "The first line is missing a semicolon (to be a prototype) and a body (to be a definition) - a syntax error."
    },
    {
      stem: "Will the program below compile correctly?",
      code: "int F7(float a, double b);\n\nint main( ) {\n    ...\n    z = F7(x, y);\n    ...\n}\n\nint F7(float a, double b) {\n    ...\n}",
      options: ["Yes. It will compile correctly.","No. It will cause a compilation error."],
      correct: 0,
      rationale: "Now F7 has a proper prototype (ending in `;`) before `main()`, so the compiler knows its signature at the call site."
    }
  ]
},
{
  id: "u16",
  title: "Unit 16: Functions (2)",
  intro: "This unit explains how arguments actually get passed to functions, by value or by reference, and what that means for arrays, strings, and scope.",
  lessons: [
    {
      id: "pass-by-value",
      heading: "Pass by value: the function gets a copy",
      html: `<p>When a formal parameter is an ordinary type like <code class="ic">int</code>, <code class="ic">float</code>, or <code class="ic">char</code> (no <code class="ic">*</code>), the argument is passed <strong>by value</strong>: the function gets its own private copy of the value, not the original variable.</p>
      <p>That means changes made to the parameter inside the function stay inside the function. The caller's variable is completely untouched, no matter what the function does to its copy.</p>`,
      code: "void TryToChange(int x) {\n    x = 99;\n}\n\nint main(void) {\n    int a = 5;\n    TryToChange(a);\n    printf(\"%d\", a);\n    return 0;\n}",
      output: "5"
    },
    {
      id: "pass-by-reference",
      heading: "Pass by reference: giving the function an address",
      html: `<p>When a formal parameter is a pointer, like <code class="ic">int* y</code>, the argument is passed <strong>by reference</strong>: instead of a copy of a value, the caller hands over the address of its variable (using <code class="ic">&</code>). Now the function can reach back into that exact memory location and change it.</p>
      <p>A function can mix both styles at once: in <code class="ic">int F1(int x, int* y)</code>, <code class="ic">x</code> is passed by value and <code class="ic">y</code> is passed by reference. You'd call it like <code class="ic">F1(a, &b)</code> - a plain value for the first argument, an address for the second.</p>`,
      code: "void ReallyChange(int *x) {\n    *x = 99;\n}\n\nint main(void) {\n    int a = 5;\n    ReallyChange(&a);\n    printf(\"%d\", a);\n    return 0;\n}",
      output: "99"
    },
    {
      id: "array-parameters",
      heading: "Arrays are always passed by reference",
      html: `<p>Arrays are a special case: whenever you pass an array to a function, you just write its name, and that name automatically "decays" into a pointer to its first element. So arrays are always passed by reference, even though you never typed <code class="ic">&</code> yourself. The matching parameter is written with empty brackets, like <code class="ic">int myArray[]</code> - which means exactly the same thing as <code class="ic">int *myArray</code>.</p>
      <p>A single <strong>element</strong> of an array, though, is just an ordinary value on its own. Passing <code class="ic">array[2]</code> to a function expecting a plain <code class="ic">int</code> is pass by value - the function can't reach back and change that slot unless you explicitly pass its address with <code class="ic">&array[2]</code> instead.</p>`,
      code: "void DoubleAll(int myArray[], int size) {\n    int i;\n    for (i = 0; i < size; i++) {\n        myArray[i] = myArray[i] * 2;\n    }\n}\n\nint main(void) {\n    int nums[3] = {1, 2, 3};\n    DoubleAll(nums, 3);\n    printf(\"%d %d %d\", nums[0], nums[1], nums[2]);\n    return 0;\n}",
      output: "2 4 6"
    },
    {
      id: "string-parameters",
      heading: "C-strings are arrays, so they're passed by reference too",
      html: `<p>A C-style string is nothing more than a <code class="ic">char</code> array, and arrays always decay to a pointer when you pass them to a function. So a string argument is effectively always passed by reference, with no extra syntax needed on your part.</p>
      <p>That means a function taking a <code class="ic">char*</code> parameter can reach directly into the caller's actual character array and rewrite its contents - the change sticks around after the function returns.</p>`,
      code: "void ReplaceSpaces(char *str) {\n    int i;\n    for (i = 0; str[i] != '\\0'; i++) {\n        if (str[i] == ' ') {\n            str[i] = '_';\n        }\n    }\n}\n\nint main(void) {\n    char phrase[20] = \"ECE 240 rocks\";\n    ReplaceSpaces(phrase);\n    printf(\"%s\", phrase);\n    return 0;\n}",
      output: "ECE_240_rocks"
    },
    {
      id: "scope-and-function-calls",
      heading: "Scope and how a function call actually works",
      html: `<p>A variable declared inside a function - including its formal parameters - only exists while that function is running, and only that function can see or use it. This is the variable's <strong>scope</strong>. Two completely different functions can each declare a variable called <code class="ic">x</code>, and they'll never interfere with each other; they're separate variables that just happen to share a name.</p>
      <p>Here's the big picture of how a call works: when you call a function, C evaluates your arguments, sets up fresh storage for that function's own parameters and local variables, and jumps into its body. When the function hits <code class="ic">return</code> (or reaches its closing brace, for a <code class="ic">void</code> function), that storage disappears and control jumps back to right where the call happened.</p>`,
      code: "int Square(int x) {\n    int result = x * x;\n    return result;\n}\n\nint main(void) {\n    int x = 5;\n    int answer = Square(3);\n    printf(\"%d %d\", x, answer);\n    return 0;\n}",
      output: "5 9"
    }
  ],
  quiz: [
    {
      stem: "An argument passed to a function *by value* can be modified by the function (the change is visible to the caller).",
      code: null,
      options: ["True","False"],
      correct: 1,
      rationale: "By value passes a COPY; changes to the parameter never affect the caller's original variable."
    },
    {
      stem: "The *address* of an argument is passed to the function when the argument is passed by value.",
      code: null,
      options: ["True","False"],
      correct: 1,
      rationale: "Pass by value copies the value itself, not an address - that's what pass by reference does."
    },
    {
      stem: "An argument passed to a function *by reference* can be modified by the function (the change is visible to the caller).",
      code: null,
      options: ["True","False"],
      correct: 0,
      rationale: "By reference hands the function the original variable's address, so writes through it ARE visible to the caller."
    },
    {
      stem: "How is an array passed to a function?",
      code: null,
      options: ["It is always passed by value.","It is always passed by reference.","It can be passed by value or by reference.","An array cannot be passed to a function."],
      correct: 1,
      rationale: "An array name decays to a pointer to its first element, so the function always receives its address."
    },
    {
      stem: "How is an *element* of an array passed to a function?",
      code: null,
      options: ["It is always passed by value.","It is always passed by reference.","It can be passed by value or by reference.","An element of an array cannot be passed to a function."],
      correct: 0,
      rationale: "A single element like `arr[2]` is just an ordinary value, passed by value unless you explicitly write `&arr[2]`."
    },
    {
      stem: "How is a C-style string passed to a function?",
      code: null,
      options: ["It is always passed by value.","It is always passed by reference.","It can be passed by value or by reference.","A C-style string cannot be passed to a function."],
      correct: 1,
      rationale: "A C-string is just a char array, and arrays always decay to a pointer - effectively always by reference."
    },
    {
      stem: "How is an argument passed to formal parameter `x` below?",
      code: "int F1(int x, int* y) {\n    ...\n}",
      options: ["By value.","By reference.","Either by value or by reference.","Neither by value nor by reference.","Cannot be determined."],
      correct: 0,
      rationale: "`x` is a plain `int`, so it's passed by value."
    },
    {
      stem: "How is an argument passed to formal parameter `y` below?",
      code: "int F1(int x, int* y) {\n    ...\n}",
      options: ["By value.","By reference.","Either by value or by reference.","Neither by value nor by reference.","Cannot be determined."],
      correct: 1,
      rationale: "`y` is an `int*` - the caller must pass an address, so it's by reference."
    },
    {
      stem: "Which function call is syntactically correct?",
      code: "int a, b, c;   // declarations in main\nint F2(int x, int y) {\n    ...\n}",
      options: ["c = F2(int a, int b);","c = F2(*a, *b);","c = F2(&a, &b);","c = F2(a, b);","F2(c, a, b);"],
      correct: 3,
      rationale: "F2's parameters are plain ints, so call it with the values themselves: `F2(a, b)`."
    },
    {
      stem: "Which function call is syntactically correct?",
      code: "int a, b, c;   // declarations in main\nint F3(int* x, int* y) {\n    ...\n}",
      options: ["c = F3(a, b);","c = F3(&a, &b);","c = F3(*a, *b);","c = F3(int a, int b);","F3(a, b, c);"],
      correct: 1,
      rationale: "F3 expects addresses (`int*`), so pass `&a` and `&b`."
    },
    {
      stem: "Assume `myArray` is an array formal parameter. Which function definition is syntactically correct?",
      code: null,
      options: ["int F4(int myArray, int size)","int F4(int myArray[], int size)","int F4(int myArray[size])","int F4(int* myArray[], int size)"],
      correct: 1,
      rationale: "An array parameter uses empty brackets: `int myArray[]` (equivalent to `int *myArray`)."
    },
    {
      stem: "Which function call is syntactically correct?",
      code: "int x, array[SIZE];   // declarations in main\nint F5(int myArray[], int size) {\n    ...\n}",
      options: ["x = F5(array, SIZE);","x = F5(array[], SIZE);","x = F5(array[SIZE]);","x = F5(array[0], SIZE);","x = F5(&array, SIZE);"],
      correct: 0,
      rationale: "Just pass the array's name - it decays automatically into a pointer to its first element."
    },
    {
      stem: "Which function call is syntactically correct?",
      code: "int z, array[SIZE];   // declarations in main\nint F6(int x, int y) {\n    ...\n}",
      options: ["z = F6(&array[2], &array[3]);","z = F6(*array[2], *array[3]);","z = F6(array[2], array[3]);","z = F6(array, array);","z = F6(&array, &array);"],
      correct: 2,
      rationale: "F6 takes two plain ints, so pass individual elements by value: `array[2]` and `array[3]`."
    },
    {
      stem: "Which function call is syntactically correct?",
      code: "int w, array[SIZE];   // declarations in main\nint F7(int* x, int* y) {\n    ...\n}",
      options: ["w = F7(&array[4], &array[5]);","w = F7(*array[4], *array[5]);","w = F7(array[4], array[5]);","w = F7(array, array);","w = F7(&array, &array);"],
      correct: 0,
      rationale: "F7 takes `int*` parameters, so pass the addresses of individual elements: `&array[4]`, `&array[5]`."
    }
  ]
},
{
  id: "u17",
  title: "Unit 17: Structures (1)",
  intro: "Structures let you bundle different types of related data into a single custom variable, and this unit covers defining, initializing, and accessing them.",
  lessons: [
    {
      id: "u17-what-is-a-struct",
      heading: "What Is a Structure?",
      html: `<p>A <strong>structure</strong> (a <code class="ic">struct</code>) is a custom data type that bundles several variables - even ones of different types - into a single named package. Think of a student record: a name, an ID number, and a GPA are all different types, but they all belong together as "one student."</p>
      <p>Instead of juggling separate loose variables, a struct lets you declare and pass around that whole group as one thing. You define the struct's "shape" once (its tag and member list), and then you can declare as many variables of that shape as you like.</p>`,
      code: "#include <stdio.h>\n\nstruct myStruct1 {\n    char x;\n    int y;\n    float z;\n};\n\nint main(void) {\n    struct myStruct1 s;\n    s.y = 42;\n    printf(\"%d\\n\", s.y);\n    return 0;\n}",
      output: "42"
    },
    {
      id: "u17-typedef-struct",
      heading: "Defining a Struct with typedef",
      html: `<p>C actually gives a struct type a slightly awkward name by default: after <code class="ic">struct myStruct3 { ... };</code>, the type is called <code class="ic">struct myStruct3</code> - you have to keep writing the word <code class="ic">struct</code> every time you declare a variable of it.</p>
      <p>This course's convention is to pair the definition with a <code class="ic">typedef</code>, which creates a shorter alias you can use on its own: <code class="ic">typedef struct myStruct3 { ... } myStruct3_t;</code> lets you just write <code class="ic">myStruct3_t</code> as the type name from then on. One easy mistake: a <code class="ic">typedef</code> that forgets to give that alias before the final semicolon doesn't actually create a usable name - it's a compile error.</p>`,
      code: "#include <stdio.h>\n\ntypedef struct myStruct3 {\n    char str[20];\n    int a;\n    double y;\n} myStruct3_t;\n\nint main(void) {\n    myStruct3_t s;\n    s.a = 7;\n    printf(\"%d\\n\", s.a);\n    return 0;\n}",
      output: "7"
    },
    {
      id: "u17-init-struct",
      heading: "Initializing a Structure Variable",
      html: `<p>You can give a structure variable starting values the moment you declare it, using curly braces - the same general idea as initializing an array.</p>
      <p>The one rule to remember: the values go <strong>in member order</strong>, matching however the members were listed in the struct's definition. You can't initialize members by name (like <code class="ic">{num = 13, val = 24.9}</code>) and you can't reorder them - whatever comes first in the struct definition gets the first value in the braces.</p>`,
      code: "#include <stdio.h>\n\ntypedef struct myStruct4 {\n    int num;\n    float val;\n} myStruct4_t;\n\nint main(void) {\n    myStruct4_t structVar = {13, 24.9};\n    printf(\"%d %.1f\\n\", structVar.num, structVar.val);\n    return 0;\n}",
      output: "13 24.9"
    },
    {
      id: "u17-dot-operator",
      heading: "Accessing Members with the Dot Operator",
      html: `<p>Once you have a structure variable, you reach inside it with the <strong>dot operator</strong>: <code class="ic">variable.member</code>. This works for both reading and writing - <code class="ic">structVar.x = 49;</code> assigns to member <code class="ic">x</code>, and <code class="ic">printf("%d", structVar.x);</code> reads it back out.</p>
      <p>One thing that trips people up: even if two struct types have the exact same member list, they're still treated as completely different, incompatible types. You can't assign a variable of one struct type into a variable of another struct type, even if every member lines up - C only allows assignment between variables of the <em>same</em> struct type.</p>`,
      code: "#include <stdio.h>\n\ntypedef struct myStruct5 {\n    int x;\n    int y;\n    int z;\n} myStruct5_t;\n\nint main(void) {\n    myStruct5_t structVar;\n    structVar.x = 49;\n    structVar.y = 7;\n    structVar.z = 3;\n    printf(\"%d %d %d\\n\", structVar.x, structVar.y, structVar.z);\n    return 0;\n}",
      output: "49 7 3"
    },
    {
      id: "u17-struct-arrays",
      heading: "Arrays of Structure Variables",
      html: `<p>Just like you can have an array of ints, you can have an array of structures - a whole list of, say, <code class="ic">point_t</code> values sitting back-to-back in memory. You declare it the same way as any array: <code class="ic">point_t pts[3];</code> gives you three separate <code class="ic">point_t</code> structures.</p>
      <p>To reach a member of one specific element, combine indexing and the dot operator: index first to pick the structure, then dot to pick its member - <code class="ic">pts[1].x</code> means "the <code class="ic">x</code> member of the structure at index 1."</p>`,
      code: "#include <stdio.h>\n\ntypedef struct point {\n    float x;\n    float y;\n} point_t;\n\nint main(void) {\n    point_t pts[3];\n    pts[0].x = 1.0;\n    pts[0].y = 2.0;\n    pts[1].x = 3.0;\n    pts[1].y = 4.0;\n    printf(\"%.1f %.1f\\n\", pts[1].x, pts[1].y);\n    return 0;\n}",
      output: "3.0 4.0"
    }
  ],
  quiz: [
    {
      stem: "Is the structure definition below syntactically correct?",
      code: "struct myStruct1 {\n    char x;\n    int y;\n    float z;\n};",
      options: [
        "Yes. It will compile correctly.",
        "No. It will cause a compilation error."
      ],
      correct: 0,
      rationale: "A standard, valid struct definition: a tag name plus member declarations, ending in a semicolon."
    },
    {
      stem: "Is the structure definition below syntactically correct?",
      code: "typedef struct myStruct2 {\n    int a;\n    float b;\n    double c;\n};",
      options: [
        "Yes. It will compile correctly.",
        "No. It will cause a compilation error."
      ],
      correct: 1,
      rationale: "A `typedef` needs a new type-name alias before the closing `;` (e.g. `} myStruct2_t;`) - it's missing here."
    },
    {
      stem: "Is the structure definition below syntactically correct?",
      code: "typedef struct myStruct3 {\n    char str[20];\n    int a;\n    double y;\n} myStruct3_t;",
      options: [
        "Yes. It will compile correctly.",
        "No. It will cause a compilation error."
      ],
      correct: 0,
      rationale: "This typedef correctly gives the struct a usable alias, `myStruct3_t`."
    },
    {
      stem: "Which structure variable declaration is correct?",
      code: "typedef struct myStruct4 {\n    int num;\n    float val;\n} myStruct4_t;",
      options: [
        "myStruct4 structVar;",
        "myStruct4_t structVar;",
        "struct myStruct4 structVar;",
        "struct myStruct4_t structVar;",
        "myStruct4 struct structVar;"
      ],
      correct: 1,
      rationale: "The typedef makes `myStruct4_t` a usable type name on its own - exactly the convention this course uses."
    },
    {
      stem: "Which structure variable declaration and initialization is correct?",
      code: "typedef struct myStruct4 {\n    int num;\n    float val;\n} myStruct4_t;",
      options: [
        "myStruct4_t structVar = {num = 13, val = 24.9};",
        "myStruct4_t structVar = {val = 24.9, num = 13};",
        "myStruct4_t structVar = {13, 24.9};",
        "myStruct4_t structVar = {24.9, 13};",
        "myStruct4_t structVar = (13, 24.9);"
      ],
      correct: 2,
      rationale: "Struct initializers use curly braces with values *in member order* (num, then val): `{13, 24.9}`."
    },
    {
      stem: "Which statement assigns a value to member variable `x`?",
      code: "typedef struct myStruct5 {\n    int x;\n    int y;\n    int z;\n} myStruct5_t;\nmyStruct5_t structVar;   // declaration in main",
      options: [
        "structVar[0] = 49;",
        "x = 49;",
        "structVar.x = 49;",
        "x.structVar = 49;",
        "structVar:x = 49;"
      ],
      correct: 2,
      rationale: "Struct members are accessed with the dot operator: `variable.member`."
    },
    {
      stem: "Is the assignment statement below syntactically correct?",
      code: "typedef struct myStruct6 {\n    int x;\n    int y;\n} myStruct6_t;\n\ntypedef struct myStruct7 {\n    float x;\n    float y;\n} myStruct7_t;\n\n// declarations and assignment in main\nmyStruct6_t structVar1 = {1, 2};\nmyStruct7_t structVar2;\nstructVar2 = structVar1;",
      options: [
        "Yes. It will compile correctly.",
        "No. It will cause a compilation error."
      ],
      correct: 1,
      rationale: "structVar1 and structVar2 are *different* struct types - C does not allow assignment between unrelated struct types."
    },
    {
      stem: "Is the assignment statement below syntactically correct?",
      code: "typedef struct myStruct6 {\n    int x;\n    int y;\n} myStruct6_t;\n\ntypedef struct myStruct8 {\n    int x;\n    int y;\n} myStruct8_t;\n\n// declarations and assignment in main\nmyStruct6_t structVar1 = {3, 4};\nmyStruct8_t structVar2;\nstructVar2 = structVar1;",
      options: [
        "Yes. It will compile correctly.",
        "No. It will cause a compilation error."
      ],
      correct: 1,
      rationale: "Even with identical member layouts, myStruct6_t and myStruct8_t are still distinct, incompatible types."
    }
  ]
},
{
  id: "u18",
  title: "Unit 18: Structures (2)",
  intro: "Once you can build structures, this unit covers moving them into and out of functions by value, by reference, and nesting them inside each other.",
  lessons: [
    {
      id: "u18-pass-by-value",
      heading: "Passing a Structure by Value",
      html: `<p>When a function's parameter is a plain structure type (not a pointer), like <code class="ic">void F1(point_t p)</code>, the whole structure gets <strong>copied</strong> into <code class="ic">p</code> at the moment the function is called - exactly like passing a plain <code class="ic">int</code> by value.</p>
      <p>That means any changes <code class="ic">F1</code> makes to <code class="ic">p</code>'s members only affect that local copy. The caller's original structure is completely untouched, no matter what the function does to <code class="ic">p</code> inside. To call a function like this, you just pass the structure variable itself - no <code class="ic">&amp;</code> needed.</p>`,
      code: "#include <stdio.h>\n\ntypedef struct point {\n    float x;\n    float y;\n} point_t;\n\nvoid F1(point_t p) {\n    p.x = 100.0;\n}\n\nint main(void) {\n    point_t q = {1.0, 2.0};\n    F1(q);\n    printf(\"%.1f\\n\", q.x);\n    return 0;\n}",
      output: "1.0"
    },
    {
      id: "u18-pass-by-reference",
      heading: "Passing a Structure by Reference",
      html: `<p>To let a function actually modify the caller's structure, make the parameter a <strong>pointer</strong> to the struct type, like <code class="ic">void F3(point_t *r)</code>. Now the caller must pass an address with <code class="ic">&amp;</code>, as in <code class="ic">F3(&amp;q);</code> - and <code class="ic">r</code> ends up pointing at the real <code class="ic">q</code>, not a copy.</p>
      <p>Inside the function, you reach a member through a struct pointer with the <strong>arrow operator</strong>: <code class="ic">r->x</code> is shorthand for <code class="ic">(*r).x</code> - "follow the pointer, then take the dot." Writing through it, like <code class="ic">r->x = 100.0;</code>, changes the caller's actual structure.</p>`,
      code: "#include <stdio.h>\n\ntypedef struct point {\n    float x;\n    float y;\n} point_t;\n\nvoid F3(point_t *r) {\n    r->x = 100.0;\n}\n\nint main(void) {\n    point_t q = {1.0, 2.0};\n    F3(&q);\n    printf(\"%.1f\\n\", q.x);\n    return 0;\n}",
      output: "100.0"
    },
    {
      id: "u18-return-struct",
      heading: "Returning a Structure from a Function",
      html: `<p>A function can return a whole structure by value, just like it can return an <code class="ic">int</code> or a <code class="ic">float</code> - you just write the struct type as the return type, such as <code class="ic">point_t Double(point_t p)</code>.</p>
      <p>The returned structure is copied out to wherever the caller stores it, as in <code class="ic">point_t q = Double(r);</code>. Since <code class="ic">p</code> inside the function was already just a by-value copy of <code class="ic">r</code>, modifying <code class="ic">p</code> and returning it never touches the original <code class="ic">r</code> back in the caller.</p>`,
      code: "#include <stdio.h>\n\ntypedef struct point {\n    float x;\n    float y;\n} point_t;\n\npoint_t Double(point_t p) {\n    p.x = p.x * 2;\n    p.y = p.y * 2;\n    return p;\n}\n\nint main(void) {\n    point_t r = {3.0, 4.0};\n    point_t q = Double(r);\n    printf(\"%.1f %.1f\\n\", q.x, q.y);\n    return 0;\n}",
      output: "6.0 8.0"
    },
    {
      id: "u18-struct-array-param",
      heading: "Arrays of Structures as Parameters",
      html: `<p>An array of structures is passed into a function exactly like any other array: the formal parameter uses empty brackets, <code class="ic">point_t pArr[]</code>, and the caller just passes the array's name - <code class="ic">F8(qArr, SIZE)</code> - which decays into a pointer to the first structure in the array, no <code class="ic">&amp;</code> required.</p>
      <p>If you only want to work with <em>one</em> structure out of the array, you pass that single element the same way you'd pass any single structure: by value with <code class="ic">qArr[2]</code> (a plain copy), or by reference with <code class="ic">&amp;qArr[2]</code> if the function's parameter is a pointer.</p>`,
      code: "#include <stdio.h>\n\ntypedef struct point {\n    float x;\n    float y;\n} point_t;\n\nfloat SumX(point_t pArr[], int size) {\n    float total = 0;\n    int i;\n    for (i = 0; i < size; i++)\n        total += pArr[i].x;\n    return total;\n}\n\nint main(void) {\n    point_t qArr[3] = {{1.0, 1.0}, {2.0, 2.0}, {3.0, 3.0}};\n    printf(\"%.1f\\n\", SumX(qArr, 3));\n    return 0;\n}",
      output: "6.0"
    },
    {
      id: "u18-nested-structs",
      heading: "Nested Structures",
      html: `<p>A structure's member doesn't have to be a simple type - it can be <em>another structure</em>. For example, a <code class="ic">rectangle_t</code> could store its top-left corner as a <code class="ic">point_t topLeft</code> member, alongside a plain <code class="ic">width</code> and <code class="ic">height</code>.</p>
      <p>Accessing a nested member just means chaining dots: <code class="ic">r.topLeft.x</code> first gets <code class="ic">r</code>'s <code class="ic">topLeft</code> member (a <code class="ic">point_t</code>), then gets that structure's <code class="ic">x</code> member. There's no special syntax to learn - it's the dot operator, applied twice.</p>`,
      code: "#include <stdio.h>\n\ntypedef struct point {\n    float x;\n    float y;\n} point_t;\n\ntypedef struct rectangle {\n    point_t topLeft;\n    float width;\n    float height;\n} rectangle_t;\n\nint main(void) {\n    rectangle_t r;\n    r.topLeft.x = 0.0;\n    r.topLeft.y = 10.0;\n    r.width = 5.0;\n    printf(\"%.1f\\n\", r.topLeft.y);\n    return 0;\n}",
      output: "10.0"
    }
  ],
  quiz: [
    {
      stem: "How is an argument passed to formal parameter `p` below?",
      code: "typedef struct point {\n    float x;\n    float y;\n} point_t;\n\nvoid F1(point_t p) {\n    ...\n    return;\n}",
      options: [
        "By value.",
        "By reference.",
        "Neither. This code will cause a compilation error.",
        "Cannot be determined."
      ],
      correct: 0,
      rationale: "`p` is a plain `point_t` (not a pointer), so the whole structure is copied - by value."
    },
    {
      stem: "How is an argument passed to formal parameter `q` below?",
      code: "typedef struct point {\n    float x;\n    float y;\n} point_t;\n\nvoid F2(point_t& q) {\n    ...\n    return;\n}",
      options: [
        "By value.",
        "By reference.",
        "Neither. This code will cause a compilation error.",
        "Cannot be determined."
      ],
      correct: 2,
      rationale: "`&` after a type (`point_t&`) is C++ reference syntax - invalid in C, so this fails to compile."
    },
    {
      stem: "How is an argument passed to formal parameter `r` below?",
      code: "typedef struct point {\n    float x;\n    float y;\n} point_t;\n\nvoid F3(point_t* r) {\n    ...\n    return;\n}",
      options: [
        "By value.",
        "By reference.",
        "Neither. This code will cause a compilation error.",
        "Cannot be determined."
      ],
      correct: 1,
      rationale: "`r` is a pointer to a `point_t`, so the caller passes an address - by reference."
    },
    {
      stem: "Which function call is syntactically correct?",
      code: "typedef struct point {\n    float x;\n    float y;\n} point_t;\n\nint F4(point_t p) {\n    ...\n    return(...);\n}\n\npoint_t q;\nint a;   // declarations in main",
      options: [
        "a = F4(point_t q);",
        "a = F4(*q);",
        "a = F4(&q);",
        "a = F4(q);",
        "F4(a, q);"
      ],
      correct: 3,
      rationale: "F4 takes a `point_t` by value, so just pass the structure variable itself: `F4(q)`."
    },
    {
      stem: "Which function call is syntactically correct?",
      code: "typedef struct point {\n    float x;\n    float y;\n} point_t;\n\nint F5(point_t* p) {\n    ...\n    return(...);\n}\n\npoint_t q;\nint b;   // declarations in main",
      options: [
        "b = F5(*q);",
        "b = F5(q);",
        "b = F5(&q);",
        "b = F5(point_t& q);",
        "F5(b, *q);"
      ],
      correct: 2,
      rationale: "F5 takes a `point_t*`, so pass the address of `q`: `F5(&q)`."
    },
    {
      stem: "Which function call is syntactically correct?",
      code: "typedef struct point {\n    float x;\n    float y;\n} point_t;\n\npoint_t F6(point_t p) {\n    ...\n    return (...);\n}\n\npoint_t q, r;   // declarations in main",
      options: [
        "q = F6(r);",
        "q = F6(&r);",
        "q = F6(*r);",
        "q = F6(point_t r);",
        "F6(q, r);"
      ],
      correct: 0,
      rationale: "F6 both takes and returns a `point_t` by value: `q = F6(r);` passes r by value and stores the result into q."
    },
    {
      stem: "Which of the following properly specifies `pointArr` as a formal parameter for an array of `point` structures?",
      code: "typedef struct point {\n    float x;\n    float y;\n} point_t;",
      options: [
        "int F7(point_t pointArr, int size)",
        "int F7(point_t pointArr[], int size)",
        "int F7(point_t pointArr[int size])",
        "int F7(point_t* pointArr[], int size)"
      ],
      correct: 1,
      rationale: "An array-of-structs parameter uses the same empty-bracket syntax as any array: `point_t pointArr[]`."
    },
    {
      stem: "Which function call is syntactically correct?",
      code: "typedef struct point {\n    float x;\n    float y;\n} point_t;\n\nint F8(point_t p[], int size) {\n    ...\n    return (...);\n}\n\npoint_t qArr[SIZE];\nint a;   // declarations in main",
      options: [
        "a = F8(qArr, SIZE);",
        "a = F8(&qArr, SIZE);",
        "a = F8(qArr[], SIZE);",
        "a = F8(qArr[0], SIZE);",
        "a = F8(qArr[SIZE]);"
      ],
      correct: 0,
      rationale: "Just like any array, pass the array's name - `qArr` decays to a pointer to its first element."
    }
  ]
},
{
  id: "u19",
  title: "Unit 19: Pointers (1)",
  intro: "A pointer is a variable that stores a memory address, and this unit covers declaring pointers, address-of and dereference operators, and linking pointers to arrays.",
  lessons: [
    {
      id: "u19-what-is-a-pointer",
      heading: "What Is a Pointer?",
      html: `<p>A <strong>pointer</strong> is a variable, but instead of holding an everyday value like 5 or 3.14, it holds a memory address - the location where some other variable lives. You declare one by putting a <code class="ic">*</code> between the type and the name: <code class="ic">int *b;</code> means "b is a pointer to an int."</p>
      <p>The <code class="ic">*</code> can sit right next to the type or right next to the name - <code class="ic">int* b;</code> and <code class="ic">int *b;</code> declare the exact same thing. Just watch out when declaring two variables on one line: in <code class="ic">int* a, b;</code> only <code class="ic">a</code> becomes a pointer - <code class="ic">b</code> ends up as an ordinary <code class="ic">int</code>, because the <code class="ic">*</code> only attaches to the first name in the list.</p>`,
      code: "#include <stdio.h>\n\nint main(void) {\n    int num = 42;\n    int *ptr;\n    ptr = &num;\n    printf(\"%d\\n\", *ptr);\n    return 0;\n}",
      output: "42"
    },
    {
      id: "u19-address-dereference",
      heading: "The & and * Operators",
      html: `<p>Two operators work as a pair with pointers. <code class="ic">&amp;</code> (address-of) takes a plain variable and gives you its address - that's how you get a value to put into a pointer in the first place: <code class="ic">b = &amp;a;</code> stores "the address of a" into b.</p>
      <p><code class="ic">*</code> (dereference) does the reverse: given a pointer, it reaches into memory at that address to get (or set) the value stored there. That's the part that makes pointers powerful - <code class="ic">*b = 99;</code> doesn't just change some copy, it writes directly into the same memory that <code class="ic">a</code> lives in, so <code class="ic">a</code> itself changes too.</p>`,
      code: "#include <stdio.h>\n\nint main(void) {\n    int a = 5;\n    int *b;\n    b = &a;\n    *b = 99;\n    printf(\"%d\\n\", a);\n    return 0;\n}",
      output: "99"
    },
    {
      id: "u19-null-pointer",
      heading: "The NULL Pointer",
      html: `<p>Sometimes you need a pointer that deliberately points to "nothing yet" - maybe you haven't decided what it should point to, or you want a clear way to signal "this isn't a valid address." That's exactly what the special value <code class="ic">NULL</code> is for.</p>
      <p>A pointer holding <code class="ic">NULL</code> isn't pointing at any real variable, so dereferencing it with <code class="ic">*</code> is a bug - there's nowhere valid to look. Good C code checks a pointer against <code class="ic">NULL</code> before using it, especially after anything that might fail to hand back a real address.</p>`,
      code: "#include <stdio.h>\n\nint main(void) {\n    int *ptr = NULL;\n    if (ptr == NULL) {\n        printf(\"ptr is not pointing at anything yet\\n\");\n    }\n    return 0;\n}",
      output: "ptr is not pointing at anything yet"
    },
    {
      id: "u19-pointers-arrays",
      heading: "Pointers and Arrays",
      html: `<p>Arrays and pointers are close cousins in C. When you use an array's name by itself, with no brackets, it <strong>decays</strong> into a pointer to its very first element. That's why you can assign an array directly into a plain pointer variable: <code class="ic">p = nums;</code> makes <code class="ic">p</code> point at <code class="ic">nums[0]</code>.</p>
      <p>This is also exactly how C-style strings work under the hood - a string is just a <code class="ic">char</code> array, so a <code class="ic">char*</code> pointing at its first character is really all a "string" ever is in C.</p>`,
      code: "#include <stdio.h>\n\nint main(void) {\n    int nums[3] = {10, 20, 30};\n    int *p;\n    p = nums;\n    printf(\"%d\\n\", *p);\n    return 0;\n}",
      output: "10"
    },
    {
      id: "u19-pointer-params",
      heading: "Passing Scalars and Array Elements by Reference",
      html: `<p>Normally, passing a variable to a function only hands over a copy (pass by value), so changes inside the function never reach the original. Passing the variable's <em>address</em> instead lets the function reach back and modify the original - this is pass by reference, and in C it's done entirely with pointers.</p>
      <p>You can pass an ordinary scalar variable by reference with <code class="ic">&amp;variable</code>, and you can do the exact same thing with a single array element: <code class="ic">&amp;arr[1]</code> is the address of just that one element, which a function can modify through its pointer parameter - without touching the rest of the array.</p>`,
      code: "#include <stdio.h>\n\nvoid DoubleIt(int *x) {\n    *x = *x * 2;\n}\n\nint main(void) {\n    int arr[3] = {5, 10, 15};\n    DoubleIt(&arr[1]);\n    printf(\"%d\\n\", arr[1]);\n    return 0;\n}",
      output: "20"
    }
  ],
  quiz: [
    {
      stem: "Which of the variables below is a pointer variable?",
      code: "int a;\nint* b;\nint& c;",
      options: [
        "a",
        "b",
        "c",
        "a and b",
        "a and c"
      ],
      correct: 1,
      rationale: "`b` is declared with `*` (pointer to int). `c` uses `&` after the type, which is C++ reference syntax, not a C pointer."
    },
    {
      stem: "Which of the variables below is a pointer variable?",
      code: "int* a;\nint *b;",
      options: [
        "a",
        "b",
        "Both",
        "Neither"
      ],
      correct: 2,
      rationale: "The `*` can sit next to the type or next to the name - `int* a` and `int *b` both declare plain pointers."
    },
    {
      stem: "Which of the variables below is a pointer variable?",
      code: "int* a, b;",
      options: [
        "a",
        "b",
        "Both",
        "Neither"
      ],
      correct: 0,
      rationale: "The `*` only binds to the *first* name in a multi-variable declaration: `a` is `int*`, but `b` is an ordinary `int`."
    },
    {
      stem: "Which statement assigns the address of variable `a` to pointer variable `b`?",
      code: "int a;\nint *b;",
      options: [
        "b = *a;",
        "b = &a;",
        "a = *b;",
        "a = &b;",
        "*b = &a;"
      ],
      correct: 1,
      rationale: "`&a` means \"the address of a\" - assign it to b with `b = &a;`."
    },
    {
      stem: "Which statement assigns the value pointed to by pointer `b` to variable `a`?",
      code: "int a;\nint *b;",
      options: [
        "b = *a;",
        "b = &a;",
        "a = *b;",
        "a = &b;",
        "&a = *b;"
      ],
      correct: 2,
      rationale: "`*b` dereferences `b` to get the value it points to: `a = *b;`."
    },
    {
      stem: "What is the value of `x` after the code below is executed?",
      code: "int x;    // Address of x is 1000\nint *y;   // Address of y is 1004\nx = 99;\ny = &x;",
      options: [
        "99",
        "1000",
        "1004",
        "Cannot be determined."
      ],
      correct: 0,
      rationale: "`x` was directly assigned 99."
    },
    {
      stem: "What is the value of `y` after the code below is executed?",
      code: "int x;    // Address of x is 1000\nint *y;   // Address of y is 1004\nx = 99;\ny = &x;",
      options: [
        "99",
        "1000",
        "1004",
        "Cannot be determined."
      ],
      correct: 1,
      rationale: "`y = &x;` stores the address of x (1000) into y."
    },
    {
      stem: "What is the value of `&x` in the code below?",
      code: "int x;    // Address of x is 1000\nint *y;   // Address of y is 1004\nx = 99;\ny = &x;",
      options: [
        "99",
        "1000",
        "1004",
        "Cannot be determined."
      ],
      correct: 1,
      rationale: "`&x` is simply x's own address, 1000 (which is also what got stored into y)."
    },
    {
      stem: "What is the value of `*x` in the code below?",
      code: "int x;    // Address of x is 1000\nint *y;   // Address of y is 1004\nx = 99;\ny = &x;",
      options: [
        "99",
        "1000",
        "1004",
        "Cannot be determined."
      ],
      correct: 3,
      rationale: "x is a plain int, not a pointer - dereferencing it with `*x` is invalid, so this can't be evaluated."
    },
    {
      stem: "What is the value of `&y` in the code below?",
      code: "int x;    // Address of x is 1000\nint *y;   // Address of y is 1004\nx = 99;\ny = &x;",
      options: [
        "99",
        "1000",
        "1004",
        "Cannot be determined."
      ],
      correct: 2,
      rationale: "`&y` is the address of the pointer variable y *itself* (1004), not what y points to."
    },
    {
      stem: "What is the value of `*y` in the code below?",
      code: "int x;    // Address of x is 1000\nint *y;   // Address of y is 1004\nx = 99;\ny = &x;",
      options: [
        "99",
        "1000",
        "1004",
        "Cannot be determined."
      ],
      correct: 0,
      rationale: "`*y` dereferences y, which points to x, so `*y` is x's value: 99."
    }
  ]
},
{
  id: "u20",
  title: "Unit 20: Pointers (2)",
  intro: "This unit goes deeper into pointers, covering passing whole arrays, strings, and structures by reference, pointer arithmetic, and returning pointers safely.",
  lessons: [
    {
      id: "u20-pass-by-reference-review",
      heading: "Passing Arrays, Strings, and Structures by Reference",
      html: `<p>Arrays and strings get passed by reference "for free" in C: since an array name decays into a pointer the instant you pass it, a function declared with <code class="ic">int *x</code> (or equivalently <code class="ic">int x[]</code>) is automatically working with the caller's real array, not a copy. The same is true for strings, since a C-style string is just a <code class="ic">char</code> array.</p>
      <p>Structures work differently: a plain struct parameter is still copied by value. To pass a structure by reference, you must explicitly make the parameter a pointer (<code class="ic">point_t *r</code>) and explicitly pass an address at the call site (<code class="ic">&amp;q</code>) - C never does this automatically for structs the way it does for arrays.</p>`,
      code: "#include <stdio.h>\n\nvoid Clear(int *x, int size) {\n    int i;\n    for (i = 0; i < size; i++)\n        x[i] = 0;\n}\n\nint main(void) {\n    int a[3] = {6, 7, 8};\n    Clear(a, 3);\n    printf(\"%d\\n\", a[1]);\n    return 0;\n}",
      output: "0"
    },
    {
      id: "u20-return-pointers",
      heading: "Returning Pointers (and Dangling Pointers)",
      html: `<p>Just like a function can return an <code class="ic">int</code> or a <code class="ic">float</code>, it can return a pointer. But there's a trap: if that pointer points at a <strong>local array</strong> declared inside the function, that array's memory belongs to the function's own stack frame - and the instant the function returns, that memory is gone.</p>
      <p>The pointer the caller receives is now <strong>dangling</strong> - it holds an address that's no longer valid. Using it is undefined behavior: it might look fine, print garbage, or crash, and nothing guarantees a particular result (many compilers, including gcc, even warn "function returns address of local variable"). The fix is to return something that outlives the call - a value copied out, a pointer the caller already owns, or, as the next unit covers, memory from the heap.</p>`,
      code: "#include <stdio.h>\n\nchar* getString(void) {\n    char tempStr[] = \"Hello World.\";\n    printf(\"getString: %s\\n\", tempStr);\n    return tempStr;\n}\n\nint main(void) {\n    char *myStr = NULL;\n    myStr = getString();\n    printf(\"main: %s\\n\", myStr);\n    return 0;\n}",
      output: "getString: Hello World.\nmain: undefined - tempStr no longer exists once getString() returns, so this line may print garbage, something that coincidentally looks like Hello World, or even crash. It is never guaranteed."
    },
    {
      id: "u20-string-functions",
      heading: "Pointers and String Functions",
      html: `<p>Every string function you've used - <code class="ic">strcpy</code>, <code class="ic">strcat</code>, <code class="ic">strcmp</code>, <code class="ic">strlen</code>, and friends - is really just operating on pointers to <code class="ic">char</code>, because that's all a C-style string is under the hood. <code class="ic">strcat(s, "240")</code> follows the pointer <code class="ic">s</code>, finds the <code class="ic">'\0'</code> at the end of what's already there, and copies the new characters in starting at that spot.</p>
      <p>Because <code class="ic">strcat</code> writes into the array through the pointer, it modifies the caller's own array directly - there's no separate "copy" to worry about, since arrays (and therefore strings) are always effectively passed by reference.</p>`,
      code: "#include <stdio.h>\n#include <string.h>\n\nint main(void) {\n    char s[20] = \"ECE\";\n    int n;\n    strcat(s, \"240\");\n    n = strlen(s);\n    printf(\"%s %d\\n\", s, n);\n    return 0;\n}",
      output: "ECE240 6"
    },
    {
      id: "u20-pointer-arithmetic",
      heading: "Pointer Arithmetic Scales by Type",
      html: `<p>When you add a number to a pointer, C doesn't just add raw bytes - it scales by the size of whatever type the pointer points to. On an <code class="ic">int*</code>, <code class="ic">p + 1</code> moves forward by one whole <code class="ic">int</code> (commonly 4 bytes); on a <code class="ic">double*</code>, the same <code class="ic">+ 1</code> moves forward by one whole <code class="ic">double</code> (commonly 8 bytes). For example, if a <code class="ic">double</code> array starts at address 0x3000, then <code class="ic">py += 3</code> lands at 0x3000 + 3x8 = 0x3018 - not 0x3003.</p>
      <p><code class="ic">p++</code> and <code class="ic">p += n</code> both follow this same rule: they move the pointer forward by <code class="ic">n</code> whole elements, never <code class="ic">n</code> raw bytes. This scaling is exactly what makes <code class="ic">p[i]</code> line up correctly with ordinary array indexing, no matter the element type.</p>`,
      code: "#include <stdio.h>\n\nint main(void) {\n    int x[4] = {10, 20, 30, 40};\n    int *p = x;\n    p++;\n    *p = *p + 5;\n    p += 2;\n    *p = 0;\n    printf(\"%d %d %d %d\\n\", x[0], x[1], x[2], x[3]);\n    return 0;\n}",
      output: "10 25 30 0"
    },
    {
      id: "u20-array-of-pointers",
      heading: "Arrays of Pointers",
      html: `<p>Just like you can have an array of ints or an array of structs, you can have an <strong>array of pointers</strong> - each slot in the array holds an address instead of an ordinary value. A common example is an array of <code class="ic">char*</code>, where each element points to its own separately-sized string, instead of forcing every string into the same fixed number of columns the way a 2-D <code class="ic">char</code> array would.</p>
      <p>Indexing still works exactly like you'd expect: <code class="ic">names[1]</code> gives you the second pointer stored in the array - which, in that slot, happens to point at the string "Sally".</p>`,
      code: "#include <stdio.h>\n\nint main(void) {\n    char *names[3] = {\"Bob\", \"Sally\", \"John\"};\n    printf(\"%s\\n\", names[1]);\n    return 0;\n}",
      output: "Sally"
    }
  ],
  quiz: [
    {
      stem: "What output is produced by the code segment below?",
      code: "void Clear(int *x, int size) {\n    int i;\n    for (i = 0; i < size; i++)\n        x[i] = 0;\n}\n\n// in main()\nint a[3] = {6, 7, 8};\nClear(a, 3);\nprintf(\"%d\", a[1]);",
      options: [
        "7",
        "0",
        "6",
        "The address of a[1]",
        "Compile error"
      ],
      correct: 1,
      rationale: "`Clear` receives `a` by reference and zeroes every element, so `a[1]` is 0 by the time it's printed."
    },
    {
      stem: "Which function prototype is equivalent to the one below?",
      code: "void AddToArray(int x[], int size, int val);",
      options: [
        "void AddToArray(int x, int size, int val);",
        "void AddToArray(int *x, int size, int val);",
        "void AddToArray(int &x, int size, int val);",
        "void AddToArray(int **x, int size, int val);"
      ],
      correct: 1,
      rationale: "An array parameter `int x[]` and a pointer parameter `int *x` are interchangeable in C."
    },
    {
      stem: "Which statement correctly calls `AddToArray` to add 10 to every element of array `a`?",
      code: "int a[5] = {1, 2, 3, 4, 5};\nvoid AddToArray(int *x, int size, int val);",
      options: [
        "AddToArray(a[], 5, 10);",
        "AddToArray(a[5], 5, 10);",
        "AddToArray(a, 5, 10);",
        "AddToArray(*a, 5, 10);",
        "AddToArray(&a[5], 5, 10);"
      ],
      correct: 2,
      rationale: "Pass the array's name itself; it decays automatically into the `int*` the function expects."
    },
    {
      stem: "Which statement, if placed at XXX, causes a compile error?",
      code: "void PrintArray(const int *x, int size) {\n    XXX\n}",
      options: [
        "printf(\"%d\", x[0]);",
        "int y = x[1] + 1;",
        "x[0] = 5;",
        "printf(\"%d\", size);",
        "None of the above."
      ],
      correct: 2,
      rationale: "`const int *x` promises the function won't modify what x points to - writing `x[0] = 5;` breaks that promise."
    },
    {
      stem: "What output is produced by the code segment below?",
      code: "void ModifyString(char *str) {\n    int i;\n    for (i = 0; i < strlen(str); i++)\n        str[i] = str[i] + 1;\n}\n\n// in main()\nchar c[4] = \"HAL\";\nModifyString(c);\nprintf(\"%s\", c);",
      options: [
        "HAL",
        "IBM",
        "GZK",
        "IBN",
        "Compile error: c must be passed as &c"
      ],
      correct: 1,
      rationale: "The string is passed by reference, and each character is shifted up by one: H→I, A→B, L→M."
    },
    {
      stem: "Inside `adjustPrice`, which expression accesses the `price` member via `part`?",
      code: "typedef struct {\n    int partNum;\n    double price;\n} part_t;\n\nvoid adjustPrice(part_t *part);",
      options: [
        "part.price",
        "part->price",
        "*part.price",
        "(*part).price",
        "Both (b) and (d)"
      ],
      correct: 4,
      rationale: "`part->price` is shorthand for `(*part).price` (dereference, then dot) - both mean exactly the same thing."
    },
    {
      stem: "Which statement best describes the *second* line of output printed by main()?",
      code: "char* getString(void) {\n    char tempStr[] = \"Hello World.\";\n    printf(\"getString: %s\\n\", tempStr);\n    return tempStr;\n}\n\nint main(void) {\n    char *myStr = NULL;\n    myStr = getString();\n    printf(\"main: %s\\n\", myStr);\n    return 0;\n}",
      options: [
        "It is always \"main: Hello World.\"",
        "Nothing; returning a pointer ends the program.",
        "It is undefined; tempStr no longer exists after getString returns.",
        "Compile error: a function cannot return a pointer."
      ],
      correct: 2,
      rationale: "tempStr is a local array - its memory is released the instant getString() returns, so myStr dangles (gcc even warns \"function returns address of local variable\")."
    },
    {
      stem: "What output is produced by the code segment below?",
      code: "char s[20] = \"ECE\";\nint n;\nstrcat(s, \"240\");\nn = strlen(s);\nprintf(\"%s %d\", s, n);",
      options: [
        "ECE 3",
        "ECE240 6",
        "ECE240 7",
        "(blank output)",
        "ECE240 20"
      ],
      correct: 1,
      rationale: "`strcat` appends \"240\" onto \"ECE\", giving \"ECE240\" (6 characters); `strlen` counts those 6."
    },
    {
      stem: "What is the value stored in `py` after the code below is executed?",
      code: "double y[4];   // y[0] is at address 0x3000\ndouble *py = y;\npy += 3;",
      options: [
        "0x3003",
        "0x300C",
        "0x3018",
        "0x3020",
        "0x3024"
      ],
      correct: 2,
      rationale: "Pointer arithmetic scales by the pointee's size: `py += 3` moves 3 whole `double`s (8 bytes each) → +0x18."
    },
    {
      stem: "What are the contents of array `x` after the code below is executed?",
      code: "int x[4] = {10, 20, 30, 40};\nint *p = x;\np++;\n*p = *p + 5;\np += 2;\n*p = 0;",
      options: [
        "{10, 25, 30, 0}",
        "{15, 20, 30, 0}",
        "{10, 25, 0, 40}",
        "{10, 20, 35, 0}",
        "{10, 5, 30, 0}"
      ],
      correct: 0,
      rationale: "p starts at x[0]; `p++` → x[1] (20→25); `p += 2` → x[3] (40→0). Result: {10, 25, 30, 0}."
    }
  ]
},
{
  id: "u21",
  title: "Unit 21: Dynamic Memory Allocation",
  intro: "Sometimes you don't know how much memory you'll need until runtime, so this unit covers requesting and releasing memory from the heap by hand.",
  lessons: [
    {
      id: "u21-stack-vs-heap",
      heading: "Stack vs. Heap",
      html: `<p>Every variable in a running C program lives somewhere in memory, and there are a few regions to know about: code (the compiled instructions), data/static (global and static variables), the stack, and the heap. For dynamic memory allocation, the two that matter most are the stack and the heap.</p>
      <ul><li><strong>Stack</strong>: local variables and formal parameters live here automatically. Each function call gets its own space, and that space disappears the instant the function returns.</li><li><strong>Heap</strong>: a separate, much larger pool of memory that isn't tied to any one function call. Nothing lives there unless your program explicitly asks for it - and once it's there, it stays there until your program explicitly gives it back.</li></ul>
      <p>That "explicitly asking and explicitly giving back" is exactly what <strong>dynamic memory allocation</strong> means: reserving heap space at runtime, on purpose, for exactly as long as you need it.</p>`
    },
    {
      id: "u21-malloc",
      heading: "Requesting Memory with malloc()",
      html: `<p><code class="ic">malloc()</code> is how you ask the heap for memory while your program is running. You tell it how many bytes you need, and it hands back the starting address of a block of memory that size, which you store in a pointer variable so you can use it.</p>
      <p>Here, <code class="ic">malloc(sizeof(int))</code> asks for exactly enough bytes to hold one <code class="ic">int</code>, and using <code class="ic">sizeof</code> makes sure that number is correct no matter what machine the code runs on. The result is dereferenced with <code class="ic">*p</code> just like any other pointer, because that's exactly what it is - a pointer to the memory you just reserved.</p>`,
      code: "#include <stdio.h>\n#include <stdlib.h>\n\nint main(void) {\n    int *p;\n    p = (int *) malloc(sizeof(int));\n    *p = 42;\n    printf(\"%d\\n\", *p);\n    free(p);\n    return 0;\n}",
      output: "42"
    },
    {
      id: "u21-free",
      heading: "Releasing Memory with free()",
      html: `<p>Memory you get from <code class="ic">malloc()</code> doesn't clean itself up - unlike a local variable, it doesn't disappear just because a function returns. You're responsible for giving it back when you're done, using <code class="ic">free()</code>.</p>
      <p><code class="ic">free()</code> only needs one thing: the pointer that <code class="ic">malloc()</code> originally handed you. It already keeps track of how big that block was internally, so you never tell it a size. Forgetting to call <code class="ic">free()</code> on memory you no longer need is called a <strong>memory leak</strong> - the memory stays reserved on the heap even though nothing in your program can reach it anymore.</p>`,
      code: "#include <stdio.h>\n#include <stdlib.h>\n\nint main(void) {\n    int *p = (int *) malloc(sizeof(int));\n    *p = 7;\n    printf(\"%d\\n\", *p);\n    free(p);\n    return 0;\n}",
      output: "7"
    },
    {
      id: "u21-dynamic-arrays",
      heading: "Dynamically Allocated Arrays and Strings",
      html: `<p>A regular array's size is locked in at compile time - <code class="ic">int arr[5];</code> is always exactly 5 ints, forever. With dynamic allocation, you can decide the size while the program is running: <code class="ic">malloc(n * sizeof(int))</code> reserves enough room for <code class="ic">n</code> ints, where <code class="ic">n</code> can be a variable instead of a fixed constant.</p>
      <p>Once allocated, a dynamic array is used exactly like a normal one, square brackets and all, because the memory it points to is just one contiguous block - same as any array. The same idea works for strings: allocate enough <code class="ic">char</code>s for the text you need, plus one extra byte for the terminating <code class="ic">'\0'</code>.</p>`,
      code: "#include <stdio.h>\n#include <stdlib.h>\n\nint main(void) {\n    int n = 5;\n    int *arr;\n    int i;\n    arr = (int *) malloc(n * sizeof(int));\n    for (i = 0; i < n; i++)\n        arr[i] = i * 10;\n    printf(\"%d\\n\", arr[3]);\n    free(arr);\n    return 0;\n}",
      output: "30"
    },
    {
      id: "u21-dynamic-structs",
      heading: "Dynamically Allocated Structures",
      html: `<p>Structures can be dynamically allocated the same way as anything else: <code class="ic">malloc(sizeof(point_t))</code> reserves enough heap memory to hold one whole <code class="ic">point_t</code>, and hands back its starting address.</p>
      <p>Since what you get back is a pointer to a structure, you reach its members with the arrow operator, <code class="ic">p->x</code>, just like with any other pointer-to-struct. And when you're done with it, <code class="ic">free(p)</code> releases the whole structure's memory back to the heap in one call.</p>`,
      code: "#include <stdio.h>\n#include <stdlib.h>\n\ntypedef struct point {\n    float x;\n    float y;\n} point_t;\n\nint main(void) {\n    point_t *p;\n    p = (point_t *) malloc(sizeof(point_t));\n    p->x = 1.5;\n    p->y = 2.5;\n    printf(\"%.1f %.1f\\n\", p->x, p->y);\n    free(p);\n    return 0;\n}",
      output: "1.5 2.5"
    }
  ],
  quiz: [
    {
      stem: "In which part of memory are local variables stored?",
      code: null,
      options: [
        "code",
        "data (or static)",
        "heap",
        "stack",
        "None of the above"
      ],
      correct: 3,
      rationale: "Local variables live on the call stack, in the current function's stack frame."
    },
    {
      stem: "In which part of memory are formal parameters stored?",
      code: null,
      options: [
        "code",
        "data (or static)",
        "heap",
        "stack",
        "None of the above"
      ],
      correct: 3,
      rationale: "Formal parameters are just special local variables, so they also live on the stack."
    },
    {
      stem: "In which part of memory are dynamically allocated variables stored?",
      code: null,
      options: [
        "code",
        "data (or static)",
        "heap",
        "stack",
        "None of the above"
      ],
      correct: 2,
      rationale: "Memory from malloc()/calloc() comes from the heap."
    },
    {
      stem: "What is passed to the `malloc()` function?",
      code: null,
      options: [
        "The name of the variable the memory is being allocated for.",
        "The starting address of the memory being allocated.",
        "The amount of memory to be allocated.",
        "All of the above.",
        "None of the above."
      ],
      correct: 2,
      rationale: "`malloc(size)` takes one argument: the number of bytes to allocate."
    },
    {
      stem: "What is returned by the `malloc()` function?",
      code: null,
      options: [
        "The number of bytes that were allocated.",
        "The name of the variable the memory was allocated for.",
        "The starting address of the block of memory that was allocated.",
        "All of the above.",
        "None of the above."
      ],
      correct: 2,
      rationale: "malloc() hands back a `void*` pointing to the first byte of the newly reserved block."
    },
    {
      stem: "What is passed to the `free()` function?",
      code: null,
      options: [
        "The starting address of the block of memory to free.",
        "The amount of memory to free.",
        "All of the above.",
        "None of the above."
      ],
      correct: 0,
      rationale: "free() only needs the pointer malloc() originally returned - it already tracks the block's size internally."
    }
  ]
},

{
  id: "u22",
  title: "Unit 22: Linked Lists",
  intro: "Linked lists chain together individually allocated nodes with pointers, so this unit walks through building, traversing, inserting into, and safely tearing one down.",
  lessons: [
    {
      id: "node-structure",
      heading: "What a Node Actually Is",
      html: `<p>Arrays keep every element packed together in one contiguous block of memory. A <strong>linked list</strong> takes the opposite approach: each piece of data lives in its own small chunk of memory called a <strong>node</strong>, and nodes are connected to each other by pointers instead of by sitting next to each other.</p>
      <p>In C, a node is written as a <strong>self-referential struct</strong> - a struct that contains a pointer to another struct of its own type. A typical node holds some data plus a <code class="ic">next</code> field that points to the following node in the chain.</p>
      <p>That <code class="ic">next</code> field doesn't store a copy of the next node - it stores that node's <strong>address</strong>. The last node in the list has nothing after it, so its <code class="ic">next</code> is set to <code class="ic">NULL</code>.</p>`,
      code: "typedef struct node_struct {\n    int data;\n    struct node_struct *next;\n} Node;\n\nNode n;\nn.data = 4;\nn.next = NULL;   // no next node yet\nprintf(\"%d\", n.data);",
      output: "4"
    },
    {
      id: "traversal",
      heading: "Traversal: Walking the Chain",
      html: `<p>Because a list's nodes are scattered in memory instead of packed together, you can't jump straight to "the third node" the way you can with <code class="ic">array[2]</code>. Instead, you <strong>traverse</strong> the list: start a temporary pointer at <code class="ic">head</code> (the first node), look at its data, then follow its <code class="ic">next</code> pointer to move to the following node - repeating until you reach <code class="ic">NULL</code>, which marks the end.</p>
      <p>This temporary pointer is usually called <code class="ic">cur</code> ("current"). Moving it with <code class="ic">cur = cur->next;</code> never touches <code class="ic">head</code>, so you can always get back to the start of the list later.</p>
      <p>For example, picture the list <code class="ic">head → 4 → 7 → 2 → NULL</code> already built. Walking it with a loop like this one visits every node from front to back:</p>`,
      code: "Node *cur = head;\nwhile (cur != NULL) {\n    printf(\"%d \", cur->data);\n    cur = cur->next;\n}",
      output: "4 7 2 "
    },
    {
      id: "insertion",
      heading: "Inserting at the Front and at the End",
      html: `<p>To add a node at the <strong>front</strong> of the list, point the new node at the current head first, and only then move <code class="ic">head</code> to the new node. Order matters here: if you reassign <code class="ic">head</code> first, you've lost your only way to reach the rest of the list, and the new node ends up pointing at itself.</p>
      <p>To add a node at the <strong>end</strong>, there's no shortcut - you have to traverse all the way to the last node (the one whose <code class="ic">next</code> is <code class="ic">NULL</code>) and attach the new node there. Watch out for the empty-list case, though: if <code class="ic">head</code> itself is <code class="ic">NULL</code>, there is no last node to find, and blindly checking <code class="ic">cur->next</code> will crash.</p>`,
      code: "Node* insert_front(Node *head, int value) {\n    Node *new_node = create_node(value);\n    new_node->next = head;\n    head = new_node;\n    return head;\n}\n\n// list is head -> 5 -> 8 -> NULL\nhead = insert_front(head, 3);\nhead = insert_end(head, 9);\nprint_list(head);",
      output: "3 -> 5 -> 8 -> 9 -> NULL"
    },
    {
      id: "deletion",
      heading: "Deleting a Node",
      html: `<p>Deleting a node means two things: <strong>rewiring</strong> the link that used to point at it so the list skips over it, and then <strong>freeing</strong> its memory so nothing leaks. To do the rewiring, you need a pointer to the node <em>before</em> the one you're removing - usually called <code class="ic">prev</code> - so you can change <code class="ic">prev->next</code> to point past the doomed node.</p>
      <p>The order matters again: grab the node you're deleting, rewire <code class="ic">prev->next</code> to skip over it, and only then call <code class="ic">free()</code> on it.</p>`,
      code: "// list is head -> 10 -> 20 -> 30 -> NULL\n// prev points to the node holding 10\nNode *cur = prev->next;\nprev->next = cur->next;\nfree(cur);",
      output: "10 -> 30 -> NULL"
    },
    {
      id: "freeing-a-list",
      heading: "Freeing an Entire List",
      html: `<p>When you're done with a whole list, every single node needs its own call to <code class="ic">free()</code> - freeing <code class="ic">head</code> alone only releases the first node and leaks the rest. The natural approach is to loop through the list, freeing each node as you go, just like traversal.</p>
      <p>There's a trap, though: once you call <code class="ic">free(cur)</code>, that memory is no longer yours, so reading <code class="ic">cur->next</code> afterward is <strong>undefined behavior</strong> (a use-after-free). The fix is to save the next pointer in a separate variable <em>before</em> freeing the current node.</p>`,
      code: "void free_list(Node *head) {\n    Node *cur = head;\n    while (cur != NULL) {\n        Node *temp = cur->next;   // save it before freeing cur\n        free(cur);\n        cur = temp;\n    }\n}",
      output: "Every node's memory is freed one at a time; head is left dangling afterward, so good style sets it to NULL."
    }
  ],
  quiz: [
    {
      stem: "What does `next` store?",
      code: "typedef struct node_struct {\n    int data;\n    struct node_struct *next;\n} Node;",
      options: [
        "A copy of the next node.",
        "The address of the next node.",
        "The value in the next node.",
        "The index of the next node.",
        "Always NULL."
      ],
      correct: 1,
      rationale: "`next` is a pointer field, so it stores the address of (a link to) the following node."
    },
    {
      stem: "The list is head → 4 → 7 → 2 → NULL. What is the output of the code below?",
      code: "Node *cur = head;\nwhile (cur != NULL) {\n    printf(\"%d \", cur->data);\n    cur = cur->next;\n}",
      options: [
        "4",
        "2 7 4",
        "4 7 2",
        "4 7",
        "The program crashes."
      ],
      correct: 2,
      rationale: "The loop walks the list from head to tail, printing each node's data in order: \"4 7 2\"."
    },
    {
      stem: "`new_node` points to a new node. Which code inserts `new_node` at the front of the list?",
      code: null,
      options: [
        "head = new_node;",
        "head = new_node; new_node->next = head;",
        "new_node->next = NULL;",
        "new_node->next = head; head = new_node;",
        "head->next = new_node;"
      ],
      correct: 3,
      rationale: "You must link the new node to the old head *before* reassigning head, or `new_node->next` ends up pointing to itself."
    },
    {
      stem: "The list is head → 5 → 8 → NULL. What is the output of the code below?",
      code: "head = insert_front(head, 3);\nhead = insert_end(head, 9);\nprint_list(head);",
      options: [
        "5 -> 8 -> 3 -> 9 -> NULL",
        "3 -> 9 -> 5 -> 8 -> NULL",
        "9 -> 5 -> 8 -> 3 -> NULL",
        "3 -> 5 -> 8 -> NULL",
        "3 -> 5 -> 8 -> 9 -> NULL"
      ],
      correct: 4,
      rationale: "insert_front(3) → 3,5,8; then insert_end(9) → 3,5,8,9."
    },
    {
      stem: "The list is head → 10 → 20 → 30 → NULL, and `prev` points to the node holding 10. What is the list after the code below?",
      code: "Node *cur = prev->next;\nprev->next = cur->next;\nfree(cur);",
      options: [
        "10 -> 30 -> NULL",
        "20 -> 30 -> NULL",
        "10 -> 20 -> NULL",
        "30 -> NULL",
        "10 -> NULL"
      ],
      correct: 0,
      rationale: "cur is the 20-node; prev->next is rewired to skip over it (to the 30-node), then the 20-node is freed."
    },
    {
      stem: "The function below should free every node of a list. What is wrong with it?",
      code: "void free_list(Node *head) {\n    Node *cur = head;\n    while (cur != NULL) {\n        free(cur);\n        cur = cur->next;\n    }\n}",
      options: [
        "Nothing; it is correct.",
        "It frees only the first node.",
        "It uses cur->next after cur was freed.",
        "It never ends.",
        "free() cannot free a structure."
      ],
      correct: 2,
      rationale: "Once `cur` is freed, reading `cur->next` is undefined behavior (use-after-free) - the next pointer should be saved first."
    },
    {
      stem: "What happens if the function below is called when `head` is NULL?",
      code: "Node* insert_end(Node *head, int value) {\n    Node *new_node = create_node(value);\n    Node *cur = head;\n    while (cur->next != NULL) {\n        cur = cur->next;\n    }\n    cur->next = new_node;\n    return head;\n}",
      options: [
        "It returns a list with one node.",
        "It returns NULL.",
        "It loops forever.",
        "It does not compile.",
        "It crashes: cur->next uses a NULL pointer."
      ],
      correct: 4,
      rationale: "cur is set to head (NULL), and the very next line dereferences `cur->next` on a NULL pointer - a crash."
    }
  ]
},
{
  id: "u23",
  title: "Unit 23: Low-level Bit Programming (1)",
  intro: "This unit moves from whole numbers to individual bits: hex notation, logical vs bitwise operators, and the shift operators that manipulate them.",
  lessons: [
    {
      id: "hex-and-binary",
      heading: "Hex, Binary, and Decimal: Three Views of the Same Bits",
      html: `<p>A byte is 8 bits, and C programmers almost never write them out as eight 1s and 0s - that's tedious and error-prone. Instead, we group the 8 bits into two 4-bit halves called <strong>nibbles</strong>, and write each nibble as a single hexadecimal (base-16) digit, 0 through F.</p>
      <p>To convert hex to binary, convert each hex digit to its 4-bit pattern separately and stick them together. For example, <code class="ic">0x6C</code> splits into <code class="ic">6</code> and <code class="ic">C</code>: <code class="ic">6 = 0110</code> and <code class="ic">C = 1100</code>, so <code class="ic">0x6C = 0110 1100</code> in binary.</p>
      <p>Hex also has a plain decimal value, found the usual positional way: <code class="ic">0xB4</code> is <code class="ic">11 × 16 + 4 = 180</code>.</p>`,
      code: "unsigned char x = 0x6C;   // 0110 1100\nunsigned char y = 0xB4;   // 11*16 + 4 = 180\nprintf(\"%d %d\", x, y);",
      output: "108 180"
    },
    {
      id: "logical-vs-bitwise",
      heading: "Logical Operators vs. Bitwise Operators",
      html: `<p>C has two families of operators that look similar but do very different jobs. <strong>Logical operators</strong> - <code class="ic">&&</code>, <code class="ic">||</code>, <code class="ic">!</code> - treat their entire operand as one true/false value (zero is false, anything nonzero is true) and always produce a single <code class="ic">0</code> or <code class="ic">1</code>.</p>
      <p><strong>Bitwise operators</strong> - <code class="ic">&</code>, <code class="ic">|</code>, <code class="ic">~</code>, and the shift operators - instead look at every individual bit of the operands and compute a brand-new multi-bit value, one bit position at a time. Mixing the two families up is a very common (and very buggy) mistake.</p>
      <p>For example, with <code class="ic">x = 0x0A</code> and <code class="ic">y = 0x05</code>, the two bytes share no overlapping 1-bits, so the bitwise AND is 0 - but both values are nonzero, so the logical AND is 1.</p>`,
      code: "unsigned char x = 0x0A, y = 0x05;\nprintf(\"%d %d\", x & y, x && y);",
      output: "0 1"
    },
    {
      id: "bitwise-and-or-not",
      heading: "Bitwise AND, OR, and NOT",
      html: `<p><code class="ic">&</code> (AND) compares two values bit by bit and keeps a 1 only where <em>both</em> inputs have a 1 - everywhere else the result is 0. That makes AND perfect for checking or isolating specific bits (often called <strong>masking</strong>).</p>
      <p><code class="ic">|</code> (OR) keeps a 1 wherever <em>either</em> input has a 1 - it's the tool for turning bits on.</p>
      <p><code class="ic">~</code> (NOT) flips every single bit of its one operand: every 1 becomes a 0 and every 0 becomes a 1, across however many bits the variable's type actually has (an 8-bit <code class="ic">unsigned char</code> only flips 8 bits).</p>`,
      code: "unsigned char a = 0xC5, b = 0x3C;\nunsigned char c = ~0x0F;\nprintf(\"0x%02X 0x%02X\", a & b, c);",
      output: "0x04 0xF0"
    },
    {
      id: "shift-operators",
      heading: "Shift Operators: << and >>",
      html: `<p>The shift operators slide every bit in a value left (<code class="ic"><<</code>) or right (<code class="ic">>></code>) by a given number of positions. Shifting left by 1 is the same as multiplying by 2; shifting right by 1 (on an unsigned type) is the same as dividing by 2 and throwing away the remainder.</p>
      <p>Zeros fill in on the empty side, and any bits pushed off the other end are simply gone. That means shifting can silently overflow: shifting <code class="ic">0x81</code> (<code class="ic">1000 0001</code>) left by 1 in an 8-bit <code class="ic">unsigned char</code> pushes the top bit out entirely, leaving <code class="ic">0x02</code> - not some 9-bit value.</p>`,
      code: "unsigned char x = 0x96;\nx = x >> 2;\nprintf(\"0x%02X\", x);",
      output: "0x25"
    },
    {
      id: "shift-plus-mask",
      heading: "Combining Shift and OR to Build a Byte",
      html: `<p>A single shift or mask alone only gets you so far - the real power shows up when you chain them together. A common pattern is to shift one piece of data into the upper bits of a byte, then <code class="ic">|</code> (OR) a second piece into the now-empty lower bits, assembling a whole byte out of two smaller halves.</p>
      <p>For example, start with <code class="ic">0x0F</code> (the low nibble holds <code class="ic">1111</code>, the high nibble is all zero). Shifting left by 4 moves that nibble into the top half: <code class="ic">0x0F << 4 = 0xF0</code>. The bottom half is now free, so OR-ing in <code class="ic">0x03</code> drops a new value there without disturbing the top: <code class="ic">0xF0 | 0x03 = 0xF3</code>.</p>`,
      code: "unsigned char x = 0x0F;\nx = (x << 4) | 0x03;\nprintf(\"0x%02X\", x);",
      output: "0xF3"
    }
  ],
  quiz: [
    {
      stem: "What is the hexadecimal value 0x6C in binary?",
      code: null,
      options: [
        "1100 0110",
        "0110 1010",
        "0110 1100",
        "0001 1100",
        "0110 0011"
      ],
      correct: 2,
      rationale: "6 = 0110, C = 1100, so 0x6C = 0110 1100."
    },
    {
      stem: "What is the output of the code segment below?",
      code: "unsigned char a = 0xC5, b = 0x3C;\nprintf(\"0x%02X\", a & b);",
      options: [
        "0xFD",
        "0x04",
        "0xF9",
        "0x01",
        "0x00"
      ],
      correct: 1,
      rationale: "0xC5 = 1100 0101, 0x3C = 0011 1100; AND gives 0000 0100 = 0x04."
    },
    {
      stem: "What is the output of the code segment below?",
      code: "unsigned char x = 0x0A, y = 0x05;\nprintf(\"%d %d\", x & y, x && y);",
      options: [
        "0 0",
        "1 1",
        "15 1",
        "0 1",
        "1 0"
      ],
      correct: 3,
      rationale: "x & y (bitwise) = 0000 ∩ 0000... = 0; x && y (logical) = true && true = 1. Output: \"0 1\"."
    },
    {
      stem: "What is the output of the code segment below?",
      code: "unsigned char x = 0x96;\nx = x >> 2;\nprintf(\"0x%02X\", x);",
      options: [
        "0x25",
        "0x58",
        "0x4B",
        "0x24",
        "0x2C"
      ],
      correct: 0,
      rationale: "0x96 = 1001 0110; shifting right 2 (zero-filled) gives 0010 0101 = 0x25."
    },
    {
      stem: "What is the output of the code segment below?",
      code: "unsigned char x = 0x0F;\nx = (x << 4) | 0x03;\nprintf(\"0x%02X\", x);",
      options: [
        "0x0F",
        "0x3F",
        "0xF0",
        "0x13",
        "0xF3"
      ],
      correct: 4,
      rationale: "0x0F << 4 = 0xF0; 0xF0 | 0x03 = 0xF3."
    },
    {
      stem: "What is the decimal value of 0xB4?",
      code: null,
      options: [
        "164",
        "180",
        "196",
        "244",
        "11"
      ],
      correct: 1,
      rationale: "0xB4 = 11×16 + 4 = 176 + 4 = 180."
    },
    {
      stem: "Which value has only bit 6 set (bits numbered 7 to 0 from the left)?",
      code: null,
      options: [
        "0x06",
        "0x60",
        "0x40",
        "0x20",
        "0x80"
      ],
      correct: 2,
      rationale: "Bit 6 set alone is binary 0100 0000 = 0x40."
    },
    {
      stem: "What is the output of the code segment below?",
      code: "unsigned char x = 0x0C;\nprintf(\"%d\", x & 0x04 == 0x04);",
      options: [
        "1",
        "4",
        "12",
        "It does not compile.",
        "0"
      ],
      correct: 4,
      rationale: "`==` binds *tighter* than `&`, so this is `x & (0x04 == 0x04)` = `x & 1` = `0x0C & 0x01` = 0 - a classic precedence trap."
    },
    {
      stem: "What is the output of the code segment below?",
      code: "unsigned char x = 0x81;\nx = x << 1;\nprintf(\"0x%02X\", x);",
      options: [
        "0x02",
        "0x102",
        "0x40",
        "0x81",
        "0x03"
      ],
      correct: 0,
      rationale: "0x81 = 1000 0001; shifting left 1 overflows the top bit out of the 8-bit `unsigned char`, leaving 0000 0010 = 0x02."
    },
    {
      stem: "What value is stored in `x`?",
      code: "unsigned char x = ~0x0F;",
      options: [
        "0x0F",
        "0x00",
        "0xFF",
        "0xF0",
        "0x10"
      ],
      correct: 3,
      rationale: "0x0F = 0000 1111; the bitwise complement (as an 8-bit value) is 1111 0000 = 0xF0."
    }
  ]
},
{
  id: "u24",
  title: "Unit 24: Low-level Bit Programming (2)",
  intro: "This unit builds on last unit's bitwise toolkit, adding bit-testing, bit-toggling with XOR, and the shift-and-mask tricks used to pack and unpack values.",
  lessons: [
    {
      id: "set-and-clear-bits",
      heading: "Review: Setting and Clearing Individual Bits",
      html: `<p>Two patterns from last unit come up constantly once you start working with real hardware and flags: turning a bit <strong>on</strong> and turning a bit <strong>off</strong>, without touching any of the other bits in the same byte.</p>
      <p>To turn bits on, OR the value with a mask that has a 1 in exactly the positions you want to set: <code class="ic">x |= mask;</code>. OR-ing with 0 leaves a bit alone, and OR-ing with 1 forces it to 1.</p>
      <p>To turn bits off, AND the value with the <em>inverted</em> mask: <code class="ic">x &= ~mask;</code>. AND-ing with 1 leaves a bit alone, and AND-ing with 0 forces it to 0 - so <code class="ic">~mask</code> has a 0 in exactly the spots you want cleared. For instance, clearing just bit 3 is simply <code class="ic">x &= ~0x08;</code>.</p>`,
      code: "unsigned char x = 0x0F;\nx |= 0x30;     // set bits 5 and 4\nx &= ~0x03;    // clear bits 1 and 0\nprintf(\"0x%02X\", x);",
      output: "0x3C"
    },
    {
      id: "testing-a-bit",
      heading: "Testing a Bit (or a Group of Bits)",
      html: `<p>To check whether a bit is set, AND the value with a mask that isolates it, then look at whether the result is zero or not. Since C treats any nonzero value as "true," <code class="ic">if (status & 0x40)</code> already works as a direct yes/no test for a single bit.</p>
      <p>Testing <em>several</em> bits at once is trickier: you need all of them to be 1, and a partial match is still nonzero. So instead of just checking for "nonzero," compare the AND result against the mask itself with <code class="ic">==</code>.</p>
      <p>A handy special case: the very lowest bit of a number tells you whether it's odd or even, so <code class="ic">x & 1</code> is a classic one-line odd/even test.</p>`,
      code: "unsigned char status = 0x52;\nif ((status & 0x12) == 0x12) printf(\"A\");\nif (status & 0x01) printf(\"B\");\nif (status & 0x40) printf(\"C\");",
      output: "AC"
    },
    {
      id: "extracting-a-field",
      heading: "Reading and Updating a Field with Shift + Mask",
      html: `<p>Hardware registers and packed data often cram several small fields into one byte - say, a 2-bit MODE field, a 3-bit RATE field, and a 3-bit CHANNEL field all inside a single byte. To pull one field out on its own: shift the byte right until that field's lowest bit lands at bit 0, then AND with a mask the width of the field to drop everything above it.</p>
      <p>To write a <em>new</em> value into a field without disturbing the others, go the other direction: clear out the field's old bits first (AND with the inverted field mask), then OR in the new value, already shifted into the right spot. For instance, <code class="ic">reg = (reg & ~0x07) | 0x02;</code> clears the old CHANNEL bits and drops in a new channel, turning <code class="ic">0x47</code> into <code class="ic">0x42</code>.</p>
      <p>The same move scales up past a single byte, too - pulling one byte out of a larger 24-bit packed color value is the exact same shift-then-mask trick, just with bigger numbers.</p>`,
      code: "unsigned char reg = 0xB5;                // MODE(7-6) RATE(5-3) CHANNEL(2-0)\nunsigned char rate = (reg >> 3) & 0x07;\nprintf(\"%d\", rate);",
      output: "6"
    },
    {
      id: "toggling-a-bit",
      heading: "Toggling a Bit with XOR",
      html: `<p><code class="ic">^</code> (XOR, "exclusive or") sets a result bit to 1 exactly when its two input bits are <em>different</em>, and 0 when they're the same. That gives XOR a neat property: XOR-ing a value with a mask flips exactly the bits that are 1 in that mask, leaving everything else untouched - and XOR-ing with that same mask a second time flips those bits right back to where they started.</p>
      <p>That makes XOR the natural tool for <strong>toggling</strong>: blinking an LED, flipping a flag, or switching a bit on and off repeatedly without ever needing to know its current value first.</p>`,
      code: "uint8_t x = 0x0F;\nx |= (1 << 5);     // set bit 5\nx &= ~(1 << 1);    // clear bit 1\nx ^= 0x01;         // toggle bit 0\nprintf(\"0x%02X\", x);",
      output: "0x2C"
    },
    {
      id: "combining-bytes",
      heading: "Review: Assembling Multi-byte Values",
      html: `<p>The shift-and-OR combo from before scales up nicely from nibbles to whole bytes: to build a 16-bit value out of a "high" byte and a "low" byte, shift the high byte left by a full 8 bits (moving it completely out of the way), then OR in the low byte to fill the now-empty bottom half.</p>
      <p>As a related trick: you can inspect a byte one bit at a time by repeatedly testing bit 0 with <code class="ic">& 1</code> and then shifting the whole value right - loop that until the value hits zero and you've visited every bit, which is exactly how you'd count how many bits are set to 1.</p>`,
      code: "uint8_t high = 0x12, low = 0x34;\nuint16_t value = (high << 8) | low;\nprintf(\"0x%04X\", value);",
      output: "0x1234"
    }
  ],
  quiz: [
    {
      stem: "What is the final value of `x`?",
      code: "unsigned char x = 0x0F;\nx |= 0x30;\nx &= ~0x03;",
      options: [
        "0x3F",
        "0x0C",
        "0x30",
        "0x3C",
        "0x33"
      ],
      correct: 3,
      rationale: "0x0F | 0x30 = 0x3F; then 0x3F & ~0x03 (=0xFC) = 0x3C."
    },
    {
      stem: "What is the output of the code segment below?",
      code: "unsigned char status = 0x52;\nif ((status & 0x12) == 0x12) printf(\"A\");\nif (status & 0x01) printf(\"B\");\nif (status & 0x40) printf(\"C\");",
      options: [
        "A",
        "AB",
        "AC",
        "ABC",
        "C"
      ],
      correct: 2,
      rationale: "0x52 & 0x12 = 0x12 → prints A; 0x52 & 0x01 = 0 → no B; 0x52 & 0x40 = 0x40 (truthy) → prints C. Output: \"AC\"."
    },
    {
      stem: "A register uses the layout MODE (bits 7–6), RATE (bits 5–3), CHANNEL (bits 2–0). What is the value of `rate` below?",
      code: "unsigned char reg = 0xB5;\nunsigned char rate = (reg >> 3) & 0x07;",
      options: [
        "6",
        "5",
        "22",
        "3",
        "0"
      ],
      correct: 0,
      rationale: "0xB5 >> 3 = 0x16 (22); 0x16 & 0x07 = 6."
    },
    {
      stem: "What is the value of `green`?",
      code: "uint32_t color = 0x12AB34;\nuint8_t green = (color >> 8) & 0xFF;",
      options: [
        "0x12",
        "0x34",
        "0xAB",
        "0x12AB",
        "0xAB34"
      ],
      correct: 2,
      rationale: "color >> 8 drops the last 2 hex digits, giving 0x12AB; & 0xFF keeps only the lowest byte: 0xAB."
    },
    {
      stem: "What is the final value of `x`?",
      code: "uint8_t x = 0x0F;\nx |= (1 << 5);\nx &= ~(1 << 1);\nx ^= 0x01;",
      options: [
        "0x2D",
        "0x2F",
        "0x2E",
        "0x0C",
        "0x2C"
      ],
      correct: 4,
      rationale: "0x0F|0x20=0x2F; 0x2F & ~0x02(=0xFD) = 0x2D; 0x2D ^ 0x01 = 0x2C."
    },
    {
      stem: "Which statement clears bit 3 of `x` without changing any other bit?",
      code: null,
      options: [
        "x &= 0x08;",
        "x |= ~0x08;",
        "x &= ~0x08;",
        "x ^= 0x08;",
        "x = 0x08;"
      ],
      correct: 2,
      rationale: "Clearing a bit = AND with the inverted mask: `x &= ~0x08;`."
    },
    {
      stem: "A register uses the layout MODE (bits 7–6), RATE (bits 5–3), CHANNEL (bits 2–0). What is the value of `reg` below?",
      code: "unsigned char reg = 0x47;\nreg = (reg & ~0x07) | 0x02;",
      options: [
        "0x42",
        "0x47",
        "0x45",
        "0x02",
        "0x40"
      ],
      correct: 0,
      rationale: "reg & ~0x07 clears the CHANNEL bits: 0x47 → 0x40; OR-ing in 0x02 sets the new channel: 0x42."
    },
    {
      stem: "What is the output of the code segment below?",
      code: "uint8_t high = 0x12, low = 0x34;\nuint16_t value = (high << 8) | low;\nprintf(\"0x%04X\", value);",
      options: [
        "0x3412",
        "0x0046",
        "0x1200",
        "0x0034",
        "0x1234"
      ],
      correct: 4,
      rationale: "(0x12 << 8) = 0x1200; 0x1200 | 0x34 = 0x1234 - a classic high-byte/low-byte combine."
    },
    {
      stem: "Which expression is 1 when integer `x` is odd and 0 when it is even?",
      code: null,
      options: [
        "x | 1",
        "x & 1",
        "x ^ 1",
        "x >> 1",
        "x & 2"
      ],
      correct: 1,
      rationale: "The lowest bit of a binary number is 1 exactly when the number is odd: `x & 1`."
    },
    {
      stem: "What is the output of the code segment below?",
      code: "unsigned char x = 0xB4;\nint count = 0;\nwhile (x != 0) {\n    count += x & 1;\n    x >>= 1;\n}\nprintf(\"%d\", count);",
      options: [
        "8",
        "3",
        "180",
        "4",
        "5"
      ],
      correct: 3,
      rationale: "This loop counts set bits (a \"population count\"). 0xB4 = 1011 0100 has four 1-bits."
    }
  ]
},
{
  id: "u25",
  title: "Unit 25: Programming for Embedded Systems",
  intro: "This unit moves from pure bit math into real hardware: structuring an embedded main(), reading and writing GPIO registers, and handling noisy real-world buttons.",
  lessons: [
    {
      id: "embedded-main",
      heading: "The Shape of main() on a Microcontroller",
      html: `<p>A normal desktop program's <code class="ic">main()</code> eventually finishes and hands control back to the operating system. An embedded program usually has no operating system underneath it at all - the microcontroller just starts executing your code the moment it powers on, and there's nothing to "return" to.</p>
      <p>So embedded <code class="ic">main()</code> functions are written to run <strong>forever</strong>: do a one-time setup, then drop into a <code class="ic">while (1)</code> loop that keeps checking inputs and updating outputs for as long as the device has power.</p>`,
      code: "int main(void) {\n    setup();            // configure pins once\n    while (1) {\n        // check inputs, update outputs, forever\n    }\n    return 0;            // never actually reached\n}",
      output: "The program never terminates on its own - it keeps looping as long as the board is powered."
    },
    {
      id: "gpio-registers",
      heading: "GPIO Registers: DIR and OUT",
      html: `<p>Each physical pin on a microcontroller is controlled through special variables called <strong>GPIO registers</strong> (General-Purpose Input/Output) - and each bit of a register corresponds to exactly one pin. Pin P1.6, for example, is controlled by bit 6 of port 1's registers.</p>
      <p>The <code class="ic">DIR</code> register chooses whether a pin is an input or an output: setting its bit makes that pin an output. The <code class="ic">OUT</code> register then sets the actual voltage (0 or 1) on any pin currently configured as an output. As always with bit-level work, you set and clear individual bits with <code class="ic">|=</code> and <code class="ic">&= ~</code> so the rest of the port is left alone.</p>
      <p>Because these registers are just ordinary bytes once declared, you can cycle a whole pattern through one, too. A classic trick starts with <code class="ic">pattern = 0x80</code> and does <code class="ic">pattern <<= 1;</code> every loop; once that shifts the single set bit all the way out of the byte (leaving <code class="ic">pattern</code> equal to <code class="ic">0x00</code>), the code resets it back to <code class="ic">0x01</code> so the pattern keeps cycling - handy for a "walking" LED display.</p>`,
      code: "P1DIR |= BIT6;   // make P1.6 an output\nP1OUT |= BIT6;   // drive P1.6 high (turn the LED on)",
      output: "P1.6 is now configured as an output pin and driven high."
    },
    {
      id: "polling-buttons",
      heading: "Polling an Input with a Pull-up Resistor",
      html: `<p><strong>Polling</strong> means repeatedly checking an input pin's current value inside the main loop, rather than waiting to be interrupted. Buttons are commonly wired with a <strong>pull-up resistor</strong>, which holds the pin HIGH (reading 1) when the button is untouched, and pulls it LOW (reading 0) only when the button is physically pressed and shorts the pin to ground.</p>
      <p>That wiring flips the intuition: "pressed" means the input register reads 0, and "released" means it reads 1. For a single button on P1.1, that test is <code class="ic">(P1IN & BIT1) == 0</code>. For several pull-up buttons packed into one port, you can invert the whole byte first (so pressed buttons become 1s) and then mask down to just the pins you care about.</p>`,
      code: "uint8_t P2IN = 0xF5;             // current reading of port 2's pins\nuint8_t pressed = ~P2IN & 0x0F;  // which of P2.0-P2.3 are pressed?\nprintf(\"0x%02X\", pressed);",
      output: "0x0A"
    },
    {
      id: "debouncing",
      heading: "Debouncing a Switch",
      html: `<p>A mechanical switch doesn't produce one clean transition when you press it - the metal contacts physically bounce for a few milliseconds, making the pin's reading flicker rapidly between 0 and 1 several times before settling down. If your polling loop reacts to every flicker, a single real press can look like several presses in a row.</p>
      <p><strong>Debouncing</strong> means waiting out that noisy period before trusting the reading - commonly, a short delay (around 20 ms) right after a press is first detected, followed by a second check to confirm the button is genuinely still pressed.</p>`,
      code: "if ((P1IN & BIT1) == 0) {       // button appears pressed\n    delay_ms(20);                 // wait out the bounce\n    if ((P1IN & BIT1) == 0) {   // still pressed? it's a real press\n        toggle_LED();\n    }\n}",
      output: "The LED toggles exactly once per real press, even though the raw pin reading bounced several times in between."
    },
    {
      id: "volatile-registers",
      heading: "Why Hardware Registers Are volatile",
      html: `<p>Normally, a compiler is free to optimize a variable by keeping its value cached (say, in a CPU register) instead of re-reading it from memory on every single access, on the assumption that nothing else could have changed it in between. For most variables, that assumption is safe.</p>
      <p>For a hardware register like <code class="ic">P1IN</code>, it's not - the actual value can change at any instant because of something entirely outside your program's control, like a person pressing a button. Declaring it <code class="ic">volatile</code> tells the compiler "don't cache this - go back to real memory every time," so your code always sees the pin's true, current state.</p>`,
      code: "volatile uint8_t P1IN;   // hardware declares its registers volatile\n\nwhile ((P1IN & BIT1) != 0) {\n    // every pass re-reads the real pin - nothing here is cached\n}",
      output: "The loop re-checks the actual P1IN register on every pass, so it correctly exits the moment the button is pressed."
    }
  ],
  quiz: [
    {
      stem: "Which statement is true about `main()` in a typical embedded program?",
      code: null,
      options: [
        "It returns 0 when the work is done.",
        "It runs forever in a while (1) loop.",
        "It waits for the user to type commands.",
        "The operating system calls it once per second.",
        "It must print its results with printf."
      ],
      correct: 1,
      rationale: "With no OS to return control to, embedded main() typically never exits - it loops forever."
    },
    {
      stem: "An LED is connected to P1.6 (bit 6 of `P1OUT`). Which statement turns the LED on without changing any other bit?",
      code: null,
      options: [
        "P1OUT = BIT6;",
        "P1OUT &= BIT6;",
        "P1OUT ^= BIT6;",
        "P1OUT |= BIT6;",
        "P1OUT &= ~BIT6;"
      ],
      correct: 3,
      rationale: "Setting a single bit without disturbing the others is OR-with-mask: `P1OUT |= BIT6;`."
    },
    {
      stem: "What is the value of `pattern` after the code below is executed?",
      code: "uint8_t pattern = 0x80;\npattern <<= 1;\nif (pattern == 0) {\n    pattern = 0x01;\n}",
      options: [
        "0x100",
        "0x00",
        "0x01",
        "0x80",
        "0x40"
      ],
      correct: 2,
      rationale: "0x80 << 1 overflows the 8-bit value to 0x00; the `if` then resets pattern to 0x01 (useful for cycling an LED)."
    },
    {
      stem: "A button on P1.1 uses a pull-up resistor. Which condition is true while the button is pressed?",
      code: null,
      options: [
        "(P1IN & BIT1) == 0",
        "(P1IN & BIT1) != 0",
        "(P1OUT & BIT1) == 0",
        "(P1DIR & BIT1) != 0",
        "P1IN == BIT1"
      ],
      correct: 0,
      rationale: "A pull-up reads HIGH when unpressed and LOW (0) when pressed, so \"pressed\" is `(P1IN & BIT1) == 0`."
    },
    {
      stem: "Four switches with pull-ups are on P2.0–P2.3, and `P2IN` reads 0xF5. What is the value of `pressed`?",
      code: "uint8_t pressed = ~P2IN & 0x0F;",
      options: [
        "0x05",
        "0x0A",
        "0xF5",
        "0x0F",
        "0xFA"
      ],
      correct: 1,
      rationale: "~0xF5 = 0x0A; masking with 0x0F keeps the low nibble, which is already 0x0A."
    },
    {
      stem: "Which statement makes pin P1.6 an output?",
      code: null,
      options: [
        "P1OUT |= BIT6;",
        "P1IN |= BIT6;",
        "P1DIR &= ~BIT6;",
        "P1IN &= ~BIT6;",
        "P1DIR |= BIT6;"
      ],
      correct: 4,
      rationale: "The direction register DIR controls input/output; setting its bit makes that pin an output: `P1DIR |= BIT6;`."
    },
    {
      stem: "A button on P1.2 is wired with a pull-up resistor, and bit 2 of `P1IN` reads 1. What does this mean?",
      code: null,
      options: [
        "The button is pressed.",
        "The pin is floating.",
        "The button is released.",
        "The pin is an output.",
        "The pull-up resistor is missing."
      ],
      correct: 2,
      rationale: "With a pull-up, HIGH (1) means the button is NOT pressed - i.e. released."
    },
    {
      stem: "Why is a hardware register accessed through a `volatile` pointer?",
      code: null,
      options: [
        "The hardware can change it, so every access must go to memory.",
        "It makes the program run faster.",
        "It prevents the program from changing the register.",
        "It stores the variable in a CPU register.",
        "It is required for every pointer in C."
      ],
      correct: 0,
      rationale: "`volatile` tells the compiler the value can change outside the program's control, so it must re-read memory every time instead of caching it."
    },
    {
      stem: "In the toggle example, why is a 20 ms delay added after a press is detected?",
      code: null,
      options: [
        "To make the LED brighter.",
        "To save power.",
        "To give the LED time to turn on.",
        "To ignore switch bounce.",
        "To slow down the CPU clock."
      ],
      correct: 3,
      rationale: "Mechanical switches \"bounce\" (register multiple rapid presses) - a short delay debounces the signal."
    },
    {
      stem: "Which pins of port 1 are outputs after the statement below?",
      code: "P1DIR = 0x0F;",
      options: [
        "P1.4 to P1.7",
        "P1.0 to P1.3",
        "All 8 pins",
        "Only P1.0 and P1.3",
        "None"
      ],
      correct: 1,
      rationale: "0x0F = 0000 1111 - the low 4 bits (P1.0-P1.3) are set to 1 (output); the high 4 bits remain inputs."
    }
  ]
},
{
  id: "u26",
  title: "Unit 26: Debugging C Programs",
  intro: "This final unit is about debugging: telling compile-time, run-time, and logic errors apart, then using breakpoints, stepping, and crash reports to track bugs down.",
  lessons: [
    {
      id: "classifying-errors",
      heading: "Three Kinds of Bugs",
      html: `<p>Not all bugs look the same, and it helps to know which kind you're dealing with. A <strong>compile-time error</strong> (including plain syntax errors) is caught by the compiler before your program ever runs - you never even get an executable. A <strong>run-time error</strong> happens while the program is executing and can crash it outright, like a segmentation fault from touching memory you shouldn't.</p>
      <p>The sneakiest kind is a <strong>logic error</strong>: the program compiles cleanly, runs to completion without crashing, and still produces the wrong answer - because the code doesn't actually do what you meant it to, even though it's perfectly valid C.</p>
      <p>The example below looks like it should compute 3.50 - but <code class="ic">sum</code> and <code class="ic">n</code> are both <code class="ic">int</code>, so <code class="ic">sum / n</code> performs <strong>integer division</strong> (7 / 2 = 3, truncated) before that 3 is ever converted to <code class="ic">double</code>. No error, no crash - just a silently wrong answer.</p>`,
      code: "int sum = 7, n = 2;\ndouble avg = sum / n;\nprintf(\"%.2f\", avg);",
      output: "3.00"
    },
    {
      id: "using-a-debugger",
      heading: "Breakpoints and Stepping",
      html: `<p>A <strong>breakpoint</strong> is a marker you place on a specific line telling the debugger "pause execution right here." Once the program is paused, you get to choose how closely you follow it: <strong>Step Over</strong> runs an entire function call in one go and stops at the next line after it; <strong>Step Into</strong> instead dives inside that function so you can watch it execute line by line; <strong>Step Out</strong> finishes the rest of the current function and pops back up to whoever called it.</p>
      <p>So if you're paused right before a call to a function you suspect is buggy, Step Into is what lets you watch that function's own lines run one at a time.</p>`,
      code: "printf(\"Average = %.2f\\n\", average(scores, N));\n// debugger is paused on this line - choose Step Into\n// to enter average() and watch it run line by line",
      output: "Execution moves to the first line inside average(), instead of running the whole function in one jump."
    },
    {
      id: "reading-a-crash-report",
      heading: "Reading a Crash Report",
      html: `<p>When a program crashes with a <strong>segmentation fault</strong>, it's almost always because the code tried to read or write memory it has no business touching - very commonly, dereferencing a <code class="ic">NULL</code> or otherwise invalid pointer. Running the program inside a debugger like gdb catches the crash and tells you exactly which line it happened on.</p>
      <p>From there, you can inspect whatever variables are in scope at that exact moment. If a pointer you're about to dereference turns out to be <code class="ic">0x0</code>, you've found your <code class="ic">NULL</code>-pointer culprit.</p>`,
      code: "(gdb) run\nProgram received signal SIGSEGV, Segmentation fault.\nsum_list (head=0x55555555a2c0) at list.c:12\n12          total += cur->next->data;\n(gdb) print cur->next\n$1 = (Node *) 0x0",
      output: "cur->next is 0x0 (NULL) - cur was already the last node in the list, so cur->next->data reads straight through a NULL pointer."
    },
    {
      id: "backtraces",
      heading: "Backtraces: How Did We Get Here?",
      html: `<p>Knowing where a program crashed is only half the story - you often need to know how execution got there in the first place. The gdb command <code class="ic">backtrace</code> (often shortened to <code class="ic">bt</code>) prints the full chain of active function calls, from the function that's currently running all the way back down to <code class="ic">main()</code>.</p>
      <p>Each line of a backtrace is a "frame": frame 0 is where things currently stand, frame 1 is whoever called that function, and so on - letting you trace the exact path that led to the crash instead of just the final line.</p>`,
      code: "(gdb) backtrace\n#0  sum_list (head=0x55555555a2c0) at list.c:12\n#1  main () at main.c:8",
      output: "Frame #0 shows the crash happened inside sum_list() at line 12; frame #1 shows main() is what called it, from line 8."
    }
  ],
  quiz: [
    {
      stem: "A program compiles and runs to the end, but prints the wrong total. What kind of error is this?",
      code: null,
      options: [
        "A compile-time error",
        "A run-time error",
        "A logic error",
        "A syntax error",
        "A segmentation fault"
      ],
      correct: 2,
      rationale: "The code runs fine mechanically but produces the wrong result - a logic (semantic) error, not a crash or syntax issue."
    },
    {
      stem: "The VS Code debugger is paused on the line below. Which action lets you run `average()` one line at a time?",
      code: "printf(\"Average = %.2f\\n\", average(scores, N));",
      options: [
        "Continue",
        "Step Over",
        "Step Into",
        "Step Out",
        "Stop"
      ],
      correct: 2,
      rationale: "\"Step Over\" would run the whole call in one go; \"Step Into\" enters the function so you can step through it line by line."
    },
    {
      stem: "A program crashes. Given the gdb session below, what is the most likely cause?",
      code: "(gdb) run\nProgram received signal SIGSEGV, Segmentation fault.\nsum_list (head=0x55555555a2c0) at list.c:12\n12          total += cur->next->data;\n(gdb) print cur->next\n$1 = (Node *) 0x0",
      options: [
        "total was never initialized.",
        "head is NULL.",
        "The list has too many nodes.",
        "cur is the last node, so cur->next->data reads through NULL.",
        "The program was not compiled with -g."
      ],
      correct: 3,
      rationale: "`print cur->next` shows it's `0x0` (NULL); dereferencing `->data` through a NULL pointer causes the segfault."
    },
    {
      stem: "In gdb, which command shows the chain of function calls that led to the current line?",
      code: null,
      options: [
        "print",
        "backtrace",
        "next",
        "display",
        "continue"
      ],
      correct: 1,
      rationale: "`backtrace` (or `bt`) prints the current call stack."
    },
    {
      stem: "What is the output of the code segment below?",
      code: "int sum = 7, n = 2;\ndouble avg = sum / n;\nprintf(\"%.2f\", avg);",
      options: [
        "3.00",
        "3.50",
        "4.00",
        "0.00",
        "3"
      ],
      correct: 0,
      rationale: "`sum / n` is INTEGER division (7/2 = 3) because both operands are int; only afterward is the int result 3 converted to double."
    }
  ]
}

  ]
};
