import type { Appointment } from "@/data/mock";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar, Video, MapPin } from "lucide-react";

export function AppointmentList({ items }: { items: Appointment[] }) {
  if (!items.length) {
    return <p className="text-sm text-muted-foreground">لا توجد مواعيد قادمة.</p>;
  }
  return (
    <div className="space-y-3">
      {items.map((a) => (
        <Card key={a.id}>
          <CardContent className="flex items-center justify-between gap-3 p-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary">
                <Calendar className="h-5 w-5" />
              </div>
              <div>
                <p className="font-semibold">{a.specialistName}</p>
                <p className="text-xs text-muted-foreground">{a.date} • {a.time}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Badge variant="outline" className="gap-1">
                {a.type === "online" ? <Video className="h-3 w-3" /> : <MapPin className="h-3 w-3" />}
                {a.type === "online" ? "أونلاين" : "حضوري"}
              </Badge>
              <Badge variant={a.status === "مؤكد" ? "default" : "secondary"}>{a.status}</Badge>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
