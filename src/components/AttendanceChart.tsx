import React from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from 'recharts';
import { UserAttendance } from '@/src/lib/mockData';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';

interface AttendanceChartProps {
  user: UserAttendance;
}

const CustomTooltip = ({ active, payload }: any) => {
  if (active && payload && payload.length > 0) {
    const data = payload[0].payload;
    if (data.isFuture) return null;
    
    if (data.percentage === null) {
      return (
        <div className="bg-white p-3 border border-slate-100 rounded-lg shadow-lg">
          <p className="text-sm text-slate-600 mb-2 capitalize">{data.monthName}</p>
          <p className="text-sm font-bold text-slate-800">Sin registro</p>
        </div>
      );
    }

    return (
      <div className="bg-white p-3 border border-slate-100 rounded-lg shadow-lg">
        <p className="text-sm text-slate-600 mb-2 capitalize">{data.monthName}</p>
        <p className="text-sm font-bold text-slate-800 mb-1">Asistencias: {data.attended}</p>
        <p className="text-sm font-bold text-slate-800">Cumplimiento: {data.percentage}%</p>
      </div>
    );
  }
  return null;
};

export const AttendanceChart: React.FC<AttendanceChartProps> = ({ user }) => {
  const data = user.fullAttendanceHistory
    .map((h) => {
      const actualPercentage = h.attended !== null && h.total !== null 
        ? Math.round((h.attended / h.total) * 100) 
        : null;
        
      return {
        name: `${h.ageMonth}m`,
        monthName: format(h.date, 'MMMM - yyyy', { locale: es }),
        percentage: actualPercentage,
        attended: h.attended,
        total: h.total,
        isFuture: h.isFuture,
        // We use a dummy value for future/null so the background track renders if needed
        track: 100,
      };
    });

  return (
    <div className="h-[350px] w-full mt-4 p-4 bg-white rounded-xl border shadow-sm flex flex-col">
      <div className="mb-4">
        <h3 className="text-lg font-bold text-slate-800">
          Línea de Tiempo del Programa (6 a 36 meses)
        </h3>
        <p className="text-sm text-slate-500">Evolución histórica desde el ingreso hasta el egreso del usuario</p>
      </div>
      <div className="flex-1 min-h-0">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }} barGap="-100%">
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
            <XAxis 
              dataKey="name" 
              axisLine={false} 
              tickLine={false} 
              tick={{ fill: '#64748b', fontSize: 10 }}
              dy={10}
              interval={1} // Show every other month to avoid crowding
            />
            <YAxis 
              axisLine={false} 
              tickLine={false} 
              tick={{ fill: '#64748b', fontSize: 11 }}
              domain={[0, 100]}
              unit="%"
            />
            <Tooltip 
              content={<CustomTooltip />}
              cursor={{ fill: '#f8fafc' }}
            />
            {/* Background Track */}
            <Bar dataKey="track" fill="#f1f5f9" radius={[4, 4, 0, 0]} barSize={16} />
            {/* Actual Data */}
            <Bar dataKey="percentage" radius={[4, 4, 0, 0]} barSize={16}>
              {data.map((entry, index) => (
                <Cell 
                  key={`cell-${index}`} 
                  fill={entry.percentage !== null && entry.percentage >= 91 ? '#22c55e' : entry.percentage !== null && entry.percentage >= 71 ? '#f59e0b' : '#ef4444'} 
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};
