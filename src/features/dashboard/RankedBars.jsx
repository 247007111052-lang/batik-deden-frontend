import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { formatNumber, formatPercent } from '@/utils/format'
import { AXIS_TICK, CHART_COLORS } from './chartTheme'

/**
 * Purpose: grafik batang horizontal untuk peringkat motif dan asal pelanggan.
 * Contract: openapi skema `Dashboard` (topMotifs, customerCities); api-notes §4.
 */
export default function RankedBars({ data, color = CHART_COLORS.primary }) {
  return (
    <ResponsiveContainer width="100%" height={Math.max(220, data.length * 44)}>
      <BarChart data={data} layout="vertical" margin={{ left: 0, right: 16 }}>
        <CartesianGrid horizontal={false} stroke={CHART_COLORS.grid} />
        <XAxis type="number" tick={AXIS_TICK} tickFormatter={formatNumber} />
        <YAxis type="category" dataKey="name" width={88} tick={AXIS_TICK} />
        <Tooltip
          formatter={(value, name, item) => [`${formatNumber(value)} potong (${formatPercent(item.payload.share)})`, 'Jumlah']}
          cursor={{ fill: '#dcf2f9' }}
        />
        <Bar dataKey="total" fill={color} radius={[0, 6, 6, 0]} />
      </BarChart>
    </ResponsiveContainer>
  )
}
