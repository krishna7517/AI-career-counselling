import React from 'react';

export const CourseIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 20 20"
        fill="currentColor"
        className={className}
    >
        <path d="M10.394 2.08a1 1 0 00-1.082.172l-7 5a1 1 0 00-.312.646v5.204a1 1 0 00.312.646l7 5A1 1 0 0010 19v-5.063l5-3.572V6.368a1 1 0 00-1-1H4.618L10 2.527V2a1 1 0 00-.394-.08zM14 6.368V10l-4 2.857v5.063l6.082-4.344A1 1 0 0017 12.92V7.08a1 1 0 00-.918-.996L14 6.368z" />
    </svg>
);