# 📸 دليل إضافة الصور للموقع

## 📁 مكان رفع الصور

### المجلد المطلوب:
```
assets/images/
```

**المسار الكامل:**
```
shopping site/
  └── assets/
      └── images/
          ├── product1-1.jpg
          ├── product1-2.jpg
          ├── product1-3.jpg
          └── ...
```

---

## 🖼️ طريقة إضافة الصور

### الطريقة 1: استخدام أسماء الملفات الافتراضية (الأسهل)

1. **ارفع الصور إلى مجلد `assets/images/`**

2. **استخدم أسماء الملفات التالية:**

**المنتج 1 (جاكيت جلدي أسود):**
- `product1-1.jpg`
- `product1-2.jpg`
- `product1-3.jpg`
- `product1-4.jpg`
- `product1-5.jpg`

**المنتج 2 (قميص أبيض كلاسيكي):**
- `product2-1.jpg`
- `product2-2.jpg`
- `product2-3.jpg`
- `product2-4.jpg`
- `product2-5.jpg`

**... وهكذا حتى المنتج 50**

3. **الكود سيتعرف على الصور تلقائياً!**

---

### الطريقة 2: استخدام أسماء مخصصة

إذا أردت استخدام أسماء مختلفة:

1. **ارفع الصور بأي اسم تريده** (مثلاً: `jacket-black-1.jpg`)

2. **افتح ملف `js/script.js`**

3. **ابحث عن المنتج وعدّل مسارات الصور:**

```javascript
{
    id: 1,
    name: 'جاكيت جلدي أسود',
    images: [
        'assets/images/jacket-black-1.jpg',  // ← غيّر هنا
        'assets/images/jacket-black-2.jpg',  // ← غيّر هنا
        'assets/images/jacket-black-3.jpg',  // ← غيّر هنا
        'assets/images/jacket-black-4.jpg',  // ← غيّر هنا
        'assets/images/jacket-black-5.jpg'   // ← غيّر هنا
    ],
}
```

---

## 📋 قائمة كاملة بأسماء الملفات المطلوبة

### المنتجات 1-10 (الأساسية):
- Product 1: `product1-1.jpg` إلى `product1-5.jpg`
- Product 2: `product2-1.jpg` إلى `product2-5.jpg`
- Product 3: `product3-1.jpg` إلى `product3-5.jpg`
- Product 4: `product4-1.jpg` إلى `product4-5.jpg`
- Product 5: `product5-1.jpg` إلى `product5-5.jpg`
- Product 6: `product6-1.jpg` إلى `product6-5.jpg`
- Product 7: `product7-1.jpg` إلى `product7-5.jpg`
- Product 8: `product8-1.jpg` إلى `product8-5.jpg`
- Product 9: `product9-1.jpg` إلى `product9-5.jpg`
- Product 10: `product10-1.jpg` إلى `product10-5.jpg`

### المنتجات 11-50:
- نفس النظام: `product11-1.jpg` إلى `product50-5.jpg`

**المجموع: 250 صورة (50 منتج × 5 صور لكل منتج)**

---

## 🎯 الخطوات العملية

### خطوة بخطوة:

1. **افتح مجلد المشروع:**
   ```
   C:\Users\User\Desktop\shopping site\assets\images\
   ```

2. **انسخ صورك إلى هذا المجلد**

3. **سمّي الصور حسب النظام:**
   - المنتج الأول: `product1-1.jpg`, `product1-2.jpg`, إلخ
   - المنتج الثاني: `product2-1.jpg`, `product2-2.jpg`, إلخ

4. **افتح `js/script.js`**

5. **ابحث عن:**
   ```javascript
   images: [
       'https://via.placeholder.com/800/...',
   ```

6. **استبدل بـ:**
   ```javascript
   images: [
       'assets/images/product1-1.jpg',
       'assets/images/product1-2.jpg',
       'assets/images/product1-3.jpg',
       'assets/images/product1-4.jpg',
       'assets/images/product1-5.jpg'
   ],
   ```

---

## 💡 نصائح مهمة

### حجم الصور:
- ✅ **الأفضل: 800×800 بكسل** (مربع)
- ✅ **الحد الأقصى: 1200×1200 بكسل**
- ✅ **الحجم: 100-300 KB لكل صورة**

### تنسيق الصور:
- ✅ JPG (للصور الفوتوغرافية)
- ✅ PNG (إذا تحتاج شفافية)
- ✅ WebP (الأفضل، إذا كان الخادم يدعمه)

### تحسين الصور:
- استخدم أدوات مثل:
  - [TinyPNG](https://tinypng.com)
  - [Squoosh](https://squoosh.app)
  - [ImageOptim](https://imageoptim.com)

---

## ⚠️ ملاحظة مهمة

**حالياً الموقع يستخدم صور placeholder (مؤقتة).**

إذا أردت استخدام صورك الحقيقية:
1. ارفع الصور إلى `assets/images/`
2. غيّر المسارات في `js/script.js` من:
   ```javascript
   'https://via.placeholder.com/800/...'
   ```
   إلى:
   ```javascript
   'assets/images/product1-1.jpg'
   ```

---

## 📝 مثال كامل

**قبل (Placeholder):**
```javascript
images: [
    'https://via.placeholder.com/800/1a1a1a/d4af37?text=Black+Leather+Jacket+1',
    'https://via.placeholder.com/800/2c2c2c/d4af37?text=Black+Leather+Jacket+2',
    // ...
]
```

**بعد (صورك الحقيقية):**
```javascript
images: [
    'assets/images/product1-1.jpg',
    'assets/images/product1-2.jpg',
    'assets/images/product1-3.jpg',
    'assets/images/product1-4.jpg',
    'assets/images/product1-5.jpg'
]
```

---

## ✅ الخلاصة

**المكان:** `assets/images/`  
**الاسم:** `product[رقم]-[1-5].jpg`  
**الحجم:** 800×800 بكسل  
**التنسيق:** JPG أو PNG

**جاهز! 🎉**

