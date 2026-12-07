/* Arabic: search trees page. */
VSI18n.add("ar", {
  "SEARCH TREE STRUCTURES": "هياكل أشجار البحث",
  "Pick a Search Tree": "اختر شجرة بحث",
  "Follow inserts, searches, deletes, rotations, splits, and traversals across the search trees you meet in serious algorithms courses.":
    "تابع عمليات الإدراج والبحث والحذف والتدويرات والانقسامات والاجتيازات عبر أشجار البحث التي تصادفها في مقررات الخوارزميات المتقدمة.",
  "All Trees": "كل الأشجار",
  "Search tree visualization": "تصوّر شجرة البحث",
  "Tree key": "دليل ألوان الشجرة",
  "Tree Size": "حجم الشجرة",

  // Legend and controls
  Node: "العقدة",
  Nodes: "العقد",
  Visit: "الزيارة",
  Change: "التغيير",
  Found: "تم العثور",
  Insert: "إدراج",
  Delete: "حذف",
  Min: "الأصغر",
  Max: "الأكبر",
  Predecessor: "السابق",
  Successor: "اللاحق",
  Inorder: "وسطي (Inorder)",
  Preorder: "مسبق (Preorder)",
  Postorder: "لاحق (Postorder)",
  "Level Order": "حسب المستويات (Level Order)",
  min: "الأصغر",
  max: "الأكبر",
  predecessor: "السابق",
  successor: "اللاحق",
  inorder: "الوسطي",
  preorder: "المسبق",
  postorder: "اللاحق",
  levelorder: "حسب المستويات",

  // Tree names, categories, descriptions
  "Binary Search Tree": "شجرة البحث الثنائية (Binary Search Tree)",
  Unbalanced: "غير متوازنة",
  "Stores smaller keys to the left and larger keys to the right. It is the baseline search tree that makes every later balancing idea easier to see.":
    "تخزّن المفاتيح الأصغر إلى اليسار والأكبر إلى اليمين. وهي شجرة البحث الأساسية التي تجعل كل فكرة موازنة لاحقة أسهل في الفهم.",
  "AVL Tree": "شجرة AVL",
  "Height-balanced": "متوازنة الارتفاع",
  "Keeps each node height-balanced with rotations so every balance factor remains between -1 and 1.":
    "تُبقي كل عقدة متوازنة الارتفاع بالتدويرات، بحيث يظل معامل التوازن لكل عقدة بين -1 و1.",
  "Red-Black Tree": "الشجرة الحمراء والسوداء (Red-Black Tree)",
  "Color-balanced": "متوازنة باللون",
  "Uses node colors and local rotations to keep the root black, avoid red-red links, and bound tree height.":
    "تستخدم ألوان العقد والتدويرات المحلية لإبقاء الجذر أسود وتجنّب الروابط الحمراء المتتالية وتقييد ارتفاع الشجرة.",
  "Splay Tree": "الشجرة المنبسطة (Splay Tree)",
  "Self-adjusting": "ذاتية التعديل",
  "Moves recently accessed keys toward the root using zig, zig-zig, and zig-zag rotations.":
    "تنقل المفاتيح التي وُصل إليها حديثًا نحو الجذر باستخدام تدويرات zig وzig-zig وzig-zag.",
  Treap: "شجرة Treap",
  Randomized: "عشوائية",
  "Combines BST ordering by key with heap ordering by deterministic demo priorities.":
    "تجمع بين ترتيب شجرة البحث الثنائية حسب المفتاح وترتيب الكومة حسب أولويات تجريبية محددة سلفًا.",
  "2-3 Tree": "الشجرة 2-3",
  Multiway: "متعددة المسارات",
  "Stores one or two keys per node and keeps every leaf at the same depth. Splits are visible as multi-key nodes settle back into order.":
    "تخزّن مفتاحًا أو مفتاحين في كل عقدة وتُبقي كل الأوراق على العمق نفسه. تظهر الانقسامات حين تستقر العقد متعددة المفاتيح من جديد.",
  "2-3-4 Tree": "الشجرة 2-3-4",
  "A B-tree of minimum degree 2. Nodes may hold one, two, or three keys, matching red-black tree behavior from another angle.":
    "شجرة B بأدنى درجة 2. يمكن أن تحمل العقد مفتاحًا أو مفتاحين أو ثلاثة، بما يطابق سلوك الشجرة الحمراء والسوداء من زاوية أخرى.",
  "B-Tree": "شجرة B",
  "Disk-friendly": "ملائمة للأقراص",
  "A broad multiway tree tuned for block storage. This visualizer uses minimum degree 3 so node splits are easy to inspect.":
    "شجرة واسعة متعددة المسارات مضبوطة لتخزين الكتل. يستخدم هذا المُصوِّر أدنى درجة 3 ليسهل فحص انقسامات العقد.",
  "B+ Tree": "شجرة B+",
  "Index tree": "شجرة فهرسة",
  "Keeps records in ordered leaves with separator keys above them for multiway search.":
    "تحتفظ بالسجلات في أوراق مرتّبة وفوقها مفاتيح فاصلة للبحث متعدد المسارات.",

  // Step messages
  "Search path for {0}": "مسار البحث عن {0}",
  "Search path for deleting {0}": "مسار البحث لحذف {0}",
  "{0} is already present": "{0} موجود بالفعل",
  "Inserted {0}": "تم إدراج {0}",
  "Found {0}": "تم العثور على {0}",
  "{0} is not in the tree": "{0} غير موجود في الشجرة",
  "Deleted {0}": "تم حذف {0}",
  "{0} was not found": "لم يُعثر على {0}",
  "Descend to the leaf for {0}": "النزول إلى الورقة الخاصة بـ{0}",
  "Inserted {0}; split/promote if a node overflowed":
    "تم إدراج {0}؛ مع الانقسام/الترقية إذا امتلأت العقدة",
  "Compare separators while searching for {0}": "مقارنة المفاتيح الفاصلة أثناء البحث عن {0}",
  "Found {0} in a leaf": "تم العثور على {0} في ورقة",
  "Find the leaf for deleting {0}": "إيجاد الورقة المطلوبة لحذف {0}",
  "Deleted {0}; borrow/merge if a node underflowed":
    "تم حذف {0}؛ مع الاقتراض/الدمج إذا نقصت العقدة",
  "{0} {1} queued. Press Play to start.": "تمت جدولة {0} {1}. اضغط «تشغيل» للبدء.",
  "{0} queued. Press Play to start.": "تمت جدولة {0}. اضغط «تشغيل» للبدء.",
  "{0} traversal queued. Press Play to start.": "تمت جدولة الاجتياز {0}. اضغط «تشغيل» للبدء.",
  "{0} rebalance checkpoint": "نقطة تحقق من إعادة موازنة {0}",
  "{0} does not exist": "{0} غير موجود",
  "Trace {0} path": "تتبّع مسار {0}",
  "Min: {0}": "الأصغر: {0}",
  "Max: {0}": "الأكبر: {0}",
  "Predecessor: {0}": "السابق: {0}",
  "Successor: {0}": "اللاحق: {0}",
  "inorder: {0}": "الاجتياز الوسطي: {0}",
  "preorder: {0}": "الاجتياز المسبق: {0}",
  "postorder: {0}": "الاجتياز اللاحق: {0}",
  "levelorder: {0}": "الاجتياز حسب المستويات: {0}",
});
