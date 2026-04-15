import React from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Progress } from '@/components/ui/progress';
import { UserAttendance } from '@/src/lib/mockData';
import { cn } from '@/lib/utils';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';

interface AttendanceTableProps {
  data: UserAttendance[];
  onSelectUser: (user: UserAttendance) => void;
}

export const AttendanceTable: React.FC<AttendanceTableProps> = ({ data, onSelectUser }) => {
  return (
    <div className="rounded-md border bg-white overflow-hidden">
      <Table>
        <TableHeader className="bg-[#0099FF] hover:bg-[#0099FF]">
          <TableRow className="hover:bg-transparent border-none">
            <TableHead className="text-white font-bold">Servicio</TableHead>
            <TableHead className="text-white font-bold">Localización del servicio</TableHead>
            <TableHead className="text-white font-bold">Usuario (DNI)</TableHead>
            {data[0]?.attendanceHistory.map((h, i) => (
              <TableHead key={i} className="text-white font-bold text-center min-w-[120px]">
                {h.month}
              </TableHead>
            ))}
            <TableHead className="text-white font-bold text-center">Tendencia</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {data.map((user) => {
            const lastMonth = user.attendanceHistory[user.attendanceHistory.length - 1];
            const lastPercentage = lastMonth ? (lastMonth.attended / lastMonth.total) * 100 : 0;
            
            let rowColorClass = 'bg-[#fce8e6] hover:bg-[#f0dcd9]'; // Pastel red
            if (lastPercentage >= 91) rowColorClass = 'bg-[#e6f4ea] hover:bg-[#dcece0]'; // Pastel green
            else if (lastPercentage >= 71) rowColorClass = 'bg-[#fef7e0] hover:bg-[#f4ebd0]'; // Pastel yellow

            return (
            <TableRow 
              key={user.id} 
              className={cn("cursor-pointer transition-colors", rowColorClass)}
              onClick={() => onSelectUser(user)}
            >
              <TableCell className="font-medium py-2">{user.service}</TableCell>
              <TableCell className="py-2">{user.location}</TableCell>
              <TableCell className="text-blue-600 underline font-semibold py-2">
                {user.dni}
              </TableCell>
              {user.attendanceHistory.map((h, i) => {
                if (h.attended === null || h.total === null) {
                  return (
                    <TableCell key={i} className="text-center py-1.5 px-1">
                      <div className="flex flex-col items-center justify-center gap-1">
                        <div className="flex items-baseline justify-center gap-1 bg-slate-100 px-2 py-0.5 rounded-md shadow-sm border border-slate-200">
                          <span className="text-[10px] font-semibold text-slate-400 uppercase">Sin registro</span>
                        </div>
                        <div className="w-full max-w-[80px]">
                          <div className="h-2 bg-slate-100 rounded-full shadow-inner" />
                        </div>
                      </div>
                    </TableCell>
                  );
                }

                const percentage = (h.attended / h.total) * 100;
                return (
                  <TableCell key={i} className="text-center py-1.5 px-1">
                    <div className="flex flex-col items-center justify-center gap-1">
                      <div className="flex items-baseline gap-1 bg-white/50 px-2 py-0.5 rounded-md shadow-sm border border-white/40">
                        <span className="text-base font-black text-slate-800">{h.attended}</span>
                        <span className="text-[10px] font-semibold text-slate-600">de {h.total}</span>
                      </div>
                      <div className="w-full max-w-[80px]">
                        <Progress 
                          value={percentage} 
                          className="h-2 bg-slate-200/80 shadow-inner" 
                          indicatorClassName={cn(
                            "shadow-sm",
                            percentage >= 91 ? "bg-green-500" : 
                            percentage >= 71 ? "bg-amber-500" : "bg-red-500"
                          )}
                        />
                      </div>
                    </div>
                  </TableCell>
                );
              })}
              <TableCell className="text-center py-1.5">
                <TrendIndicator history={user.attendanceHistory} />
              </TableCell>
            </TableRow>
          )})}
        </TableBody>
      </Table>
    </div>
  );
};

const TrendIndicator = ({ history }: { history: any[] }) => {
  if (history.length < 2) return <Minus className="mx-auto text-slate-300" size={20} />;
  
  const last = history[history.length - 1];
  const prev = history[history.length - 2];
  
  // Si el mes actual o el mes inmediatamente anterior no tienen registro, mostramos una línea
  if (last.attended === null || last.total === null || prev.attended === null || prev.total === null) {
    return <Minus className="mx-auto text-slate-300" size={20} />;
  }

  const lastPerc = last.attended / last.total;
  const prevPerc = prev.attended / prev.total;
  
  if (lastPerc > prevPerc + 0.05) return (
    <div className="flex items-center justify-center gap-1.5">
      <div className="bg-green-100 p-1 rounded-full shadow-sm"><TrendingUp className="text-green-600" size={14} /></div>
      <span className="text-[10px] font-bold text-green-700 uppercase">Sube</span>
    </div>
  );
  if (lastPerc < prevPerc - 0.05) return (
    <div className="flex items-center justify-center gap-1.5">
      <div className="bg-red-100 p-1 rounded-full shadow-sm"><TrendingDown className="text-red-600" size={14} /></div>
      <span className="text-[10px] font-bold text-red-700 uppercase">Baja</span>
    </div>
  );
  return (
    <div className="flex items-center justify-center gap-1.5">
      <div className="bg-slate-200 p-1 rounded-full shadow-sm"><Minus className="text-slate-500" size={14} /></div>
      <span className="text-[10px] font-bold text-slate-600 uppercase">Igual</span>
    </div>
  );
};
