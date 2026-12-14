import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Pencil, Plus, Search, StickyNote, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { PageHeader } from "@/components/common/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { EmptyState } from "@/components/common/empty-state";
import { getAuthoredLessons, getLesson } from "@/content/lessons";
import { useProgressStore } from "@/stores/progress-store";
import type { Note } from "@/types/progress";

export function NotesPage() {
  const notes = useProgressStore((s) => s.notes);
  const addNote = useProgressStore((s) => s.addNote);
  const updateNote = useProgressStore((s) => s.updateNote);
  const deleteNote = useProgressStore((s) => s.deleteNote);
  const authored = getAuthoredLessons();

  const [query, setQuery] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [showEditor, setShowEditor] = useState(false);
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [lessonId, setLessonId] = useState("none");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = q
      ? notes.filter(
          (n) => n.title.toLowerCase().includes(q) || n.body.toLowerCase().includes(q),
        )
      : notes;
    return [...list].sort((a, b) => b.updatedAt - a.updatedAt);
  }, [notes, query]);

  const resetForm = () => {
    setEditingId(null);
    setTitle("");
    setBody("");
    setLessonId("none");
    setShowEditor(false);
  };

  const startNew = () => {
    resetForm();
    setShowEditor(true);
  };

  const startEdit = (note: Note) => {
    setEditingId(note.id);
    setTitle(note.title);
    setBody(note.body);
    setLessonId(note.lessonId ?? "none");
    setShowEditor(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const save = () => {
    if (!title.trim() && !body.trim()) {
      toast.error("Note khali hai — kuch likhein.");
      return;
    }
    if (editingId) {
      updateNote(editingId, { title: title.trim() || "Untitled note", body });
      toast.success("Note updated");
    } else {
      addNote({
        title,
        body,
        lessonId: lessonId === "none" ? undefined : lessonId,
      });
      toast.success("Note saved");
    }
    resetForm();
  };

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Notes"
        title="Aapke apne words mein"
        description="Lesson ke insights, questions aur reminders. Sab kuch locally save hota hai — export se backup le sakte hain."
        actions={
          <Button onClick={startNew}>
            <Plus className="h-4 w-4" /> New note
          </Button>
        }
      />

      {showEditor && (
        <Card className="border-primary/30">
          <CardHeader className="pb-2">
            <CardTitle className="text-base">{editingId ? "Edit note" : "New note"}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="space-y-1.5">
              <Label htmlFor="note-title">Title</Label>
              <Input
                id="note-title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Compound interest ka magic"
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="note-body">Note</Label>
              <Textarea
                id="note-body"
                value={body}
                onChange={(e) => setBody(e.target.value)}
                placeholder="Key idea, example, ya apna sawaal…"
                rows={5}
              />
            </div>
            <div className="space-y-1.5">
              <Label>Link to lesson (optional)</Label>
              <Select value={lessonId} onValueChange={setLessonId}>
                <SelectTrigger>
                  <SelectValue placeholder="Select lesson" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="none">No lesson</SelectItem>
                  {authored.map((lesson) => (
                    <SelectItem key={lesson.id} value={lesson.id}>
                      {lesson.title}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="flex justify-end gap-2">
              <Button variant="ghost" onClick={resetForm}>Cancel</Button>
              <Button onClick={save}>{editingId ? "Update note" : "Save note"}</Button>
            </div>
          </CardContent>
        </Card>
      )}

      <div className="relative max-w-md">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" aria-hidden />
        <Input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search notes…"
          className="pl-9"
          aria-label="Search notes"
        />
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          icon={StickyNote}
          title={notes.length === 0 ? "Abhi koi note nahi" : "Koi note match nahi hua"}
          description={notes.length === 0 ? "Pehla note banayein — jo seekha wo likhna best revision hai." : "Search change karein."}
          action={notes.length === 0 ? <Button onClick={startNew}><Plus className="h-4 w-4" /> New note</Button> : undefined}
        />
      ) : (
        <div className="grid gap-3 sm:grid-cols-2">
          {filtered.map((note) => {
            const lesson = note.lessonId ? getLesson(note.lessonId) : undefined;
            return (
              <Card key={note.id} className="flex flex-col p-4">
                <div className="flex items-start justify-between gap-2">
                  <p className="font-display text-sm font-semibold">{note.title}</p>
                  <div className="flex shrink-0 gap-1">
                    <Button variant="ghost" size="icon-sm" onClick={() => startEdit(note)} aria-label="Edit note">
                      <Pencil className="h-3.5 w-3.5" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon-sm"
                      className="text-destructive hover:text-destructive"
                      onClick={() => {
                        deleteNote(note.id);
                        toast.success("Note deleted");
                      }}
                      aria-label="Delete note"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </Button>
                  </div>
                </div>
                {note.body && (
                  <p className="mt-1.5 whitespace-pre-wrap text-sm text-muted-foreground">{note.body}</p>
                )}
                <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-border pt-2">
                  {lesson && (
                    <Link to={`/lessons/${lesson.id}`} className="text-[11px] font-medium text-primary hover:underline">
                      {lesson.title}
                    </Link>
                  )}
                  <Badge variant="outline" className="ml-auto text-[10px]">
                    {new Date(note.updatedAt).toLocaleDateString("en-IN")}
                  </Badge>
                </div>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
