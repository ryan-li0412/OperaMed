import { cn } from "@/lib/utils";

const days = ["Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"];
const hours = [8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18];

// Pseudo-random intensity by day/hour — higher on Mondays and early mornings
function getIntensity(day: number, hour: number): number {
  const base = (day * 7 + hour * 3) % 10;
  const bias = (day === 0 ? 3 : 0) + (hour === 8 ? 2 : 0) + (hour === 17 ? 2 : 0);
  return Math.min(10, base + bias) / 10;
}

function intensityToClass(intensity: number) {
  if (intensity < 0.15) return "bg-om-black/5";
  if (intensity < 0.3) return "bg-om-yellow-soft/50";
  if (intensity < 0.5) return "bg-om-yellow-soft";
  if (intensity < 0.7) return "bg-om-yellow";
  return "bg-om-yellow-deep";
}

export function NoShowHeatmap() {
  return (
    <div className="space-y-2">
      <div className="flex">
        <div className="w-8" />
        <div className="flex-1 grid grid-cols-11 gap-1">
          {hours.map((h) => (
            <div key={h} className="text-[10px] text-om-stone-600 text-center font-mono">
              {h}h
            </div>
          ))}
        </div>
      </div>
      {days.map((day, dayIdx) => (
        <div key={day} className="flex items-center gap-2">
          <div className="w-8 text-micro uppercase text-om-stone-600 font-medium">{day}</div>
          <div className="flex-1 grid grid-cols-11 gap-1">
            {hours.map((h) => {
              const intensity = getIntensity(dayIdx, h);
              return (
                <div
                  key={h}
                  className={cn(
                    "aspect-square rounded-sm transition-all hover:ring-2 hover:ring-om-black/20 cursor-pointer",
                    intensityToClass(intensity)
                  )}
                  title={`${day} ${h}h · ${(intensity * 100).toFixed(0)}% no-show`}
                />
              );
            })}
          </div>
        </div>
      ))}
      <div className="flex items-center justify-end gap-2 pt-2">
        <span className="text-micro uppercase text-om-stone-600">menos</span>
        <div className="flex gap-1">
          <div className="h-2.5 w-2.5 rounded-sm bg-om-black/5" />
          <div className="h-2.5 w-2.5 rounded-sm bg-om-yellow-soft/50" />
          <div className="h-2.5 w-2.5 rounded-sm bg-om-yellow-soft" />
          <div className="h-2.5 w-2.5 rounded-sm bg-om-yellow" />
          <div className="h-2.5 w-2.5 rounded-sm bg-om-yellow-deep" />
        </div>
        <span className="text-micro uppercase text-om-stone-600">mais</span>
      </div>
    </div>
  );
}
