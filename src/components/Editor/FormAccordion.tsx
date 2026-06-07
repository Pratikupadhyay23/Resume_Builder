import React from 'react';
import { ChevronDown } from 'lucide-react';

interface FormAccordionProps {
  title: string;
  icon: React.ReactNode;
  isOpen: boolean;
  onToggle: () => void;
  children: React.ReactNode;
}

export const FormAccordion: React.FC<FormAccordionProps> = ({
  title,
  icon,
  isOpen,
  onToggle,
  children,
}) => {
  return (
    <div className="accordion">
      <button className="accordion-trigger" onClick={onToggle}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <div style={{ color: isOpen ? 'var(--border-focus)' : 'var(--text-muted)', display: 'flex', alignItems: 'center' }}>
            {icon}
          </div>
          <span style={{ fontSize: '0.95rem', fontWeight: 600 }}>{title}</span>
        </div>
        <ChevronDown className={`accordion-icon ${isOpen ? 'open' : ''}`} size={18} />
      </button>
      <div className={`accordion-content ${isOpen ? 'open' : ''}`}>
        {children}
      </div>
    </div>
  );
};
