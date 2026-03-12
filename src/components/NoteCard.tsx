import { Calendar, Edit, Trash2 } from 'lucide-react';

interface Note {
    id: string;
    title: string;
    description: string;
    created_at: string;
}

interface NoteCardProps {
    note: Note;
    onEdit: (note: Note) => void;
    onDelete: (id: string) => void;
}

export function NoteCard({ note, onEdit, onDelete }: NoteCardProps) {
    const formattedDate = new Date(note.created_at).toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
    });

    return (
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden hover:shadow-md transition-shadow duration-300 flex flex-col items-start text-left">
            <div className="p-5 flex-1 w-full">
                <h3 className="text-xl font-semibold text-slate-800 mb-2 truncate" title={note.title}>
                    {note.title}
                </h3>
                <p className="text-slate-600 line-clamp-3 text-sm leading-relaxed mb-4">
                    {note.description || 'No description provided.'}
                </p>
            </div>
            <div className="bg-slate-50 px-5 py-3 border-t border-slate-100 flex items-center justify-between w-full">
                <div className="flex items-center text-xs text-slate-500 font-medium">
                    <Calendar className="w-3.5 h-3.5 mr-1.5" />
                    {formattedDate}
                </div>
                <div className="flex items-center space-x-2">
                    <button
                        onClick={() => onEdit(note)}
                        className="p-1.5 text-blue-600 hover:bg-blue-50 rounded-md transition-colors"
                        title="Edit Note"
                    >
                        <Edit className="w-4 h-4" />
                    </button>
                    <button
                        onClick={() => onDelete(note.id)}
                        className="p-1.5 text-red-600 hover:bg-red-50 rounded-md transition-colors"
                        title="Delete Note"
                    >
                        <Trash2 className="w-4 h-4" />
                    </button>
                </div>
            </div>
        </div>
    );
}
