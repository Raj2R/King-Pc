import React, { useMemo } from 'react';

const FloatingHearts: React.FC = () => {
    const hearts = useMemo(() => {
        const heartArray = [];
        const numHearts = 30;
        const heartEmojis = ['💝', '💖', '💞'];
        const colorPalette = [
            'var(--color-primary-300)',
            'var(--color-primary-400)',
            'var(--color-primary-500)',
            'var(--color-secondary-500)', // Fuchsia/Purple
        ];

        for (let i = 0; i < numHearts; i++) {
            const style: React.CSSProperties = {
                left: `${Math.random() * 100}%`,
                animationDuration: `${10 + Math.random() * 15}s`,
                animationDelay: `${Math.random() * 15}s`,
                fontSize: `${20 + Math.random() * 25}px`,
                color: colorPalette[Math.floor(Math.random() * colorPalette.length)],
                opacity: Math.random() * 0.6 + 0.3,
            };
            const emoji = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];
            
            heartArray.push(
                <div key={i} className="heart-shape" style={style}>
                    {emoji}
                </div>
            );
        }
        return heartArray;
    }, []);

    return <div className="absolute inset-0 w-full h-full pointer-events-none overflow-hidden z-0">{hearts}</div>;
};

export default FloatingHearts;