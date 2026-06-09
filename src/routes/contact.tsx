import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Mail, Phone } from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "تواصل معنا — نفسي" },
      { name: "description", content: "تواصل مع فريق نفسي للحصول على الدعم والمساعدة." },
    ],
  }),
  component: Contact,
});

function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) return toast.error("يرجى ملء جميع الحقول");
    toast.success("تم إرسال رسالتك، سنرد عليك قريباً");
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <div className="mx-auto max-w-2xl px-4 py-12">
      <h1 className="text-center text-3xl font-bold">فريق NafsyApp دائمًا هنا لدعمك</h1>

      <div className="mt-8 grid gap-3 sm:grid-cols-2">
        <Card><CardContent className="flex items-center gap-3 p-4">
          <Mail className="h-5 w-5 text-primary" />
          <span>contact@nafsyapp.dz</span>
        </CardContent></Card>
        <Card><CardContent className="flex items-center gap-3 p-4">
          <Phone className="h-5 w-5 text-primary" />
          <span dir="ltr">+213 55 55 55 5</span>
        </CardContent></Card>
      </div>

      <Card className="mt-6">
        <CardContent className="p-6">
          <form onSubmit={onSubmit} className="space-y-4">
            <div>
              <Label htmlFor="cname">الاسم</Label>
              <Input id="cname" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="mt-1" />
            </div>
            <div>
              <Label htmlFor="cemail">البريد الإلكتروني</Label>
              <Input id="cemail" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="mt-1" />
            </div>
            <div>
              <Label htmlFor="cmsg">الرسالة</Label>
              <Textarea id="cmsg" rows={5} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className="mt-1" />
            </div>
            <Button type="submit" className="w-full">إرسال</Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
