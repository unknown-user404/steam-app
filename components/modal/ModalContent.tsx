import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

interface ModalContentProps {
  title: string;
  description: string;
}

export default function ModalContent({
  title,
  description,
}: ModalContentProps) {
  return (
    <section className="space-y-3">
      <h2 className="text-xl font-bold">{title}</h2>
      <div className="leading-relaxed text-slate-700 dark:text-slate-300">
        <div className="space-y-4 text-slate-700 dark:text-slate-300">
          {/* 説明文の Markdown を React の要素に変換する。remarkGfm で表などに対応し、components で見出しやリストの見た目を指定する。 */}
          <ReactMarkdown
            remarkPlugins={[remarkGfm]}
            components={{
              h2: ({ children }) => (
                <h2 className="border-b border-slate-200 pb-2 text-xl font-bold dark:border-slate-700">
                  {children}
                </h2>
              ),
              h3: ({ children }) => (
                <h3 className="border-l-4 border-blue-500 pl-3 text-lg font-semibold">
                  {children}
                </h3>
              ),
              p: ({ children }) => <p className="leading-7">{children}</p>,
              ul: ({ children }) => (
                <ul className="list-disc space-y-1 pl-6 marker:text-blue-600">
                  {children}
                </ul>
              ),
            }}
          >
            {description}
          </ReactMarkdown>
        </div>
      </div>
    </section>
  );
}
