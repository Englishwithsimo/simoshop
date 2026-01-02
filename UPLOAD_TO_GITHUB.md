# 📤 كيفية رفع الملفات إلى GitHub (دليل شامل)

## ⚠️ ملاحظة مهمة

GitHub **يدعم المجلدات**، لكن عند الرفع من المتصفح تحتاج طريقة خاصة!

---

## 🚀 الطريقة 1: استخدام GitHub Web Interface (المتصفح)

### خطوة بخطوة:

#### 1. إنشاء المجلدات:

**لا يمكنك رفع مجلد فارغ مباشرة!** الحل: ارفع ملف داخل المجلد

**لإنشاء مجلد `css/`:**
1. انقر **Add file** → **Create new file**
2. اكتب: `css/style.css` (اكتب المسار الكامل!)
3. GitHub سينشئ المجلد تلقائياً
4. انسخ محتوى `style.css` والصقه
5. **Commit**

**لإنشاء مجلد `js/`:**
1. **Add file** → **Create new file**
2. اكتب: `js/script.js`
3. انسخ محتوى `script.js`
4. **Commit**

**لإنشاء مجلد `assets/images/`:**
1. **Add file** → **Create new file**
2. اكتب: `assets/images/README.md`
3. اتركه فارغاً أو انسخ محتوى
4. **Commit**

#### 2. رفع الملف الرئيسي:

1. **Add file** → **Upload files**
2. اسحب `index.html` أو اختره
3. **Commit changes**

---

## 🔧 الطريقة 2: استخدام Git (الأفضل والأسهل!)

### إذا كان Git مثبتاً على جهازك:

```bash
# 1. افتح Terminal/PowerShell في مجلد المشروع
cd "C:\Users\User\Desktop\shopping site"

# 2. تهيئة Git (إذا لم تفعلها)
git init

# 3. إضافة جميع الملفات
git add .

# 4. Commit
git commit -m "Initial commit: Simo Shop website"

# 5. ربط بالمستودع (استبدل برابط مستودعك)
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git

# 6. رفع الملفات
git branch -M main
git push -u origin main
```

**بهذه الطريقة جميع الملفات والمجلدات سترفع تلقائياً! ✅**

---

## 📋 الطريقة 3: رفع ملفات متعددة مرة واحدة

### على GitHub Web Interface:

1. **Add file** → **Upload files**
2. **اسحب جميع الملفات** إلى النافذة:
   - `index.html`
   - `css/style.css`
   - `js/script.js`
   - `assets/images/README.md` (أو أي ملف)
3. **Commit changes**

**ملاحظة:** عند رفع `css/style.css`، GitHub ينشئ مجلد `css/` تلقائياً!

---

## 🎯 الطريقة الموصى بها (الأسرع)

### استخدام GitHub Desktop:

1. **حمّل GitHub Desktop:**
   https://desktop.github.com/

2. **ثبت البرنامج**

3. **افتح GitHub Desktop:**
   - File → Add Local Repository
   - اختر مجلد: `C:\Users\User\Desktop\shopping site`
   - انقر "Add repository"

4. **ارفع الملفات:**
   - اكتب رسالة: "Initial commit"
   - انقر "Commit to main"
   - انقر "Publish repository"

**بهذه الطريقة جميع الملفات والمجلدات سترفع تلقائياً! ✅**

---

## 📁 الهيكل المطلوب على GitHub

بعد الرفع، يجب أن يكون الهيكل كالتالي:

```
your-repo-name/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── assets/
│   └── images/
│       └── README.md (أو أي ملف)
├── README.md
└── .gitignore
```

**جميع الملفات في الجذر (root)، والمجلدات منظمة!**

---

## ⚡ الحل السريع (إذا رفعت الملفات بشكل خاطئ)

إذا رفعت الملفات في مجلد فرعي:

1. **افتح كل ملف على GitHub**
2. **انقر على أيقونة القلم (Edit)**
3. **انسخ المحتوى**
4. **ارجع للجذر (root)**
5. **Create new file** باسم الملف (مثلاً `index.html`)
6. **الصق المحتوى**
7. **احذف الملف القديم**

---

## ✅ نصائح مهمة

1. **استخدم Git أو GitHub Desktop** (أسهل طريقة!)
2. **إذا استخدمت المتصفح:** اكتب المسار الكامل عند إنشاء الملف (`css/style.css`)
3. **تأكد أن `index.html` في الجذر**
4. **بعد الرفع، فعّل GitHub Pages من Settings**

---

## 🚀 بعد الرفع

1. اذهب إلى **Settings** → **Pages**
2. اختر **Source:** `main` branch
3. اختر **Folder:** `/ (root)`
4. **Save**
5. انتظر دقيقة
6. افتح الموقع!

---

**الخلاصة:** استخدم **GitHub Desktop** أو **Git commands** - أسهل وأسرع! 🎉

