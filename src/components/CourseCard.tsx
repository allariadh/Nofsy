import type { Course } from "@/data/mock";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Star } from "lucide-react";
import { toast } from "sonner";

export function CourseCard({ c }: { c: Course }) {
  return (
    <Card>
      <CardContent className="p-4">
        <h4 className="font-bold">{c.title}</h4>
        <p className="mt-1 text-sm text-muted-foreground">{c.trainer}</p>
        <div className="mt-2 flex items-center gap-1 text-xs">
          <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
          {c.rating}
        </div>
        <div className="mt-3 flex items-center justify-between">
          <span className="text-sm font-semibold text-primary">{c.price} دج</span>
          <Button size="sm" onClick={() => toast.success("تم حجز الدورة بنجاح")}>احجز</Button>
        </div>
      </CardContent>
    </Card>
  );
}
