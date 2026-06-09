import { createFileRoute, Link } from "@tanstack/react-router";
import { useAuth } from "@/lib/auth";
import { MoodCheck } from "@/components/MoodCheck";
import { SpecialistCard } from "@/components/SpecialistCard";
import { CourseCard } from "@/components/CourseCard";
import { AppointmentList } from "@/components/AppointmentList";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { psychologists, speechTherapists, courses, upcomingAppointments } from "@/data/mock";
import { Brain, MessageCircle, Sparkles } from "lucide-react";

export const Route = createFileRoute("/dashboard")({
  head: () => ({ meta: [{ title: "لوحة التحكم — نفسي" }] }),
  component: Dashboard,
});

function Dashboard() {
  const { user } = useAuth();
  const name = user?.name ?? "زائر";

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <div className="mb-6">
        <h1 className="text-2xl font-bold">مرحبًا، {name} 👋</h1>
        <p className="text-sm text-muted-foreground">نتمنى لك يوماً جميلاً</p>
      </div>

      <MoodCheck />

      <section className="mt-10">
        <h2 className="text-xl font-bold">خدماتنا</h2>
        <p className="text-sm text-muted-foreground">اخترنا ما يناسب احتياجاتك</p>

        <div className="mt-6 grid gap-6 lg:grid-cols-3">
          <ServiceBlock
            icon={Brain}
            color="primary"
            title="العلاج النفسي"
            desc="خدمة مخصصة للجلسات النفسية مع مختصين محترفين"
            type="psychology"
          >
            {psychologists.slice(0, 3).map((s) => <SpecialistCard key={s.id} s={s} compact />)}
          </ServiceBlock>

          <ServiceBlock
            icon={MessageCircle}
            color="secondary"
            title="الأرطفونيا"
            desc="جلسات النطق والتواصل، مرافقة أطفال التوحد ومتلازمة داون"
            type="speech-therapy"
          >
            {speechTherapists.slice(0, 3).map((s) => <SpecialistCard key={s.id} s={s} compact />)}
          </ServiceBlock>

          <ServiceBlock
            icon={Sparkles}
            color="accent"
            title="تنمية الذات"
            desc="دورات تدريبية، جلسات تحفيزية، تطوير الثقة بالنفس"
            type="development"
          >
            {courses.map((c) => <CourseCard key={c.id} c={c} />)}
          </ServiceBlock>
        </div>
      </section>

      <section className="mt-10">
        <h2 className="text-xl font-bold">مواعيدك القادمة</h2>
        <div className="mt-4">
          <AppointmentList items={upcomingAppointments.slice(0, 3)} />
        </div>
      </section>
    </div>
  );
}

function ServiceBlock({
  icon: Icon, color, title, desc, type, children,
}: {
  icon: typeof Brain;
  color: "primary" | "secondary" | "accent";
  title: string; desc: string; type: string; children: React.ReactNode;
}) {
  const colorMap = {
    primary: "text-primary bg-primary/10",
    secondary: "text-secondary bg-secondary/10",
    accent: "text-accent bg-accent/10",
  };
  return (
    <Card>
      <CardContent className="p-5">
        <div className="flex items-center gap-3">
          <div className={`flex h-12 w-12 items-center justify-center rounded-full ${colorMap[color]}`}>
            <Icon className="h-6 w-6" />
          </div>
          <div>
            <h3 className="font-bold">{title}</h3>
            <p className="text-xs text-muted-foreground">{desc}</p>
          </div>
        </div>
        <div className="mt-4 space-y-3">{children}</div>
        {type !== "development" && (
          <Link to="/specialists/$type" params={{ type }} className="mt-4 block">
            <Button variant="outline" className="w-full">عرض جميع الأخصائيين</Button>
          </Link>
        )}
      </CardContent>
    </Card>
  );
}
