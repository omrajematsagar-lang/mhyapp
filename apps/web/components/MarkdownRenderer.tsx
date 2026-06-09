'use client';

import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

interface MarkdownRendererProps {
  content: string;
}

export default function MarkdownRenderer({ content }: MarkdownRendererProps) {
  return (
    <ReactMarkdown
      remarkPlugins={[remarkGfm]}
      components={{
        p({ children }) {
          return <p className="mt-2 leading-7 text-slate-700 dark:text-slate-200">{children}</p>;
        },
        code({ inline, className, children, ...props }) {
          return inline ? (
            <code className="rounded-md bg-slate-100 px-1 py-0.5 text-sm text-slate-800 dark:bg-slate-800 dark:text-slate-100" {...props}>
              {children}
            </code>
          ) : (
            <pre className="rounded-3xl bg-slate-900 p-4 text-sm text-slate-100" {...props}>
              <code className={className}>{children}</code>
            </pre>
          );
        },
        table({ children }) {
          return <table className="mt-4 w-full border-collapse text-sm text-slate-700 dark:text-slate-200">{children}</table>;
        },
        th({ children }) {
          return <th className="border border-slate-200 bg-slate-100 px-3 py-2 text-left font-semibold dark:border-slate-700 dark:bg-slate-800">{children}</th>;
        },
        td({ children }) {
          return <td className="border border-slate-200 px-3 py-2 dark:border-slate-700">{children}</td>;
        },
        h1({ children }) {
          return <h1 className="mt-6 text-2xl font-semibold text-slate-900 dark:text-white">{children}</h1>;
        },
        h2({ children }) {
          return <h2 className="mt-6 text-xl font-semibold text-slate-900 dark:text-white">{children}</h2>;
        }
      }}
    >
      {content}
    </ReactMarkdown>
  );
}
