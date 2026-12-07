/* Arabic: dynamic programming page. Pseudocode and complexity notation stay in English on purpose. */
VSI18n.add("ar", {
  "DYNAMIC PROGRAMMING": "البرمجة الديناميكية",
  "Pick a DP Problem": "اختر مسألة برمجة ديناميكية",
  "Watch recurrence relations turn overlapping subproblems into tables, paths, scores, and optimal decisions.":
    "شاهد العلاقات التراجعية وهي تحوّل المسائل الفرعية المتداخلة إلى جداول ومسارات ودرجات وقرارات مثلى.",
  "All DP Problems": "كل مسائل DP",
  "Dynamic programming table visualization": "تصوّر جدول البرمجة الديناميكية",

  // Legend, stats, inputs
  Reading: "قراءة",
  Writing: "كتابة",
  Final: "نهائي",
  "Cells Filled": "الخلايا المملوءة",
  "Problem Size": "حجم المسألة",
  Example: "مثال",
  Answer: "الإجابة",
  Fibonacci: "فيبوناتشي",
  Coins: "العملات",
  Amount: "المبلغ",
  "Items w:v": "العناصر w:v",
  Capacity: "السعة",
  "First String": "النص الأول",
  "Second String": "النص الثاني",
  From: "من",
  Dimensions: "الأبعاد",
  Array: "المصفوفة",
  "1D DP": "DP أحادي البعد",
  "2D DP": "DP ثنائي البعد",
  "Interval DP": "DP على الفترات",

  // Problem names
  "Fibonacci Memoization vs Tabulation": "فيبوناتشي: الحفظ المؤقت مقابل الجدولة (Memoization vs Tabulation)",
  "Coin Change": "تغيير العملات (Coin Change)",
  "0/1 Knapsack": "حقيبة الظهر 0/1 (0/1 Knapsack)",
  "Longest Common Subsequence": "أطول تتابع جزئي مشترك (Longest Common Subsequence)",
  "Edit Distance": "مسافة التحرير (Edit Distance)",
  "Matrix Chain Multiplication": "ضرب سلسلة المصفوفات (Matrix Chain Multiplication)",
  "Longest Increasing Subsequence": "أطول تتابع جزئي متزايد (Longest Increasing Subsequence)",

  // Descriptions
  "Shows Fibonacci as overlapping subproblems: memoization stores recursive results, while tabulation fills the same states from the bottom up.":
    "يعرض فيبوناتشي بوصفه مسائل فرعية متداخلة: الحفظ المؤقت يخزّن نتائج الاستدعاءات التعاودية، بينما تملأ الجدولة الحالات نفسها من الأسفل إلى الأعلى.",
  "Finds the minimum number of coins for each amount by reusing smaller optimal amounts.":
    "يجد أقل عدد من العملات لكل مبلغ بإعادة استخدام المبالغ الأصغر المثلى.",
  "Chooses whether to skip or take each item. Each cell asks: best value using the first i items and capacity w.":
    "يقرر تخطّي كل عنصر أو أخذه. تسأل كل خلية: ما أفضل قيمة باستخدام أول i عنصرًا وسعة w؟",
  "Compares prefixes of two strings. Matching characters extend a subsequence; mismatches inherit the best neighboring prefix.":
    "يقارن بادئات نصّين. الأحرف المتطابقة تمدّد التتابع الجزئي، وعدم التطابق يرث أفضل بادئة مجاورة.",
  "Computes the cheapest sequence of insertions, deletions, and substitutions to transform one string into another.":
    "يحسب أرخص سلسلة من عمليات الإدراج والحذف والاستبدال لتحويل نص إلى آخر.",
  "Finds the cheapest parenthesization by splitting every interval at every possible midpoint.":
    "يجد أرخص ترتيب للأقواس بتقسيم كل فترة عند كل نقطة وسط ممكنة.",
  "Tracks the best increasing subsequence ending at each index by looking back at all smaller previous values.":
    "يتتبّع أفضل تتابع جزئي متزايد ينتهي عند كل فهرس بالنظر إلى كل القيم السابقة الأصغر.",

  // Examples
  "coins {0}; amount {1}": "العملات {0}؛ المبلغ {1}",
  "capacity {0}; {1} items": "السعة {0}؛ {1} عناصر",
  "capacity {0}": "السعة {0}",
  "{0} vs {1}": "{0} مقابل {1}",
  "dimensions {0}": "الأبعاد {0}",
  "{0} items": "{0} عناصر",

  // Validation
  "Use pairs like 3:4,5:7.": "استخدم أزواجًا مثل 3:4,5:7.",
  "Coins must include positive values.": "يجب أن تتضمن العملات قيمًا موجبة.",
  "Both strings are required.": "النصان مطلوبان.",
  "Enter 3 to 8 positive dimensions.": "أدخل من 3 إلى 8 أبعاد موجبة.",
  "Array must contain 2 to 20 numbers.": "يجب أن تحتوي المصفوفة من 2 إلى 20 رقمًا.",

  // Step messages and captions
  "Reuse memo F({0}) = {1}": "إعادة استخدام المحفوظ F({0}) = {1}",
  "Memoize F({0}) = {1}": "حفظ F({0}) = {1}",
  "Tabulation base cases F(0), F(1)": "الحالات الأساسية للجدولة F(0)، F(1)",
  "Tabulate F({0}) = {1}": "ملء الجدول F({0}) = {1}",
  "Memoization caches recursive calls; tabulation fills states bottom-up.":
    "الحفظ المؤقت يخزّن الاستدعاءات التعاودية؛ والجدولة تملأ الحالات من الأسفل إلى الأعلى.",
  "Compare memoized states with bottom-up table states": "مقارنة الحالات المحفوظة بحالات الجدول التصاعدي",
  "Fibonacci states F(0) through F({0}).": "حالات فيبوناتشي من F(0) إلى F({0}).",
  "Base cases: F(0)=0 and F(1)=1": "الحالات الأساسية: F(0)=0 وF(1)=1",
  "Both approaches store the same base states.": "كلا الأسلوبين يخزّن الحالات الأساسية نفسها.",
  "Fill F({0}) = F({1}) + F({2}) = {3}": "ملء F({0}) = F({1}) + F({2}) = {3}",
  "Memoization and tabulation converge to the same cached values.":
    "يلتقي الحفظ المؤقت والجدولة عند القيم المخزّنة نفسها.",
  "dp[0] = 0 because zero coins make amount 0": "dp[0] = 0 لأن صفر عملة يصنع المبلغ 0",
  memo: "المحفوظ",
  tab: "الجدول",
  value: "القيمة",
  "min coins": "أقل عدد من العملات",
  "Coins: {0}": "العملات: {0}",
  "Best for amount {0} is {1}": "أفضل حل للمبلغ {0} هو {1}",
  "Each amount reuses earlier optimal amounts.": "كل مبلغ يعيد استخدام المبالغ المثلى السابقة.",
  "Initialize row 0: no items means value 0": "تهيئة الصف 0: لا عناصر تعني قيمة 0",
  "Items: {0}.": "العناصر: {0}.",
  "Item {0}, capacity {1}: max(skip {2}, take {3}) = {4}": "العنصر {0}، السعة {1}: max(تخطّي {2}، أخذ {3}) = {4}",
  "Rows are item prefixes; columns are capacities.": "الصفوف هي بادئات العناصر؛ والأعمدة هي السعات.",
  "Initialize empty-prefix row and column to 0": "تهيئة صف وعمود البادئة الفارغة بالقيمة 0",
  "dp[i][j] is LCS length for prefixes x[0..i) and y[0..j).": "dp[i][j] هو طول LCS للبادئتين x[0..i) وy[0..j).",
  "{0} vs {1} -> dp[{2}][{3}] = {4}": "{0} مقابل {1} -> dp[{2}][{3}] = {4}",
  "Matches extend diagonally; mismatches copy the best neighbor.":
    "التطابقات تمتد قطريًا؛ وعدم التطابق ينسخ أفضل خلية مجاورة.",
  "Initialize insertion/deletion cost against empty prefixes": "تهيئة تكلفة الإدراج/الحذف مقابل البادئات الفارغة",
  "Cells store edit distance between prefixes.": "تخزّن الخلايا مسافة التحرير بين البادئات.",
  "{0} -> {1} costs {2}; cell = {3}": "{0} -> {1} تكلفته {2}؛ الخلية = {3}",
  "Choose delete, insert, or substitute/match.": "اختيار الحذف أو الإدراج أو الاستبدال/المطابقة.",
  "Single matrix intervals cost 0": "فترات المصفوفة الواحدة تكلفتها 0",
  "Dimensions: {0}.": "الأبعاد: {0}.",
  "Best cost for A{0}..A{1} is {2}": "أفضل تكلفة لـ A{0}..A{1} هي {2}",
  "Upper triangle stores interval costs.": "يخزّن المثلث العلوي تكاليف الفترات.",
  "Each position starts as a subsequence of length 1": "يبدأ كل موضع بتتابع جزئي طوله 1",
  "dp[i] is best increasing subsequence ending at i.": "dp[i] هو أفضل تتابع جزئي متزايد ينتهي عند i.",
  "Best subsequence ending at {0} has length {1}": "أفضل تتابع جزئي ينتهي عند {0} طوله {1}",
  "Look left for smaller values and extend the best one.": "انظر إلى اليسار بحثًا عن قيم أصغر ومدّد أفضلها.",
});
