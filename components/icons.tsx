import React from 'react';

export const PlusIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className={className || "h-6 w-6"}
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth={2}
  >
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
  </svg>
);

export const TrashIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className={className || "h-6 w-6"}
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth={2}
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
    />
  </svg>
);

export const TurkeyIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    viewBox="0 0 24 24" 
    fill="currentColor" 
    className={className || "w-6 h-6"}
  >
    <path d="M20.485 11.237c.523 0 .949.426.949.949s-.426.949-.949.949a.95.95 0 01-.949-.949c0-.523.426-.949.949-.949z"></path>
    <path fillRule="evenodd" d="M13.43 2.527a.75.75 0 01.32 1.002l-.08.093c-2.115 2.115-2.45 5.752-1.074 8.018a5.25 5.25 0 01-1.15 1.517.75.75 0 01-1.06 0l-3.374-3.373a.75.75 0 010-1.061l3.374-3.373a.75.75 0 011.06 0c.27.27.45.603.524.965.176.852.01 1.739-.338 2.535l.8-.8c.7-.7 1.41-1.259 2.14-1.68a.75.75 0 01.996.353c.07.16.05.35-.052.49l-1.62 2.228a.75.75 0 01-1.168.17l-2.02-1.464c-1.096-.794-2.46-.888-3.64-.291L3.9 12.791a.75.75 0 01-1.06-1.06l1.22-1.22c-1.38-1.74-1.48-4.04-.26-5.8 1.15-1.66 2.96-2.61 4.88-2.76.7-.05 1.4.03 2.08.22a8.25 8.25 0 014.73 3.647zM18.5 7.5a.75.75 0 01.75-.75h.01a.75.75 0 01.75.75v.01a.75.75 0 01-.75.75h-.01a.75.75 0 01-.75-.75v-.01z" clipRule="evenodd"></path>
    <path d="M13.25 21.413a.75.75 0 01-1.061-1.06l1.214-1.214c-.68-.89-1.204-1.89-1.573-2.946-.5-1.42.06-2.9.89-3.95l-1.213-1.213a.75.75 0 011.06-1.06l1.214 1.213c1.05-.83 2.53-1.39 3.95-.89 1.056.37 2.056.892 2.946 1.573l1.213-1.214a.75.75 0 011.061 1.06l-1.214 1.213a8.32 8.32 0 011.573 2.946c.5 1.42-.06 2.9-.89 3.95l1.213 1.213a.75.75 0 01-1.06 1.06l-1.214-1.213a8.32 8.32 0 01-2.946 1.573c-1.42.5-2.9-.06-3.95-.89l-1.213 1.214z"></path>
  </svg>
);

export const SparklesIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    className={className || "h-6 w-6"} 
    fill="none" 
    viewBox="0 0 24 24" 
    stroke="currentColor" 
    strokeWidth={2}
  >
    <path strokeLinecap="round" strokeLinejoin="round" d="M5 3v4M3 5h4M6 17v4m-2-2h4m1-12a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 01-1 1h-2a1 1 0 01-1-1V6zM5 14a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 01-1 1h-2a1 1 0 01-1-1v-2z" />
  </svg>
);

export const PencilIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg 
        xmlns="http://www.w3.org/2000/svg" 
        className={className || "h-6 w-6"} 
        fill="none" 
        viewBox="0 0 24 24" 
        stroke="currentColor" 
        strokeWidth={2}
    >
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.5L15.232 5.232z" />
    </svg>
);
