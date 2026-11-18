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
      <p className="whitespace-pre-wrap leading-relaxed text-slate-700 dark:text-slate-300">
        {description}
      </p>
    </section>
  );
}
