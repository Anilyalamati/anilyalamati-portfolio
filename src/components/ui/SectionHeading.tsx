import { cn } from '../../lib/cn';

interface SectionHeadingProps {
  title: string;
  description?: string;
  align?: 'left' | 'center';
  className?: string;
}

export function SectionHeading({
  title,
  description,
  align = 'left',
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        'reveal-up mb-14 flex flex-col gap-4 sm:mb-20',
        align === 'center' && 'items-center text-center',
        className,
      )}
    >
      <h2 className="max-w-2xl text-4xl leading-[1.05] sm:text-5xl">{title}</h2>
      {description && (
        <p className="max-w-xl text-base text-ivory-dim sm:text-lg">{description}</p>
      )}
    </div>
  );
}
