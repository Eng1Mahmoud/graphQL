# مشروع مكتبة GraphQL

مشروع تعليمي يجمع واجهة Next.js وGraphQL API داخل مستودع واحد باستخدام npm workspaces.

## تنظيم المشروع

```text
apps/
  api/
    src/
      server.ts             # تشغيل Express وApollo Server
      graphql/              # GraphQL schema وresolvers
      features/books/       # منطق الكتب والبيانات المؤقتة
  web/
    src/
      app/                  # صفحات Next.js والـlayout
      features/books/       # واجهة الكتب والفورم وعمليات GraphQL
      lib/                  # إعداد Apollo Client
```

البيانات حاليًا داخل ذاكرة الـAPI، وتُفقد عند إعادة تشغيله. سنضيف PostgreSQL في مرحلة لاحقة.

## التشغيل

من جذر المشروع، باستخدام Node.js 24 وnpm:

```sh
npm install
npm run dev
```

الواجهة على `http://localhost:3000` والـAPI على `http://localhost:4000/graphql`.
يمكن تشغيل كل تطبيق منفصلًا باستخدام `npm run dev:web` أو `npm run dev:api`.

## التحقق

```sh
npm run typecheck
npm run build
```

أمر `build` يفحص أنواع الـAPI وينشئ build للواجهة. الـAPI يستخدم TypeScript مباشرةً عبر Node.js ولا ينشئ ملفات build في الوقت الحالي.
