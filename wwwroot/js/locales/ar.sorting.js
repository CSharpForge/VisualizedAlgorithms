/* Arabic: sorting page. Pseudocode and complexity notation stay in English on purpose. */
VSI18n.add("ar", {
  "SORTING ALGORITHMS": "خوارزميات الفرز",
  "Pick a Sorting Algorithm": "اختر خوارزمية فرز",
  "From O(n²) basics to O(n log n) powerhouses — every algorithm covered in your CS curriculum.":
    "من أساسيات O(n²) إلى الخوارزميات القوية O(n log n) — كل خوارزمية يغطيها منهج علوم الحاسوب.",
  "All Algorithms": "كل الخوارزميات",
  "Sorting visualization bar chart": "مخطط أعمدة لتصوّر الفرز",

  // Stats and complexity labels
  Comparisons: "المقارنات",
  "Writes / Swaps": "الكتابات / التبديلات",
  "Array Size": "حجم المصفوفة",
  "Best Case": "أفضل حالة",
  Average: "المتوسط",
  "Worst Case": "أسوأ حالة",

  // Categories
  Comparison: "مقارنة",
  "Non-comparison": "بدون مقارنة",

  // Algorithm names
  "Bubble Sort": "الفرز الفقاعي (Bubble Sort)",
  "Selection Sort": "فرز الاختيار (Selection Sort)",
  "Insertion Sort": "فرز الإدراج (Insertion Sort)",
  "Merge Sort": "فرز الدمج (Merge Sort)",
  "Quick Sort": "الفرز السريع (Quick Sort)",
  "Heap Sort": "فرز الكومة (Heap Sort)",
  "Shell Sort": "فرز شيل (Shell Sort)",
  "Counting Sort": "فرز العدّ (Counting Sort)",
  "Radix Sort": "فرز الجذر (Radix Sort)",

  // Descriptions
  'Repeatedly steps through the list, compares adjacent elements, and swaps them if out of order. The largest unsorted element "bubbles up" to its correct position on each pass. Simple to implement and ideal for learning fundamental sorting concepts.':
    "تمرّ على القائمة مرارًا، فتقارن كل عنصرين متجاورين وتبدّلهما إن كانا في غير ترتيبهما. وفي كل جولة «يطفو» أكبر عنصر غير مرتّب إلى موضعه الصحيح. سهلة التنفيذ ومثالية لتعلّم مفاهيم الفرز الأساسية.",
  "Divides the array into sorted and unsorted regions. On each pass, finds the minimum element in the unsorted region and swaps it to the front. Performs at most O(n) swaps, making it efficient when write operations are expensive.":
    "تقسم المصفوفة إلى منطقة مرتّبة وأخرى غير مرتّبة. وفي كل جولة تجد أصغر عنصر في المنطقة غير المرتّبة وتنقله إلى المقدمة بالتبديل. تُجري على الأكثر O(n) من التبديلات، فتكون كفؤة حين تكون عمليات الكتابة مكلفة.",
  "Builds a sorted array one element at a time by inserting each new element into its correct position within the already-sorted portion. Extremely efficient for nearly-sorted arrays and small datasets. Used as the base case in hybrid algorithms like Timsort.":
    "تبني مصفوفة مرتّبة عنصرًا بعد عنصر، بإدراج كل عنصر جديد في موضعه الصحيح داخل الجزء المرتّب أصلًا. شديدة الكفاءة مع المصفوفات شبه المرتّبة ومجموعات البيانات الصغيرة، وتُستخدم حالةً أساسية في الخوارزميات الهجينة مثل Timsort.",
  "A classic divide-and-conquer algorithm that recursively splits the array in half, sorts each half, then merges them in order. Guarantees O(n log n) in all cases and is highly parallelizable. Used in most standard library sort implementations (e.g., Python's Timsort, Java's Arrays.sort).":
    "خوارزمية كلاسيكية من نوع فرّق تسد: تقسم المصفوفة إلى نصفين بصورة تعاودية، وترتّب كل نصف، ثم تدمجهما بالترتيب. تضمن O(n log n) في جميع الحالات، وهي قابلة للتوازي بدرجة عالية. تُستخدم في معظم تنفيذات الفرز في المكتبات القياسية (مثل Timsort في Python وArrays.sort في Java).",
  "Selects a pivot and partitions the array so elements less than the pivot go left and greater elements go right, then recursively sorts each partition. Despite the O(n²) worst case, its average performance and cache efficiency make it the fastest general-purpose sorting algorithm in practice.":
    "تختار محورًا وتجزّئ المصفوفة بحيث تذهب العناصر الأصغر من المحور إلى اليسار والأكبر إلى اليمين، ثم ترتّب كل جزء بصورة تعاودية. ورغم أن أسوأ حالاتها O(n²)، فإن أداءها المتوسط وكفاءتها في استخدام الذاكرة المؤقتة تجعلانها أسرع خوارزمية فرز عامة الاستخدام عمليًا.",
  "Uses a binary max-heap to sort in place. First builds a max-heap from the array, then repeatedly extracts the maximum element and places it at the end. Combines the guaranteed O(n log n) of Merge Sort with the O(1) extra space of in-place algorithms.":
    "تستخدم كومة عظمى ثنائية لترتّب المصفوفة في مكانها. تبني أولًا كومة عظمى من المصفوفة، ثم تستخرج العنصر الأكبر مرارًا وتضعه في النهاية. تجمع بين O(n log n) المضمونة في فرز الدمج ومساحة إضافية O(1) كما في الخوارزميات التي تعمل في مكانها.",
  "A generalization of Insertion Sort that allows the exchange of elements far apart. Sorts at decreasing gap intervals, finishing with a standard Insertion Sort pass on a nearly-sorted array. Significantly faster than Insertion Sort for medium-sized datasets.":
    "تعميم لفرز الإدراج يسمح بتبادل عناصر متباعدة. ترتّب بفجوات متناقصة، وتنتهي بجولة فرز إدراج عادية على مصفوفة شبه مرتّبة. أسرع بوضوح من فرز الإدراج مع مجموعات البيانات المتوسطة الحجم.",
  "Breaks the O(n log n) lower bound by never comparing elements. Counts occurrences of each value, computes prefix sums to determine final positions, then places each element at its sorted index. Runs in linear time when the value range k is proportional to n.":
    "تتجاوز الحدّ الأدنى O(n log n) لأنها لا تقارن العناصر أبدًا. تعدّ تكرارات كل قيمة، وتحسب المجاميع التراكمية لتحديد المواضع النهائية، ثم تضع كل عنصر في فهرسه المرتّب. تعمل في زمن خطي حين يتناسب مدى القيم k مع n.",
  "Sorts integers digit by digit from least significant to most significant (LSD Radix Sort), using a stable sub-sort at each digit position. Achieves linear time when the number of digits k is constant. Widely used for sorting large sets of integers or fixed-length strings.":
    "ترتّب الأعداد الصحيحة رقمًا برقم، من الأقل أهمية إلى الأكثر أهمية (LSD Radix Sort)، باستخدام فرز فرعي مستقر عند كل خانة. تبلغ زمنًا خطيًا حين يكون عدد الخانات k ثابتًا. تُستخدم على نطاق واسع لفرز مجموعات كبيرة من الأعداد الصحيحة أو السلاسل ذات الطول الثابت.",

  // Step messages from the engine
  Start: "البداية",
  "Compare {0} and {1}": "مقارنة {0} و{1}",
  "Swap {0} and {1}": "تبديل {0} و{1}",
  "Write {0} at {1}": "كتابة {0} في الموضع {1}",
  "Index {0} fixed": "تثبّت الموضع {0}",
  "Shift {0} right": "إزاحة {0} إلى اليمين",
  "Insert {0}": "إدراج {0}",
  "Compare {0} with pivot {1}": "مقارنة {0} مع المحور {1}",
  "Pivot fixed at {0}": "تثبّت المحور عند {0}",
  "Extract max to {0}": "استخراج الأكبر إلى الموضع {0}",
  "Gap {0}: shift": "الفجوة {0}: إزاحة",
  "Gap {0}: place {1}": "الفجوة {0}: وضع {1}",
  "Place {0} at {1}": "وضع {0} في الموضع {1}",
  "Digit {0}: bucket {1}": "الخانة {0}: السلّة {1}",
});
