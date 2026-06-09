import { createFileRoute } from "@tanstack/react-router";
import { Card, CardContent } from "@/components/ui/card";
import { ShieldCheck, Smile, Users, HeartHandshake } from "lucide-react";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "من نحن — نفسي" },
      { name: "description", content: "تعرّف على منصة نفسي ورسالتها في دعم الصحة النفسية." },
    ],
  }),
  component: About,
});

function About() {
  const features = [
    { i: ShieldCheck, t: "الخصوصية والأمان", d: "بياناتك محمية بأعلى معايير الأمان." },
    { i: Smile, t: "سهولة الاستخدام", d: "واجهة بسيطة وواضحة لتجربة سلسة." },
    { i: Users, t: "تخصصات متعددة", d: "علاج نفسي، أرطفونيا، وتطوير الذات." },
    { i: HeartHandshake, t: "دعم جميع الفئات", d: "خدمات للأطفال والمراهقين والبالغين." },
  ];

  return (
    <div className="mx-auto max-w-4xl px-4 py-12">
      <h1 className="text-center text-3xl font-bold">من نحن</h1>
      <p className="mt-4 text-center text-muted-foreground">
        نفسي منصة جزائرية رقمية تهدف إلى تقريب خدمات الصحة النفسية وتطوير الذات
        من كل شخص يبحث عن دعم مهني وآمن، بكل خصوصية وسهولة.
      </p>

      <h2 className="mt-12 text-center text-2xl font-bold">ما يميزنا</h2>
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        {features.map((f, i) => (
          <Card key={i}>
            <CardContent className="flex gap-3 p-5">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                <f.i className="h-6 w-6" />
              </div>
              <div>
                <h3 className="font-bold">{f.t}</h3>
                <p className="text-sm text-muted-foreground">{f.d}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <h2 className="mt-12 text-center text-2xl font-bold">كيف تعمل المنصة؟</h2>
      <div className="mt-6 grid gap-6 sm:grid-cols-4">
        {["أنشئ حسابك", "اختر الخدمة", "احجز جلسة", "تابع تقدمك"].map((s, i) => (
          <div key={i} className="text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground font-bold">
              {i + 1}
            </div>
            <p className="mt-3 font-semibold">{s}</p>
          </div>
        ))}
      </div>

      <blockquote className="mt-12 rounded-lg bg-card p-6 text-center text-xl font-bold text-primary">
        "راحتك النفسية تبدأ من هنا"
      </blockquote>
    </div>
  );
}
