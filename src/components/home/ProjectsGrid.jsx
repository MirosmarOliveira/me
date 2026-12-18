import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import ProjectCard from './ProjectCard';
import { useLanguage } from '../../lib/LanguageContext';
import { projectsList } from '../../data/portfolioData';

export default function ProjectsGrid() {
  const { lang, t } = useLanguage();
  const featuredProjects = projectsList.filter((p) => p.featured);

  return (
    <section className="w-full px-6 lg:px-24 pb-24">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <span className="font-mono text-xs text-muted-foreground tracking-widest uppercase">
            {t('home_featured_label')}
          </span>
          <Link
            to="/projects"
            className="inline-flex items-center gap-1.5 font-mono text-xs text-primary hover:underline group"
          >
            <span>{t('home_view_all_projects')}</span>
            <ArrowRight size={13} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-6">
          {featuredProjects.map((project, i) => (
            <ProjectCard
              key={project.id}
              index={i}
              title={project.title[lang] || project.title.pt}
              subtitle={project.subtitle[lang] || project.subtitle.pt}
              status={project.status[lang] || project.status.pt}
              href={project.liveUrl || project.repoUrl}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
