/* Arabic: greedy algorithms page. Pseudocode and complexity notation stay in English on purpose. */
VSI18n.add("ar", {
  "GREEDY ALGORITHMS": "الخوارزميات الجشعة",
  "Pick a Greedy Algorithm": "اختر خوارزمية جشعة",
  "Watch local choices become schedules, codes, packs, and covers, and see exactly which candidates get accepted or rejected.":
    "شاهد الخيارات المحلية وهي تتحول إلى جداول وترميزات وحزم وتغطيات، وانظر بالضبط أي المرشّحين يُقبل وأيهم يُرفض.",
  "All Greedy Algorithms": "كل الخوارزميات الجشعة",
  "Greedy algorithm visualization": "تصوّر الخوارزمية الجشعة",

  // Legend and inputs
  Candidate: "مرشّح",
  Considering: "قيد النظر",
  Rejected: "مرفوض",
  Chosen: "مختار",
  Rule: "القاعدة",
  "Activities s:f": "الأنشطة s:f",
  "Intervals s:f": "الفترات s:f",
  "Items w:v": "العناصر w:v",
  Capacity: "السعة",
  "Jobs deadline:profit": "المهام (الموعد:الربح)",
  Universe: "المجموعة الشاملة",
  Sets: "المجموعات",
  Frequencies: "التكرارات",

  // Names, categories, rules
  "Activity Selection": "اختيار الأنشطة (Activity Selection)",
  "Huffman Coding": "ترميز هافمان (Huffman Coding)",
  "Fractional Knapsack": "حقيبة الظهر الكسرية (Fractional Knapsack)",
  "Interval Scheduling": "جدولة الفترات (Interval Scheduling)",
  "Job Sequencing": "ترتيب المهام (Job Sequencing)",
  "Set Cover Approximation": "تقريب تغطية المجموعات (Set Cover Approximation)",
  Scheduling: "جدولة",
  Compression: "ضغط",
  Packing: "تعبئة",
  Deadlines: "مواعيد نهائية",
  Approximation: "تقريب",
  "Earliest finish": "أبكر انتهاء",
  "Merge two smallest": "دمج أصغر اثنين",
  "Prefix code": "ترميز بادئي",
  "Highest value/weight": "أعلى قيمة/وزن",
  "Highest profit first": "الأعلى ربحًا أولًا",
  "Most uncovered elements": "أكثر العناصر غير المغطّاة",
  "{0} activities": "{0} أنشطة",
  "{0} intervals": "{0} فترات",
  "{0} sets": "{0} مجموعات",
  "{0} value": "القيمة {0}",
  "{0} profit": "الربح {0}",
  "total {0}": "المجموع {0}",

  // Descriptions
  "Sorts activities by finish time and keeps the next compatible activity. This is the classic exchange-argument greedy proof.":
    "ترتّب الأنشطة حسب وقت الانتهاء وتحتفظ بالنشاط التالي المتوافق. وهذا هو البرهان الجشع الكلاسيكي بحجة التبديل.",
  "Repeatedly merges the two least frequent symbols. The merge tree gives shorter codes to more frequent symbols.":
    "تدمج مرارًا أقل رمزين تكرارًا. وتمنح شجرة الدمج رموزًا أقصر للرموز الأكثر تكرارًا.",
  "Sorts items by value density and takes as much as possible of each. Fractions make the greedy choice optimal.":
    "ترتّب العناصر حسب كثافة القيمة وتأخذ أكبر قدر ممكن من كل عنصر. والكسور هي ما يجعل الاختيار الجشع مثاليًا.",
  "Chooses the maximum number of non-overlapping intervals using the same earliest-finish principle as activity selection.":
    "تختار أكبر عدد من الفترات غير المتداخلة بمبدأ أبكر انتهاء نفسه المستخدم في اختيار الأنشطة.",
  "Sorts jobs by profit and places each job in the latest open slot before its deadline.":
    "ترتّب المهام حسب الربح وتضع كل مهمة في آخر خانة شاغرة قبل موعدها النهائي.",
  "Repeatedly chooses the set that covers the largest number of still-uncovered elements. It is a practical approximation for an NP-hard problem.":
    "تختار مرارًا المجموعة التي تغطي أكبر عدد من العناصر التي لم تُغطَّ بعد. وهي تقريب عملي لمسألة NP-hard.",

  // Validation
  "Use pairs like 1:4,5:7.": "استخدم أزواجًا مثل 1:4,5:7.",
  "Each activity must finish after it starts.": "يجب أن ينتهي كل نشاط بعد أن يبدأ.",
  "Each interval must end after it starts.": "يجب أن تنتهي كل فترة بعد أن تبدأ.",
  "Items need positive weight and non-negative value.": "يجب أن يكون وزن العناصر موجبًا وقيمتها غير سالبة.",
  "Jobs need positive deadlines and non-negative profits.":
    "يجب أن تكون المواعيد النهائية للمهام موجبة وأرباحها غير سالبة.",
  "Enter a universe and at least one set.": "أدخل مجموعة شاملة ومجموعة واحدة على الأقل.",
  "Sets must cover every universe item.": "يجب أن تغطي المجموعات كل عناصر المجموعة الشاملة.",
  "Use frequencies like A:45,B:13.": "استخدم تكرارات مثل A:45,B:13.",
  "Huffman needs at least two symbols.": "يحتاج هافمان إلى رمزين على الأقل.",

  // Step messages and captions
  "Sort by finish time": "ترتيب حسب وقت الانتهاء",
  "Greedy rule: pick the compatible activity that finishes earliest.":
    "القاعدة الجشعة: اختر النشاط المتوافق الذي ينتهي أبكر.",
  "Consider {0}": "النظر في {0}",
  "Last finish time is {0}.": "آخر وقت انتهاء هو {0}.",
  "Choose {0}; update last finish to {1}": "اختيار {0}؛ تحديث آخر وقت انتهاء إلى {1}",
  "Chosen activities stay green.": "تبقى الأنشطة المختارة خضراء.",
  "Reject {0}": "رفض {0}",
  "Reject {0}; it overlaps the current schedule": "رفض {0}؛ لأنه يتداخل مع الجدول الحالي",
  "Rejected candidates conflict with the latest chosen activity.":
    "المرشّحون المرفوضون يتعارضون مع آخر نشاط مختار.",
  "Sort intervals by end time": "ترتيب الفترات حسب وقت النهاية",
  "This maximizes the number of non-overlapping intervals.": "هذا يعظّم عدد الفترات غير المتداخلة.",
  "Current schedule ends at {0}.": "ينتهي الجدول الحالي عند {0}.",
  "Choose {0}": "اختيار {0}",
  "Earliest finish leaves the most room for future intervals.":
    "أبكر انتهاء يترك أكبر مساحة للفترات القادمة.",
  "Reject {0}; it overlaps": "رفض {0}؛ لأنه يتداخل",
  "Overlapping intervals cannot both be scheduled.": "لا يمكن جدولة فترتين متداخلتين معًا.",
  "Item {0}": "العنصر {0}",
  "w={0}, v={1}, ratio={2}": "w={0}، v={1}، النسبة={2}",
  "{0} | take all": "{0} | أخذ الكل",
  "{0} | take {1}%": "{0} | أخذ {1}%",
  "Sort by value density": "ترتيب حسب كثافة القيمة",
  "Capacity starts at {0}.": "تبدأ السعة عند {0}.",
  "Consider item {0}": "النظر في العنصر {0}",
  "Remaining capacity: {0}. Total value: {1}.": "السعة المتبقية: {0}. إجمالي القيمة: {1}.",
  "Take all of {0}": "أخذ {0} بالكامل",
  "Take a fraction of {0}": "أخذ جزء من {0}",
  "Knapsack is full. Total value: {0}.": "الحقيبة ممتلئة. إجمالي القيمة: {0}.",
  "Reject {0}; no capacity remains": "رفض {0}؛ لم تبقَ سعة",
  "Final value: {0}.": "القيمة النهائية: {0}.",
  "deadline={0}, profit={1}": "الموعد النهائي={0}، الربح={1}",
  "Sort jobs by profit descending": "ترتيب المهام حسب الربح تنازليًا",
  "Place each job in the latest open slot before its deadline.":
    "ضع كل مهمة في آخر خانة شاغرة قبل موعدها النهائي.",
  "Slots: {0}": "الخانات: {0}",
  "Schedule {0}": "جدولة {0}",
  "Reject {0}; no slot before deadline": "رفض {0}؛ لا توجد خانة قبل الموعد النهائي",
  "Start with every element uncovered": "البدء بكل العناصر غير مغطّاة",
  "Uncovered: {0}": "غير المغطّى: {0}",
  "Choose set with most uncovered elements: {0}": "اختيار المجموعة ذات أكبر عدد من العناصر غير المغطّاة: {0}",
  "It covers {0}.": "تغطّي {0}.",
  "nothing new": "لا جديد",
  "Add {0} to cover": "إضافة {0} إلى التغطية",
  "Remaining uncovered: {0}.": "المتبقي غير مغطّى: {0}.",
  "Start with one leaf per symbol": "البدء بورقة واحدة لكل رمز",
  "freq={0}": "التكرار={0}",
  "Always merge the two smallest frequencies.": "ادمج دائمًا أصغر تكرارين.",
  "Extract {0} and {1}": "استخراج {0} و{1}",
  "These get the deepest available sibling positions in the code tree.":
    "يحصلان على أعمق موضعين شقيقين متاحين في شجرة الترميز.",
  "Merge into {0} with frequency {1}": "الدمج في {0} بتكرار {1}",
  "The merged node goes back into the min-priority queue.": "تعود العقدة المدموجة إلى طابور الأولوية الصغرى.",
});
