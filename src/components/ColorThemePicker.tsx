"use client";

export interface ColorTheme {
  name: string;
  value: string; // HSL value
}

interface ColorThemePickerProps {
  themes: ColorTheme[];
  activeColor: string;
  onColorChange: (color: string) => void;
}

export default function ColorThemePicker({ themes, activeColor, onColorChange }: ColorThemePickerProps) {
  return (
    <div className="flex items-center gap-3">
      <span className="text-xs font-medium text-neutral-500">Accent Color:</span>
      <div className="flex gap-2">
        {themes.map((theme) => (
          <button
            key={theme.name}
            onClick={() => onColorChange(theme.value)}
            title={theme.name}
            className={`w-6 h-6 rounded-full border-2 transition-all duration-200 ${
              activeColor === theme.value
                ? "border-blue-500 scale-110 shadow-md"
                : "border-neutral-300 hover:scale-105 hover:border-neutral-400"
            }`}
            style={{ backgroundColor: `hsl(${theme.value})` }}
          />
        ))}
      </div>
    </div>
  );
}
