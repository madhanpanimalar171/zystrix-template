import ScrollReveal from './ScrollReveal';

interface SectionTitleProps {
  label: string;
  title: string;
  gradientText?: string;
  description?: string;
  align?: 'center' | 'left';
}

export default function SectionTitle({
  label,
  title,
  gradientText,
  description,
  align = 'center',
}: SectionTitleProps) {
  const renderTitle = () => {
    if (gradientText && title.includes(gradientText)) {
      const parts = title.split(gradientText);
      return (
        <>
          {parts[0]}
          <span className="gradient-text">{gradientText}</span>
          {parts[1]}
        </>
      );
    }

    // Default: Highlight the last 1 or 2 words
    const words = title.split(' ');
    if (words.length > 2) {
      const mainWords = words.slice(0, -2).join(' ');
      const highlightWords = words.slice(-2).join(' ');
      return (
        <>
          {mainWords}{' '}
          <span className="gradient-text">{highlightWords}</span>
        </>
      );
    }

    return title;
  };

  return (
    <div
      className={`mb-16 md:mb-20 ${align === 'center' ? 'text-center' : 'text-left'}`}
    >
      <ScrollReveal>
        <span
          className="inline-block px-3.5 py-1.5 text-[11px] font-semibold tracking-[0.16em] uppercase rounded-full mb-5"
          style={{
            background: 'rgba(124,58,237,0.08)',
            border: '1px solid rgba(124,58,237,0.18)',
            color: '#a78bfa',
          }}
        >
          {label}
        </span>
      </ScrollReveal>

      <ScrollReveal delay={0.1}>
        <h2
          className={`font-display font-bold tracking-tight mb-5 ${
            align === 'center' ? 'max-w-3xl mx-auto' : 'max-w-2xl'
          }`}
          style={{
            fontSize: 'clamp(28px, 4vw, 48px)',
            lineHeight: 1.12,
            letterSpacing: '-0.025em',
          }}
        >
          {renderTitle()}
        </h2>
      </ScrollReveal>

      {description && (
        <ScrollReveal delay={0.2}>
          <p
            className={`text-text-secondary leading-relaxed ${
              align === 'center' ? 'max-w-xl mx-auto' : 'max-w-lg'
            }`}
            style={{
              fontSize: 'clamp(14px, 1.2vw, 17px)',
              lineHeight: 1.75,
            }}
          >
            {description}
          </p>
        </ScrollReveal>
      )}
    </div>
  );
}
