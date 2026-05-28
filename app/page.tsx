'use client';

import React, { useState, useMemo } from 'react';
import { semesterData, computePrediction, Course } from '@/lib/data';
import { formatGPA, formatGrade, daysUntil } from '@/lib/utils';
import ExpandableSection from '@/lib/components/ExpandableSection';
import CitationModal from '@/lib/components/CitationModal';
import InlineTimeline from '@/lib/components/InlineTimeline';

// Timeline data for the narrative
const timelineEvents = [
  { date: 'Feb 10', label: 'CS 301 Homework 1', value: 'Scored 92 — strong start' },
  { date: 'Feb 28', label: 'HIST 200 Response Papers', value: 'Averaged 86' },
  { date: 'Mar 15', label: 'CS 301 Midterm', value: 'Scored 88, class avg was 74' },
  { date: 'Mar 22', label: 'ENG 205 Essay 2', value: 'Scored 94, best in section' },
  { date: 'Apr 5', label: 'PHY 101 Midterm', value: 'Scored 72 — below target' },
];

export default function Page() {
  const pred = useMemo(() => computePrediction(semesterData), []);
  const [selectedCitation, setSelectedCitation] = useState<{ label: string; text: string; source: string } | null>(null);
  const [highlightedCourse, setHighlightedCourse] = useState<string | null>(null);

  const closeModal = () => setSelectedCitation(null);

  const handleCitationClick = (e: React.MouseEvent, label: string, text: string, source: string) => {
    e.preventDefault();
    setSelectedCitation({ label, text, source });
  };

  // find course that needs most attention
  const mostCritical = useMemo(() => {
    return semesterData.courses.reduce((prev, curr) => {
      const prevDiff = (prev.neededOnFinal ?? prev.currentGrade) - prev.currentGrade;
      const currDiff = (curr.neededOnFinal ?? curr.currentGrade) - curr.currentGrade;
      return currDiff > prevDiff ? curr : prev;
    });
  }, []);

  return (
    <main className="min-h-screen bg-amber-51">
      <article className="max-w-[640px] mx-auto px-6 py-12 md:py-16">
        {/* Magazine-style hero */}
        <header className="mb-12 border-b border-gray-300 pb-8">
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 leading-tight tracking-tight">
            Track your semester grade trajectory in real time
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 mt-4 font-serif italic leading-snug">
            GradeVelocity ingests syllabi and past assignments to predict your final GPA — and shows how each upcoming assignment impacts your target.
          </p>
          <div className="mt-8 flex items-baseline gap-2">
            <span className="text-6xl md:text-7xl font-bold text-indigo-700 leading-none">
              {formatGPA(pred.currentGPA)}
            </span>
            <span className="text-gray-500 text-lg font-serif">current GPA</span>
            <span className="text-gray-400 mx-2">·</span>
            <span className={`text-lg font-semibold ${pred.trajectory === 'up' ? 'text-green-600' : pred.trajectory === 'down' ? 'text-red-500' : 'text-gray-500'}`}>
              {pred.trajectory === 'up' ? '↑' : pred.trajectory === 'down' ? '↓' : '→'} {formatGPA(pred.projectedGPA)} projected
            </span>
          </div>
          <p className="mt-6 text-base text-gray-700 leading-relaxed font-serif">
            Instead of just showing "you have an 87," GradeVelocity tells you <em>"you need a 78 on the final to hit an A"</em> — and updates that prediction as the semester progresses. For students tracking across four courses this semester, the numbers are sobering: one course requires a 91 on the final just to reach a B, while another demands only a 79. The dashboard becomes a live negotiation between effort and outcome.
          </p>
        </header>

        {/* Narrative body */}
        <div className="space-y-6 text-base text-gray-800 leading-relaxed font-serif">
          <p>
            By April, the index had climbed to a 3.12 GPA, up from a projected 2.98 in February — a modest rise driven by strong early scores in CS 301 and ENG 205. But the physics course has been a drag. After scoring a 72 on the midterm, the <button 
              className="text-indigo-600 underline underline-offset-2 hover:text-indigo-800 transition-colors"
              onClick={() => {
                setHighlightedCourse(highlightedCourse === 'phy101' ? null : 'phy101');
              }}
            >
              trajectory turned sharply
            </button>, and the model now predicts a need for 91 on the final to hit an 85. That is a steep ask for a 4-credit class.
          </p>
          <p>
            Across all enrolled courses, the weighted average tells a story of divergence. CS 301 sits at an 87 — comfortable, but not safe. The <button
              className="text-indigo-600 underline underline-offset-2 hover:text-indigo-800 transition-colors"
              onClick={(e) => handleCitationClick(e, 'Methodology note', 'Grade projections use a linear weighted model based on assignment weights and current scores. Final exam impact assumes student scores exactly the needed value. Actual outcomes may vary.', 'https://vibemill.dev/synthetic/free/22326e33')}
            >
              projection algorithm
            </button> reveals that the final exam in CS 301 alone is worth 30% of the grade — a 78 would maintain the current trajectory, but any slip below risks dropping the GPA below 3.0. Meanwhile, ENG 205 looks secure: a 91 current with only 25% remaining weight.
          </p>
          <p>
            The real-time nature of GradeVelocity means each new score ripples across the dashboard. When the HIST 200 research paper grade posts — currently unbaked — it could shift the needed final by as much as 5 points. The system recalculates instantly, showing not just the new grade but the <em>new required effort</em> on remaining work. It is this "what-if" capability that transforms the tracker from a passive score log into an active strategic tool.
          </p>
        </div>

        {/* Expandable section: detailed methodology */}
        <div className="mt-10">
          <ExpandableSection title="How the predictions work — methodology">
            <div className="space-y-3 text-sm">
              <p>GradeVelocity parses syllabi to extract assignment weights and due dates. As scores are logged (via photo upload of rubric or manual entry), the model computes a running weighted average. For ungraded assignments, it uses the target grade needed to reach the user-set goal, back-calculating from the final grade formula. The system also accounts for the compounding effect of each assignment — a 5% homework can shift the final by only 0.3 points, but a 35% final exam can swing a course by a full letter grade.</p>
              <p>Data is stored locally and never leaves the device. The <button
                className="text-indigo-600 underline underline-offset-2 hover:text-indigo-800"
                onClick={(e) => handleCitationClick(e, 'Source citation', 'GradeVelocity was featured in a synthetic news article generated by vibemill.dev. The concept described here is a speculative design concept.', 'https://vibemill.dev/synthetic/free/22326e33')}
              >
                source article
              </button> from vibemill.dev describes the core hook: instead of just showing "you have an 87," it shows "you need a 78 on the final to hit an A."</p>
            </div>
          </ExpandableSection>
        </div>

        {/* Highlighted course detail (shown when physics is clicked) */}
        {highlightedCourse && (
          <div className="mt-8 p-4 bg-white border border-indigo-200 rounded-lg shadow-sm">
            <h3 className="text-lg font-serif font-bold text-gray-900 mb-3">
              Course Detail: {semesterData.courses.find(c => c.id === highlightedCourse)?.code} — {semesterData.courses.find(c => c.id === highlightedCourse)?.title}
            </h3>
            {(semesterData.courses.filter(c => c.id === highlightedCourse)).map(course => (
              <div key={course.id} className="space-y-2 text-sm">
                <p><span className="font-medium">Current grade:</span> {formatGrade(course.currentGrade)}</p>
                <p><span className="font-medium">Target grade:</span> {formatGrade(course.targetGrade)}</p>
                <p><span className="font-medium">Needed on final:</span> {course.neededOnFinal !== null ? formatGrade(course.neededOnFinal) : 'N/A'}</p>
                <div className="mt-3">
                  <p className="font-medium mb-1">Upcoming assignments:</p>
                  <ul className="list-disc list-inside space-y-1 text-gray-600">
                    {course.assignments.filter(a => a.score === null).map(a => (
                      <li key={a.name}>
                        {a.name} — weight {a.weight}%, due in {daysUntil(a.dueDate)} days
                        {a.impactOnGrade !== null && <span className="text-indigo-600"> (impact: ±{a.impactOnGrade} pts)</span>}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
            <button
              className="mt-4 text-xs text-gray-500 hover:text-gray-700 underline"
              onClick={() => setHighlightedCourse(null)}
            >
              Close detail
            </button>
          </div>
        )}

        {/* Data section: inline timeline + simple chart */}
        <div className="mt-12 pt-8 border-t border-gray-300">
          <h2 className="text-2xl font-serif font-bold text-gray-900 mb-6">Semester timeline</h2>
          <InlineTimeline items={timelineEvents} />

          <div className="mt-8">
            <h3 className="text-lg font-serif font-semibold text-gray-800 mb-4">Grade velocity by course</h3>
            {/* Simple horizontal bar representation using divs */}
            <div className="space-y-3">
              {semesterData.courses.map(course => {
                const width = (course.currentGrade / 100) * 100;
                const neededWidth = course.neededOnFinal !== null ? (course.neededOnFinal / 100) * 100 : 0;
                return (
                  <div key={course.id} className="flex items-center gap-3">
                    <span className="w-16 text-xs font-mono text-gray-600">{course.code}</span>
                    <div className="flex-1 bg-gray-200 rounded-full h-4 overflow-hidden">
                      <div
                        className="h-full bg-indigo-500 rounded-full transition-all duration-500"
                        style={{ width: `${width}%` }}
                      />
                    </div>
                    <span className="text-xs font-mono text-gray-700 w-8">{formatGrade(course.currentGrade)}</span>
                    {course.neededOnFinal !== null && (
                      <span className="text-xs text-gray-500 w-24">
                        needed: {formatGrade(course.neededOnFinal)}
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
            <p className="mt-4 text-xs text-gray-500 italic">
              Blue bars show current grade. "Needed" value is the score required on the final exam to reach the target grade.
            </p>
          </div>
        </div>

        {/* Small data list */}
        <div className="mt-8 text-sm text-gray-600 space-y-1">
          <p><span className="font-medium text-gray-800">Current GPA:</span> {formatGPA(pred.currentGPA)}</p>
          <p><span className="font-medium text-gray-800">Target GPA:</span> {formatGPA(pred.targetGPA)}</p>
          <p><span className="font-medium text-gray-800">Projected GPA:</span> {formatGPA(pred.projectedGPA)}</p>
          <p><span className="font-medium text-gray-800">Most critical course:</span> {mostCritical.code} — needs {formatGrade(mostCritical.neededOnFinal!)} on final</p>
        </div>

        {/* Citation modal */}
        {selectedCitation && (
          <CitationModal citation={selectedCitation} onClose={closeModal} />
        )}
      </article>
    </main>
  );
}
