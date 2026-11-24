
import React from 'react';
import { Link } from 'react-router';
import { STUDY_LIST } from '../data/studies';

export function StudySelector() {
  return (
    <div className="max-w-6xl mx-auto py-8 sm:py-12 px-4">
      <div className="text-center mb-12">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 border border-blue-200 text-blue-800 text-sm font-semibold mb-5">
          <span className="w-2 h-2 rounded-full bg-blue-600 animate-pulse"></span>
          JPMC Oncology Research Department
        </div>

        <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight mb-4">
          Informed Consent Portal
        </h1>

        <p className="text-slate-600 max-w-2xl mx-auto text-base sm:text-lg">
          Please select your research study to review the information and complete the informed consent form.
        </p>
      </div>

      <div className="flex justify-center mb-12">
        {STUDY_LIST.map((study) => (
          <Link
            key={study.id}
            to={study.path}
            className="w-full max-w-2xl bg-white rounded-2xl border border-slate-200 p-7 sm:p-10 shadow-md hover:shadow-xl hover:border-blue-300 hover:-translate-y-1 transition-all duration-300 group"
          >
            <div className="flex items-center justify-between mb-6">
              <div className="w-16 h-16 rounded-2xl bg-blue-50 text-blue-700 flex items-center justify-center text-xl font-extrabold border border-blue-100">
                p53
              </div>

              <span className="px-4 py-2 rounded-full bg-blue-50 text-blue-700 text-xs sm:text-sm font-bold">
                {study.badge}
              </span>
            </div>

            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 leading-snug mb-4 group-hover:text-blue-700 transition-colors">
              {study.title}
            </h2>

            <p className="text-slate-600 text-sm sm:text-base leading-relaxed mb-7">
              {study.subtitle}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 border-t border-slate-100 pt-6 mb-7">
              <div>
                <p className="text-xs text-slate-400 font-semibold uppercase mb-1">
                  Target Participants
                </p>
                <p className="text-sm font-medium text-slate-700">
                  {study.targetGroup}
                </p>
              </div>

              <div>
                <p className="text-xs text-slate-400 font-semibold uppercase mb-1">
                  Study Duration
                </p>
                <p className="text-sm font-medium text-slate-700">
                  {study.duration}
                </p>
              </div>
            </div>

            <div className="flex items-center justify-between bg-blue-600 text-white rounded-xl px-5 py-4 group-hover:bg-blue-700 transition-colors">
              <span className="font-semibold text-sm sm:text-base">
                Open Study Consent Form
              </span>
              <span className="text-xl">→</span>
            </div>
          </Link>
        ))}
      </div>

      <div className="bg-slate-100/80 rounded-xl p-5 sm:p-6 border border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="text-left">
          <p className="text-sm font-semibold text-slate-800">
            Are you a study administrator?
          </p>
          <p className="text-xs text-slate-500 mt-1">
            Access the admin panel to view participant records and manage consent submissions.
          </p>
        </div>

        <Link
          to="/admin"
          className="text-sm font-semibold px-5 py-3 bg-white text-slate-800 border border-slate-300 rounded-lg hover:bg-slate-50 shadow-sm transition-colors whitespace-nowrap"
        >
          Go to Admin Dashboard →
        </Link>
      </div>
    </div>
  );
}
