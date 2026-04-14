'use client';

import { useState } from 'react';

interface Props {
  name: string;
  onSave: (name: string) => void;
}

export default function UserNameInput({ name, onSave }: Props) {
  const [input, setInput] = useState(name);
  const [editing, setEditing] = useState(!name);

  if (!editing && name) {
    return (
      <div className="flex items-center gap-3">
        <span className="text-lg">
          Welcome back, <span className="font-semibold text-emerald-700">{name}</span>!
        </span>
        <button
          onClick={() => setEditing(true)}
          className="text-sm text-gray-400 hover:text-gray-600 transition-colors"
        >
          edit
        </button>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-2">
      <input
        type="text"
        value={input}
        onChange={e => setInput(e.target.value)}
        onKeyDown={e => {
          if (e.key === 'Enter' && input.trim()) {
            onSave(input.trim());
            setEditing(false);
          }
        }}
        placeholder="What's your name?"
        className="px-4 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:border-transparent bg-white"
      />
      <button
        onClick={() => {
          if (input.trim()) {
            onSave(input.trim());
            setEditing(false);
          }
        }}
        className="px-4 py-2 bg-emerald-500 text-white rounded-xl text-sm font-medium hover:bg-emerald-600 transition-colors"
      >
        Save
      </button>
    </div>
  );
}
