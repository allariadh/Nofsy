import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { toast } from "sonner";

const moods = [
  { e: "😄", l: "ممتاز" },
  { e: "🙂", l: "جيد" },
  { e: "😐", l: "متوسط" },
  { e: "😔", l: "تعبان" },
  { e: "😞", l: "سيء" },
];

export function MoodCheck() {
  const [sel, setSel] = useState<string | null>(null);
  return (
    <Card>
      <CardContent className="p-6">
        <h2 className="text-lg font-bold">كيف تشعر اليوم؟</h2>
        <div className="mt-4 flex flex-wrap justify-between gap-2">
          {moods.map((m) => (
            <button
              key={m.l}
              onClick={() => { setSel(m.l); toast.success(`تم تسجيل شعورك: ${m.l}`); }}
              className={`flex flex-1 min-w-[80px] flex-col items-center gap-1 rounded-lg border-2 p-3 transition ${
                sel === m.l ? "border-primary bg-primary/10" : "border-transparent bg-muted hover:bg-muted/70"
              }`}
              aria-label={`شعور ${m.l}`}
            >
              <span className="text-3xl">{m.e}</span>
              <span className="text-xs font-medium">{m.l}</span>
            </button>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
