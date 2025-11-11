'use client';

import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { ChartDataPoint } from '@/lib/types';
import { ChartTooltipContent } from '@/components/ui/chart';

interface CumulativeErrorChartProps {
    data: ChartDataPoint[];
}

export function CumulativeErrorChart({ data }: CumulativeErrorChartProps) {
    const chartData = data
        .map(p => Math.abs(p.predicted - p.actual))
        .sort((a, b) => a - b)
        .map((error, index) => ({
            error,
            percentage: (index + 1) / data.length * 100
        }));

    return (
        <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis
                    dataKey="error"
                    type="number"
                    domain={['dataMin', 'dataMax']}
                    label={{ value: 'Prediction Error', position: 'insideBottom', offset: -5 }}
                />
                <YAxis label={{ value: 'Percentage of Predictions', angle: -90, position: 'insideLeft' }} unit="%" />
                <Tooltip 
                  content={<ChartTooltipContent indicator="line" />}
                  formatter={(value, name) => [value.toFixed(2), name === 'percentage' ? 'Percentage' : 'Error']}
                />
                <Area type="monotone" dataKey="percentage" stroke="hsl(var(--primary))" fill="hsl(var(--primary))" fillOpacity={0.3} />
            </AreaChart>
        </ResponsiveContainer>
    );
}
