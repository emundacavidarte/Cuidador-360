import React, { useState, useMemo } from 'react';
import { 
  Search, 
  Download, 
  User, 
  Filter,
  CheckCircle2,
  AlertCircle,
  TrendingUp,
  ChevronDown,
  ChevronUp
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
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
  const [showAdvanced, setShowAdvanced] = useState(false);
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
      <header className="bg-[#0099FF] h-16 flex items-center justify-between px-4 md:px-8 shadow-md">
        <h1 className="text-white text-xl md:text-2xl font-bold tracking-tight">Cuidador360</h1>
        <div className="flex items-center gap-2 md:gap-3 text-white">
          <span className="text-xs md:text-sm font-medium hidden sm:inline">Bienvenido, Usuario</span>
          <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center">
            <User size={18} />
          </div>
        </div>
      </header>

      <main className="p-4 md:p-8 max-w-[1600px] mx-auto space-y-4 md:space-y-6">
        {/* Module Title & Download */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <h2 className="text-lg md:text-xl font-bold">
            <span className="text-[#0099FF]">MÓDULO DIT PRESTACIÓN.</span>{' '}
            <span className="text-[#FBBF24]">Asistencia</span>
          </h2>
          <Button className="w-full sm:w-auto bg-[#BADA55] hover:bg-[#a8c64d] text-slate-800 font-bold gap-2">
            <Download size={18} />
            Descargar
          </Button>
        </div>

        {/* Filters Card */}
        <Card className="p-4 md:p-6 bg-white shadow-sm border-none rounded-xl">
          <div className="grid grid-cols-2 sm:grid-cols-4 xl:grid-cols-8 gap-2 mb-4 md:mb-6">
            <FilterSelect label="SERVICIO" placeholder="Todos" />
            <FilterSelect label="DEPARTAMENTO" placeholder="Seleccione..." />
            <FilterSelect label="UT/OCT" placeholder="Seleccione..." />
            <FilterSelect label="PROVINCIA" placeholder="Seleccione..." />
            <FilterSelect label="DISTRITO" placeholder="Seleccione..." />
            <FilterSelect label="C DE GESTIÓN" placeholder="Seleccione..." />
            <FilterSelect label="C DE POBLADO" placeholder="Seleccione..." />
            <FilterSelect label="CIAI" placeholder="Seleccione..." />
          </div>

          <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-3 md:gap-4">
            <Button 
              variant="outline" 
              className="bg-[#0099FF] text-white hover:bg-[#0088EE] hover:text-white border-none rounded-full px-6 gap-2 w-full lg:w-auto h-10"
              onClick={() => setShowAdvanced(!showAdvanced)}
            >
              Filtros avanzados
              {showAdvanced ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
            </Button>
            
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 flex-1 max-w-full lg:max-w-md">
              <div className="relative flex-1">
                <Input 
                  placeholder="Buscar DNI..." 
                  className="pl-4 pr-10 rounded-full border-slate-200 h-10 w-full"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              <div className="flex gap-2">
                <Button className="bg-[#0099FF] hover:bg-[#0088EE] rounded-full px-6 md:px-8 gap-2 flex-1 sm:flex-initial h-10">
                  <Search size={18} />
                  Buscar
                </Button>
                <Button 
                  variant="outline" 
                  className="rounded-full px-6 md:px-8 border-slate-200 flex-1 sm:flex-initial h-10"
                  onClick={() => setSearchTerm('')}
                >
                  Limpiar
                </Button>
              </div>
            </div>
          </div>

          <AnimatePresence>
            {showAdvanced && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="overflow-hidden"
              >
                <div className="pt-3 flex flex-col sm:flex-row flex-wrap gap-2 md:gap-3 items-stretch sm:items-center border-t border-slate-100 mt-3 md:mt-4">
                  <div className="w-full sm:max-w-[240px]">
                    <Select>
                      <SelectTrigger className="h-9 rounded-full border-[#0099FF] bg-white text-[#0099FF] font-medium px-4 text-xs">
                        <SelectValue placeholder="Estado de Asistencia" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="optima">Asistencia Óptima</SelectItem>
                        <SelectItem value="regular">Asistencia Regular</SelectItem>
                        <SelectItem value="critica">Asistencia Crítica</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <Button variant="outline" className="h-9 rounded-full border-[#0099FF] bg-white text-[#0099FF] hover:bg-blue-50 font-medium px-6 border-2 text-xs">
                    Usuario Nuevo
                  </Button>

                  <Button variant="outline" className="h-9 rounded-full border-[#0099FF] bg-white text-[#0099FF] hover:bg-blue-50 font-medium px-6 border-2 text-xs">
                    Discapacidad
                  </Button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Legend */}
          <div className="mt-4 flex flex-col gap-3">
            <div className="flex flex-wrap gap-6">
              <LegendItem color="bg-[#e6f4ea]" label="Asistencia Óptima (91-100%)" count="08" />
              <LegendItem color="bg-[#fef7e0]" label="Asistencia Regular (71-90%)" count="04" />
              <LegendItem color="bg-[#fce8e6]" label="Asistencia Crítica (0-70%)" count="03" />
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
      <div className={`w-5 h-5 rounded-md ${color} border border-slate-100 shadow-sm`} />
      <span className="text-xs font-medium text-slate-600">{label} ({count})</span>
    </div>
  );
}

