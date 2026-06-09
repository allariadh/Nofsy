import { createFileRoute, notFound } from "@tanstack/react-router";
import { SpecialistCard } from "@/components/SpecialistCard";
import { getSpecialistsByType, typeLabels, type SpecialistType } from "@/data/mock";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const valid: SpecialistType[] = ["psychology", "speech-therapy", "development"];

export const Route = createFileRoute("/specialists/$type")({
  head: ({ params }) => {
    const t = params.type as SpecialistType;
    return { meta: [{ title: `${typeLabels[t] ?? "الأخصائيون"} — نفسي` }] };
  },
  loader: ({ params }) => {
    const t = params.type as SpecialistType;
    if (!valid.includes(t)) throw notFound();
    return { type: t };
  },
  component: ListPage,
});

function ListPage() {
  const data = Route.useLoaderData();
  const type = data.type as SpecialistType;
  const list = getSpecialistsByType(type);
  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <h1 className="text-2xl font-bold">{typeLabels[type]}</h1>
      <p className="mt-1 text-sm text-muted-foreground">اختر الأخصائي المناسب لك</p>

      <div className="mt-6 grid gap-3 sm:grid-cols-4">
        <FilterSelect label="التخصص" options={["الكل", typeLabels[type]]} />
        <FilterSelect label="التقييم" options={["الكل", "4+ نجوم", "4.5+ نجوم"]} />
        <FilterSelect label="السعر" options={["الكل", "أقل من 3000 دج", "3000 - 4000 دج"]} />
        <FilterSelect label="النوع" options={["الكل", "أونلاين", "حضوري"]} />
      </div>

      <div className="mt-8 grid gap-4 md:grid-cols-2">
        {list.map((s) => <SpecialistCard key={s.id} s={s} />)}
      </div>
    </div>
  );
}

function FilterSelect({ label, options }: { label: string; options: string[] }) {
  return (
    <Select>
      <SelectTrigger><SelectValue placeholder={label} /></SelectTrigger>
      <SelectContent>
        {options.map((o) => <SelectItem key={o} value={o}>{o}</SelectItem>)}
      </SelectContent>
    </Select>
  );
}
