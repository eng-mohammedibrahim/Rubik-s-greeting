# 🚀 دليل النشر على Netlify

## الطريقة الأولى: Drag & Drop (الأسهل)

### الخطوات:

1. **اذهب إلى Netlify**
   - افتح https://netlify.com
   - سجل دخول أو أنشئ حساب مجاني

2. **اسحب المجلد**
   - انتقل إلى صفحة "Deploys"
   - اسحب مجلد `rubik-agency` إلى منطقة الرفع
   - انتظر حتى ينتهي التحميل

3. **تم! 🎉**
   - ستحصل على رابط مباشر مثل: `https://your-site.netlify.app`
   - يمكنك تغيير اسم الموقع من Settings

---

## الطريقة الثانية: GitHub Integration

### الخطوات:

#### أ) على GitHub:

```bash
# 1. انسخ المشروع إلى مجلد جديد
cp -r rubik-agency ~/my-greeting-card
cd ~/my-greeting-card

# 2. أنشئ مستودع Git
git init
git add .
git commit -m "🎉 Initial commit - Rubik Agency Greeting Card"

# 3. أنشئ مستودع على GitHub
# - اذهب إلى https://github.com/new
# - أنشئ مستودع باسم "rubik-agency-greeting-card"
# - انسخ الأوامر وشغّلها:

git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/rubik-agency-greeting-card.git
git push -u origin main
```

#### ب) على Netlify:

1. اذهب إلى https://netlify.com
2. اضغط "New site from Git"
3. اختر GitHub
4. ابحث عن المستودع "rubik-agency-greeting-card"
5. اضغط Deploy
6. انتظر حتى ينتهي (عادة 1-2 دقيقة)

---

## الطريقة الثالثة: Netlify CLI

### التثبيت:

```bash
# على macOS
brew install netlify-cli

# على Windows/Linux
npm install -g netlify-cli
```

### النشر:

```bash
# 1. سجل دخول
netlify login

# 2. انتقل للمجلد
cd rubik-agency

# 3. انشر الموقع
netlify deploy --prod
```

---

## تخصيص الرابط

بعد النشر:

1. اذهب إلى موقع Netlify
2. اختر الموقع
3. اذهب إلى "Site settings"
4. اختر "Change site name"
5. غيّر الاسم (مثل: `rubik-greeting-card`)

الرابط الجديد: `https://rubik-greeting-card.netlify.app`

---

## ربط نطاق مخصص

### إذا كان لديك نطاق خاص:

1. في Netlify: Site settings → Domain management
2. اضغط "Add custom domain"
3. أدخل نطاقك (مثل: `cards.rubikagency.com`)
4. اتبع التعليمات لتحديث DNS

---

## المراقبة والإحصائيات

### في لوحة التحكم:

- **Deploys**: شاهد سجل النشر
- **Analytics**: عدد الزيارات والمستخدمين
- **Build logs**: سجلات البناء والأخطاء
- **Functions**: إذا أضفت وظائف خادم

---

## استكشاف الأخطاء

### المشكلة: الصور لا تظهر

**الحل:**
- تأكد من أن ملفات الصور موجودة في المجلد
- تحقق من أسماء الملفات (حساسة لحالة الأحرف)
- افتح Developer Tools (F12) وشاهد الأخطاء

### المشكلة: الصفحة بيضاء

**الحل:**
- افتح Console (F12) وشاهد الأخطاء
- تحقق من أن جميع الملفات موجودة
- امسح الذاكرة المؤقتة (Ctrl+Shift+Delete)

### المشكلة: التحميل بطيء

**الحل:**
- قلل حجم الصور
- استخدم تنسيق JPEG بدلاً من PNG للخلفية
- فعّل الضغط على Netlify

---

## التحديثات المستقبلية

### لتحديث الموقع:

```bash
# 1. عدّل الملفات محلياً
# 2. أضف التغييرات
git add .
git commit -m "✨ Update greeting card design"

# 3. ادفع للـ GitHub
git push

# 4. Netlify سينشر تلقائياً! 🚀
```

---

## الأمان

✅ HTTPS مفعّل افتراضياً  
✅ شهادة SSL مجانية  
✅ الحماية من الهجمات الشائعة  

---

## الدعم

- **Netlify Docs**: https://docs.netlify.com
- **Community**: https://community.netlify.com
- **Status**: https://www.netlify.com/status

---

**Happy Deploying! 🎉**
