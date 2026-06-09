import { createFileRoute } from "@tanstack/react-router";
import { useAuth } from "@/lib/auth";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Calendar as CalIcon, Star, CheckCircle2 } from "lucide-react";

export const Route = createFileRoute("/specialist/dashboard")({
  head: () => ({ meta: [{ title: "لوحة الأخصائي — نفسي" }] }),
  component: SpecialistDash,
});

function SpecialistDash() {
  const { user } = useAuth();
  const name = user?.name ?? "د. أحمد";

  const todays = [
    { id: 1, name: "محمد علي", time: "10:00", type: "أونلاين", status: "مؤكد" },
    { id: 2, name: "سلمى رياش", time: "11:30", type: "حضوري", status: "مؤكد" },
    { id: 3, name: "كريم بوعزة", time: "14:00", type: "أونلاين", status: "قيد الانتظار" },
  ];

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <h1 className="text-2xl font-bold">مرحبًا، {name}</h1>

      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        <Stat icon={CheckCircle2} label="جلسات منجزة" value="128" />
        <Stat icon={Star} label="تقييمك الحالي" value="4.8" />
        <Stat icon={CalIcon} label="مواعيد هذا الأسبوع" value="14" />
      </div>

      <Card className="mt-8">
        <CardContent className="p-6">
          <h2 className="font-bold">مواعيد اليوم</h2>
          <div className="mt-4 space-y-3">
            {todays.map((a) => (
              <div key={a.id} className="flex items-center justify-between rounded-lg border p-3">
                <div>
                  <p className="font-semibold">{a.name}</p>
                  <p className="text-xs text-muted-foreground">{a.time} • {a.type}</p>
                </div>
                <Badge variant={a.status === "مؤكد" ? "default" : "secondary"}>{a.status}</Badge>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <div className="mt-6 flex flex-wrap gap-3">
        <Button variant="outline">تعديل الملف الشخصي</Button>
        <Button variant="outline">إدارة أوقات العمل</Button>
      </div>
    </div>
  );
}

function Stat({ icon: Icon, label, value }: { icon: typeof Star; label: string; value: string }) {
  return (
    <Card>
      <CardContent className="flex items-center gap-3 p-5">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
          <Icon className="h-6 w-6" />
        </div>
        <div>
          <p className="text-xs text-muted-foreground">{label}</p>
          <p className="text-xl font-bold">{value}</p>
        </div>
      </CardContent>
    </Card>
  );
}
