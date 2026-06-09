import type { Specialist } from "@/data/mock";
import { Link } from "@tanstack/react-router";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Star } from "lucide-react";

export function SpecialistCard({ s, compact = false }: { s: Specialist; compact?: boolean }) {
  return (
    <Card className="overflow-hidden">
      <CardContent className={`flex gap-4 ${compact ? "p-4" : "p-5"}`}>
        <Avatar className={compact ? "h-14 w-14" : "h-20 w-20"}>
          <AvatarImage src={s.photo} alt={s.name} />
          <AvatarFallback>{s.name.charAt(0)}</AvatarFallback>
        </Avatar>
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between gap-2">
            <h3 className="font-bold truncate">{s.name}</h3>
            <Badge variant="secondary" className="shrink-0">{s.specialty}</Badge>
          </div>
          {!compact && <p className="mt-1 text-sm text-muted-foreground line-clamp-2">{s.bio}</p>}
          <div className="mt-2 flex items-center gap-3 text-xs text-muted-foreground">
            <span className="flex items-center gap-1">
              <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
              {s.rating} <span className="opacity-70">({s.reviews})</span>
            </span>
            <span>{s.years} سنوات خبرة</span>
          </div>
          <div className="mt-3 flex items-center justify-between gap-2">
            <span className="text-sm font-semibold text-primary">{s.price} دج / جلسة</span>
            <Link to="/book/$specialistId" params={{ specialistId: s.id }}>
              <Button size="sm">احجز جلسة</Button>
            </Link>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
