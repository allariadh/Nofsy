import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { Logo } from "@/components/Logo";
import { useAuth } from "@/lib/auth";
import { toast } from "sonner";

export const Route = createFileRoute("/specialist-login")({
  head: () => ({ meta: [{ title: "بوابة الأخصائيين — نفسي" }] }),
  component: SpecialistLogin,
});

function SpecialistLogin() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) return toast.error("يرجى ملء جميع الحقول");
    login({ name: "د. " + (email.split("@")[0] || "أخصائي"), email, role: "specialist" });
    toast.success("مرحباً بك");
    navigate({ to: "/specialist/dashboard" });
  };

  return (
    <div className="mx-auto max-w-md px-4 py-12">
      <div className="text-center"><Logo className="text-4xl" /></div>
      <h1 className="mt-6 text-center text-2xl font-bold">بوابة الأخصائيين</h1>
      <Card className="mt-6">
        <CardContent className="p-6">
          <form onSubmit={onSubmit} className="space-y-4">
            <div>
              <Label htmlFor="email">البريد الإلكتروني</Label>
              <Input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="mt-1" />
            </div>
            <div>
              <Label htmlFor="password">كلمة المرور</Label>
              <Input id="password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="mt-1" />
            </div>
            <Button type="submit" className="w-full">تسجيل الدخول</Button>
          </form>
          <div className="mt-4 space-y-2 text-center text-sm">
            <p>هل أنت مختص جديد؟ <Link to="/specialist-register" className="text-secondary font-semibold">سجّل هنا</Link></p>
            <p><Link to="/login" className="text-primary font-semibold">دخول المستخدمين</Link></p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
