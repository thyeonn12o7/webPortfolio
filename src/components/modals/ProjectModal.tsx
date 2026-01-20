"use client";

import React, { useState, useEffect } from "react";
import { Modal, Badge, Button } from "@/components/ui";
import { Project } from "@/types";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

interface ProjectModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({
  isOpen,
  onClose,
}) => {
  const [projects, setProjects] = useState<Project[]>([]);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (isOpen) {
      fetchProjects();
    }
  }, [isOpen]);

  const fetchProjects = async () => {
    setLoading(true);
    try {
      const response = await fetch("/api/projects");
      const data = await response.json();
      if (data.success) {
        setProjects(data.data);
        if (data.data.length > 0) {
          setSelectedProject(data.data[0]);
        }
      }
    } catch (error) {
      console.error("Failed to fetch projects:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Project Gallery" size="xl">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 min-h-[500px]">
        {/* Left: Project List */}
        <div className="lg:col-span-1 border-r border-primary-cyan/20 pr-4">
          <h3 className="text-primary-cyan text-sm font-bold uppercase tracking-widest mb-4">
            All Projects
          </h3>
          <div className="space-y-3 max-h-[500px] overflow-y-auto custom-scrollbar">
            {loading ? (
              <div className="text-text-dim">Loading...</div>
            ) : (
              projects.map((project) => (
                <button
                  key={project.id}
                  onClick={() => setSelectedProject(project)}
                  className={`w-full text-left p-3 rounded-lg border transition-all ${
                    selectedProject?.id === project.id
                      ? "bg-primary-cyan/10 border-primary-cyan/50 shadow-lg"
                      : "bg-surface-dark/50 border-border-color hover:border-primary-cyan/30"
                  }`}
                >
                  <h4 className="text-white font-semibold text-sm mb-1">
                    {project.title}
                  </h4>
                  <p className="text-text-dim text-xs line-clamp-2">
                    {project.subtitle}
                  </p>
                  {project.isFixed && (
                    <span className="inline-block mt-2 px-2 py-0.5 bg-accent-magenta/20 text-accent-magenta text-[10px] rounded">
                      FEATURED
                    </span>
                  )}
                </button>
              ))
            )}
          </div>
        </div>

        {/* Right: Project Details */}
        <div className="lg:col-span-2">
          {loading ? (
            <div className="flex items-center justify-center h-full">
              <div className="text-text-dim">Loading project details...</div>
            </div>
          ) : selectedProject ? (
            <div className="space-y-6">
              {/* Hero Image */}
              {selectedProject.coverImage && (
                <div className="relative w-full h-64 rounded-lg overflow-hidden bg-surface-dark border border-primary-cyan/20">
                  <img
                    src={selectedProject.coverImage}
                    alt={selectedProject.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background-dark via-transparent to-transparent"></div>
                  <div className="absolute bottom-4 left-6">
                    <h1 className="text-white text-3xl font-black leading-tight tracking-tighter uppercase glow-text italic">
                      {selectedProject.title}
                    </h1>
                  </div>
                </div>
              )}

              {/* Project Info */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Mission */}
                <div className="md:col-span-2">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="text-primary-cyan text-xs">◆</span>
                    <h3 className="text-white text-base font-bold uppercase tracking-wider">
                      The Mission
                    </h3>
                  </div>
                  <p className="text-zinc-400 text-sm leading-relaxed font-light mb-4">
                    {selectedProject.description}
                  </p>
                  {selectedProject.content && (
                    <>
                      <div className="flex items-center gap-2 mb-3 mt-6">
                        <span className="text-accent-magenta text-xs">⚡</span>
                        <h3 className="text-white text-base font-bold uppercase tracking-wider">
                          Key Achievement
                        </h3>
                      </div>
                      <p className="text-zinc-300 text-sm leading-relaxed">
                        {selectedProject.content}
                      </p>
                    </>
                  )}
                </div>

                {/* Tech Stack */}
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <span className="text-primary-cyan text-xs">⚙</span>
                    <h3 className="text-white text-base font-bold uppercase tracking-wider">
                      Tech Stack
                    </h3>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.techTags.map((tech, index) => (
                      <Badge key={index} variant="default">
                        {tech}
                      </Badge>
                    ))}
                  </div>

                  {/* Date Range */}
                  <div className="mt-6">
                    <div className="text-text-dim text-xs uppercase mb-1">
                      Timeline
                    </div>
                    <div className="text-white text-sm font-mono">
                      {selectedProject.dateRange}
                    </div>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-3 pt-4">
                {selectedProject.demoUrl && (
                  <Button
                    variant="primary"
                    className="flex-1"
                    onClick={() =>
                      window.open(selectedProject.demoUrl, "_blank")
                    }
                  >
                    <FaExternalLinkAlt className="mr-2" />
                    Launch Demo
                  </Button>
                )}
                {selectedProject.repoUrl && (
                  <Button
                    variant="secondary"
                    className="flex-1"
                    onClick={() =>
                      window.open(selectedProject.repoUrl, "_blank")
                    }
                  >
                    <FaGithub className="mr-2" />
                    View Source
                  </Button>
                )}
              </div>
            </div>
          ) : (
            <div className="flex items-center justify-center h-full text-text-dim">
              No project selected
            </div>
          )}
        </div>
      </div>
    </Modal>
  );
};
