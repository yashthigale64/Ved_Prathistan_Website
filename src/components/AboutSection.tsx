import { useState } from 'react';
import { BookOpen, Clock, GraduationCap, ShieldCheck } from 'lucide-react';
import { FACULTY_PROFILES, LEADERSHIP_PHOTOS } from '../data/siteInfo';
import { useI18n } from '../i18n/context';

type AboutTab = 'curriculum' | 'faculty' | 'admissions';

export function AboutSection() {
  const { t } = useI18n();
  const { about } = t;
  const [activeTab, setActiveTab] = useState<AboutTab>('curriculum');

  return (
    <section id="about" className="py-16 lg:py-20 bg-white border-b border-[#D4AF37]/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="max-w-3xl">
          <p className="text-xs sm:text-sm font-semibold uppercase tracking-widest text-[#D97706]">
            {about.kicker}
          </p>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-[#6D1D24] text-balance">
            {about.heading}
          </h2>
        </div>

        {/* History + Building Photo + At a Glance */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-7 space-y-5">
            {about.introParagraphs.map((para, i) => (
              <p key={i} className="text-base text-[#35251D]/90 leading-relaxed">
                {para}
              </p>
            ))}

            {/* Pathshala at a Glance Table */}
            <div className="pt-4">
              <h3 className="font-display text-xl font-bold text-[#6D1D24] mb-3">
                {about.atAGlanceTitle}
              </h3>
              <dl className="divide-y divide-[#D4AF37]/30 border border-[#D4AF37]/40 rounded-xl bg-[#FFF8E7]/60 overflow-hidden">
                {about.atAGlance.map((row, idx) => (
                  <div
                    key={idx}
                    className="px-4 py-3 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4"
                  >
                    <dt className="sm:col-span-5 text-sm font-semibold text-[#6D1D24]">
                      {row.label}
                    </dt>
                    <dd className="sm:col-span-7 text-sm text-[#35251D] tabular-nums">
                      {row.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-4">
            <figure className="rounded-xl overflow-hidden border border-[#D4AF37]/45 bg-[#FFF8E7] p-2">
              <img
                src="/images/org/building.jpg"
                alt={about.buildingAlt}
                referrerPolicy="no-referrer"
                className="w-full aspect-[3/2] object-cover rounded-lg"
              />
              <figcaption className="px-2 pt-2.5 pb-1 text-xs font-medium text-[#35251D]/80">
                {about.buildingCaption}
              </figcaption>
            </figure>

            <figure className="rounded-xl overflow-hidden border border-[#D4AF37]/45 bg-[#FFF8E7] p-2">
              <img
                src="/images/org/campus-view.jpg"
                alt={about.campusAlt}
                referrerPolicy="no-referrer"
                className="w-full aspect-[3/2] object-cover rounded-lg"
              />
              <figcaption className="px-2 pt-2.5 pb-1 text-xs font-medium text-[#35251D]/80">
                {about.campusCaption}
              </figcaption>
            </figure>
          </div>
        </div>

        {/* Vision, Mission & Values */}
        <div className="mt-14 pt-12 border-t border-[#D4AF37]/30">
          <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#6D1D24] mb-6">
            {about.visionMissionTitle}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {about.pillars.map((pillar, idx) => (
              <div
                key={idx}
                className="rounded-xl bg-[#FFF8E7] border border-[#D4AF37]/45 p-6"
              >
                <div className="text-xs font-semibold text-[#D97706] tabular-nums mb-2">
                  0{idx + 1}
                </div>
                <h4 className="font-display text-xl font-bold text-[#6D1D24]">
                  {pillar.title}
                </h4>
                <p className="mt-2.5 text-sm sm:text-base text-[#35251D]/90 leading-relaxed">
                  {pillar.body}
                </p>
              </div>
            ))}
          </div>

          {/* 8 Objectives */}
          <div className="mt-8 rounded-xl bg-[#FFF8E7]/50 border border-[#D4AF37]/35 p-6">
            <h4 className="font-display text-lg font-bold text-[#6D1D24] mb-4">
              {about.objectivesTitle}
            </h4>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-2.5 text-sm text-[#35251D]/90">
              {about.objectives.map((obj, idx) => (
                <li key={idx} className="flex items-start gap-2.5 leading-relaxed">
                  <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#D97706] shrink-0" />
                  <span>{obj}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Messages from Founder & Chief Acharya */}
        <div className="mt-14 pt-12 border-t border-[#D4AF37]/30">
          <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#6D1D24] mb-6">
            {about.messagesTitle}
          </h3>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {about.messages.map((msg, idx) => (
              <article
                key={idx}
                className="rounded-xl bg-[#FFF8E7] border border-[#D4AF37]/45 p-6 flex flex-col sm:flex-row gap-5 items-start"
              >
                <img
                  src={LEADERSHIP_PHOTOS[idx]}
                  alt={msg.name}
                  referrerPolicy="no-referrer"
                  className="w-28 sm:w-32 aspect-[3/4] object-cover rounded-lg border border-[#D4AF37]/50 shrink-0"
                />
                <div className="flex-1">
                  <p className="text-xs font-semibold text-[#D97706]">{msg.role}</p>
                  <h4 className="font-display text-lg sm:text-xl font-bold text-[#6D1D24] mt-0.5">
                    {msg.name}
                  </h4>
                  <blockquote className="mt-3 text-sm text-[#35251D]/90 leading-relaxed">
                    “{msg.quote}”
                  </blockquote>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Interactive Tabbed Prospectus Deep-Dive */}
        <div className="mt-14 pt-12 border-t border-[#D4AF37]/30">
          <div
            role="tablist"
            aria-label={about.tabsAriaLabel}
            className="inline-flex flex-wrap gap-1.5 p-1.5 rounded-xl bg-[#F5EBCD] border border-[#D4AF37]/40 mb-8"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'curriculum'}
              onClick={() => setActiveTab('curriculum')}
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                activeTab === 'curriculum'
                  ? 'bg-[#6D1D24] text-white shadow-xs'
                  : 'text-[#35251D] hover:text-[#6D1D24]'
              }`}
            >
              <BookOpen className="w-4 h-4 shrink-0" />
              <span>{about.tabs.curriculum}</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'faculty'}
              onClick={() => setActiveTab('faculty')}
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                activeTab === 'faculty'
                  ? 'bg-[#6D1D24] text-white shadow-xs'
                  : 'text-[#35251D] hover:text-[#6D1D24]'
              }`}
            >
              <Clock className="w-4 h-4 shrink-0" />
              <span>{about.tabs.faculty}</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'admissions'}
              onClick={() => setActiveTab('admissions')}
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                activeTab === 'admissions'
                  ? 'bg-[#6D1D24] text-white shadow-xs'
                  : 'text-[#35251D] hover:text-[#6D1D24]'
              }`}
            >
              <GraduationCap className="w-4 h-4 shrink-0" />
              <span>{about.tabs.admissions}</span>
            </button>
          </div>

          {/* Tab Panel 1: Curriculum */}
          {activeTab === 'curriculum' && (
            <div role="tabpanel" className="space-y-8">
              <p className="text-base text-[#35251D]/90 leading-relaxed max-w-4xl">
                {about.curriculum.intro}
              </p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {about.curriculum.phases.map((phase, idx) => (
                  <div
                    key={idx}
                    className="rounded-xl bg-[#FFF8E7] border border-[#D4AF37]/45 p-5"
                  >
                    <p className="text-xs font-semibold text-[#D97706] tabular-nums">
                      {phase.stage}
                    </p>
                    <p className="mt-2 text-sm sm:text-base font-medium text-[#35251D] leading-relaxed">
                      {phase.focus}
                    </p>
                  </div>
                ))}
              </div>

              <div>
                <h4 className="font-display text-xl font-bold text-[#6D1D24] mb-4">
                  {about.curriculum.complementaryTitle}
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {about.curriculum.complementary.map((subj, idx) => (
                    <div
                      key={idx}
                      className="rounded-xl bg-white border border-[#D4AF37]/40 p-5"
                    >
                      <h5 className="font-semibold text-[#6D1D24] text-base">
                        {subj.title}
                      </h5>
                      <p className="mt-1.5 text-sm text-[#35251D]/85 leading-relaxed">
                        {subj.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Tab Panel 2: Faculty & Daily Routine */}
          {activeTab === 'faculty' && (
            <div role="tabpanel" className="space-y-8">
              <p className="text-base text-[#35251D]/90 leading-relaxed max-w-4xl">
                {about.faculty.intro}
              </p>

              <div>
                <h4 className="font-display text-xl font-bold text-[#6D1D24] mb-4">
                  {about.faculty.teachersTitle}
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {about.faculty.members.map((member, idx) => {
                    const profile = FACULTY_PROFILES[idx];
                    return (
                      <article
                        key={profile?.id ?? idx}
                        className="rounded-xl bg-[#FFF8E7] border border-[#D4AF37]/45 p-5 flex items-start gap-4 h-full"
                      >
                        {profile?.photo ? (
                          <img
                            src={profile.photo}
                            alt={member.name}
                            referrerPolicy="no-referrer"
                            className="w-20 aspect-[3/4] object-cover rounded-lg border border-[#D4AF37]/50 shrink-0"
                          />
                        ) : (
                          <div
                            aria-hidden="true"
                            className="w-20 aspect-[3/4] rounded-lg border border-[#D4AF37]/60 bg-gradient-to-br from-[#6D1D24] to-[#4A1217] text-[#FFF8E7] shrink-0 flex items-center justify-center shadow-xs"
                          >
                            <div className="w-14 h-20 rounded border border-[#D4AF37]/40 flex items-center justify-center">
                              <span className="font-display text-lg font-bold tracking-wider text-[#FFF8E7]">
                                {profile?.initials ?? member.name.slice(0, 2).toUpperCase()}
                              </span>
                            </div>
                          </div>
                        )}
                        <div className="min-w-0 flex-1">
                          <p className="text-xs font-semibold text-[#D97706]">{member.role}</p>
                          <h5 className="font-display text-lg font-bold text-[#6D1D24] leading-snug mt-0.5">
                            {member.name}
                          </h5>
                          <dl className="mt-2.5 pt-2.5 border-t border-[#D4AF37]/25 space-y-1 text-xs">
                            {member.qualification && member.qualification.trim().length > 0 && (
                              <div className="leading-relaxed">
                                <dt className="inline font-semibold text-[#6D1D24]/85">
                                  {about.faculty.qualificationLabel}:{' '}
                                </dt>
                                <dd className="inline text-[#35251D]/85 tabular-nums">
                                  {member.qualification}
                                </dd>
                              </div>
                            )}
                            <div className="leading-relaxed">
                              <dt className="inline font-semibold text-[#6D1D24]/85">
                                {about.faculty.subjectLabel}:{' '}
                              </dt>
                              <dd className="inline font-medium text-[#35251D]">
                                {member.subjects}
                              </dd>
                            </div>
                          </dl>
                        </div>
                      </article>
                    );
                  })}
                </div>
              </div>

              <div>
                <h4 className="font-display text-xl font-bold text-[#6D1D24] mb-4">
                  {about.faculty.routineTitle}
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {about.faculty.routine.map((slot, idx) => (
                    <div
                      key={idx}
                      className="rounded-lg bg-[#FFF8E7]/60 border border-[#D4AF37]/35 px-4 py-3 flex items-baseline justify-between gap-3"
                    >
                      <span className="text-xs font-semibold text-[#6D1D24] tabular-nums shrink-0">
                        {slot.time}
                      </span>
                      <span className="text-sm text-[#35251D] text-right">
                        {slot.activity}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Tab Panel 3: Admissions, Fee Structure & Safety */}
          {activeTab === 'admissions' && (
            <div role="tabpanel" className="space-y-8">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="rounded-xl bg-[#FFF8E7] border border-[#D4AF37]/45 p-6">
                  <h4 className="font-display text-xl font-bold text-[#6D1D24] mb-4">
                    {about.admissions.eligibilityTitle}
                  </h4>
                  <ul className="space-y-2.5 text-sm text-[#35251D]/90">
                    {about.admissions.eligibility.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 leading-relaxed">
                        <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#D97706] shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-xl bg-[#FFF8E7] border border-[#D4AF37]/45 p-6">
                  <h4 className="font-display text-xl font-bold text-[#6D1D24] mb-4">
                    {about.admissions.feesTitle}
                  </h4>
                  <dl className="divide-y divide-[#D4AF37]/30">
                    {about.admissions.fees.map((fee, idx) => (
                      <div key={idx} className="py-2.5 flex items-center justify-between gap-4 text-sm">
                        <dt className="text-[#35251D] font-medium">{fee.item}</dt>
                        <dd className="font-semibold text-[#6D1D24] tabular-nums">
                          {fee.amount}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>

              <div>
                <h4 className="font-display text-xl font-bold text-[#6D1D24] mb-4">
                  {about.admissions.processTitle}
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {about.admissions.process.map((step) => (
                    <div
                      key={step.step}
                      className="rounded-xl bg-white border border-[#D4AF37]/40 p-5"
                    >
                      <div className="text-xs font-bold text-[#D97706] tabular-nums">
                        {step.step}
                      </div>
                      <h5 className="font-display text-lg font-bold text-[#6D1D24] mt-1">
                        {step.title}
                      </h5>
                      <p className="mt-2 text-sm text-[#35251D]/85 leading-relaxed">
                        {step.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-xl bg-[#FFF8E7]/70 border border-[#D4AF37]/40 p-5 flex items-start gap-3">
                <ShieldCheck className="w-5 h-5 text-[#6D1D24] shrink-0 mt-0.5" />
                <div>
                  <h5 className="font-semibold text-[#6D1D24] text-sm">
                    {about.admissions.facilitiesTitle}
                  </h5>
                  <p className="mt-1 text-sm text-[#35251D]/85 leading-relaxed">
                    {about.admissions.facilitiesNote}
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
