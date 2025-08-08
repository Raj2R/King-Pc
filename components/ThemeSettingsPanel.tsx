import React from 'react';
import { type Theme, type ChatBackground } from '../types';
import { BackIcon } from './icons';

interface ThemeSettingsPanelProps {
    themes: { [key: string]: Theme };
    fonts: string[];
    currentTheme: string;
    currentFont: string;
    currentBackground: ChatBackground;
    onThemeChange: (themeName: string) => void;
    onFontChange: (fontName: string) => void;
    onBackgroundChange: (background: ChatBackground) => void;
    onBack: () => void;
}

const ThemeSettingsPanel: React.FC<ThemeSettingsPanelProps> = ({ 
    themes, fonts, currentTheme, currentFont, currentBackground, onThemeChange, onFontChange, onBackgroundChange, onBack 
}) => {

    const getThemeColor = (themeName: string) => themes[themeName]['--color-primary-500'];

    const backgroundOptions: { id: ChatBackground, name: string }[] = [
        { id: 'solid', name: 'Solid Color' },
        { id: 'hearts', name: 'Floating Hearts' },
    ];

    return (
        <div className="flex flex-col h-full bg-[var(--color-bg-main)] transition-colors duration-500">
            <header className="flex items-center p-4 border-b border-[var(--color-primary-100)] shadow-sm bg-[var(--color-primary-50)]/50">
                <button onClick={onBack} className="p-2 -ml-2 text-[var(--color-text-secondary)] hover:text-[var(--color-primary-500)] transition-colors rounded-full">
                    <BackIcon className="w-6 h-6" />
                </button>
                <h2 className="ml-3 font-semibold text-lg text-[var(--color-text-primary)]">Appearance</h2>
            </header>

            <main className="flex-1 overflow-y-auto p-6 space-y-8">
                <div>
                    <h3 className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[var(--color-primary-500)] to-[var(--color-secondary-500)] mb-4">
                        Color Theme
                    </h3>
                    <div className="flex items-center space-x-4">
                        {Object.keys(themes).map(themeName => (
                            <button
                                key={themeName}
                                onClick={() => onThemeChange(themeName)}
                                className={`w-12 h-12 rounded-full capitalize flex items-center justify-center border-4 transition-all ${currentTheme === themeName ? 'border-opacity-100 scale-110' : 'border-opacity-0'}`}
                                style={{ backgroundColor: getThemeColor(themeName), borderColor: getThemeColor(themeName) }}
                                aria-label={`Set ${themeName} theme`}
                            >
                                {currentTheme === themeName && (
                                    <div className="w-4 h-4 bg-white rounded-full"></div>
                                )}
                            </button>
                        ))}
                    </div>
                </div>

                <div>
                    <h3 className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[var(--color-primary-500)] to-[var(--color-secondary-500)] mb-4">
                        Font Style
                    </h3>
                    <div className="space-y-3">
                        {fonts.map(fontName => (
                            <button
                                key={fontName}
                                onClick={() => onFontChange(fontName)}
                                className={`w-full text-left p-4 rounded-xl transition-all ${currentFont === fontName ? 'bg-[var(--color-primary-500)] text-white shadow-lg' : 'bg-white/80 hover:bg-[var(--color-primary-100)]/50 text-gray-700'}`}
                                style={{ fontFamily: `'${fontName}', sans-serif` }}
                            >
                                <span className="font-semibold text-lg">{fontName}</span>
                                <p className={`text-sm ${currentFont === fontName ? 'text-white/80' : 'text-gray-500'}`}>Aa - The quick brown fox</p>
                            </button>
                        ))}
                    </div>
                </div>
                
                <div>
                    <h3 className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[var(--color-primary-500)] to-[var(--color-secondary-500)] mb-4">
                        Chat Background
                    </h3>
                    <div className="space-y-3">
                        {backgroundOptions.map(option => (
                            <button
                                key={option.id}
                                onClick={() => onBackgroundChange(option.id)}
                                className={`w-full text-left p-4 rounded-xl transition-all flex items-center justify-between ${currentBackground === option.id ? 'bg-[var(--color-primary-500)] text-white shadow-lg' : 'bg-white/80 hover:bg-[var(--color-primary-100)]/50 text-gray-700'}`}
                            >
                                <span className="font-semibold text-lg">{option.name}</span>
                                {currentBackground === option.id && (
                                    <div className="w-6 h-6 rounded-full border-2 border-white flex items-center justify-center flex-shrink-0">
                                        <div className="w-2.5 h-2.5 bg-white rounded-full"></div>
                                    </div>
                                )}
                            </button>
                        ))}
                    </div>
                </div>
            </main>
        </div>
    );
};

export default ThemeSettingsPanel;