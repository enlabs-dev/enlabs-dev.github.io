import React, {useState} from 'react';
import {ChevronDown, ChevronRight} from 'lucide-react';
import {AppLink} from '../../lib/router';

type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'muted';
type ButtonSize = 'sm' | 'md' | 'lg';

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    'bg-[var(--accent)] text-white hover:bg-[var(--accent-hover)] active:translate-y-[0.5px] border border-transparent disabled:opacity-55 disabled:pointer-events-none',
  secondary:
    'bg-[var(--bg-surface)] text-[var(--text-primary)] border border-[var(--border)] hover:border-[var(--border-strong)] hover:bg-[var(--bg-subtle)] active:translate-y-[0.5px] disabled:opacity-55 disabled:pointer-events-none',
  ghost:
    'bg-transparent text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-subtle)] border border-transparent disabled:opacity-55 disabled:pointer-events-none',
  muted:
    'bg-[var(--bg-subtle)] text-[var(--text-secondary)] border border-[var(--border)] cursor-not-allowed',
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: 'h-9 px-3.5 text-[13px] gap-1.5 rounded-md',
  md: 'h-10 px-4.5 text-[14px] gap-2 rounded-md',
  lg: 'h-11 px-5 text-[14px] gap-2 rounded-md',
};

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
}

export function Button({
  variant = 'primary',
  size = 'md',
  className = '',
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      className={`inline-flex items-center justify-center font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${variantClasses[variant]} ${sizeClasses[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}

export interface LinkButtonProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  to: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  external?: boolean;
}

export function LinkButton({
  to,
  variant = 'primary',
  size = 'md',
  external = false,
  className = '',
  children,
  ...props
}: LinkButtonProps) {
  const classes = `inline-flex items-center justify-center font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${variantClasses[variant]} ${sizeClasses[size]} ${className}`;
  if (external) {
    return (
      <a href={to} target="_blank" rel="noopener noreferrer" className={classes} {...props}>
        {children}
      </a>
    );
  }
  return (
    <AppLink to={to} className={classes} {...props}>
      {children}
    </AppLink>
  );
}

export interface BreadcrumbItem {
  label: string;
  to?: string;
}

export function Breadcrumbs({items}: {items: BreadcrumbItem[]}) {
  return (
    <nav aria-label="Breadcrumb" className="mb-6">
      <ol className="flex flex-wrap items-center gap-1.5 text-[13px] text-[var(--text-secondary)]">
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li key={`${item.label}-${idx}`} className="inline-flex items-center gap-1.5">
              {idx > 0 && (
                <ChevronRight className="h-3.5 w-3.5 opacity-60 shrink-0" aria-hidden="true" />
              )}
              {isLast || !item.to ? (
                <span
                  aria-current={isLast ? 'page' : undefined}
                  className={isLast ? 'text-[var(--text-primary)] font-medium' : ''}
                >
                  {item.label}
                </span>
              ) : (
                <AppLink
                  to={item.to}
                  className="hover:text-[var(--text-primary)] transition-colors"
                >
                  {item.label}
                </AppLink>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

export interface AccordionItemData {
  id: string;
  question: string;
  answer: string;
}

export function AccordionList({items}: {items: AccordionItemData[]}) {
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);

  return (
    <div className="divide-y divide-[var(--border)] border-y border-[var(--border)]">
      {items.map((item) => {
        const isOpen = openId === item.id;
        return (
          <div key={item.id}>
            <h3>
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={`acc-panel-${item.id}`}
                id={`acc-btn-${item.id}`}
                onClick={() => setOpenId(isOpen ? null : item.id)}
                className="flex w-full items-center justify-between gap-4 py-5 text-left text-[15px] sm:text-[16px] font-medium text-[var(--text-primary)] hover:text-[var(--accent)] transition-colors duration-150"
              >
                <span>{item.question}</span>
                <ChevronDown
                  className={`h-4 w-4 shrink-0 text-[var(--text-secondary)] transition-transform duration-150 ${
                    isOpen ? 'rotate-180 text-[var(--accent)]' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>
            </h3>
            <div
              id={`acc-panel-${item.id}`}
              role="region"
              aria-labelledby={`acc-btn-${item.id}`}
              hidden={!isOpen}
              className="pb-5 pr-8 text-[15px] leading-relaxed text-[var(--text-secondary)]"
            >
              {item.answer}
            </div>
          </div>
        );
      })}
    </div>
  );
}

export function Notice({
  tone = 'info',
  title,
  children,
  className = '',
}: {
  tone?: 'info' | 'warning' | 'success' | 'danger';
  title?: string;
  children: React.ReactNode;
  className?: string;
}) {
  const toneStyles: Record<string, string> = {
    info: 'bg-[var(--bg-surface)] border-[var(--border)] text-[var(--text-secondary)]',
    warning: 'bg-[var(--warning-bg)] border-[var(--border)] text-[var(--text-primary)]',
    success: 'bg-[var(--success-bg)] border-[var(--border)] text-[var(--text-primary)]',
    danger: 'bg-[var(--danger-bg)] border-[var(--border)] text-[var(--text-primary)]',
  };

  const titleStyles: Record<string, string> = {
    info: 'text-[var(--text-primary)]',
    warning: 'text-[var(--warning)]',
    success: 'text-[var(--success)]',
    danger: 'text-[var(--danger)]',
  };

  return (
    <div
      role={tone === 'danger' || tone === 'warning' ? 'alert' : 'status'}
      className={`rounded-lg border p-4 text-[14px] leading-relaxed ${toneStyles[tone]} ${className}`}
    >
      {title && <p className={`mb-1 font-medium ${titleStyles[tone]}`}>{title}</p>}
      <div>{children}</div>
    </div>
  );
}

export function EmptyState({
  title,
  description,
  action,
}: {
  title: string;
  description: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="rounded-lg border border-dashed border-[var(--border-strong)] bg-[var(--bg-surface)] px-6 py-12 text-center">
      <p className="text-[15px] font-medium text-[var(--text-primary)]">{title}</p>
      <p className="mx-auto mt-1.5 max-w-md text-[14px] text-[var(--text-secondary)]">
        {description}
      </p>
      {action && <div className="mt-5 flex justify-center">{action}</div>}
    </div>
  );
}
