import { format, subMonths, addMonths } from 'date-fns';
import { es } from 'date-fns/locale';

export interface AttendanceRecord {
  month: string;
  attended: number | null;
  total: number | null;
}

export interface FullAttendanceRecord {
  ageMonth: number;
  date: Date;
  attended: number | null;
  total: number | null;
  isFuture: boolean;
}

export interface UserAttendance {
  id: string;
  dni: string;
  name: string;
  service: 'SAF' | 'SCD';
  location: string;
  ciai: string;
  currentAge: number;
  entryDate: Date;
  attendanceHistory: AttendanceRecord[];
  fullAttendanceHistory: FullAttendanceRecord[];
}

export const generateMockAttendance = (count: number = 10): UserAttendance[] => {
  const services: ('SAF' | 'SCD')[] = ['SAF', 'SCD'];
  const locations = ['SANAGORAN', 'TAMBO', 'HUANOQUITE', 'PUQUIO', 'SINGA', 'RIPAN', 'YAUYA', 'HUARMACA'];
  
  // Set base date to February of the current year (month index 1)
  const currentYear = new Date().getFullYear();
  const baseDate = new Date(currentYear, 1, 15); // February 15th
  
  return Array.from({ length: count }).map((_, i) => {
    // Current age between 12 and 36 months
    const currentAge = 12 + Math.floor(Math.random() * 24); 
    // Entry age between 6 and currentAge
    const entryAge = 6 + Math.floor(Math.random() * (currentAge - 5));
    const entryDate = subMonths(baseDate, currentAge - entryAge);
    
    const fullHistory: FullAttendanceRecord[] = [];
    for (let age = 6; age <= 36; age++) {
      const isFuture = age > currentAge;
      const isBeforeEntry = age < entryAge;
      const recordDate = addMonths(entryDate, age - entryAge);
      
      let attended = null;
      let total = null;

      if (!isFuture && !isBeforeEntry) {
        // 5% chance of missing a month completely (sin registro)
        if (Math.random() > 0.95) {
          attended = null;
          total = null;
        } else {
          total = 20 + Math.floor(Math.random() * 5); // 20-24 days
          const rand = Math.random();
          if (rand > 0.4) {
            attended = Math.floor(total * (0.92 + Math.random() * 0.08));
          } else if (rand > 0.15) {
            attended = Math.floor(total * (0.75 + Math.random() * 0.15));
          } else {
            attended = Math.floor(total * (0.4 + Math.random() * 0.3));
          }
          attended = Math.min(attended, total);
        }
      }

      fullHistory.push({
        ageMonth: age,
        date: recordDate,
        attended,
        total,
        isFuture,
      });
    }

    const history: AttendanceRecord[] = [];
    for (let j = 5; j >= 0; j--) {
      const targetDate = subMonths(baseDate, j);
      const match = fullHistory.find(h => 
        h.date.getMonth() === targetDate.getMonth() && 
        h.date.getFullYear() === targetDate.getFullYear()
      );
      
      if (match && !match.isFuture && match.attended !== null && match.total !== null) {
        history.push({
          month: format(targetDate, 'MMMM', { locale: es }).toUpperCase(),
          attended: match.attended,
          total: match.total,
        });
      } else {
        history.push({
          month: format(targetDate, 'MMMM', { locale: es }).toUpperCase(),
          attended: null,
          total: null,
        });
      }
    }

    return {
      id: `user-${i}`,
      dni: Math.floor(10000000 + Math.random() * 90000000).toString(),
      name: `Usuario ${i + 1}`,
      service: services[Math.floor(Math.random() * services.length)],
      location: locations[Math.floor(Math.random() * locations.length)],
      ciai: `CIAI ${Math.floor(Math.random() * 100)}`,
      currentAge,
      entryDate,
      attendanceHistory: history,
      fullAttendanceHistory: fullHistory,
    };
  });
};
