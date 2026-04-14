'use client';

interface Props {
  value: string;
  onChange: (value: string) => void;
}

export default function PreferencesInput({ value, onChange }: Props) {
  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-2">
        Tastes & Preferences
      </label>
      <textarea
        value={value}
        onChange={e => onChange(e.target.value)}
        placeholder="Tell us your vibe... e.g. 'I love spicy food, quick weeknight meals, Mediterranean flavors, comfort food'"
        rows={3}
        className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:border-transparent bg-white resize-none"
      />
    </div>
  );
}
