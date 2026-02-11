import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Terminal, ArrowRight, CheckCircle2, AlertCircle, BookOpen, Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { CodeBlock } from '@/components/ui/CodeBlock';
import { FrameworkCard } from '@/components/ui/FrameworkCard';
import { cliGuide, frameworks, troubleshooting, FrameworkGuide } from '@/data/content';
import { RtlLayout } from '@/components/layout/RtlLayout';
import { cn } from '@/lib/utils';
export function HomePage() {
  const [selectedFramework, setSelectedFramework] = useState<FrameworkGuide | null>(null);
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };
  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };
  return (
    <RtlLayout>
      {/* Hero Section */}
      <section id="hero" className="relative overflow-hidden py-20 lg:py-32">
        <div className="absolute inset-0 bg-gradient-mesh opacity-30 dark:opacity-10 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <span className="inline-flex items-center rounded-full px-3 py-1 text-sm font-medium bg-primary/10 text-primary mb-6 border border-primary/20">
                <Zap size={14} className="ml-2" />
                دليل النشر الشامل
              </span>
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-heading font-bold tracking-tight mb-6 text-balance">
                انشر تطبيقاتك على <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 to-purple-600">Wasmer Edge</span>
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground mb-10 leading-relaxed font-sans">
                تعلم كيفية نشر المواقع الساكنة والديناميكية، من WordPress إلى Next.js، باستخدام سطر الأوامر. دليل خطوة بخطوة للمطورين العرب.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" className="text-lg px-8 py-6 rounded-full shadow-glow hover:scale-105 transition-transform" onClick={() => document.getElementById('cli-guide')?.scrollIntoView({ behavior: 'smooth' })}>
                  ابدأ الآن
                  <ArrowRight className="mr-2 h-5 w-5" />
                </Button>
                <Button variant="outline" size="lg" className="text-lg px-8 py-6 rounded-full hover:bg-accent" onClick={() => document.getElementById('frameworks')?.scrollIntoView({ behavior: 'smooth' })}>
                  تصفح الأدلة
                  <BookOpen className="mr-2 h-5 w-5" />
                </Button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
      {/* CLI Guide Section */}
      <section id="cli-guide" className="py-20 bg-secondary/30">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4">تثبيت Wasmer CLI</h2>
            <p className="text-muted-foreground">الخطوة الأولى لنشر تطبيقاتك هي تثبيت أداة سطر الأوامر.</p>
          </div>
          <div className="space-y-12">
            {cliGuide.map((step, index) => (
              <motion.div
                key={step.id}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-card border border-border rounded-2xl p-6 md:p-8 shadow-soft relative overflow-hidden"
              >
                <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-indigo-500 to-purple-600" />
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold mt-1">
                    {index + 1}
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold font-heading mb-2">{step.title}</h3>
                    <p className="text-muted-foreground mb-4 leading-relaxed">{step.content}</p>
                    {step.code && (
                      <CodeBlock code={step.code} language={step.language} />
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      {/* Frameworks Grid */}
      <section id="frameworks" className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4">أطر العمل المدعومة</h2>
            <p className="text-muted-foreground">اختر ��طار العمل المفضل لديك وابدأ النشر في دقائق.</p>
          </div>
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
          >
            {frameworks.map((framework) => (
              <motion.div key={framework.id} variants={itemVariants}>
                <FrameworkCard
                  framework={framework}
                  onClick={setSelectedFramework}
                />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
      {/* Troubleshooting Section */}
      <section id="troubleshooting" className="py-20 bg-secondary/30">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4">استكشاف الأخطاء وإصلاحها</h2>
            <p className="text-muted-foreground">حلول لأكثر المشاكل شيوعاً أثناء عملية النشر.</p>
          </div>
          <div className="grid gap-6">
            {troubleshooting.map((item) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="bg-card border border-border rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="flex items-start gap-3">
                  <AlertCircle className="text-orange-500 flex-shrink-0 mt-1" />
                  <div className="flex-1">
                    <h3 className="text-lg font-bold font-heading mb-2">{item.title}</h3>
                    <p className="text-muted-foreground mb-4">{item.content}</p>
                    {item.code && (
                      <CodeBlock code={item.code} language={item.language} />
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      {/* Framework Detail Modal */}
      <Dialog open={!!selectedFramework} onOpenChange={(open) => !open && setSelectedFramework(null)}>
        <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto" dir="rtl">
          {selectedFramework && (
            <>
              <DialogHeader>
                <div className="flex items-center gap-4 mb-4">
                  <div className={cn("w-12 h-12 rounded-lg flex items-center justify-center text-white shadow-md", selectedFramework.color)}>
                    <selectedFramework.icon size={24} />
                  </div>
                  <div>
                    <DialogTitle className="text-2xl font-heading font-bold">{selectedFramework.name}</DialogTitle>
                    <DialogDescription className="text-base">{selectedFramework.description}</DialogDescription>
                  </div>
                </div>
              </DialogHeader>
              <div className="space-y-8 py-4">
                {selectedFramework.steps.map((step, idx) => (
                  <div key={step.id} className="relative pl-4 border-r-2 border-border pr-6">
                    <div className="absolute -right-[9px] top-0 w-4 h-4 rounded-full bg-primary border-4 border-background" />
                    <h4 className="text-lg font-bold mb-2 flex items-center gap-2">
                      <span className="text-muted-foreground text-sm">0{idx + 1}.</span>
                      {step.title}
                    </h4>
                    <p className="text-muted-foreground mb-3">{step.content}</p>
                    {step.code && (
                      <CodeBlock code={step.code} language={step.language} />
                    )}
                  </div>
                ))}
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </RtlLayout>
  );
}