import { useState, useRef } from "react"
import type { MouseEvent } from "react"

export interface SalesChartProps {
  data: {
    labels: string[]
    revenue: number[]
    orders?: number[]
  }
  width: number
  height: number
}

export function SalesChart({
  data,
  width,
  height,
}: SalesChartProps) {
  const [hoverIndex, setHoverIndex] = useState<number | null>(null)
  const chartRef = useRef<HTMLDivElement>(null)

  const labels = data.labels
  const revenue = data.revenue
  const ordersData = data.orders ?? []
  const hasOrders = ordersData.length > 0
  const orders = ordersData

  const labelCount = labels.length

  // Guard: ensure we have valid data
  const safeRevenue = revenue.length > 0 ? revenue : [0]
  const safeOrders = hasOrders ? ordersData : []

  // Compute min/max for scales with guards
  const revenueMax = safeRevenue.length > 0 ? Math.max(...safeRevenue) : 0
  const revenueMin = safeRevenue.length > 0 ? Math.min(...safeRevenue) : 0

  // Padding
  const pad = 20
  // Ensure minimum chart dimensions
  const chartWidth = Math.max(width - pad * 2, 100)
  const chartHeight = Math.max(height - pad * 2, 100)

  // X scale: linear between pad and pad + chartWidth
  const x = (i: number) => {
    if (labelCount <= 1) return pad + chartWidth / 2
    // Guard against division by zero
    const safeMax = Math.max(labelCount - 1, 1)
    return pad + (i / safeMax) * chartWidth
  }

  // Y scale for revenue: maps value from [min, max] to [pad, pad + chartHeight]
  // Inverted: higher value = higher up (smaller y coordinate)
  const yRevenue = (value: number) => {
    // Guard: if min === max, return center
    if (revenueMax === revenueMin) return pad + chartHeight / 2
    // Guard: ensure value is finite
    const safeValue = isFinite(value) ? value : 0
    return pad + ((revenueMax - safeValue) / (revenueMax - revenueMin)) * chartHeight
  }

  // Y scale for orders (if available)
  const ordersMax = hasOrders ? Math.max(...safeOrders) : 0
  const ordersMin = hasOrders ? Math.min(...safeOrders) : 0
  const yOrders = hasOrders
    ? (value: number) => {
        // Guard: if min === max, return center
        if (ordersMax === ordersMin) return pad + chartHeight / 2
        const safeValue = isFinite(value) ? value : 0
        return pad + ((ordersMax - safeValue) / (ordersMax - ordersMin)) * chartHeight
      }
    : null

  // Find closest index to x position
  const findIndex = (clientX: number): number | null => {
    if (labelCount === 0) return null
    const rect = chartRef.current?.getBoundingClientRect()
    if (!rect) return null
    const chartLeft = rect.left + pad
    const chartRight = rect.left + pad + chartWidth
    // Guard: ensure valid range
    if (chartRight <= chartLeft) return null
    if (clientX < chartLeft || clientX > chartRight) return null
    const relativeX = clientX - chartLeft
    // Guard: ensure positive width
    const safeWidth = Math.max(chartRight - chartLeft, 1)
    const proportion = Math.max(0, Math.min(1, relativeX / safeWidth))
    return Math.round(proportion * (labelCount - 1))
  }

  // Handle mouse move to show/hide tooltip
  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const index = findIndex(e.clientX)
    setHoverIndex(index ?? null)
  }

  // Generate SVG path for revenue line
  const generateRevenuePath = (): string => {
    if (labelCount === 0) return ""
    // Ensure we have at least 2 points for a line
    const points = safeRevenue.map((v, i) => `${x(i)},${yRevenue(v)}`)
    // Close the path
    return `M${points.join("L")}L${pad + chartWidth},${pad + chartHeight}L${pad},${pad + chartHeight}Z`
  }

  // Generate SVG path for orders line (if available)
  const generateOrdersPath = (): string => {
    if (!hasOrders || labelCount === 0) return ""
    // Ensure we have at least 2 points
    const points = safeOrders.map((v, i) => `${x(i)},${yOrders!(v)}`)
    return `M${points.join("L")}L${pad + chartWidth},${pad + chartHeight}L${pad},${pad + chartHeight}Z`
  }

  return (
    <div
      ref={chartRef}
      className="relative w-full rounded-md overflow-hidden bg-surface-default"
      onMouseMove={handleMouseMove}
      style={{ width: `${width}px`, height: `${height}px` }}
    >
      <svg
        className="pointer-events-none w-full h-full"
        width={width}
        height={height}
      >
        {/* Revenue area fill */}
        <path
          d={generateRevenuePath()}
          fill="rgba(17, 17, 17, 0.05)"
          stroke="currentColor"
          strokeWidth={1}
        />

        {/* Orders area fill (if available) */}
        {hasOrders && (
          <path
            d={generateOrdersPath()}
            fill="rgba(22, 128, 60, 0.05)"
            stroke="currentColor"
            strokeWidth={1}
          />
        )}

        {/* Revenue line */}
        <path
          d={generateRevenuePath()}
          stroke="currentColor"
          strokeWidth={2}
          fill="none"
        />

        {/* Orders line (if available, dashed) */}
        {hasOrders && (
          <path
            d={generateOrdersPath()}
            stroke="state-success"
            strokeWidth={2}
            fill="none"
            strokeDasharray="5, 4"
          />
        )}

        {/* Data circles - Revenue */}
        {safeRevenue.map((value, i) => (
          <circle
            key={i}
            cx={x(i)}
            cy={yRevenue(value)}
            r={4}
            fill="currentColor"
            opacity={0.6}
          />
        ))}

        {/* Data circles - Orders (if available) */}
        {hasOrders && safeOrders.map((value, i) => (
          <circle
            key={i}
            cx={x(i)}
            cy={yOrders!(value)}
            r={4}
            fill="state-success"
            stroke="white"
            strokeWidth={1}
            opacity={0.6}
          />
        ))}

        {/* Tooltip */}
        {hoverIndex !== null && hoverIndex >= 0 && hoverIndex < labelCount && labelCount > 0 && (
          <g>
            <rect
              x={x(hoverIndex) - 50}
              y={yRevenue(revenue[hoverIndex]) - 25}
              width={100}
              height={50}
              fill="rgba(0, 0, 0, 0.7)"
              rx={4}
            />
            <text
              x={x(hoverIndex)}
              y={yRevenue(revenue[hoverIndex]) - 10}
              fontSize={10}
              fontWeight={500}
              textAnchor="middle"
              fill="currentColor"
            >
              {labels[hoverIndex]}
            </text>
            <text
              x={x(hoverIndex)}
              y={yRevenue(revenue[hoverIndex]) + 15}
              fontSize={10}
              textAnchor="middle"
              fill="currentColor"
            >
              {revenue[hoverIndex]?.toLocaleString() ?? "0"} XOF
            </text>
          </g>
        )}

        {/* Orders tooltip dot (if available) */}
        {hasOrders &&
          hoverIndex !== null &&
          hoverIndex >= 0 &&
          hoverIndex < labelCount &&
          labelCount > 0 && (
          <circle
            cx={x(hoverIndex)}
            cy={yOrders!(orders[hoverIndex])}
            r={5}
            fill="state-success"
            stroke="white"
            strokeWidth={1}
          />
        )}
      </svg>
    </div>
  )
}