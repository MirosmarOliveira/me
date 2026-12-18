import React from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../lib/LanguageContext';
import { skillGroups } from '../data/portfolioData';

export default function Skills() {
  const { lang, t } = useLanguage();

  return (
    <section className="w-full px-6 lg:px-24 pb-24">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <span className="font-mono text-primary tracking-[0.3em] text-xs uppercase">
            {t('skills_protocol')}
          </span>
          <h2 className="mt-3 text-4xl md:text-6xl font-black tracking-tighter">
            {t('skills_title1')} <span className="text-gradient-violet">{t('skills_title2')}</span>
          </h2>
          <p className="mt-4 text-muted-foreground max-w-xl">{t('skills_desc')}</p>
        </motion.div>

        <div className="flex flex-col gap-12">
          {skillGroups.map((group, groupIdx) => (
            <motion.div
              key={group.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: groupIdx * 0.08 }}
              className="space-y-6"
            >
              <div className="flex items-center gap-4">
                <h3 className="text-2xl font-bold font-mono tracking-tight">
                  {group.category[lang] || group.category.pt}
                </h3>
                <div className={`h-px flex-1 bg-gradient-to-r ${group.color} opacity-20`} />
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
                {group.skills.map((skill) => (
                  <motion.div
                    key={skill.name}
                    whileHover={{ y: -5, scale: 1.02 }}
                    className="glass-panel group relative overflow-hidden rounded-2xl p-6 flex flex-col items-center justify-center gap-4 border border-border/40 hover:border-primary/50 transition-all"
                  >
                    <div className={`absolute inset-0 bg-gradient-to-br ${group.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500`} />

                    <div className="w-12 h-12 relative z-10 flex items-center justify-center grayscale group-hover:grayscale-0 transition-all duration-300">
                      {skill.iconUrl ? (
                        <img
                          src={skill.iconUrl}
                          alt={skill.name}
                          className="w-full h-full object-contain"
                          onError={(e) => {
                            e.currentTarget.style.display = 'none';
                          }}
                        />
                      ) : (
                        <div className="w-11 h-11 rounded-xl bg-primary/15 border border-primary/30 flex items-center justify-center font-mono text-xs font-bold text-primary">
                          {skill.fallbackText || skill.name.slice(0, 3).toUpperCase()}
                        </div>
                      )}
                    </div>
                    <span className="text-sm font-medium text-muted-foreground group-hover:text-foreground transition-colors relative z-10 text-center">
                      {skill.name}
                    </span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
