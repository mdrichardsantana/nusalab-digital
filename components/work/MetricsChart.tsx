import type { CaseStudyMetric } from "@/content/case-studies";
import { Card } from "@/components/ui/Card";

export interface MetricsChartProps {
  readonly metrics: readonly CaseStudyMetric[];
}

export function MetricsChart({ metrics }: MetricsChartProps) {
  return (
    <Card className="space-y-6">
      <div className="space-y-1">
        <h2 className="text-xl font-semibold text-foreground">
          Perbandingan metrik sebelum dan sesudah redesign
        </h2>
        <p className="text-xs text-muted">
          Data ilustratif berdasarkan studi kasus fiktif.
        </p>
      </div>

      <div className="space-y-6">
        {metrics.map((metric) => {
          const maxValue = Math.max(metric.beforeValue, metric.afterValue, 1);
          const beforePercent = Math.round((metric.beforeValue / maxValue) * 100);
          const afterPercent = Math.round((metric.afterValue / maxValue) * 100);

          return (
            <div key={metric.label} className="space-y-2.5">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-sm font-semibold text-foreground">
                  {metric.label}
                </h3>
                <span className="text-xs text-muted">
                  {metric.direction === "higher-is-better"
                    ? "Nilai lebih tinggi lebih baik"
                    : "Nilai lebih rendah lebih baik"}
                </span>
              </div>

              <div className="space-y-2">
                <div className="space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-muted">Sebelum</span>
                    <span className="font-semibold text-foreground">
                      {metric.beforeLabel}
                    </span>
                  </div>
                  <div className="h-3 w-full overflow-hidden rounded-full bg-border/60">
                    <div
                      className="h-full rounded-full bg-muted"
                      style={{ width: `${beforePercent}%` }}
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-medium text-accent">Sesudah</span>
                    <span className="font-semibold text-foreground">
                      {metric.afterLabel}
                    </span>
                  </div>
                  <div className="h-3 w-full overflow-hidden rounded-full bg-border/60">
                    <div
                      className="h-full rounded-full bg-accent"
                      style={{ width: `${afterPercent}%` }}
                    />
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </Card>
  );
}
