
export interface ChartFilterProps {
  onPeriodChange: (period: "week" | "month" | "year") => void
  activePeriod?: "week" | "month" | "year"
}

/**
 * Filtre interactif pour la période du graphique de ventes.
 * Boutons : Semaine, Mois, Année.
 * Changement de période actualise les données affichées.
 */
export function ChartFilter({ onPeriodChange, activePeriod = "month" }: ChartFilterProps) {
  const handleClick = (period: "week" | "month" | "year") => {
    onPeriodChange(period)
  }

  return (
    <div className="flex gap-2 border-b border-border-default pb-3 mb-6">
      <button
        onClick={() => handleClick("week")}
        className={`flex-1 rounded-md px-4 py-2 text-sm font-medium transition-colors ${activePeriod === "week" ? "bg-brand-primary text-brand-on-primary" : "text-text-secondary hover:text-brand-primary hover:bg-surface-subtle"}`}
        aria-pressed={activePeriod === "week"}
      >
        Semaine
      </button>
      <button
        onClick={() => handleClick("month")}
        className={`flex-1 rounded-md px-4 py-2 text-sm font-medium transition-colors ${activePeriod === "month" ? "bg-brand-primary text-brand-on-primary" : "text-text-secondary hover:text-brand-primary hover:bg-surface-subtle"}`}
        aria-pressed={activePeriod === "month"}
      >
        Mois
      </button>
      <button
        onClick={() => handleClick("year")}
        className={`flex-1 rounded-md px-4 py-2 text-sm font-medium transition-colors ${activePeriod === "year" ? "bg-brand-primary text-brand-on-primary" : "text-text-secondary hover:text-brand-primary hover:bg-surface-subtle"}`}
        aria-pressed={activePeriod === "year"}
      >
        Année
      </button>
    </div>
  )
}