'use client';

import { useRouter } from 'next/navigation';
import { Logo } from '@/components/ui/logo';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { motion } from 'framer-motion';
import { ArrowRight, Globe, Palette, Briefcase, FileText, Store, Layout } from 'lucide-react';

const templates = [
  { name: 'SaaS Landing Page', desc: 'Modern SaaS product landing with hero, features, pricing, and CTA.', icon: Globe, category: 'Landing', files: {} },
  { name: 'Portfolio', desc: 'Creative portfolio with grid gallery, about section, and contact form.', icon: Palette, category: 'Personal', files: {} },
  { name: 'Business Site', desc: 'Professional business site with services, team, testimonials, and contact.', icon: Briefcase, category: 'Business', files: {} },
  { name: 'Blog', desc: 'Clean blog layout with articles list, sidebar, and comments section.', icon: FileText, category: 'Content', files: {} },
  { name: 'E-commerce', desc: 'Product showcase with grid layout, cart, and checkout flow.', icon: Store, category: 'Shop', files: {} },
  { name: 'Dashboard', desc: 'Analytics dashboard with charts, stats cards, and data tables.', icon: Layout, category: 'App', files: {} },
];

export default function TemplatesPage() {
  const router = useRouter();

  const handleUseTemplate = async (template: typeof templates[0]) => {
    try {
      const res = await fetch('/api/projects', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: template.name, description: template.desc }),
      });
      const data = await res.json();
      router.push(`/builder/${data.project.id}`);
    } catch (e) {
      console.error('Failed to create from template', e);
    }
  };

  return (
    <div className="min-h-screen bg-bg-base">
      <header className="h-12 border-b border-border-dim flex items-center justify-between px-6">
        <Logo size="sm" />
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="sm" onClick={() => router.push('/dashboard')}>Dashboard</Button>
          <Button variant="ghost" size="sm" onClick={() => router.push('/pricing')}>Pricing</Button>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-6 py-10">
        <div className="mb-10">
          <h1 className="text-2xl font-medium text-text-primary">Templates</h1>
          <p className="text-sm text-text-secondary mt-1">Start with a pre-built template and customize with AI.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {templates.map((template, i) => {
            const Icon = template.icon;
            return (
              <motion.div
                key={template.name}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className="p-5 rounded-lg bg-bg-surface border border-border-base hover:border-border-strong hover:bg-bg-elevated transition-all duration-150 group cursor-pointer"
                onClick={() => handleUseTemplate(template)}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="w-10 h-10 rounded-lg bg-bg-elevated border border-border-base flex items-center justify-center">
                    <Icon size={18} className="text-text-secondary" />
                  </div>
                  <Badge>{template.category}</Badge>
                </div>
                <h3 className="text-md font-medium text-text-primary mb-1">{template.name}</h3>
                <p className="text-sm text-text-secondary">{template.desc}</p>
                <div className="mt-4 flex items-center gap-1 text-sm text-text-muted group-hover:text-text-secondary transition-colors">
                  Use Template <ArrowRight size={13} />
                </div>
              </motion.div>
            );
          })}
        </div>
      </main>
    </div>
  );
}