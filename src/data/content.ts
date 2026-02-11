import { 
  Code, 
  Terminal, 
  Globe, 
  Server, 
  Database, 
  Cpu, 
  Layout, 
  Box, 
  FileCode, 
  Zap, 
  MessageSquare, 
  Layers 
} from 'lucide-react';
export interface Section {
  id: string;
  title: string;
  content: string;
  code?: string;
  language?: string;
  icon?: any;
}
export interface FrameworkGuide {
  id: string;
  name: string;
  description: string;
  icon: any;
  color: string;
  steps: Section[];
}
export const cliGuide: Section[] = [
  {
    id: 'install-mac-linux',
    title: 'التثبيت على macOS و Linux',
    content: 'يمكنك تثبيت Wasmer CLI بسهولة باستخدام الأمر التالي في سطر الأوامر (Terminal). هذا الأمر سيقوم بتنزيل وتثبيت أحدث إصدار تلقائياً.',
    code: 'curl https://get.wasmer.io -sSfL | sh',
    language: 'bash'
  },
  {
    id: 'install-windows',
    title: 'التثبيت على Windows',
    content: 'بالنسبة لمستخدمي Windows�� يمكن استخدام PowerShell لتنفيذ أمر التثبيت التالي:',
    code: 'iwr https://win.wasmer.io -useb | iex',
    language: 'powershell'
  },
  {
    id: 'verify-install',
    title: 'التحقق من التثبيت',
    content: 'بعد انتها�� التثبيت، تأكد من أن كل شيء يعمل بشكل صحيح عن طريق التحقق من الإصدار:',
    code: 'wasmer --version',
    language: 'bash'
  },
  {
    id: 'login',
    title: 'تسجيل الدخول',
    content: 'للبدء في نشر تطبيقاتك، يجب عليك تسجيل الدخول إلى حساب Wasmer الخاص بك. سيقوم هذا الأمر بفتح المتصفح لإتمام عملية المصادقة.',
    code: 'wasmer login',
    language: 'bash'
  }
];
export const frameworks: FrameworkGuide[] = [
  {
    id: 'wordpress',
    name: 'WordPress',
    description: 'نشر موقع ووردبريس كامل مع قاعدة بيانات SQLite.',
    icon: Globe,
    color: 'bg-blue-500',
    steps: [
      {
        id: 'wp-init',
        title: 'تهيئة المشروع',
        content: 'يمكنك البدء باستخدام قالب WordPress الجاه�� من Wasmer. قم بإنشاء مجلد جديد ثم نفذ الأمر:',
        code: 'wasmer init --template=wordpress-starter',
        language: 'bash'
      },
      {
        id: 'wp-deploy',
        title: 'النشر',
        content: 'بعد التهيئة، يمكنك نشر الموقع مباشرة. سيتم رفع الملفات وتشغيل الخادم.',
        code: 'wasmer deploy',
        language: 'bash'
      }
    ]
  },
  {
    id: 'laravel',
    name: 'Laravel',
    description: 'إطار عمل PHP للمحترفين، جاهز للنشر.',
    icon: Server,
    color: 'bg-red-500',
    steps: [
      {
        id: 'laravel-init',
        title: 'إنشاء مشروع Laravel',
        content: 'استخدم القالب الرسمي لـ Laravel للبدء بسرعة.',
        code: 'wasmer init --template=laravel-starter',
        language: 'bash'
      },
      {
        id: 'laravel-config',
        title: 'إعداد wasmer.toml',
        content: 'تأكد من أن ملف wasmer.toml يحتوي على الإعدادات الصحيحة لتوجيه الطلبات إلى public/index.php.',
        code: `[command]
runner = "https://webc.org/runner/php"
entrypoint = "public/index.php"`,
        language: 'toml'
      }
    ]
  },
  {
    id: 'python-http',
    name: 'Python HTTP',
    description: 'خادم HTTP بسيط باستخدام Python.',
    icon: FileCode,
    color: 'bg-yellow-500',
    steps: [
      {
        id: 'py-init',
        title: 'البدء',
        content: 'قم بإنشاء خادم ملفات ثابتة بسيط باستخدام بايثون.',
        code: 'wasmer init --template=python-http-server',
        language: 'bash'
      }
    ]
  },
  {
    id: 'django',
    name: 'Django',
    description: 'إطار عمل الويب عالي المستوى لـ Python.',
    icon: Database,
    color: 'bg-green-600',
    steps: [
      {
        id: 'django-init',
        title: 'مشروع Django جديد',
        content: 'ابدأ مشروع Django مهيأ للعمل على Wasmer Edge.',
        code: 'wasmer init --template=django-starter',
        language: 'bash'
      }
    ]
  },
  {
    id: 'flask',
    name: 'Flask',
    description: 'إطار عمل micro خفيف لـ Python.',
    icon: Zap,
    color: 'bg-gray-600',
    steps: [
      {
        id: 'flask-init',
        title: 'مشروع Flask',
        content: 'قالب جاهز لتطبيقات Flask.',
        code: 'wasmer init --template=flask-starter',
        language: 'bash'
      }
    ]
  },
  {
    id: 'js-worker',
    name: 'JS Worker',
    description: 'تشغيل JavaScript Workers خفيفة الوزن.',
    icon: Code,
    color: 'bg-yellow-400',
    steps: [
      {
        id: 'js-init',
        title: 'إنشاء Worker',
        content: 'مثالي لل��طبيقات التي تتطلب معالجة س��يعة عند الحافة (Edge).',
        code: 'wasmer init --template=js-worker',
        language: 'bash'
      }
    ]
  },
  {
    id: 'astro',
    name: 'Astro',
    description: 'إطار عمل الويب للسرعة.',
    icon: Layout,
    color: 'bg-orange-500',
    steps: [
      {
        id: 'astro-init',
        title: 'مشروع Astro',
        content: 'انشر موقع Astro ثابت أو ديناميكي.',
        code: 'wasmer init --template=astro-starter',
        language: 'bash'
      }
    ]
  },
  {
    id: 'gatsby',
    name: 'Gatsby',
    description: 'مولد مواقع ثابتة سريع جداً.',
    icon: Globe,
    color: 'bg-purple-600',
    steps: [
      {
        id: 'gatsby-init',
        title: 'مشروع Gatsby',
        content: 'قالب Gatsby جاهز للنشر.',
        code: 'wasmer init --template=gatsby-starter',
        language: 'bash'
      }
    ]
  },
  {
    id: 'hugo',
    name: 'Hugo',
    description: 'أسرع إطار عمل لبناء المواقع في ال��الم.',
    icon: FileCode,
    color: 'bg-pink-500',
    steps: [
      {
        id: 'hugo-init',
        title: 'مشروع Hugo',
        content: 'استخدم Hugo لبناء مواقع ثابتة بسرعة فائقة.',
        code: 'wasmer init --template=hugo-starter',
        language: 'bash'
      }
    ]
  },
  {
    id: 'nextjs',
    name: 'Next.js',
    description: 'إطار عمل React للإنتاج.',
    icon: Layers,
    color: 'bg-black',
    steps: [
      {
        id: 'next-init',
        title: 'مشروع Next.js',
        content: 'يدعم Next.js مع React Server Components.',
        code: 'wasmer init --template=next-react-server-components',
        language: 'bash'
      }
    ]
  },
  {
    id: 'mcp-chatgpt',
    name: 'MCP ChatGPT',
    description: 'خادم بروتوكول سياق النموذج.',
    icon: MessageSquare,
    color: 'bg-green-500',
    steps: [
      {
        id: 'mcp-init',
        title: 'بدء MCP',
        content: 'قالب لبناء خوادم متوافقة مع ChatGPT.',
        code: 'wasmer init --template=mcp-chatgpt-starter',
        language: 'bash'
      }
    ]
  },
  {
    id: 'langchain',
    name: 'LangChain',
    description: 'بناء تطبيقات مدعوم�� بـ LLMs.',
    icon: Cpu,
    color: 'bg-blue-400',
    steps: [
      {
        id: 'langchain-init',
        title: 'مشروع LangChain',
        content: 'ادمج LangChain مع Streamlit.',
        code: 'wasmer init --template=langchain-streamlit-starter',
        language: 'bash'
      }
    ]
  }
];
export const troubleshooting: Section[] = [
  {
    id: 'deploy-error-500',
    title: 'خطأ 500 أثناء النشر',
    content: 'غالباً ما يكون سبب هذا الخطأ هو تكوين خاطئ في ملف wasmer.toml أو أن التطبيق يحاول الكتابة في نظام ملفات للقراءة فقط. تأكد من تحديد المجلدات القابلة للكتابة.',
    code: `[fs]
"/tmp" = "tmp"`,
    language: 'toml'
  },
  {
    id: 'cli-update',
    title: 'تحديث الملفات',
    content: 'لتحديث موقعك بعد ��جراء تعديلات، ببساطة قم بتشغيل أمر النشر مرة أخرى في نفس المجلد.',
    code: 'wasmer deploy',
    language: 'bash'
  }
];