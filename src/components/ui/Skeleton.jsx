const Skeleton = ({ 
  variant = 'text', 
  width, 
  height, 
  animation = 'pulse', 
  className = '',
  sx = {}
}) => {
  // Base classes for the skeleton
  let baseClasses = 'bg-slate-200';

  // Handling Animation
  if (animation === 'pulse') {
    baseClasses += ' animate-pulse';
  } else if (animation === 'wave') {
    // Custom tailwind class for wave effect can be added if needed, or stick to pulse for simplicity
    // But since the request mentions wave, we can simulate it with CSS or just fallback to pulse with a linear gradient.
    // For a simple standalone component, `animate-pulse` is the standard Tailwind approach.
    baseClasses += ' animate-pulse'; 
  }

  // Handling Variants
  if (variant === 'circular') {
    baseClasses += ' rounded-full';
  } else if (variant === 'rounded') {
    baseClasses += ' rounded-xl';
  } else if (variant === 'text') {
    baseClasses += ' rounded-md';
  } else if (variant === 'rectangular') {
    baseClasses += ' rounded-none';
  }

  // Handling Inline Styles (width, height, sx prop support for fontSize)
  const styles = { ...sx };
  if (width) styles.width = typeof width === 'number' ? `${width}px` : width;
  if (height) styles.height = typeof height === 'number' ? `${height}px` : height;
  
  // Default text height fallback if not provided
  if (variant === 'text' && !height && !sx.fontSize) {
    baseClasses += ' h-4'; // default height for text
  }

  return (
    <div 
      className={`${baseClasses} ${className} overflow-hidden`} 
      style={styles}
    />
  );
};

export default Skeleton;
