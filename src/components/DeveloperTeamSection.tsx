import React, { useState } from 'react';
import { LEAD_DEVELOPER, FEATURED_PROJECTS } from '../data/team';
import {
  playTapSound,
  playSelectSound,
  playSuccessChord,
} from '../utils/soundEffects';

export const DeveloperTeamSection: React.FC = () => {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [activeFeatureIdx, setActiveFeatureIdx] = useState<Record<string, number>>({});

  const handleCopyEmail = async () => {
    if (!LEAD_DEVELOPER.email) return;
    try {
      await navigator.clipboard.writeText(LEAD_DEVELOPER.email);
      playSuccessChord();
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      playTapSound();
      window.location.href = `mailto:${LEAD_DEVELOPER.email}`;
    }
  };

  return (
    <section
      id="developer"
      className="py-16 px-4 sm:px-6 lg:px-8 bg-slate-50 border-t border-slate-200"
    >
      <div className="max-w-5xl mx-auto space-y-12">
        {/* Section Header */}
        <div className="text-center space-y-2">
          <span className="inline-block px-3.5 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-rose-100 text-rose-900">
            Meet the Developer
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Engineered by {LEAD_DEVELOPER.name}
          </h2>
          <p className="text-slate-600 max-w-2xl mx-auto text-sm sm:text-base">
            {LEAD_DEVELOPER.tagline}
          </p>
        </div>

        {/* Solo Developer Spotlight Card */}
        <div className="bg-white rounded-2xl shadow-lg border border-slate-200 overflow-hidden">
          <div className="h-2 bg-gradient-to-r from-[#6B1228] via-[#9B1D3B] to-[#C9972E]" />
          <div className="p-6 sm:p-8 flex flex-col md:flex-row gap-8 items-center md:items-start">
            {/* Avatar & Quick Badge */}
            <div className="flex flex-col items-center shrink-0">
              <div className="relative">
                <img
                  src={LEAD_DEVELOPER.photoUrl}
                  alt={LEAD_DEVELOPER.name}
                  className="w-36 h-36 sm:w-40 sm:h-40 rounded-2xl object-cover shadow-md ring-4 ring-rose-50"
                />
                <span className="absolute -bottom-2.5 left-1/2 -translate-x-1/2 whitespace-nowrap px-3 py-0.5 rounded-full text-xs font-semibold bg-[#6B1228] text-amber-100 shadow">
                  Solo Creator
                </span>
              </div>
              {LEAD_DEVELOPER.location && (
                <p className="mt-5 text-xs font-medium text-slate-500">
                  📍 {LEAD_DEVELOPER.location}
                </p>
              )}
            </div>

            {/* Bio, Skills & Links */}
            <div className="flex-1 text-center md:text-left space-y-4">
              <div>
                <h3 className="text-2xl font-bold text-slate-900">
                  {LEAD_DEVELOPER.name}
                </h3>
                <p className="text-sm font-semibold text-[#7A1631]">
                  {LEAD_DEVELOPER.role}
                </p>
                <p className="text-xs text-slate-500 mt-0.5">
                  {LEAD_DEVELOPER.program} • ID: {LEAD_DEVELOPER.studentId}
                </p>
              </div>

              {LEAD_DEVELOPER.bio && (
                <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                  {LEAD_DEVELOPER.bio}
                </p>
              )}

              {/* Tech Stack Pills */}
              {LEAD_DEVELOPER.skills && (
                <div className="flex flex-wrap justify-center md:justify-start gap-2 pt-1">
                  {LEAD_DEVELOPER.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1 rounded-lg text-xs font-medium bg-slate-100 text-slate-700 border border-slate-200"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              )}

              {/* Social & Contact Action Buttons */}
              <div className="flex flex-wrap justify-center md:justify-start gap-3 pt-2">
                {LEAD_DEVELOPER.githubUrl && (
                  <a
                    href={LEAD_DEVELOPER.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={playTapSound}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold bg-slate-900 text-white hover:bg-slate-800 transition"
                  >
                    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.44 9.8 8.21 11.39.6.11.82-.26.82-.58v-2.03c-3.34.73-4.04-1.61-4.04-1.61-.55-1.39-1.34-1.76-1.34-1.76-1.09-.75.08-.73.08-.73 1.2.09 1.84 1.24 1.84 1.24 1.07 1.83 2.81 1.3 3.49 1 .11-.78.42-1.3.76-1.6-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.13-.3-.54-1.52.12-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6.01 0c2.29-1.55 3.3-1.23 3.3-1.23.66 1.66.25 2.88.12 3.18.77.84 1.24 1.91 1.24 3.22 0 4.61-2.81 5.63-5.48 5.92.43.37.81 1.1.81 2.22v3.29c0 .32.22.7.83.58A12 12 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
                    </svg>
                    GitHub
                  </a>
                )}

                {LEAD_DEVELOPER.linkedinUrl && (
                  <a
                    href={LEAD_DEVELOPER.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={playTapSound}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold bg-[#0A66C2] text-white hover:bg-[#004182] transition"
                  >
                    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                    </svg>
                    LinkedIn
                  </a>
                )}

                {LEAD_DEVELOPER.email && (
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold bg-amber-50 text-amber-900 border border-amber-300 hover:bg-amber-100 transition cursor-pointer"
                  >
                    <span>{copiedEmail ? '✓ Email Copied!' : '✉️ Copy Email'}</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Other Deployed Projects Showcase */}
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <div>
              <h3 className="text-2xl font-bold text-slate-900">
                Other Deployed Projects
              </h3>
              <p className="text-sm text-slate-600">
                Explore more live campus applications built & deployed by {LEAD_DEVELOPER.name}.
              </p>
            </div>
            <span className="text-xs font-medium text-slate-500">
              {FEATURED_PROJECTS.length} Live Project{FEATURED_PROJECTS.length > 1 ? 's' : ''}
            </span>
          </div>

          <div className="space-y-6">
            {FEATURED_PROJECTS.map((project) => {
              const selectedTab = activeFeatureIdx[project.id] ?? 0;
              const currentFeature = project.features[selectedTab];

              return (
                <div
                  key={project.id}
                  className="bg-white rounded-2xl shadow-md border border-slate-200 overflow-hidden hover:shadow-lg transition"
                >
                  <div className="grid grid-cols-1 lg:grid-cols-12">
                    {/* Project Poster / Preview */}
                    {project.imageUrl && (
                      <div className="lg:col-span-5 bg-[#FAF4EC] flex items-center justify-center p-4 border-b lg:border-b-0 lg:border-r border-slate-200">
                        <img
                          src={project.imageUrl}
                          alt={`${project.title} preview`}
                          className="w-full max-h-80 object-contain rounded-xl shadow-sm"
                        />
                      </div>
                    )}

                    {/* Project Details */}
                    <div
                      className={`${
                        project.imageUrl ? 'lg:col-span-7' : 'lg:col-span-12'
                      } p-6 sm:p-7 flex flex-col justify-between space-y-5`}
                    >
                      <div className="space-y-3">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-800 border border-emerald-200">
                            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                            {project.badge}
                          </span>
                          <span className="text-xs font-semibold italic text-[#7A1631]">
                            {project.tagline}
                          </span>
                        </div>

                        <div>
                          <h4 className="text-2xl font-extrabold text-slate-900">
                            {project.title}
                          </h4>
                          <p className="text-sm font-medium text-slate-600">
                            {project.subtitle}
                          </p>
                        </div>

                        <p className="text-sm text-slate-600 leading-relaxed">
                          {project.description}
                        </p>

                        {project.credit && (
                          <p className="text-xs font-medium text-slate-500 bg-slate-50 px-3 py-2 rounded-lg border border-slate-100">
                            🎓 {project.credit}
                          </p>
                        )}

                        {/* Interactive Feature Tabs */}
                        {project.features.length > 0 && (
                          <div className="pt-2 space-y-3">
                            <div className="flex flex-wrap gap-1.5">
                              {project.features.map((feat, idx) => {
                                const isActive = idx === selectedTab;
                                return (
                                  <button
                                    key={feat.title}
                                    type="button"
                                    onClick={() => {
                                      playSelectSound();
                                      setActiveFeatureIdx((prev) => ({
                                        ...prev,
                                        [project.id]: idx,
                                      }));
                                    }}
                                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer ${
                                      isActive
                                        ? 'bg-[#6B1228] text-white shadow-sm'
                                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                                    }`}
                                  >
                                    {feat.title}
                                  </button>
                                );
                              })}
                            </div>

                            {currentFeature && (
                              <ul className="space-y-1.5 bg-slate-50 rounded-xl p-3.5 border border-slate-200 text-xs sm:text-sm text-slate-700">
                                {currentFeature.points.map((point) => (
                                  <li key={point} className="flex items-start gap-2">
                                    <span className="text-[#9B1D3B] font-bold mt-0.5">•</span>
                                    <span>{point}</span>
                                  </li>
                                ))}
                              </ul>
                            )}
                          </div>
                        )}
                      </div>

                      {/* Tech Stack & Launch CTA */}
                      <div className="pt-3 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div className="flex flex-wrap gap-1.5">
                          {project.techStack.map((tech) => (
                            <span
                              key={tech}
                              className="px-2.5 py-0.5 rounded-md text-[11px] font-semibold bg-amber-50 text-amber-900 border border-amber-200"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>

                        <div className="flex items-center gap-2 shrink-0">
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={playTapSound}
                            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-semibold bg-[#6B1228] text-white hover:bg-[#520D1E] transition shadow-sm"
                          >
                            Launch Live App ↗
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default DeveloperTeamSection;
