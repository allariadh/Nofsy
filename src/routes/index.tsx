import { createFileRoute, Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Logo } from "@/components/Logo";
import { Brain, MessageCircle, Sparkles, ShieldCheck, Users, Heart, Mail, Phone } from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "نفسي — راحتك النفسية تبدأ من هنا" },
      { name: "description", content: "منصة رقمية آمنة للصحة النفسية وتطوير الذات. احجز جلسات مع أخصائيين معتمدين." },
    ],
  }),
  component: Landing,
});

function Landing() {
  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="mx-auto max-w-6xl px-4 py-20 text-center md:py-28">
          <Logo className="mx-auto text-6xl md:text-7xl" />
          <h1 className="mt-8 text-3xl font-bold md:text-5xl">راحتك النفسية تبدأ من هنا</h1>
          <p className="mx-auto mt-4 max-w-xl text-base text-muted-foreground md:text-lg">
            منصة رقمية آمنة للصحة النفسية وتطوير الذات
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link to="/register">
              <Button size="lg" className="px-8">ابدأ الآن</Button>
            </Link>
            <Link to="/specialist-login">
              <Button size="lg" variant="outline" className="px-8">دخول الأخصائيين</Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Services preview */}
      <section className="bg-card py-16">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-center text-2xl font-bold md:text-3xl">خدماتنا</h2>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {[
              { icon: Brain, color: "text-primary bg-primary/10", title: "العلاج النفسي", desc: "جلسات مع مختصين معتمدين لرعاية صحتك النفسية." },
              { icon: MessageCircle, color: "text-secondary bg-secondary/10", title: "الأرطفونيا", desc: "جلسات النطق والتواصل ومرافقة الأطفال." },
              { icon: Sparkles, color: "text-accent bg-accent/10", title: "تنمية الذات", desc: "دورات وجلسات تحفيزية لتطوير شخصيتك." },
            ].map((s, i) => (
              <Card key={i} className="text-center">
                <CardContent className="p-6">
                  <div className={`mx-auto flex h-14 w-14 items-center justify-center rounded-full ${s.color}`}>
                    <s.icon className="h-7 w-7" />
                  </div>
                  <h3 className="mt-4 text-lg font-bold">{s.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{s.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-16">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-center text-2xl font-bold md:text-3xl">كيف تعمل المنصة؟</h2>
          <div className="mt-10 grid gap-6 md:grid-cols-4">
            {["أنشئ حسابك", "اختر الخدمة", "احجز جلسة", "تابع تقدمك"].map((step, i) => (
              <div key={i} className="text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-primary text-2xl font-bold text-primary-foreground">
                  {i + 1}
                </div>
                <p className="mt-3 font-semibold">{step}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About preview */}
      <section className="bg-card py-16">
        <div className="mx-auto max-w-4xl px-4 text-center">
          <h2 className="text-2xl font-bold md:text-3xl">من نحن</h2>
          <p className="mt-4 text-muted-foreground">
            نفسي منصة جزائرية تجمعك بأفضل الأخصائيين في الصحة النفسية وتطوير الذات،
            بكل خصوصية وأمان وسهولة. نؤمن أن صحتك النفسية أولوية، ونحن هنا لمرافقتك.
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {[
              { i: ShieldCheck, t: "خصوصية وأمان" },
              { i: Users, t: "أخصائيون معتمدون" },
              { i: Heart, t: "دعم متواصل" },
            ].map((x, i) => (
              <div key={i} className="flex items-center justify-center gap-2 text-sm">
                <x.i className="h-5 w-5 text-primary" />
                {x.t}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t bg-background py-10">
        <div className="mx-auto max-w-6xl px-4 text-center text-sm text-muted-foreground">
          <Logo className="mx-auto text-2xl" />
          <div className="mt-4 flex flex-wrap justify-center gap-6">
            <a className="flex items-center gap-1" href="mailto:contact@nafsyapp.dz"><Mail className="h-4 w-4" /> contact@nafsyapp.dz</a>
            <span className="flex items-center gap-1"><Phone className="h-4 w-4" /> +213 55 55 55 5</span>
          </div>
          <p className="mt-4">© {new Date().getFullYear()} نفسي — جميع الحقوق محفوظة</p>
        </div>
      </footer>
    </div>
  );
}
