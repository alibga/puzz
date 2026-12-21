# DEADOKU — النسخة المصلّحة متعددة الصفحات

## النشر على GitHub Pages
1. افتح مستودع موقعك على GitHub (الذي ينشر deadoku.com).
2. احذف محتوياته القديمة (index.html القديم وrobots.txt وsitemap.xml وأي ملفات أخرى)،
   ثم ارفع **كل محتويات هذا المجلد** كما هي (بما فيها ملف CNAME و.nojekyll) إلى جذر المستودع.
3. انتظر دقيقة أو دقيقتين، ثم افتح https://deadoku.com/ وتأكد أن الصفحة الرئيسية واللعبة تعملان.
   جرّب أيضًا: /play/ و/daily-murder-puzzle/ و/printable-murder-sudoku-pdf/

> ملاحظة: الروابط القديمة مثل deadoku.com/?case=3 ما زالت تعمل — تحوّل تلقائيًا إلى /play/?case=3.

## خطوات يدوية بعد النشر (مهمة للفهرسة)
1. **Google Search Console**: افتح خاصية deadoku.com ← Sitemaps ← أرسل `sitemap.xml`.
   ثم اطلب فهرسة الصفحات الرئيسية يدويًا من أداة فحص URL (الرئيسية، /play/، صفحة الكتب).
2. **Bing Webmaster Tools**: أضف الموقع (يمكن الاستيراد من Search Console) وأرسل نفس الـ sitemap.
   الموقع غير مفهرس في Bing حاليًا، فهذه الخطوة مهمة. Bing يدعم أيضًا IndexNow لفهرسة أسرع.
3. **Cloudflare (اختياري لكن موصى به)**: ضع Cloudflare (الخطة المجانية) أمام GitHub Pages
   للحصول على تخزين مؤقت قوي للملفات الثابتة، Brotli، وترويسات أمان (HSTS وغيرها)
   التي لا يوفرها GitHub Pages. فعّل "Always Use HTTPS" وHSTS بعد التأكد أن الموقع يعمل.

## مهام متبقية (TODO)
- **بريد التواصل**: صفحة /contact/ لا تعرض بريدًا لأنه غير معروف. أضف بريدًا (مثل
  hello@deadoku.com) في تلك الصفحة متى جهز، أو رابط صفحة المؤلف في Amazon Author Central.
- **أسعار الكتب في Schema**: بيانات الكتب المنظمة لا تتضمن السعر أو ISBN لأنها غير موجودة
  في الملف الأصلي. إذا أردت، أضف `price` و`priceCurrency` و`isbn` الحقيقية من KDP لكل مجلد.
- **روابط Amazon**: أزرار الشراء تستخدم الآن روابط dp المباشرة (amazon.com/dp/ASIN)
  بدل روابط a.co المختصرة، وصفحتا /de/ و/fr/ تستخدمان amazon.de وamazon.fr بنفس ASIN.
  تأكد أن الكتب متاحة فعلًا في تلك المتاجر.
- الكتب بالإنجليزية؛ صفحتا /de/ و/fr/ توضحان ذلك صراحة حتى لا يتوقع الزائر نسخة مترجمة.

## ما تم إصلاحه
- فصل CSS/JS والصور (114 صورة base64) إلى ملفات خارجية قابلة للتخزين المؤقت؛
  الصفحة الرئيسية أصغر بكثير من ملف 3MB الأصلي.
- حذف عدّاد الزوار وخدماته الخارجية، وحذف meta keywords.
- 26 صفحة حقيقية بدل صفحة واحدة (14 أصلية + فهرس أدلة + 10 صفحات أدلة + صفحة FAQ شاملة بـ33 سؤالًا)، لكل منها عنوان ووصف وcanonical وH1 واحد وروابط داخلية.
- Schema كامل: WebSite/Organization/Person/Book ×3/FAQPage/BreadcrumbList/WebApplication.
- robots.txt + sitemap.xml بكل الصفحات والصور، صفحة 404 حقيقية، أيقونات 48/192/512،
  صورة OG، روابط Amazon بـ rel="sponsored nofollow noopener"، وإصلاح تباين الألوان.
- القضية اليومية تشمل الآن 20 قضية من Luna (المجلد 3) إلى جانب المجلدين 1 و2 (حوالي يوم من كل ثلاثة).
- اللعبة كما هي: كل القضايا (كلاسيك/كريسماس/قطط)، القضية اليومية، وطباعة PDF.

## صفحات الأدلة الجديدة (SEO)
- `/guides/` فهرس الأدلة، و`/faq/` أسئلة شائعة شاملة (33 سؤالًا).
- الأدلة: what-is-murder-sudoku، how-to-solve-murder-sudoku، murder-sudoku-for-beginners،
  murder-sudoku-clue-types، murder-sudoku-difficulty-levels، murder-sudoku-vs-murdoku-vs-murdle،
  best-murder-mystery-puzzle-books-for-adults، christmas-murder-mystery-puzzle-book،
  cat-logic-puzzles-where-is-luna، puzzle-book-gift-guide.
- بعد النشر: أعد إرسال sitemap.xml في Search Console وBing، واطلب فهرسة /guides/ و/faq/
  وأهم الأدلة. المحتوى وحده لا يضمن التصدّر: يحتاج وقتًا وروابط خارجية (Author Central،
  سوشيال ميديا، مجتمعات ألغاز) كما هو موضح في خطوات ما بعد النشر أعلاه.
