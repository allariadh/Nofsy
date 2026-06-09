import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Logo } from "@/components/Logo";
import { useAuth } from "@/lib/auth";
import { toast } from "sonner";

export const Route = createFileRoute("/specialist-register")({
  head: () => ({ meta: [{ title: "تسجيل أخصائي — نفسي" }] }),
  component: SpecialistRegister,
});

function SpecialistRegister() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "", specialty: "", years: "", certs: "", bio: "", phone: "", hours: "",
  });
  const set = (k: keyof typeof form, v: string) => setForm({ ...form, [k]: v });

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.specialty) return toast.error("يرجى ملء الحقول الأساسية");
    login({ name: form.name, email: "", role: "specialist" });
    toast.success("تم إرسال طلب التسجيل، سنتواصل معك قريباً");
    navigate({ to: "/specialist/dashboard" });
  };

  return (
    <div className="mx-auto max-w-2xl px-4 py-12">
      <div className="text-center"><Logo className="text-4xl" /></div>
      <h1 className="mt-6 text-center text-2xl font-bold">تسجيل أخصائي جديد</h1>
      <Card className="mt-6">
        <CardContent className="p-6">
          <form onSubmit={onSubmit} className="grid gap-4 md:grid-cols-2">
            <div className="md:col-span-2">
              <Label>الاسم الكامل</Label>
              <Input value={form.name} onChange={(e) => set("name", e.target.value)} className="mt-1" />
            </div>
            <div>
              <Label>التخصص</Label>
              <Select value={form.specialty} onValueChange={(v) => set("specialty", v)}>
                <SelectTrigger className="mt-1"><SelectValue placeholder="اختر التخصص" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="psychology">علاج نفسي</SelectItem>
                  <SelectItem value="speech">أرطفونيا</SelectItem>
                  <SelectItem value="development">تطوير ذات</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label>سنوات الخبرة</Label>
              <Input type="number" value={form.years} onChange={(e) => set("years", e.target.value)} className="mt-1" />
            </div>
            <div className="md:col-span-2">
              <Label>الشهادات</Label>
              <Input value={form.certs} onChange={(e) => set("certs", e.target.value)} className="mt-1" />
            </div>
            <div className="md:col-span-2">
              <Label>نبذة تعريفية</Label>
              <Textarea rows={4} value={form.bio} onChange={(e) => set("bio", e.target.value)} className="mt-1" />
            </div>
            <div>
              <Label>رقم الهاتف</Label>
              <Input value={form.phone} onChange={(e) => set("phone", e.target.value)} className="mt-1" />
            </div>
            <div>
              <Label>صورة شخصية احترافية</Label>
              <Input type="file" className="mt-1" />
            </div>
            <div className="md:col-span-2">
              <Label>أوقات العمل المتاحة</Label>
              <Input placeholder="مثال: السبت إلى الخميس، 9:00 - 17:00" value={form.hours} onChange={(e) => set("hours", e.target.value)} className="mt-1" />
            </div>
            <div className="md:col-span-2">
              <Button type="submit" className="w-full">إرسال طلب التسجيل</Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
