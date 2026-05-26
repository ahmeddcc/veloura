import { memo } from 'react';
import { Search, X } from 'lucide-react';
import { UI_TEXT } from '@/data/config';

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
}

const SearchBar = memo(function SearchBar({ value, onChange }: SearchBarProps) {
  return (
    <div className="relative mx-auto max-w-xl">
      <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-sm">
        <Search className="text-white/40" size={20} />
        <input
          type="text"
          placeholder={UI_TEXT.searchPlaceholder}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="flex-1 bg-transparent text-base outline-none placeholder:text-white/30"
        />
        {value && (
          <button
            onClick={() => onChange('')}
            className="rounded-full p-1 text-white/40 transition-colors hover:bg-white/10 hover:text-white"
          >
            <X size={16} />
          </button>
        )}
      </div>
    </div>
  );
});

export default SearchBar;
