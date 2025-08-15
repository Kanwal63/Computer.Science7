document.addEventListener('DOMContentLoaded', () => {

    const questions_data = [
        // Chapter 7: Computational Thinking - 100 Questions
        {"question": "What is Computational Thinking (CT)?", "urdu_question": "کمپیوٹیشنل تھنکنگ (CT) کیا ہے؟", "options": ["A way to think like a computer", "A problem-solving process using computer science concepts", "The study of computer hardware", "A type of programming language"], "answer": "A problem-solving process using computer science concepts"},
        {"question": "Which of the following is NOT a key component of computational thinking?", "urdu_question": "درج ذیل میں سے کون سا کمپیوٹیشنل تھنکنگ کا کلیدی جزو نہیں ہے؟", "options": ["Decomposition", "Pattern Recognition", "Computer Programming", "Abstraction"], "answer": "Computer Programming"},
        {"question": "What does 'Decomposition' mean in computational thinking?", "urdu_question": "کمپیوٹیشنل تھنکنگ میں 'ڈی کمپوزیشن' کا کیا مطلب ہے؟", "options": ["Breaking down a complex problem into smaller, manageable parts", "Finding a pattern in data", "Ignoring unnecessary details", "Writing a step-by-step solution"], "answer": "Breaking down a complex problem into smaller, manageable parts"},
        {"question": "Finding similarities or trends in data is called:", "urdu_question": "ڈیٹا میں مماثلتیں یا رجحانات تلاش کرنا کیا کہلاتا ہے؟", "options": ["Abstraction", "Decomposition", "Pattern Recognition", "Algorithm"], "answer": "Pattern Recognition"},
        {"question": "Focusing on important details while ignoring irrelevant information is known as:", "urdu_question": "غیر متعلقہ معلومات کو نظر انداز کرتے ہوئے اہم تفصیلات پر توجہ مرکوز کرنا کیا کہلاتا ہے؟", "options": ["Algorithm", "Abstraction", "Debugging", "Decomposition"], "answer": "Abstraction"},
        {"question": "A step-by-step procedure for solving a problem is a(n):", "urdu_question": "کسی مسئلے کو حل کرنے کے لیے مرحلہ وار طریقہ کار کو کیا کہتے ہیں؟", "options": ["Pattern", "Abstraction", "Flowchart", "Algorithm"], "answer": "Algorithm"},
        {"question": "Which is the first and most important step in problem-solving according to the chapter?", "urdu_question": "باب کے مطابق مسئلہ حل کرنے میں پہلا اور سب سے اہم قدم کون سا ہے؟", "options": ["Writing the code", "Designing a solution", "Problem Understanding", "Testing the solution"], "answer": "Problem Understanding"},
        {"question": "Which visual tool is used to represent the steps and flow of an algorithm?", "urdu_question": "الگورتھم کے مراحل اور بہاؤ کی نمائندگی کے لیے کون سا بصری ٹول استعمال کیا جاتا ہے؟", "options": ["Pseudocode", "Text editor", "Flowchart", "Compiler"], "answer": "Flowchart"},
        {"question": "In a flowchart, what shape represents a start or end point?", "urdu_question": "فلو چارٹ میں، کون سی شکل آغاز یا اختتامی نقطہ کی نمائندگی کرتی ہے؟", "options": ["Rectangle", "Diamond", "Oval", "Parallelogram"], "answer": "Oval"},
        {"question": "What does a diamond shape in a flowchart represent?", "urdu_question": "فلو چارٹ میں ہیرے کی شکل کیا نمائندگی کرتی ہے؟", "options": ["Process", "Input/Output", "Start/End", "Decision"], "answer": "Decision"},
        {"question": "A rectangle in a flowchart is used to show a(n):", "urdu_question": "فلو چارٹ میں ایک مستطیل کیا ظاہر کرنے کے لیے استعمال ہوتا ہے؟", "options": ["Decision", "Process or action", "Input/Output", "Connector"], "answer": "Process or action"},
        {"question": "What is pseudocode?", "urdu_question": "سیوڈوکوڈ کیا ہے؟", "options": ["A type of computer virus", "A visual programming language", "An informal, high-level description of an algorithm", "A flowchart symbol"], "answer": "An informal, high-level description of an algorithm"},
        {"question": "Which of these is a benefit of using pseudocode?", "urdu_question": "ان میں سے سیوڈوکوڈ استعمال کرنے کا کیا فائدہ ہے؟", "options": ["It can be executed directly by a computer", "It helps in planning the logic of an algorithm without worrying about syntax", "It is a graphical representation", "It automatically finds errors"], "answer": "It helps in planning the logic of an algorithm without worrying about syntax"},
        {"question": "Manually checking an algorithm with sample data is called a:", "urdu_question": "نمونہ ڈیٹا کے ساتھ دستی طور پر الگورتھم کی جانچ کرنا کیا کہلاتا ہے؟", "options": ["Simulation", "Compilation", "Dry Run", "Execution"], "answer": "Dry Run"},
        {"question": "What is the purpose of a dry run?", "urdu_question": "ڈرائی رن کا مقصد کیا ہے؟", "options": ["To run the program very fast", "To verify the logic and find errors before coding", "To create a flowchart", "To measure time complexity"], "answer": "To verify the logic and find errors before coding"},
        {"question": "Using a computer model to imitate a real-world process is called:", "urdu_question": "حقیقی دنیا کے عمل کی نقل کرنے کے لیے کمپیوٹر ماڈل کا استعمال کیا کہلاتا ہے؟", "options": ["Abstraction", "Simulation", "Decomposition", "Debugging"], "answer": "Simulation"},
        {"question": "What does LARP stand for?", "urdu_question": "LARP کا کیا مطلب ہے؟", "options": ["Logic and Real Problems", "Logic of Algorithms for Resolution of Problems", "Language for Algorithmic Programming", "Logical and Right Procedures"], "answer": "Logic of Algorithms for Resolution of Problems"},
        {"question": "The process of finding and fixing errors in an algorithm is called:", "urdu_question": "الگورتھم میں غلطیوں کو تلاش کرنے اور ٹھیک کرنے کا عمل کیا کہلاتا ہے؟", "options": ["Decomposition", "Debugging", "Abstraction", "Simulation"], "answer": "Debugging"},
        {"question": "An error that occurs because of incorrect grammar or language rules is a:", "urdu_question": "غلط گرامر یا زبان کے قواعد کی وجہ سے ہونے والی غلطی کیا کہلاتی ہے؟", "options": ["Logical Error", "Runtime Error", "Syntax Error", "Human Error"], "answer": "Syntax Error"},
        {"question": "An error that causes a program to produce incorrect results but still run is a:", "urdu_question": "ایک غلطی جو پروگرام کو غلط نتائج پیدا کرنے کا سبب بنتی ہے لیکن پھر بھی چلتی ہے، وہ کیا ہے؟", "options": ["Syntax Error", "Logical Error", "Runtime Error", "System Error"], "answer": "Logical Error"},
        {"question": "Trying to divide a number by zero would cause a:", "urdu_question": "کسی عدد کو صفر سے تقسیم کرنے کی کوشش کیا سبب بنے گی؟", "options": ["Syntax Error", "Logical Error", "Runtime Error", "No Error"], "answer": "Runtime Error"},
        {"question": "In a flowchart, what does a parallelogram symbol represent?", "urdu_question": "فلو چارٹ میں، متوازی الاضلاع کی علامت کیا نمائندگی کرتی ہے؟", "options": ["Decision", "Process", "Input/Output", "Start/End"], "answer": "Input/Output"},
        {"question": "Which principle of CT is about breaking a problem into smaller parts?", "urdu_question": "CT کا کون سا اصول کسی مسئلے کو چھوٹے حصوں میں توڑنے کے بارے میں ہے؟", "options": ["Abstraction", "Pattern Recognition", "Decomposition", "Algorithm"], "answer": "Decomposition"},
        {"question": "Baking a cake from a recipe is a real-world example of a(n):", "urdu_question": "ترکیب سے کیک بنانا کس کی حقیقی دنیا کی مثال ہے؟", "options": ["Abstraction", "Algorithm", "Simulation", "Pattern"], "answer": "Algorithm"},
        {"question": "The first standardized flowchart symbols were developed by:", "urdu_question": "پہلے معیاری فلو چارٹ کی علامتیں کس نے تیار کی تھیں؟", "options": ["IBM", "Microsoft", "Apple", "ANSI"], "answer": "ANSI"},
        {"question": "Which of these is NOT a primary benefit of using flowcharts?", "urdu_question": "ان میں سے کون سا فلو چارٹ استعمال کرنے کا بنیادی فائدہ نہیں ہے؟", "options": ["Clarity", "Communication", "Direct code generation", "Documentation"], "answer": "Direct code generation"},
        {"question": "Time complexity of an algorithm measures:", "urdu_question": "الگورتھم کی ٹائم کمپلیکسٹی کیا پیمائش کرتی ہے؟", "options": ["How much memory it uses", "How fast it runs as input size increases", "How many lines of code it has", "How easy it is to understand"], "answer": "How fast it runs as input size increases"},
        {"question": "Space complexity of an algorithm is related to the amount of ____ it uses.", "urdu_question": "الگورتھم کی اسپیس کمپلیکسٹی اس کے استعمال کردہ ____ کی مقدار سے متعلق ہے۔", "options": ["Time", "CPU cycles", "Memory", "Disk space"], "answer": "Memory"},
        {"question": "Big O notation (e.g., O(n)) is used to describe:", "urdu_question": "بگ O نوٹیشن (مثلاً O(n)) کیا بیان کرنے کے لیے استعمال ہوتی ہے؟", "options": ["The exact running time", "The algorithm's complexity", "The number of errors", "The type of data"], "answer": "The algorithm's complexity"},
        {"question": "The term 'debugging' originated from:", "urdu_question": "'ڈیبگنگ' کی اصطلاح کہاں سے نکلی؟", "options": ["A software error", "A type of computer virus", "An actual moth found in a computer", "A book by a famous programmer"], "answer": "An actual moth found in a computer"},
        {"question": "In LARP, which command is used to display messages to the user?", "urdu_question": "LARP میں، صارف کو پیغامات دکھانے کے لیے کون سی کمانڈ استعمال کی جاتی ہے؟", "options": ["READ", "INPUT", "WRITE", "SHOW"], "answer": "WRITE"},
        {"question": "In LARP, which command is used to get input from the user?", "urdu_question": "LARP میں، صارف سے ان پٹ حاصل کرنے کے لیے کون سی کمانڈ استعمال کی جاتی ہے؟", "options": ["WRITE", "GET", "READ", "ACCEPT"], "answer": "READ"},
        {"question": "Every algorithm in LARP must begin with ____ and end with ____.", "urdu_question": "LARP میں ہر الگورتھم ____ سے شروع ہونا چاہئے اور ____ پر ختم ہونا چاہئے۔", "options": ["BEGIN, FINISH", "START, END", "MAIN, RETURN", "PROCEDURE, STOP"], "answer": "START, END"},
        {"question": "Which is the easiest type of error to find, often pointed out by the tool itself?", "urdu_question": "کون سی غلطی کی قسم سب سے آسان ہے، جسے اکثر ٹول خود ہی بتا دیتا ہے؟", "options": ["Logical Error", "Syntax Error", "Runtime Error", "Performance Error"], "answer": "Syntax Error"},
        {"question": "Weather forecasting is a common application of:", "urdu_question": "موسم کی پیشن گوئی کس کا ایک عام اطلاق ہے؟", "options": ["Dry Runs", "Simulation", "Decomposition", "Abstraction"], "answer": "Simulation"},
        {"question": "What is the main difference between a flowchart and pseudocode?", "urdu_question": "فلو چارٹ اور سیوڈوکوڈ کے درمیان بنیادی فرق کیا ہے؟", "options": ["Flowchart is text-based, pseudocode is graphical", "Flowchart is graphical, pseudocode is text-based", "There is no difference", "Flowcharts are only for simple problems"], "answer": "Flowchart is graphical, pseudocode is text-based"},
        {"question": "The arrows in a flowchart are called:", "urdu_question": "فلو چارٹ میں تیروں کو کیا کہا جاتا ہے؟", "options": ["Connectors", "Lines", "Pointers", "Flowlines"], "answer": "Flowlines"},
        {"question": "The first step in decomposing the task of building a birdhouse is:", "urdu_question": "پرندوں کا گھر بنانے کے کام کو ڈی کمپوز کرنے کا پہلا قدم کیا ہے؟", "options": ["Cut the wood", "Gather materials", "Design the birdhouse", "Paint the birdhouse"], "answer": "Design the birdhouse"},
        {"question": "Recognizing that the area of a square is the sum of consecutive odd numbers is an example of:", "urdu_question": "یہ پہچاننا کہ ایک مربع کا رقبہ لگاتار طاق اعداد کا مجموعہ ہے، کس کی مثال ہے؟", "options": ["Decomposition", "Pattern Recognition", "Abstraction", "Algorithm"], "answer": "Pattern Recognition"},
        {"question": "Hiding the complex details of making tea and only showing high-level steps is:", "urdu_question": "چائے بنانے کی پیچیدہ تفصیلات کو چھپانا اور صرف اعلیٰ سطحی اقدامات دکھانا کیا ہے؟", "options": ["Decomposition", "Algorithm", "Abstraction", "Simulation"], "answer": "Abstraction"},
        {"question": "Which is NOT a principle of computational thinking?", "urdu_question": "ان میں سے کون سا کمپیوٹیشنل تھنکنگ کا اصول نہیں ہے؟", "options": ["Problem Understanding", "Problem Simplification", "Random Guessing", "Solution Design"], "answer": "Random Guessing"},
        {"question": "An 'Undefined Variable' error in LARP means:", "urdu_question": "LARP میں 'غیر متعینہ متغیر' کی غلطی کا مطلب ہے:", "options": ["The variable has a value of zero", "You are using a variable that hasn't been defined", "The variable is too large", "The variable name is too long"], "answer": "You are using a variable that hasn't been defined"},
        {"question": "A logical error is also known as a:", "urdu_question": "منطقی غلطی کو کس نام سے بھی جانا جاتا ہے؟", "options": ["Bug", "Crash", "Syntax error", "Exception"], "answer": "Bug"},
        {"question": "Tracing the steps of an algorithm is a technique for:", "urdu_question": "الگورتھم کے مراحل کو ٹریس کرنا کس کی ایک تکنیک ہے؟", "options": ["Designing", "Decomposing", "Debugging", "Abstracting"], "answer": "Debugging"},
        {"question": "Which component of CT involves creating a step-by-step solution?", "urdu_question": "CT کا کون سا جزو مرحلہ وار حل بنانے پر مشتمل ہے؟", "options": ["Decomposition", "Pattern Recognition", "Abstraction", "Algorithms"], "answer": "Algorithms"},
        {"question": "A 'Missing Step' error in LARP suggests that:", "urdu_question": "LARP میں 'گمشدہ قدم' کی غلطی سے پتہ چلتا ہے کہ:", "options": ["The algorithm is too long", "An important step in the logic was omitted", "A variable was not defined", "The program ran too slowly"], "answer": "An important step in the logic was omitted"},
        {"question": "Why is problem simplification useful?", "urdu_question": "مسئلے کو آسان بنانا کیوں مفید ہے؟", "options": ["It makes the problem harder", "It breaks down a large problem into more manageable sub-problems", "It adds more details to the problem", "It guarantees a faster algorithm"], "answer": "It breaks down a large problem into more manageable sub-problems"},
        {"question": "The condition 'if (number % 2 == 0)' in pseudocode checks if a number is:", "urdu_question": "سیوڈوکوڈ میں شرط 'if (number % 2 == 0)' کیا جانچتی ہے کہ ایک عدد ہے:", "options": ["Positive", "Negative", "Odd", "Even"], "answer": "Even"},
        {"question": "What is a key benefit of simulation?", "urdu_question": "سیمولیشن کا ایک اہم فائدہ کیا ہے؟", "options": ["It is always 100% accurate", "It allows testing scenarios that are dangerous or expensive in real life", "It requires no data", "It is faster than a dry run"], "answer": "It allows testing scenarios that are dangerous or expensive in real life"},
        {"question": "The modulo operator '%' is used for finding the:", "urdu_question": "ماڈیولو آپریٹر '%' کس کو تلاش کرنے کے لیے استعمال ہوتا ہے؟", "options": ["Sum", "Product", "Quotient", "Remainder"], "answer": "Remainder"},
        {"question": "Which of these tasks is best suited for a flowchart?", "urdu_question": "ان میں سے کون سا کام فلو چارٹ کے لیے بہترین ہے؟", "options": ["Writing a long essay", "Showing a decision-making process like a login system", "Storing a list of names", "Calculating a complex math formula"], "answer": "Showing a decision-making process like a login system"},
        {"question": "What is the primary goal of Abstraction?", "urdu_question": "خلاصہ (Abstraction) کا بنیادی مقصد کیا ہے؟", "options": ["To add more details", "To reduce complexity by hiding unnecessary details", "To find patterns", "To create an algorithm"], "answer": "To reduce complexity by hiding unnecessary details"},
        {"question": "The hardness of an algorithm is determined by its __________.", "urdu_question": "ایک الگورتھم کی سختی کا تعین اس کی __________ سے ہوتا ہے۔", "options": ["name", "author", "complexity", "length"], "answer": "complexity"},
        {"question": "What is the benefit of Pattern Recognition?", "urdu_question": "پیٹرن ریکگنیشن کا کیا فائدہ ہے؟", "options": ["It makes problems more complex", "It helps in solving new problems based on previous solutions", "It is a form of guessing", "It only works for numerical data"], "answer": "It helps in solving new problems based on previous solutions"},
        {"question": "A flowchart and pseudocode for the same algorithm should have the same:", "urdu_question": "ایک ہی الگورتھم کے لیے فلو چارٹ اور سیوڈوکوڈ میں ایک ہی چیز ہونی چاہئے:", "options": ["Appearance", "Logic", "Number of symbols", "Programming language"], "answer": "Logic"},
        {"question": "What does the 'Terminal' symbol (Oval) in a flowchart indicate?", "urdu_question": "فلو چارٹ میں 'ٹرمینل' کی علامت (اوول) کیا ظاہر کرتی ہے؟", "options": ["A calculation", "A decision point", "The start or end of the process", "User input"], "answer": "The start or end of the process"},
        {"question": "Which is an example of a runtime error?", "urdu_question": "رن ٹائم غلطی کی مثال کون سی ہے؟", "options": ["Forgetting a semicolon", "An infinite loop", "Misspelling a command", "Using the wrong formula for area"], "answer": "An infinite loop"},
        {"question": "Adding comments to your code is a good practice for:", "urdu_question": "اپنے کوڈ میں تبصرے شامل کرنا کس کے لیے ایک اچھی مشق ہے؟", "options": ["Making the code run faster", "Decomposition", "Abstraction", "Debugging and documentation"], "answer": "Debugging and documentation"},
        {"question": "The statement 'IF...THEN...ELSE' is used in algorithms for:", "urdu_question": "الگورتھم میں 'IF...THEN...ELSE' کا بیان کس لیے استعمال ہوتا ہے؟", "options": ["Repetition", "Input", "Output", "Decision-making"], "answer": "Decision-making"},
        {"question": "Which debugging technique involves breaking a problem into smaller parts and testing each one?", "urdu_question": "کون سی ڈیبگنگ تکنیک میں کسی مسئلے کو چھوٹے حصوں میں توڑنا اور ہر ایک کی جانچ کرنا شامل ہے؟", "options": ["Tracing", "Using Comments", "Simplifying the Problem", "Checking Conditions"], "answer": "Simplifying the Problem"},
        {"question": "Why is computational thinking not limited to computer science?", "urdu_question": "کمپیوٹیشنل تھنکنگ کمپیوٹر سائنس تک محدود کیوں نہیں ہے؟", "options": ["It can be used in everyday problem solving", "It is too simple for computer science", "It is only a theoretical concept", "It requires no technology"], "answer": "It can be used in everyday problem solving"},
        {"question": "What is the primary function of a loop in an algorithm?", "urdu_question": "الگورتھم میں لوپ کا بنیادی کام کیا ہے؟", "options": ["To make a decision", "To repeat a set of instructions", "To stop the program", "To get user input"], "answer": "To repeat a set of instructions"},
        {"question": "A prime number checking algorithm often involves a:", "urdu_question": "ایک پرائم نمبر چیکنگ الگورتھم میں اکثر شامل ہوتا ہے:", "options": ["Single 'if' statement", "Loop to check for divisors", "Random number generator", "User input form"], "answer": "Loop to check for divisors"},
        {"question": "What is a 'bug' in the context of computer science?", "urdu_question": "کمپیوٹر سائنس کے تناظر میں 'بگ' کیا ہے؟", "options": ["An insect", "A hardware problem", "An error in a program", "A slow computer"], "answer": "An error in a program"},
        {"question": "Which is a more visual way to represent an algorithm?", "urdu_question": "الگورتھم کی نمائندگی کا زیادہ بصری طریقہ کون سا ہے؟", "options": ["Pseudocode", "Flowchart", "LARP code", "A text description"], "answer": "Flowchart"},
        {"question": "The final step in the 'Building a Birdhouse' decomposition is:", "urdu_question": "'پرندوں کا گھر بنانا' ڈی کمپوزیشن میں آخری قدم کیا ہے؟", "options": ["Cut the wood", "Paint and Decorate", "Install the Birdhouse", "Assemble the Pieces"], "answer": "Install the Birdhouse"},
        {"question": "Albert Einstein's quote emphasizes the importance of:", "urdu_question": "البرٹ آئن سٹائن کا قول کس کی اہمیت پر زور دیتا ہے؟", "options": ["Finding solutions quickly", "Thoroughly understanding the problem", "Using powerful computers", "Writing code efficiently"], "answer": "Thoroughly understanding the problem"},
        {"question": "Flowcharts are particularly useful for communicating:", "urdu_question": "فلو چارٹ کس چیز کو بات چیت کرنے کے لیے خاص طور پر مفید ہیں؟", "options": ["Complex workflows clearly", "Simple text messages", "Large datasets", "User opinions"], "answer": "Complex workflows clearly"},
        {"question": "If an algorithm runs, but gives the wrong answer, it most likely has a:", "urdu_question": "اگر ایک الگورتھم چلتا ہے، لیکن غلط جواب دیتا ہے، تو اس میں زیادہ امکان ہے کہ ایک:", "options": ["Syntax Error", "Runtime Error", "Logical Error", "Hardware Error"], "answer": "Logical Error"},
        {"question": "What is the primary benefit of documenting your algorithm with pseudocode?", "urdu_question": "سیوڈوکوڈ کے ساتھ اپنے الگورتھم کو دستاویز کرنے کا بنیادی فائدہ کیا ہے؟", "options": ["It makes the algorithm run faster", "It provides a clear, human-readable plan of the logic", "It automatically converts to a flowchart", "It prevents all bugs"], "answer": "It provides a clear, human-readable plan of the logic"},
        {"question": "The 'for' loop in the prime number pseudocode iterates up to:", "urdu_question": "پرائم نمبر سیوڈوکوڈ میں 'for' لوپ کہاں تک تکرار کرتا ہے؟", "options": ["The number itself", "Half of the number", "The square root of the number", "A fixed value of 100"], "answer": "The square root of the number"},
        {"question": "Which field uses simulation to predict traffic flow?", "urdu_question": "کون سا شعبہ ٹریفک کے بہاؤ کی پیشن گوئی کے لیے سیمولیشن کا استعمال کرتا ہے؟", "options": ["Medicine", "Weather Forecasting", "City Planning", "Education"], "answer": "City Planning"},
        {"question": "What does it mean if an algorithm has a time complexity of O(1)?", "urdu_question": "اگر ایک الگورتھم کی ٹائم کمپلیکسٹی O(1) ہے تو اس کا کیا مطلب ہے؟", "options": ["It is very slow", "Its running time is constant and does not depend on input size", "It uses a lot of memory", "It only works for one input"], "answer": "Its running time is constant and does not depend on input size"},
        {"question": "Which of these is NOT a good debugging technique?", "urdu_question": "ان میں سے کون سی ایک اچھی ڈیبگنگ تکنیک نہیں ہے؟", "options": ["Trace the steps", "Use comments", "Guessing the error and changing code randomly", "Simplify the problem"], "answer": "Guessing the error and changing code randomly"},
        {"question": "The main idea of decomposition is to make a problem:", "urdu_question": "ڈی کمپوزیشن کا بنیادی خیال ایک مسئلے کو بنانا ہے:", "options": ["More complex and challenging", "Simpler and easier to manage", "Abstract and theoretical", "Suitable for a flowchart"], "answer": "Simpler and easier to manage"},
        {"question": "In the flowchart for a shop order, 'Item available?' would be represented by what shape?", "urdu_question": "ایک دکان کے آرڈر کے فلو چارٹ میں، 'آئٹم دستیاب ہے؟' کو کس شکل سے نمائندگی دی جائے گی؟", "options": ["Oval", "Rectangle", "Diamond", "Parallelogram"], "answer": "Diamond"},
        {"question": "Which of these represents a sequence of instructions?", "urdu_question": "ان میں سے کون سا ہدایات کا ایک سلسلہ نمائندگی کرتا ہے؟", "options": ["Abstraction", "Pattern", "Algorithm", "Decomposition"], "answer": "Algorithm"},
        {"question": "The process of 'Solution Selection and Design' involves:", "urdu_question": "'حل کا انتخاب اور ڈیزائن' کے عمل میں شامل ہے:", "options": ["Ignoring the problem", "Choosing the most efficient approach and creating a plan", "Simplifying the problem indefinitely", "Only understanding the problem"], "answer": "Choosing the most efficient approach and creating a plan"},
        {"question": "A login system flowchart would check if a user is 'Authorized' using a ____ shape.", "urdu_question": "ایک لاگ ان سسٹم فلو چارٹ یہ جانچنے کے لیے کہ آیا صارف 'مجاز' ہے، ____ شکل کا استعمال کرے گا۔", "options": ["Rectangle", "Oval", "Parallelogram", "Diamond"], "answer": "Diamond"},
        {"question": "Why is it better to check for prime divisors only up to the square root of a number?", "urdu_question": "کسی عدد کے مربع جڑ تک ہی پرائم تقسیم کنندگان کی جانچ کرنا کیوں بہتر ہے؟", "options": ["It is a random choice", "It is mathematically more efficient and sufficient", "It makes the code longer", "It is a requirement of pseudocode"], "answer": "It is mathematically more efficient and sufficient"},
        {"question": "What is the purpose of LARP software?", "urdu_question": "LARP سافٹ ویئر کا مقصد کیا ہے؟", "options": ["To write professional code", "To design graphics", "To learn and experiment with how algorithms work", "To browse the internet"], "answer": "To learn and experiment with how algorithms work"},
        {"question": "A syntax error is a mistake in the ____ of the language.", "urdu_question": "ایک سنٹیکس غلطی زبان کے ____ میں ایک غلطی ہے۔", "options": ["logic", "rules or grammar", "performance", "output"], "answer": "rules or grammar"},
        {"question": "If your flowchart has an arrow pointing from a decision diamond back to a previous step, it likely represents a:", "urdu_question": "اگر آپ کے فلو چارٹ میں ایک تیر ایک فیصلے کے ہیرے سے پچھلے قدم کی طرف اشارہ کرتا ہے، تو یہ ممکنہ طور پر ایک ____ کی نمائندگی کرتا ہے۔", "options": ["Start point", "End point", "Loop or repetition", "Process"], "answer": "Loop or repetition"},
        {"question": "Which computational thinking concept is most related to identifying trends?", "urdu_question": "کون سا کمپیوٹیشنل تھنکنگ کا تصور رجحانات کی شناخت سے سب سے زیادہ متعلق ہے؟", "options": ["Decomposition", "Pattern Recognition", "Abstraction", "Algorithm"], "answer": "Pattern Recognition"},
        {"question": "An algorithm must be ____, meaning it gives a clear, step-by-step path.", "urdu_question": "ایک الگورتھم کو ____ ہونا چاہئے، جس کا مطلب ہے کہ یہ ایک واضح، مرحلہ وار راستہ فراہم کرتا ہے۔", "options": ["ambiguous", "precise", "abstract", "complex"], "answer": "precise"},
        {"question": "Which of these could be considered the 'input' in an algorithm for making tea?", "urdu_question": "چائے بنانے کے لیے ایک الگورتھم میں ان میں سے کس کو 'ان پٹ' سمجھا جا سکتا ہے؟", "options": ["The final cup of tea", "The steps to boil water", "Tea leaves, water, sugar", "The teapot"], "answer": "Tea leaves, water, sugar"},
        {"question": "A benefit of using flowcharts is that they are ____, making them easy for teams to understand.", "urdu_question": "فلو چارٹ استعمال کرنے کا ایک فائدہ یہ ہے کہ وہ ____ ہیں، جس سے ٹیموں کے لیے سمجھنا آسان ہو جاتا ہے۔", "options": ["textual", "visual", "complex", "code-based"], "answer": "visual"},
        {"question": "If you perform a dry run on an algorithm to find the sum of 3 and 5, what is the output?", "urdu_question": "اگر آپ 3 اور 5 کا مجموعہ معلوم کرنے کے لیے ایک الگورتھم پر ڈرائی رن کرتے ہیں، تو آؤٹ پٹ کیا ہوگا؟", "options": ["3", "5", "15", "8"], "answer": "8"},
        {"question": "In the context of debugging, what does 'tracing' mean?", "urdu_question": "ڈیبگنگ کے تناظر میں، 'ٹریسنگ' کا کیا مطلب ہے؟", "options": ["Drawing a flowchart", "Following the execution of the algorithm step-by-step", "Writing comments", "Simplifying the code"], "answer": "Following the execution of the algorithm step-by-step"},
        {"question": "The principle of problem understanding is crucial to avoid:", "urdu_question": "مسئلے کو سمجھنے کا اصول کس چیز سے بچنے کے لیے اہم ہے؟", "options": ["Solving the wrong problem", "Writing efficient code", "Using abstraction", "Finding patterns"], "answer": "Solving the wrong problem"},
        {"question": "Which symbol would you use in a flowchart for 'Read Number'?", "urdu_question": "فلو چارٹ میں 'نمبر پڑھیں' کے لیے آپ کون سی علامت استعمال کریں گے؟", "options": ["Oval", "Rectangle", "Diamond", "Parallelogram"], "answer": "Parallelogram"},
        {"question": "The main advantage of pseudocode over plain English is its:", "urdu_question": "سادہ انگریزی پر سیوڈوکوڈ کا بنیادی فائدہ اس کی ____ ہے۔", "options": ["Visual nature", "Lack of rules", "Structured format resembling code", "Ability to be compiled"], "answer": "Structured format resembling code"},
        {"question": "An 'Invalid Operation' error in LARP is a type of:", "urdu_question": "LARP میں 'غلط آپریشن' کی غلطی کس کی ایک قسم ہے؟", "options": ["Syntax Error", "Logical Error", "Runtime Error", "User Error"], "answer": "Runtime Error"},
        {"question": "What is the final component of computational thinking that produces a solution?", "urdu_question": "کمپیوٹیشنل تھنکنگ کا آخری جزو کیا ہے جو ایک حل پیدا کرتا ہے؟", "options": ["Decomposition", "Pattern Recognition", "Abstraction", "Algorithm"], "answer": "Algorithm"},
        {"question": "Simplifying a problem helps in making it:", "urdu_question": "کسی مسئلے کو آسان بنانے سے اسے بنانے میں مدد ملتی ہے:", "options": ["More difficult", "More abstract", "More manageable", "More detailed"], "answer": "More manageable"},
        {"question": "The 'ENDIF' command in LARP is used to:", "urdu_question": "LARP میں 'ENDIF' کمانڈ کس لیے استعمال ہوتی ہے؟", "options": ["End a loop", "End the program", "End a conditional (IF) statement", "End a procedure"], "answer": "End a conditional (IF) statement"}
    ];
    
    // --- State and DOM Elements ---
    let phoneRecords = JSON.parse(localStorage.getItem('phoneRecords')) || [];
    let questions = [];
    let current_question_index = 0;
    let score = 0;
    let correctAnswers = 0;
    let incorrectAnswers = 0;
    let userName = '';
    let userDetail = '';
    let userPhone = '';
    let timerId = null;

    const allScreens = document.querySelectorAll('.screen');
    const loginScreen = document.getElementById('login-screen');
    const quizScreen = document.getElementById('quiz-screen');
    const resultsScreen = document.getElementById('results-screen');
    
    const nameEntry = document.getElementById('name-entry');
    const detailEntry = document.getElementById('detail-entry');
    const phoneEntry = document.getElementById('phone-entry');
    const startQuizBtn = document.getElementById('start-quiz-btn');
    
    const welcomeText = document.querySelector('.welcome-text');
    const progressLabel = document.getElementById('progress-label');
    const scoreLabel = document.getElementById('score-label');
    const questionEng = document.getElementById('question-eng');
    const questionUrdu = document.getElementById('question-urdu');
    const optionsContainer = document.getElementById('options-container');
    const feedbackLabel = document.getElementById('feedback-label');

    const resultsSummary = document.getElementById('results-summary');
    const playAgainBtn = document.getElementById('play-again-btn');
    const mainMenuBtn = document.getElementById('main-menu-btn');
    
    const recordModal = document.getElementById('record-modal');
    const viewRecordBtn = document.getElementById('view-record-btn');
    const closeBtn = recordModal.querySelector('.close-button');
    const recordDetails = document.getElementById('record-details');
    const printRecordBtn = document.getElementById('print-record-btn');
    
    const sidebarUnlockView = document.getElementById('sidebar-unlock-view');
    const sidebarContentView = document.getElementById('sidebar-content-view');
    const unlockRecordsBtn = document.getElementById('unlock-records-btn');
    const adminPasswordInput = document.getElementById('admin-password');
    const backToMenuBtn = document.getElementById('back-to-menu-btn');

    // --- Core Functions ---
    
    function shuffleArray(array) {
        return [...array].sort(() => Math.random() - 0.5);
    }

    function showScreen(screen) {
        allScreens.forEach(s => s.classList.remove('active'));
        screen.classList.add('active');
    }
    
    function validateForm() {
        const isNameValid = nameEntry.value.trim() !== '';
        const isDetailValid = detailEntry.value.trim() !== '';
        const isPhoneValid = /^\d{11}$/.test(phoneEntry.value.trim());
        
        startQuizBtn.disabled = !(isNameValid && isDetailValid && isPhoneValid);
    }

    function startQuiz() {
        userName = nameEntry.value.trim();
        userDetail = detailEntry.value.trim();
        userPhone = phoneEntry.value.trim(); 

        const record = { name: userName, phone: userPhone, date: new Date().toLocaleDateString() };
        phoneRecords.push(record);
        localStorage.setItem('phoneRecords', JSON.stringify(phoneRecords));
        if (!sidebarContentView.classList.contains('hidden')) {
            loadRecordsToSidebar();
        }
        
        current_question_index = 0;
        score = 0;
        correctAnswers = 0;
        incorrectAnswers = 0;
        questions = shuffleArray(questions_data);
        
        welcomeText.textContent = `Welcome, ${userName}!`;
        scoreLabel.textContent = `Score: ${score}`;
        
        // UPDATED: Set Chapter 7 titles
        document.querySelector('.subtitle').textContent = 'Chapter 7: Computational Thinking';
        document.querySelector('.quiz-title').textContent = 'Chapter 7 Quiz';
        
        showScreen(quizScreen);
        displayQuestion();
    }

    function displayQuestion() {
        clearTimeout(timerId);
        feedbackLabel.innerHTML = "";
        optionsContainer.innerHTML = "";

        if (current_question_index < questions.length) {
            const q_data = questions[current_question_index];
            progressLabel.textContent = `Question: ${current_question_index + 1} / ${questions.length}`;
            questionEng.textContent = q_data.question;
            questionUrdu.textContent = q_data.urdu_question;

            const shuffledOptions = shuffleArray(q_data.options);

            shuffledOptions.forEach(option => {
                const button = document.createElement('button');
                button.className = 'option-button';
                button.textContent = option;
                button.addEventListener('click', () => selectAnswer(button, q_data.answer));
                optionsContainer.appendChild(button);
            });
        } else {
            showResults();
        }
    }

    function selectAnswer(selectedButton, correctAnswer) {
        document.querySelectorAll('.option-button').forEach(btn => btn.disabled = true);

        if (selectedButton.textContent === correctAnswer) {
            score++;
            correctAnswers++;
            selectedButton.classList.add('correct');
            feedbackLabel.innerHTML = `<span style="color: var(--correct-color);">Correct! (درست)</span>`;
        } else {
            incorrectAnswers++;
            selectedButton.classList.add('wrong');
            feedbackLabel.innerHTML = `<span style="color: var(--wrong-color);">Wrong! (غلط)</span><br><span style="color: var(--primary-text);">Correct was: ${correctAnswer}</span>`;
            document.querySelectorAll('.option-button').forEach(btn => {
                if (btn.textContent === correctAnswer) {
                    btn.classList.add('correct');
                }
            });
        }
        scoreLabel.textContent = `Score: ${score}`;
        timerId = setTimeout(nextQuestion, 2500);
    }
    
    function nextQuestion() {
        current_question_index++;
        displayQuestion();
    }

    function showResults() {
        const percentage = (score / questions.length) * 100;
        resultsSummary.innerHTML = `
            You answered ${score} out of ${questions.length} questions correctly.<br>
            <span class="urdu">آپ نے ${questions.length} میں سے ${score} سوالات کے صحیح جواب دیے۔</span><br>
            <strong>Final Score: ${percentage.toFixed(2)}%</strong>
        `;
        showScreen(resultsScreen);
    }

    function showLoginScreen() {
        nameEntry.value = "";
        detailEntry.value = "";
        phoneEntry.value = "";
        startQuizBtn.disabled = true;
        // UPDATED: Set Chapter 7 title
        document.querySelector('.subtitle').textContent = 'Chapter 7: Computational Thinking';
        showScreen(loginScreen);
    }

    function showPlayerRecordModal() {
        const totalAttempted = current_question_index;
        const percentage = (totalAttempted > 0) ? (score / totalAttempted) * 100 : 0;
        
        recordDetails.innerHTML = `
            <p><strong>Name (نام):</strong> ${userName}</p>
            <p><strong>Class/Roll No (کلاس/رول نمبر):</strong> ${userDetail}</p>
            <p><strong>Phone No (فون نمبر):</strong> ${userPhone}</p>
            <p><strong>Attempted (حل شدہ سوالات):</strong> ${totalAttempted}</p>
            <p class="correct"><strong>Correct (درست جوابات):</strong> ${correctAnswers}</p>
            <p class="wrong"><strong>Incorrect (غلط جوابات):</strong> ${incorrectAnswers}</p>
            <p><strong>Score (اسکور):</strong> ${score}</p>
            <p class="percentage"><strong>Percentage (فیصد):</strong> ${percentage.toFixed(2)}%</p>
        `;
        recordModal.style.display = "flex";
    }

    function printRecord() {
        const recordText = `Name: ${userName}\nClass/Roll No: ${userDetail}\nPhone No: ${userPhone}\n${recordDetails.innerText}`;
        // UPDATED: Set Chapter 7 title for print
        const blob = new Blob([`Shaheen School & Coaching Center\n--- Player Quiz Record ---\nChapter 7: Computational Thinking\n\n${recordText}`], { type: 'text/plain' });
        const a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = `${userName}_ch7_quiz_record.txt`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(a.href);
    }

    function loadRecordsToSidebar() {
        sidebarContentView.innerHTML = '';
        if (phoneRecords.length === 0) {
            sidebarContentView.innerHTML = "<p>No records yet.</p>";
        } else {
            [...phoneRecords].reverse().forEach(record => {
                const item = document.createElement('div');
                item.className = 'sidebar-record';
                item.textContent = `${record.name} - ${record.phone}`;
                sidebarContentView.appendChild(item);
            });
        }
    }
    
    // Event Listeners
    nameEntry.addEventListener('input', validateForm);
    detailEntry.addEventListener('input', validateForm);
    phoneEntry.addEventListener('input', validateForm);
    
    startQuizBtn.addEventListener('click', startQuiz);
    playAgainBtn.addEventListener('click', startQuiz);
    mainMenuBtn.addEventListener('click', showLoginScreen);
    
    viewRecordBtn.addEventListener('click', showPlayerRecordModal);
    closeBtn.addEventListener('click', () => recordModal.style.display = 'none');
    printRecordBtn.addEventListener('click', printRecord);
    
    backToMenuBtn.addEventListener('click', showLoginScreen);
    
    unlockRecordsBtn.addEventListener('click', () => {
        if (adminPasswordInput.value === '521') {
            sidebarUnlockView.classList.add('hidden');
            sidebarContentView.classList.remove('hidden');
            loadRecordsToSidebar();
            sessionStorage.setItem('adminUnlocked', 'true');
        } else {
            alert('Incorrect Password!');
            adminPasswordInput.value = '';
        }
    });

    window.addEventListener('click', (event) => {
        if (event.target == recordModal) {
            recordModal.style.display = 'none';
        }
    });

    // Initial load for sidebar
    if (sessionStorage.getItem('adminUnlocked') === 'true') {
        sidebarUnlockView.classList.add('hidden');
        sidebarContentView.classList.remove('hidden');
        loadRecordsToSidebar();
    }
});