# Odoo 18 Manufacturing Guide

دليل تعليمي تفاعلي شامل لنظام التصنيع في Odoo 18، مصمم خصيصاً لصناعة الدهانات.

## 🚀 التشغيل محلياً

```bash
# تثبيت المتطلبات
npm install

# تشغيل في وضع التطوير
npm run dev

# بناء للإنتاج
npm run build
npm start
```

## 🐳 التشغيل باستخدام Docker

```bash
# بناء وتشغيل باستخدام docker-compose
docker-compose up -d

# أو بناء يدوياً
docker build -t odoo-mfg-guide .
docker run -p 3000:3000 odoo-mfg-guide
```

## 📂 الهيكل

```
├── app/                  # صفحات Next.js
├── components/           # مكونات React
│   ├── chapters/        # فصول المحتوى
│   ├── layout/          # الـ Layout والـ Sidebar
│   └── providers/       # Context Providers
├── lib/
│   └── locales/         # ملفات الترجمة (AR/EN)
├── public/images/       # الصور والشعارات
└── Dockerfile           # إعدادات Docker
```

## 🔐 بيانات الدخول

- **اسم المستخدم:** `4m`
- **كلمة المرور:** `4m`

## 🤝 الشراكة

هذه الدراسة تمت بالتعاون بين:
- **elblasy.app** - الجهة المنفذة
- **4M Coatings** - المصنع الشريك

---

© 2024 elblasy.app
