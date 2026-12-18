import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Github, Lock } from 'lucide-react';
import { useLanguage } from '../lib/LanguageContext';
import { Card, CardHeader, CardTitle, CardDescription, CardFooter } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { projectsList } from '../data/portfolioData';

export default function Projects() {
  const { lang, t } = useLanguage();

  return (
    <section className="w-full px-6 lg:px-24 pb-24">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 md:mb-20"
        >
          <span className="font-mono text-primary tracking-[0.3em] text-xs uppercase">
            {t('projects_protocol') || 'PORTFOLIO'}
          </span>
          <h2 className="mt-3 text-4xl md:text-6xl font-black tracking-tighter">
            {t('projects_title1') || 'Projetos em'}{' '}
            <span className="text-gradient-violet">{t('projects_title2') || 'Destaque'}</span>
          </h2>
          <p className="mt-4 text-muted-foreground max-w-xl">{t('projects_desc')}</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projectsList.map((p) => (
            <motion.div
              key={p.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              whileHover={{ y: -6 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
              className="h-full"
            >
              <Card className={`h-full flex flex-col justify-between bg-card/40 backdrop-blur-sm border-border/50 hover:border-primary/50 bg-gradient-to-br ${p.color} transition-colors group`}>
                <CardHeader>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="font-mono text-xs text-primary">PROJECT_{p.id}</span>
                    <Badge variant="outline" className="font-mono text-[10px] border-primary/30 text-primary">
                      {p.status[lang] || p.status.pt}
                    </Badge>
                  </div>
                  <CardTitle className="text-xl font-bold group-hover:text-primary transition-colors">
                    {p.title[lang] || p.title.pt}
                  </CardTitle>
                  <CardDescription className="text-sm mt-3 leading-relaxed">
                    {p.desc[lang] || p.desc.pt}
                  </CardDescription>
                </CardHeader>

                <CardFooter className="flex flex-col items-start gap-4 pb-6">
                  <div className="flex gap-1.5 flex-wrap">
                    {p.tech.map((techName) => (
                      <Badge
                        variant="secondary"
                        key={techName}
                        className="font-mono text-[10px] bg-secondary/50"
                      >
                        {techName}
                      </Badge>
                    ))}
                  </div>

                  <div className="w-full pt-3 border-t border-border/40 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3 flex-wrap">
                      {p.liveUrl && (
                        <a
                          href={p.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-primary hover:underline"
                        >
                          <ExternalLink size={14} />
                          <span>{t('project_live')}</span>
                        </a>
                      )}
                      {p.repoUrl && (
                        <a
                          href={p.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-muted-foreground hover:text-foreground transition-colors"
                        >
                          <Github size={14} />
                          <span>{t('project_code')}</span>
                        </a>
                      )}
                    </div>
                    {p.isPrivate && (
                      <span className="inline-flex items-center gap-1 text-[10px] font-mono text-muted-foreground">
                        <Lock size={11} />
                        {t('project_private')}
                      </span>
                    )}
                  </div>
                </CardFooter>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
