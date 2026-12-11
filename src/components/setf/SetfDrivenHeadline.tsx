import { cn } from '@/lib/cn';

type SetfDrivenHeadlineSize = 'sm' | 'md' | 'lg' | 'email';

const SIZE_CLASSES: Record<SetfDrivenHeadlineSize, string> = {
  sm: 'text-lg font-bold leading-snug',
  md: 'text-2xl sm:text-3xl font-bold leading-tight',
  lg: 'text-3xl sm:text-4xl lg:text-[2.75rem] font-bold leading-tight',
  email: 'text-[22px] sm:text-[26px] font-bold leading-snug',
};

const SCRIPT_CLASSES: Record<SetfDrivenHeadlineSize, string> = {
  sm: 'text-xl',
  md: 'text-3xl sm:text-4xl',
  lg: 'text-4xl sm:text-5xl lg:text-[3.25rem]',
  email: 'text-[28px] sm:text-[32px]',
};

interface SetfDrivenHeadlineProps {
  size?: SetfDrivenHeadlineSize;
  className?: string;
  /** White text on hero imagery */
  onDark?: boolean;
}

/** SETF corporate line — matches setf.com masthead (“driven” in script orange). */
export default function SetfDrivenHeadline({
  size = 'lg',
  className,
  onDark = false,
}: SetfDrivenHeadlineProps) {
  return (
    <h1
      className={cn(
        SIZE_CLASSES[size],
        onDark ? 'text-white' : 'text-[#222]',
        className
      )}
    >
      We&apos;re{' '}
      <span
        className={cn(
          'font-setf-script text-[#F5A12B] font-normal align-baseline',
          SCRIPT_CLASSES[size]
        )}
      >
        driven
      </span>{' '}
      to help you.
    </h1>
  );
}