import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useState } from "react";
import { getSpecialistById } from "@/data/mock";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Calendar } from "@/components/ui/calendar";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Check } from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/book/$specialistId")({
  head: () => ({ meta: [{ title: "حجز جلسة — نفسي" }] }),
  loader: ({ params }) => {
    const s = getSpecialistById(params.specialistId);
    if (!s) throw notFound();
    return { s };
  },
  component: BookingPage,
});

const slots = ["09:00", "10:00", "11:00", "13:00", "14:30", "16:00", "17:00"];

function BookingPage() {
  const { s } = Route.useLoaderData();
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [date, setDate] = useState<Date | undefined>(new Date());
  const [time, setTime] = useState<string>("");
  const [mode, setMode] = useState<"online" | "in-person">("online");
  const [card, setCard] = useState({ number: "", exp: "", cvv: "" });

  return (
    <div className="mx-auto max-w-3xl px-4 py-8">
      <Card>
        <CardContent className="flex items-center gap-4 p-5">
          <Avatar className="h-16 w-16">
            <AvatarImage src={s.photo} alt={s.name} />
            <AvatarFallback>{s.name.charAt(0)}</AvatarFallback>
          </Avatar>
          <div>
            <h2 className="font-bold">{s.name}</h2>
            <p className="text-sm text-muted-foreground">{s.specialty}</p>
            <p className="text-sm font-semibold text-primary mt-1">{s.price} دج / جلسة</p>
          </div>
        </CardContent>
      </Card>

      <div className="mt-6 flex items-center justify-center gap-2 text-xs">
        {[1, 2, 3].map((n) => (
          <div key={n} className="flex items-center gap-2">
            <div className={`flex h-8 w-8 items-center justify-center rounded-full font-bold ${step >= n ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"}`}>
              {n}
            </div>
            {n < 3 && <div className={`h-0.5 w-10 ${step > n ? "bg-primary" : "bg-muted"}`} />}
          </div>
        ))}
      </div>

      <Card className="mt-6">
        <CardContent className="p-6">
          {step === 1 && (
            <>
              <h3 className="font-bold">اختر الموعد</h3>
              <div className="mt-4 flex flex-col gap-6 md:flex-row">
                <div className="flex justify-center">
                  <Calendar mode="single" selected={date} onSelect={setDate} className="rounded-md border pointer-events-auto" />
                </div>
                <div className="flex-1">
                  <p className="mb-2 text-sm font-semibold">الأوقات المتاحة</p>
                  <div className="grid grid-cols-3 gap-2">
                    {slots.map((t) => (
                      <button
                        key={t}
                        onClick={() => setTime(t)}
                        className={`rounded-md border-2 px-3 py-2 text-sm ${
                          time === t ? "border-primary bg-primary text-primary-foreground" : "border-primary/40 text-primary hover:bg-primary/10"
                        }`}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                  <p className="mt-6 mb-2 text-sm font-semibold">نوع الجلسة</p>
                  <Tabs value={mode} onValueChange={(v) => setMode(v as typeof mode)}>
                    <TabsList className="w-full">
                      <TabsTrigger value="online" className="flex-1">أونلاين</TabsTrigger>
                      <TabsTrigger value="in-person" className="flex-1">حضوري</TabsTrigger>
                    </TabsList>
                  </Tabs>
                </div>
              </div>
              <Button className="mt-6 w-full" disabled={!date || !time} onClick={() => setStep(2)}>
                المتابعة
              </Button>
            </>
          )}

          {step === 2 && (
            <>
              <h3 className="font-bold">تأكيد الحجز</h3>
              <div className="mt-4 space-y-3 text-sm">
                <Row label="الأخصائي" value={s.name} />
                <Row label="التاريخ" value={date?.toLocaleDateString("ar-DZ") ?? ""} />
                <Row label="الوقت" value={time} />
                <Row label="النوع" value={mode === "online" ? "أونلاين" : "حضوري"} />
                <Row label="السعر" value={`${s.price} دج`} />
              </div>
              <div className="mt-6 flex gap-2">
                <Button variant="outline" className="flex-1" onClick={() => setStep(1)}>رجوع</Button>
                <Button className="flex-1" onClick={() => setStep(3)}>متابعة للدفع</Button>
              </div>
            </>
          )}

          {step === 3 && (
            <>
              <h3 className="font-bold">الدفع</h3>
              <Badge variant="secondary" className="mt-2">طريقة الدفع: البطاقة الذهبية</Badge>
              <div className="mt-4 space-y-4">
                <div>
                  <Label>رقم البطاقة</Label>
                  <Input placeholder="0000 0000 0000 0000" value={card.number} onChange={(e) => setCard({ ...card, number: e.target.value })} className="mt-1" />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <Label>تاريخ الانتهاء</Label>
                    <Input placeholder="MM/YY" value={card.exp} onChange={(e) => setCard({ ...card, exp: e.target.value })} className="mt-1" />
                  </div>
                  <div>
                    <Label>رمز الأمان (CVV)</Label>
                    <Input placeholder="123" value={card.cvv} onChange={(e) => setCard({ ...card, cvv: e.target.value })} className="mt-1" />
                  </div>
                </div>
              </div>
              <div className="mt-6 flex gap-2">
                <Button variant="outline" className="flex-1" onClick={() => setStep(2)}>رجوع</Button>
                <Button
                  className="flex-1"
                  onClick={() => {
                    if (!card.number || !card.exp || !card.cvv) return toast.error("يرجى إدخال بيانات البطاقة");
                    toast.success("تم تأكيد الدفع والحجز");
                    setStep(4);
                  }}
                >
                  تأكيد الدفع والحجز
                </Button>
              </div>
            </>
          )}

          {step === 4 && (
            <div className="text-center py-6">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary text-primary-foreground">
                <Check className="h-8 w-8" />
              </div>
              <h3 className="mt-4 text-xl font-bold">تم تأكيد حجزك بنجاح</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                {s.name} • {date?.toLocaleDateString("ar-DZ")} • {time}
              </p>
              <div className="mt-6 flex flex-col gap-2 sm:flex-row sm:justify-center">
                <Button variant="outline">إضافة للتقويم</Button>
                <Link to="/dashboard"><Button>العودة للوحة التحكم</Button></Link>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between border-b pb-2">
      <span className="text-muted-foreground">{label}</span>
      <span className="font-semibold">{value}</span>
    </div>
  );
}
