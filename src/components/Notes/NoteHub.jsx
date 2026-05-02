import { useState } from "react";
import { Plus, Trash2, FileText, Lightbulb } from "lucide-react";

function NoteHub({ notes = [], onAdd, onDelete }) {
  const [noteText, setNoteText] = useState("");

  const handleAdd = () => {
    if (!noteText.trim()) return;

    onAdd({
      id: Date.now(),
      text: noteText
    });

    setNoteText("");
  };

  return (
    <div className="bg-white rounded-2xl shadow p-6">
      <div className="flex items-center gap-2 mb-4">
        <Lightbulb className="text-indigo-600" size={18} />
        <h3 className="font-bold text-slate-800">
          Notes & Ideas
        </h3>
      </div>

      <div className="flex gap-2 mb-4">
        <input
          type="text"
          value={noteText}
          onChange={(e) => setNoteText(e.target.value)}
          placeholder="Write an idea or note..."
          className="flex-1 border border-slate-300 rounded-lg px-4 py-2"
        />
        <button
          onClick={handleAdd}
          className="bg-indigo-600 text-white px-4 rounded-lg hover:bg-indigo-700"
        >
          <Plus size={18} />
        </button>
      </div>

      <div className="space-y-2">
        {notes.length === 0 && (
          <p className="text-slate-500 text-sm">
            No notes added yet
          </p>
        )}

        {notes.map((note) => (
          <div
            key={note.id}
            className="flex items-center justify-between bg-slate-100 rounded-lg px-4 py-2"
          >
            <div className="flex items-center gap-2">
              <FileText size={16} />
              <span className="text-slate-700">
                {note.text}
              </span>
            </div>

            <button
              onClick={() => onDelete(note.id)}
              className="text-red-500 hover:text-red-700"
            >
              <Trash2 size={16} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default NoteHub;
