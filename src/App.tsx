import React, { useState, useMemo } from 'react';
import { 
  Search, 
  Download, 
  User, 
  Filter,
  CheckCircle2,
  AlertCircle,
  TrendingUp
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Card } from '@/components/ui/card';
import { AttendanceTable } from './components/AttendanceTable';
import { AttendanceChart } from './components/AttendanceChart';
import { generateMockAttendance, UserAttendance } from './lib/mockData';

import { UserModal } from './components/UserModal';

export default function App() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedUser, setSelectedUser] = useState<UserAttendance | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const allData = useMemo(() => generateMockAttendance(15), []);
  
  const filteredData = useMemo(() => {
    if (!searchTerm) return allData;
    return allData.filter(u => u.dni.includes(searchTerm));
  }, [allData, searchTerm]);

  const handleSelectUser = (user: UserAttendance) => {
    setSelectedUser(user);
    setIsModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#F3F4F6] font-sans">
      {/* Header */}
      <header className="bg-[#0099FF] h-16 flex items-center justify-between px-8 shadow-md">
        <h1 className="text-white text-2xl font-bold tracking-tight">Cuidador360</h1>
        <div className="flex items-center gap-3 text-white">
          <span className="text-sm font-medium">Bienvenido, Usuario</span>
          <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center">
            <User size={18} />
          </div>
        </div>
      </header>

      <main className="p-8 max-w-[1600px] mx-auto space-y-6">
        {/* Module Title & Download */}
        <div className="flex justify-between items-center">
          <h2 className="text-xl font-bold">
            <span className="text-[#0099FF]">MÓDULO DIT PRESTACIÓN.</span>{' '}
            <span className="text-[#FBBF24]">Asistencia</span>
          </h2>
          <Button className="bg-[#BADA55] hover:bg-[#a8c64d] text-slate-800 font-bold gap-2">
            <Download size={18} />
            Descargar
          </Button>
        </div>

        {/* Filters Card */}
        <Card className="p-6 bg-white shadow-sm border-none rounded-xl">
          <div className="grid grid-cols-2 md:grid-cols-4 xl:grid-cols-8 gap-2 mb-6">
            <FilterSelect label="SERVICIO" placeholder="Todos" />
            <FilterSelect label="DEPARTAMENTO" placeholder="Seleccione..." />
            <FilterSelect label="UT/OCT" placeholder="Seleccione..." />
            <FilterSelect label="PROVINCIA" placeholder="Seleccione..." />
            <FilterSelect label="DISTRITO" placeholder="Seleccione..." />
            <FilterSelect label="C DE GESTIÓN" placeholder="Seleccione..." />
            <FilterSelect label="C DE POBLADO" placeholder="Seleccione..." />
            <FilterSelect label="CIAI" placeholder="Seleccione..." />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4">
            <Button variant="outline" className="bg-[#0099FF] text-white hover:bg-[#0088EE] hover:text-white border-none rounded-full px-6">
              Filtros avanzados
            </Button>
            
            <div className="flex items-center gap-2 flex-1 max-w-md">
              <div className="relative flex-1">
                <Input 
                  placeholder="Buscar DNI..." 
                  className="pl-4 pr-10 rounded-full border-slate-200"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              <Button className="bg-[#0099FF] hover:bg-[#0088EE] rounded-full px-8 gap-2">
                <Search size={18} />
                Buscar
              </Button>
              <Button 
                variant="outline" 
                className="rounded-full px-8 border-slate-200"
                onClick={() => setSearchTerm('')}
              >
                Limpiar
              </Button>
            </div>
          </div>

          {/* Legend */}
          <div className="mt-8 flex flex-col gap-3">
            <div className="flex flex-wrap gap-6">
              <LegendItem color="bg-green-500" label="Asistencia Óptima (91-100%)" count="08" />
              <LegendItem color="bg-amber-500" label="Asistencia Regular (71-90%)" count="04" />
              <LegendItem color="bg-red-500" label="Asistencia Crítica (0-70%)" count="03" />
            </div>
            <div className="flex flex-wrap gap-6">
              <LegendItem color="bg-[#fce8e6]" label="Fila: Crítica" count="03" />
              <LegendItem color="bg-[#fef7e0]" label="Fila: Regular" count="04" />
              <LegendItem color="bg-[#e6f4ea]" label="Fila: Óptima" count="08" />
            </div>
          </div>
        </Card>

        {/* Main Table */}
        <AttendanceTable 
          data={filteredData} 
          onSelectUser={handleSelectUser} 
        />

        {/* User Detail Modal */}
        <UserModal 
          user={selectedUser} 
          isOpen={isModalOpen} 
          onClose={() => setIsModalOpen(false)} 
        />
      </main>
    </div>
  );
}

function FilterSelect({ label, placeholder }: { label: string, placeholder: string }) {
  return (
    <div className="space-y-1.5">
      <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">{label}</label>
      <Select>
        <SelectTrigger className="h-9 text-xs border-slate-200 bg-slate-50/50">
          <SelectValue placeholder={placeholder} />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">Todos</SelectItem>
          <SelectItem value="opt1">Opción 1</SelectItem>
          <SelectItem value="opt2">Opción 2</SelectItem>
        </SelectContent>
      </Select>
    </div>
  );
}

function LegendItem({ color, label, count }: { color: string, label: string, count: string }) {
  return (
    <div className="flex items-center gap-2">
      <div className={`w-4 h-4 rounded ${color}`} />
      <span className="text-xs font-medium text-slate-600">{label} ({count})</span>
    </div>
  );
}

