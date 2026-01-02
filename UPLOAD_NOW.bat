@echo off
echo ========================================
echo   رفع ملفات متجر سيمو إلى GitHub
echo ========================================
echo.

echo الخطوة 1: تهيئة Git (إذا لم تفعلها من قبل)
git init
echo.

echo الخطوة 2: إضافة جميع الملفات
git add .
echo.

echo الخطوة 3: حفظ التغييرات (Commit)
git commit -m "Initial commit: Simo Shop website"
echo.

echo ========================================
echo   الخطوة التالية:
echo ========================================
echo.
echo 1. افتح GitHub وأنشئ مستودع جديد (New repository)
echo 2. انسخ رابط المستودع (مثلاً: https://github.com/YOUR_USERNAME/YOUR_REPO.git)
echo 3. ثم نفّذ هذا الأمر:
echo.
echo    git remote add origin YOUR_REPO_URL
echo    git branch -M main
echo    git push -u origin main
echo.
echo أو استخدم GitHub Desktop (أسهل!)
echo.
pause

