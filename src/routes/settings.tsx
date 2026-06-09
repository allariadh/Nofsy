import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useAuth } from "@/lib/auth";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { AppointmentList } from "@/components/AppointmentList";
import { upcomingAppointments } from "@/data/mock";
import { toast } from "sonner";

export const Route = createFileRoute("/settings")({
  head: () => ({ meta: [{ title: "الإعدادات — نفسي" }] }),
  component: SettingsPage,
});

function SettingsPage() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const isSpecialist = user?.role === "specialist";

  const onLogout = () => {
    logout();
    toast.success("تم تسجيل الخروج");
    navigate({ to: "/" });
  };

  return (
    <div className="mx-auto max-w-3xl px-4 py-8">
      <h1 className="text-2xl font-bold">الإعدادات</h1>

      <Card className="mt-6">
        <CardContent className="p-6 space-y-4">
          <h2 className="font-bold">المعلومات الشخصية</h2>
          <div>
            <Label>الاسم الكامل</Label>
            <Input defaultValue={user?.name ?? ""} className="mt-1" />
          </div>
          {!isSpecialist ? (
            <>
              <div>
                <Label>رقم الهاتف</Label>
                <Input className="mt-1" placeholder="+213 ..." />
              </div>
              <div>
                <Label>العمر</Label>
                <Input type="number" className="mt-1" />
              </div>
              <div className="grid grid-cols-2 gap-3 text-sm text-muted-foreground">
                <div className="rounded-md bg-muted p-3">عدد الجلسات: 7</div>
                <div className="rounded-md bg-muted p-3">آخر جلسة: 2026-06-01</div>
              </div>
            </>
          ) : (
            <>
              <div>
                <Label>التخصص</Label>
                <Input defaultValue="علاج نفسي" className="mt-1" />
              </div>
              <div>
                <Label>سنوات الخبرة</Label>
                <Input type="number" defaultValue={8} className="mt-1" />
              </div>
              <div>
                <Label>النبذة المهنية</Label>
                <Textarea rows={3} className="mt-1" />
              </div>
              <div>
                <Label>أوقات العمل</Label>
                <Input className="mt-1" placeholder="السبت - الخميس، 9:00 - 17:00" />
              </div>
              <div className="grid grid-cols-2 gap-3 text-sm text-muted-foreground">
                <div className="rounded-md bg-muted p-3">التقييم: 4.8</div>
                <div className="rounded-md bg-muted p-3">جلسات منجزة: 128</div>
              </div>
            </>
          )}
          <Button onClick={() => toast.success("تم حفظ التغييرات")}>حفظ التغييرات</Button>
        </CardContent>
      </Card>

      {!isSpecialist && (
        <Card className="mt-6">
          <CardContent className="p-6">
            <h2 className="font-bold">مواعيدي</h2>
            <div className="mt-4"><AppointmentList items={upcomingAppointments} /></div>
          </CardContent>
        </Card>
      )}

      <Card className="mt-6">
        <CardContent className="p-6 space-y-4">
          <h2 className="font-bold">الإشعارات</h2>
          {["إشعارات المواعيد", "تذكير قبل الموعد", "إشعارات المناسبات"].map((l) => (
            <div key={l} className="flex items-center justify-between">
              <Label>{l}</Label>
              <Switch defaultChecked />
            </div>
          ))}
        </CardContent>
      </Card>

      <Card className="mt-6">
        <CardContent className="p-6">
          <h2 className="font-bold">اللغة</h2>
          <Select defaultValue="ar">
            <SelectTrigger className="mt-2 w-full"><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="ar">العربية</SelectItem>
              <SelectItem value="fr">Français</SelectItem>
              <SelectItem value="en">English</SelectItem>
            </SelectContent>
          </Select>
        </CardContent>
      </Card>

      <div className="mt-6">
        <Button variant="outline" className="w-full border-destructive text-destructive hover:bg-destructive/10" onClick={onLogout}>
          تسجيل الخروج
        </Button>
      </div>
    </div>
  );
}
