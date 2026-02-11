import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Menu, X, ChevronUp, Moon, Sun, Github } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { ThemeToggle } from '@/components/ThemeToggle';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { searchContent } from '@/lib/search';
import { cn } from '@/lib/utils';
interface RtlLayoutProps {
  children: React.ReactNode;
}
export function RtlLayout({ children }: RtlLayoutProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<any[]>([]);
  const location = useLocation();
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
      setShowScrollTop(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  useEffect(() => {
    if (searchQuery.length > 1) {
      const results = searchContent(searchQuery);
      setSearchResults(results);
    } else {
      setSearchResults([]);
    }
  }, [searchQuery]);
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      // Add highlight effect
      element.classList.add('ring-2', 'ring-primary', 'ring-offset-4');
      setTimeout(() => {
        element.classList.remove('ring-2', 'ring-primary', 'ring-offset-4');
      }, 2000);
    }
    setSearchQuery('');
    setIsMobileMenuOpen(false);
  };
  return (
    <div className="min-h-screen bg-background font-sans text-foreground selection:bg-primary/20 selection:text-primary" dir="rtl">
      {/* Header */}
      <header 
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b border-transparent",
          isScrolled ? "bg-background/80 backdrop-blur-md border-border shadow-sm" : "bg-transparent"
        )}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex-shrink-0 flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white font-bold text-lg shadow-glow">
                W
              </div>
              <span className="font-heading font-bold text-xl hidden sm:block">
                Wasmer<span className="text-primary">.io</span> بالعربي
              </span>
            </div>
            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-6">
              <nav className="flex gap-4 text-sm font-medium">
                <button onClick={() => scrollToSection('hero')} className="hover:text-primary transition-colors">الرئيسية</button>
                <button onClick={() => scrollToSection('cli-guide')} className="hover:text-primary transition-colors">دليل CLI</button>
                <button onClick={() => scrollToSection('frameworks')} className="hover:text-primary transition-colors">أطر العمل</button>
                <button onClick={() => scrollToSection('troubleshooting')} className="hover:text-primary transition-colors">استكشاف الأخطاء</button>
              </nav>
              {/* Search Bar */}
              <div className="relative group">
                <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                  <Search className="h-4 w-4 text-muted-foreground group-focus-within:text-primary transition-colors" />
                </div>
                <Input 
                  type="text" 
                  placeholder="بحث..." 
                  className="pr-10 w-64 bg-secondary/50 border-transparent focus:bg-background focus:border-primary transition-all"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
                {/* Search Results Dropdown */}
                <AnimatePresence>
                  {searchResults.length > 0 && (
                    <motion.div 
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      className="absolute top-full left-0 right-0 mt-2 bg-card border border-border rounded-lg shadow-xl overflow-hidden z-50 max-h-80 overflow-y-auto"
                    >
                      {searchResults.map((result: any) => (
                        <div 
                          key={result.item.id}
                          onClick={() => scrollToSection(result.item.id)}
                          className="p-3 hover:bg-accent cursor-pointer border-b border-border/50 last:border-0"
                        >
                          <div className="font-bold text-sm text-primary">{result.item.title || result.item.name}</div>
                          <div className="text-xs text-muted-foreground truncate">{result.item.content || result.item.description}</div>
                        </div>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
              <div className="h-6 w-px bg-border mx-2" />
              <ThemeToggle className="static" />
            </div>
            {/* Mobile Menu Button */}
            <div className="md:hidden flex items-center gap-4">
              <ThemeToggle className="static" />
              <Button variant="ghost" size="icon" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
                {isMobileMenuOpen ? <X /> : <Menu />}
              </Button>
            </div>
          </div>
        </div>
      </header>
      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden fixed top-16 left-0 right-0 bg-background border-b border-border z-40 shadow-lg"
          >
            <div className="p-4 space-y-4">
              <Input 
                type="text" 
                placeholder="بحث عن موضوع..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full"
              />
              {searchResults.length > 0 && (
                 <div className="bg-card border border-border rounded-lg max-h-40 overflow-y-auto">
                    {searchResults.map((result: any) => (
                      <div 
                        key={result.item.id}
                        onClick={() => scrollToSection(result.item.id)}
                        className="p-3 hover:bg-accent cursor-pointer border-b border-border/50"
                      >
                        <div className="font-bold text-sm">{result.item.title || result.item.name}</div>
                      </div>
                    ))}
                 </div>
              )}
              <nav className="flex flex-col gap-2">
                <Button variant="ghost" className="justify-start" onClick={() => scrollToSection('hero')}>الرئيسية</Button>
                <Button variant="ghost" className="justify-start" onClick={() => scrollToSection('cli-guide')}>دليل CLI</Button>
                <Button variant="ghost" className="justify-start" onClick={() => scrollToSection('frameworks')}>أطر العمل</Button>
                <Button variant="ghost" className="justify-start" onClick={() => scrollToSection('troubleshooting')}>استكشاف الأخطاء</Button>
              </nav>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      {/* Main Content */}
      <main className="pt-16 min-h-[calc(100vh-4rem)]">
        {children}
      </main>
      {/* Footer */}
      <footer className="bg-card border-t border-border py-12 mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex justify-center items-center gap-2 mb-4">
             <div className="w-6 h-6 rounded bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white text-xs font-bold">W</div>
             <span className="font-heading font-bold text-lg">Wasmer.io Arabic Guide</span>
          </div>
          <p className="text-muted-foreground mb-6 max-w-md mx-auto">
            دليل تعليمي غير رسمي لمساعدة المطورين العرب على استخدام منصة Wasmer.io
          </p>
          <div className="flex justify-center gap-4 mb-8">
            <a href="#" className="text-muted-foreground hover:text-primary transition-colors"><Github size={20} /></a>
            <a href="#" className="text-muted-foreground hover:text-primary transition-colors"><Globe size={20} /></a>
          </div>
          <p className="text-sm text-muted-foreground">
            Built with ❤️ by Aurelia | Your AI Co-founder
          </p>
        </div>
      </footer>
      {/* Scroll to Top Button */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 0.75, scale: 1 }}
            exit={{ opacity: 0, scale: 0.5 }}
            whileHover={{ opacity: 1, scale: 1.1 }}
            onClick={scrollToTop}
            className="fixed bottom-6 left-6 p-3 rounded-full bg-primary text-primary-foreground shadow-lg z-50 backdrop-blur-sm"
          >
            <ChevronUp size={24} />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}