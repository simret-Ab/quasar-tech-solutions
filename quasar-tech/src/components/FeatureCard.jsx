import React from 'react'

export const FeatureCard = ({ title, description }) => (
  <div className="bg-slate-800 border border-slate-700 rounded-lg p-5 shadow-lg transition-all hover:-translate-y-1 hover:shadow-xl dark:bg-slate-100 dark:border-slate-300">
    <h3 className="text-lg font-semibold text-slate-100 dark:text-slate-900">{title}</h3>
    <p className="mt-2 text-sm text-slate-300 dark:text-slate-600">{description}</p>
  </div>
)
