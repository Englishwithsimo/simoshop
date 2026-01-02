# 🔧 إصلاح مشاكل GitHub Pages

## المشكلة الشائعة: الموقع يظهر بشكل فوضوي

### الأسباب المحتملة:

1. **مسارات الملفات غير صحيحة**
2. **GitHub Pages لم يتم تفعيله بشكل صحيح**
3. **الملفات في مجلد خاطئ**

---

## ✅ الحلول

### الحل 1: التحقق من هيكل الملفات

تأكد أن الملفات في **الجذر (root)** من المستودع:

```
your-repo-name/
├── index.html          ← يجب أن يكون هنا
├── css/
│   └── style.css
├── js/
│   └── script.js
└── assets/
    └── images/
```

**❌ خطأ:**
```
your-repo-name/
└── shopping site/      ← خطأ! لا تضع ملفات في مجلد فرعي
    ├── index.html
    └── ...
```

### الحل 2: تفعيل GitHub Pages بشكل صحيح

1. اذهب إلى **Settings** في مستودعك
2. **Pages** من القائمة الجانبية
3. تحت **Source**:
   - اختر **Branch: main**
   - اختر **Folder: / (root)**
   - انقر **Save**

### الحل 3: التحقق من المسارات

**في `index.html` يجب أن تكون المسارات:**

```html
<link rel="stylesheet" href="css/style.css">
<script src="js/script.js"></script>
```

**❌ لا تستخدم:**
```html
<link rel="stylesheet" href="/css/style.css">  ← خطأ
<link rel="stylesheet" href="./css/style.css"> ← قد يسبب مشاكل
```

### الحل 4: إذا كان اسم المستودع مختلف

إذا كان اسم المستودع ليس `simoshop`، استخدم مسارات نسبية:

**مثال: إذا كان اسم المستودع `my-shop`:**
- المسارات الحالية ستعمل ✅
- لا تحتاج تغيير شيء

---

## 🔍 خطوات التشخيص

### 1. افتح Developer Tools

في المتصفح:
- اضغط **F12** أو **Ctrl+Shift+I**
- اذهب إلى **Console** tab

### 2. ابحث عن الأخطاء

ابحث عن:
- `Failed to load resource: css/style.css`
- `Failed to load resource: js/script.js`

### 3. تحقق من Network Tab

- اذهب إلى **Network** tab
- أعد تحميل الصفحة
- تحقق إذا كانت ملفات CSS/JS تحمل بنجاح

---

## 🛠️ حلول سريعة

### إذا كانت CSS لا تعمل:

1. **تحقق من المسار:**
   ```html
   <link rel="stylesheet" href="css/style.css">
   ```

2. **تحقق من وجود الملف:**
   - اذهب إلى: `https://yourusername.github.io/repo-name/css/style.css`
   - يجب أن ترى محتوى CSS

### إذا كانت JavaScript لا تعمل:

1. **تحقق من المسار:**
   ```html
   <script src="js/script.js"></script>
   ```

2. **تحقق من وجود الملف:**
   - اذهب إلى: `https://yourusername.github.io/repo-name/js/script.js`
   - يجب أن ترى محتوى JavaScript

---

## 📝 هيكل الملفات الصحيح

```
your-repo/
├── .gitignore
├── index.html          ← هنا
├── README.md
├── css/
│   └── style.css       ← هنا
├── js/
│   └── script.js       ← هنا
└── assets/
    └── images/
        └── (صورك هنا)
```

**⚠️ مهم:** جميع الملفات يجب أن تكون في **الجذر** وليس في مجلد فرعي!

---

## 🚀 بعد الإصلاح

1. **Commit التغييرات:**
   ```bash
   git add .
   git commit -m "Fix file paths for GitHub Pages"
   git push
   ```

2. **انتظر 1-2 دقيقة** حتى يتم تحديث GitHub Pages

3. **أعد تحميل الصفحة** مع Ctrl+F5 (لإزالة الكاش)

---

## ❓ إذا استمرت المشكلة

أرسل لي:
1. رابط موقعك على GitHub Pages
2. لقطة شاشة من Console (F12)
3. لقطة شاشة من Network tab

سأساعدك في حل المشكلة! 🔧

