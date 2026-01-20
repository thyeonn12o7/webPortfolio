"use client";

import React, { useState, useEffect } from "react";
import { Profile, Project, Experience, TechStack } from "@/types";
import { Button, Badge, Card } from "@/components/ui";
import { FaGithub, FaGlobe, FaEnvelope, FaExternalLinkAlt, FaCodeBranch } from "react-icons/fa";
import { ContactModal } from "@/components/modals/ContactModal";

export const MobileListView: React.FC = () => {
  const [profile, setProfile] = useState<Profile | null>(null);
  const [projects, setProjects] = useState<Project[]>([]);
  const [career, setCareer] = useState<Experience[]>([]);
  const [skills, setSkills] = useState<Record<string, TechStack[]>>({});
  const [loading, setLoading] = useState(true);
  const [isContactOpen, setIsContactOpen] = useState(false);

  useEffect(() => {
    fetchAllData();
  }, []);

  const fetchAllData = async () => {
    setLoading(true);
    try {
      const [profileRes, projectsRes, careerRes, skillsRes] = await Promise.all([
        fetch("/api/profile"),
        fetch("/api/projects"),
        fetch("/api/career"),
        fetch("/api/skills"),
      ]);

      const [profileData, projectsData, careerData, skillsData] = await Promise.all([
        profileRes.json(),
        projectsRes.json(),
        careerRes.json(),
        skillsRes.json(),
      ]);

      if (profileData.success) setProfile(profileData.data);
      if (projectsData.success) setProjects(projectsData.data);
      if (careerData.success) setCareer(careerData.data);
      if (skillsData.success) setSkills(skillsData.data);
    } catch (error) {
      console.error("Failed to fetch data:", error);
    } finally {
      setLoading(false);
    }
  };

  const getProficiencyVariant = (
    proficiency: string
  ): "expert" | "advanced" | "intermediate" | "basic" => {
    const map: Record<string, "expert" | "advanced" | "intermediate" | "basic"> = {
      Expert: "expert",
      Advanced: "advanced",
      Intermediate: "intermediate",
      Basic: "basic",
    };
    return map[proficiency] || "basic";
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background-darker font-display text-white flex items-center justify-center">
        <div className="text-center">
          <div className="text-primary-cyan text-lg mb-2">Loading...</div>
          <div className="text-text-dim text-sm">Initializing mobile view</div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background-darker font-display text-white">
      {/* CRT Overlay */}
      <div className="fixed inset-0 crt-overlay z-50 pointer-events-none opacity-30"></div>

      {/* Header */}
      <header className="sticky top-0 z-40 bg-background-dark/90 backdrop-blur-md border-b border-border-color px-4 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-primary-cyan text-2xl">◆</span>
            <div>
              <h1 className="text-white text-sm font-bold uppercase tracking-tight">
                Developer Portfolio
              </h1>
              <p className="text-[9px] text-primary-cyan font-mono tracking-widest">
                MOBILE_VIEW: v1.0
              </p>
            </div>
          </div>
          <Button
            variant="primary"
            size="sm"
            onClick={() => setIsContactOpen(true)}
            className="text-xs"
          >
            Contact
          </Button>
        </div>
      </header>

      {/* Content */}
      <div className="px-4 py-6 space-y-8 pb-20">
        {/* Profile Section */}
        {profile && (
          <section className="space-y-4">
            <div className="flex items-center gap-2 mb-4">
              <span className="text-primary-cyan">▶</span>
              <h2 className="text-white text-xl font-bold uppercase tracking-wider">
                Profile
              </h2>
            </div>

            <Card variant="glass" className="p-4">
              <div className="flex items-start gap-4 mb-4">
                {profile.avatar && (
                  <div className="w-16 h-16 rounded-full border-2 border-primary-cyan/50 overflow-hidden flex-shrink-0">
                    <img
                      src={profile.avatar}
                      alt={profile.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}
                <div className="flex-1">
                  <h3 className="text-white text-lg font-bold mb-1 glow-text">
                    {profile.name}
                  </h3>
                  <p className="text-text-dim text-sm leading-relaxed">
                    {profile.introduction}
                  </p>
                </div>
              </div>

              {/* Contact Links */}
              <div className="flex flex-wrap gap-2">
                <a
                  href={`mailto:${profile.contactEmail}`}
                  className="inline-flex items-center gap-2 px-3 py-1.5 bg-surface-dark border border-primary-cyan/30 rounded-lg text-xs text-primary-cyan hover:bg-primary-cyan/10 transition-all"
                >
                  <FaEnvelope />
                  Email
                </a>
                {profile.githubLink && (
                  <a
                    href={profile.githubLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-3 py-1.5 bg-surface-dark border border-primary-cyan/30 rounded-lg text-xs text-primary-cyan hover:bg-primary-cyan/10 transition-all"
                  >
                    <FaGithub />
                    GitHub
                  </a>
                )}
                {profile.blogLink && (
                  <a
                    href={profile.blogLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-3 py-1.5 bg-surface-dark border border-primary-cyan/30 rounded-lg text-xs text-primary-cyan hover:bg-primary-cyan/10 transition-all"
                  >
                    <FaGlobe />
                    Blog
                  </a>
                )}
              </div>
            </Card>
          </section>
        )}

        {/* Career Timeline */}
        <section className="space-y-4">
          <div className="flex items-center gap-2 mb-4">
            <span className="text-primary-cyan">▶</span>
            <h2 className="text-white text-xl font-bold uppercase tracking-wider">
              Career
            </h2>
          </div>

          <div className="space-y-3">
            {career.map((exp) => (
              <Card key={exp.id} variant="glass" className="p-4">
                <div className="flex items-start justify-between mb-2">
                  <div className="flex-1">
                    <h3 className="text-white font-bold text-sm">{exp.company}</h3>
                    <p className="text-primary-cyan text-xs">{exp.position}</p>
                  </div>
                  <Badge variant="default" className="text-[10px] ml-2">
                    {exp.type}
                  </Badge>
                </div>
                <div className="text-[10px] text-text-dim font-mono mb-2">
                  {exp.startDate} ~ {exp.endDate || "Present"}
                </div>
                <p className="text-text-dim text-xs leading-relaxed whitespace-pre-line">
                  {exp.description}
                </p>
              </Card>
            ))}
          </div>
        </section>

        {/* Skills */}
        <section className="space-y-4">
          <div className="flex items-center gap-2 mb-4">
            <span className="text-primary-cyan">▶</span>
            <h2 className="text-white text-xl font-bold uppercase tracking-wider">
              Skills
            </h2>
          </div>

          <div className="space-y-4">
            {Object.entries(skills).map(([category, categorySkills]) => (
              <div key={category}>
                <h3 className="text-text-dim text-xs font-bold uppercase tracking-widest mb-2">
                  {category}
                </h3>
                <div className="grid grid-cols-2 gap-2">
                  {categorySkills.map((skill) => (
                    <Card
                      key={skill.id}
                      variant="glass"
                      className="p-2 flex items-center justify-between"
                    >
                      <span className="text-white text-xs truncate">
                        {skill.name}
                      </span>
                      <Badge
                        variant={getProficiencyVariant(skill.proficiency)}
                        className="text-[9px] ml-1"
                      >
                        {skill.proficiency.slice(0, 3)}
                      </Badge>
                    </Card>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Projects */}
        <section className="space-y-4">
          <div className="flex items-center gap-2 mb-4">
            <span className="text-primary-cyan">▶</span>
            <h2 className="text-white text-xl font-bold uppercase tracking-wider">
              Projects
            </h2>
          </div>

          <div className="space-y-4">
            {projects.map((project) => (
              <Card key={project.id} variant="glass" className="p-4">
                {/* Cover Image */}
                {project.coverImage && (
                  <div className="w-full h-40 mb-3 rounded-lg overflow-hidden bg-surface-dark">
                    <img
                      src={project.coverImage}
                      alt={project.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}

                {/* Title & Subtitle */}
                <div className="mb-3">
                  <h3 className="text-white font-bold text-base mb-1">
                    {project.title}
                  </h3>
                  <p className="text-primary-cyan text-xs mb-1">
                    {project.subtitle}
                  </p>
                  <p className="text-text-dim text-[10px] font-mono">
                    {project.dateRange}
                  </p>
                </div>

                {/* Tech Tags */}
                <div className="flex flex-wrap gap-1.5 mb-3">
                  {project.techTags.map((tag, idx) => (
                    <Badge key={idx} variant="default" className="text-[10px]">
                      {tag}
                    </Badge>
                  ))}
                </div>

                {/* Description */}
                <p className="text-text-dim text-xs leading-relaxed mb-3">
                  {project.description}
                </p>

                {/* Links */}
                <div className="flex gap-2">
                  {project.demoUrl && (
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1"
                    >
                      <Button variant="primary" size="sm" className="w-full text-xs">
                        <FaExternalLinkAlt className="mr-1" />
                        Demo
                      </Button>
                    </a>
                  )}
                  {project.repoUrl && (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1"
                    >
                      <Button variant="secondary" size="sm" className="w-full text-xs">
                        <FaCodeBranch className="mr-1" />
                        Repo
                      </Button>
                    </a>
                  )}
                </div>
              </Card>
            ))}
          </div>
        </section>
      </div>

      {/* Contact Modal */}
      <ContactModal isOpen={isContactOpen} onClose={() => setIsContactOpen(false)} />

      {/* Footer */}
      <footer className="fixed bottom-0 left-0 right-0 h-8 bg-background-dark border-t border-border-color px-4 flex items-center justify-between text-[9px] font-mono tracking-wider text-text-dim z-30">
        <span className="flex items-center gap-2">
          <span className="size-1.5 bg-green-500 rounded-full animate-pulse"></span>
          ONLINE
        </span>
        <span className="text-primary-cyan">MOBILE_VIEW</span>
      </footer>
    </div>
  );
};
