"use client";

import React, { useState, useEffect } from "react";
import { Modal, Badge } from "@/components/ui";
import { Profile, Experience, TechStack } from "@/types";
import { FaGithub, FaGlobe, FaEnvelope } from "react-icons/fa";

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({
  isOpen,
  onClose,
}) => {
  const [profile, setProfile] = useState<Profile | null>(null);
  const [career, setCareer] = useState<Experience[]>([]);
  const [skills, setSkills] = useState<Record<string, TechStack[]>>({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (isOpen) {
      fetchData();
    }
  }, [isOpen]);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [profileRes, careerRes, skillsRes] = await Promise.all([
        fetch("/api/profile"),
        fetch("/api/career"),
        fetch("/api/skills"),
      ]);

      const [profileData, careerData, skillsData] = await Promise.all([
        profileRes.json(),
        careerRes.json(),
        skillsRes.json(),
      ]);

      if (profileData.success) setProfile(profileData.data);
      if (careerData.success) setCareer(careerData.data);
      if (skillsData.success) setSkills(skillsData.data);
    } catch (error) {
      console.error("Failed to fetch resume data:", error);
    } finally {
      setLoading(false);
    }
  };

  const getProficiencyVariant = (
    proficiency: string
  ): "expert" | "advanced" | "intermediate" | "basic" => {
    const map: Record<
      string,
      "expert" | "advanced" | "intermediate" | "basic"
    > = {
      Expert: "expert",
      Advanced: "advanced",
      Intermediate: "intermediate",
      Basic: "basic",
    };
    return map[proficiency] || "basic";
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Resume & Skills" size="xl">
      {loading ? (
        <div className="flex items-center justify-center min-h-[500px]">
          <div className="text-text-dim">Loading resume...</div>
        </div>
      ) : (
        <div className="space-y-8">
          {/* Profile Section */}
          {profile && (
            <div className="flex items-start gap-6 pb-6 border-b border-primary-cyan/20">
              {/* Avatar */}
              {profile.avatar && (
                <div className="w-24 h-24 rounded-full border-2 border-primary-cyan/50 overflow-hidden flex-shrink-0">
                  <img
                    src={profile.avatar}
                    alt={profile.name}
                    className="w-full h-full object-cover"
                  />
                </div>
              )}

              {/* Info */}
              <div className="flex-1">
                <h2 className="text-white text-2xl font-black mb-2 glow-text">
                  {profile.name}
                </h2>
                <p className="text-zinc-400 text-sm mb-4">
                  {profile.introduction}
                </p>

                {/* Contact Links */}
                <div className="flex flex-wrap gap-3">
                  <a
                    href={`mailto:${profile.contactEmail}`}
                    className="inline-flex items-center gap-2 px-3 py-1.5 bg-surface-dark border border-primary-cyan/30 rounded-lg text-xs text-primary-cyan hover:bg-primary-cyan/10 transition-all"
                  >
                    <FaEnvelope />
                    {profile.contactEmail}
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
              </div>
            </div>
          )}

          {/* Career Timeline */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="text-primary-cyan text-sm">◆</span>
              <h3 className="text-white text-lg font-bold uppercase tracking-wider">
                Career Timeline
              </h3>
            </div>

            <div className="space-y-4">
              {career.map((exp) => (
                <div
                  key={exp.id}
                  className="relative pl-6 pb-4 border-l-2 border-primary-cyan/30 last:border-l-0 last:pb-0"
                >
                  {/* Timeline dot */}
                  <div className="absolute -left-[5px] top-0 w-2.5 h-2.5 rounded-full bg-primary-cyan border-2 border-background-dark"></div>

                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h4 className="text-white font-bold">{exp.company}</h4>
                      <p className="text-primary-cyan text-sm">
                        {exp.position}
                      </p>
                    </div>
                    <div className="text-right text-xs text-text-dim">
                      <div className="font-mono">
                        {exp.startDate} ~ {exp.endDate || "Present"}
                      </div>
                      <Badge variant="default" className="mt-1">
                        {exp.type}
                      </Badge>
                    </div>
                  </div>

                  <p className="text-zinc-400 text-sm leading-relaxed whitespace-pre-line">
                    {exp.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Skills by Category */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="text-primary-cyan text-sm">⚙</span>
              <h3 className="text-white text-lg font-bold uppercase tracking-wider">
                Technical Skills
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {Object.entries(skills).map(([category, categorySkills]) => (
                <div key={category}>
                  <h4 className="text-text-dim text-xs font-bold uppercase tracking-widest mb-3">
                    {category}
                  </h4>
                  <div className="space-y-2">
                    {categorySkills.map((skill) => (
                      <div
                        key={skill.id}
                        className="flex items-center justify-between p-2 bg-surface-dark/50 rounded border border-border-color"
                      >
                        <span className="text-white text-sm">
                          {skill.name}
                        </span>
                        <Badge variant={getProficiencyVariant(skill.proficiency)}>
                          {skill.proficiency}
                        </Badge>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </Modal>
  );
};
