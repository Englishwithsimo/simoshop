# 🚀 رفع الموقع إلى GitHub - الدليل الكامل

## ✅ Git مثبت على جهازك!

يمكنك استخدام Git لرفع جميع الملفات دفعة واحدة!

---

## 🎯 الطريقة الأسهل: GitHub Desktop

### 1. حمّل GitHub Desktop
**الرابط:** https://desktop.github.com/

### 2. ثبت البرنامج وافتحه

### 3. سجّل دخول بحساب GitHub

### 4. رفع الموقع:
1. في GitHub Desktop: **File** → **Add Local Repository**
2. اختر المجلد: `C:\Users\User\Desktop\shopping site`
3. انقر **Add repository**
4. اكتب رسالة: `Initial commit: Simo Shop website`
5. انقر **Commit to main**
6. انقر **Publish repository**
7. اختر اسم المستودع (مثلاً: `simo-shop`)
8. انقر **Publish Repository**

**✅ انتهى! جميع الملفات والمجلدات سترفع تلقائياً!**

---

## 🔧 الطريقة البديلة: استخدام Git من Terminal

### الخطوة 1: تهيئة Git

افتح **PowerShell** في مجلد المشروع:

```powershell
cd "C:\Users\User\Desktop\shopping site"
git init
git add .
git commit -m "Initial commit: Simo Shop website"
```

### الخطوة 2: إنشاء مستودع على GitHub

1. افتح https://github.com
2. انقر **New repository** (+)
3. اختر اسم (مثلاً: `simo-shop`)
4. **لا** تختر Initialize with README
5. انقر **Create repository**

### الخطوة 3: ربط ورفع

انسخ الرابط من الصفحة الجديدة (مثلاً: `https://github.com/YOUR_USERNAME/simo-shop.git`)

ثم نفّذ في PowerShell:

```powershell
git remote add origin https://github.com/YOUR_USERNAME/simo-shop.git
git branch -M main
git push -u origin main
```

**سيطلب اسم المستخدم وكلمة المرور (أو Token)**

---

## 📋 معلومات إضافية

### إنشاء Personal Access Token (إذا طلبه GitHub):

1. GitHub → Settings → Developer settings → Personal access tokens → Tokens (classic)
2. Generate new token (classic)
3. اختر الصلاحيات: `repo` (كل شيء)
4. Generate
5. انسخ Token واستخدمه كـ password عند الرفع

---

## ✅ بعد الرفع

1. **فعّل GitHub Pages:**
   - Settings → Pages
   - Source: `main` branch
   - Folder: `/ (root)`
   - Save

2. **انتظر دقيقة**

3. **افتح الموقع:**
   ```
   https://YOUR_USERNAME.github.io/simo-shop/
   ```

---

## 🎉 الخلاصة

**استخدم GitHub Desktop - أسهل طريقة!** 

أو استخدم Git commands إذا كنت مرتاحاً مع Terminal.

**بعد الرفع، تأكد أن الهيكل صحيح:**
```
simo-shop/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
└── assets/
    └── images/
```

**جميع الملفات في الجذر مباشرة! ✅**

