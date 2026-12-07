# مشروع Smart E-Commerce Assistant Chatbot

شات بوت بسيط لخدمة عملاء متجر إلكتروني تجريبي، يستخدم AI API لفهم رسائل المستخدم والرد عليها.

## المتطلبات
- Node.js إصدار 18 أو أحدث.
- اتصال بالإنترنت.
- مفتاح API من مزود الذكاء الاصطناعي المستخدم.

## التشغيل على Windows

1. فك ضغط ملف المشروع.
2. افتح مجلد `Smart-ECommerce-Chatbot` في VS Code.
3. افتح Terminal من VS Code.
4. نفّذ الأمر:

   ```bash
   npm install
   ```

5. انسخ `.env.example` وسمّ النسخة `.env`.
6. افتح `.env` وضع مفتاح API الحقيقي مكان `PASTE_YOUR_API_KEY_HERE`.
7. شغّل المشروع:

   ```bash
   npm start
   ```

8. افتح المتصفح على:

   http://localhost:3000

## اختبار المشروع
جرّب الأسئلة:
- What are your shipping fees?
- What is your return policy?
- What payment methods do you accept?
- ما هي مدة التوصيل؟
- هل يمكنني إرجاع المنتج؟

## كيف يعمل؟
1. المستخدم يكتب رسالة في واجهة الشات.
2. JavaScript يرسل الرسالة إلى `POST /api/chat`.
3. Express يستقبل الرسالة.
4. خدمة AI ترسل السؤال مع تعليمات المتجر إلى AI API.
5. السيرفر يرجع الإجابة إلى الواجهة.
6. تظهر الإجابة داخل المحادثة.

## Flowchart (Mermaid)

```mermaid
flowchart TD
    A([Start]) --> B[Show Welcome Message]
    B --> C[User Enters Message]
    C --> D[Frontend Sends Request]
    D --> E[Express Backend]
    E --> F[AI API Processes Message]
    F --> G[Generate Reply]
    G --> H[Return Reply to Frontend]
    H --> I[Display Reply]
    I --> C
```

## حدود النسخة التعليمية
- اسم المتجر ومعلوماته تجريبية.
- تتبع الطلبات غير متصل بنظام طلبات حقيقي؛ لا يخترع البوت حالة الطلب.
- المنتجات والمخزون ليست قاعدة بيانات حقيقية.
- يلزم إضافة مفتاح API صالح واتصال إنترنت لتفعيل ردود AI.
- لا تضع مفتاح API في ملفات الواجهة الأمامية ولا ترفعه إلى GitHub.
- لا ترسل بيانات بطاقات أو كلمات مرور أو OTP إلى الشات بوت.

## الملفات
- `frontend/`: واجهة المحادثة.
- `backend/`: السيرفر ومسار المحادثة وخدمة AI.
- `.env.example`: نموذج إعدادات سريّة.
- `presentation/`: مكان نسخة العرض.
