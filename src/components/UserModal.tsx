import React from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { UserAttendance } from '@/src/lib/mockData';
import { AttendanceChart } from './AttendanceChart';
import { User, Activity, Baby } from 'lucide-react';
import { format } from 'date-fns';

interface UserModalProps {
  user: UserAttendance | null;
  isOpen: boolean;
  onClose: () => void;
}

export const UserModal: React.FC<UserModalProps> = ({ user, isOpen, onClose }) => {
  if (!user) return null;

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-full lg:max-w-6xl p-0 overflow-hidden bg-slate-50 gap-0 border-none rounded-2xl h-[90vh] flex flex-col">
        {/* Content */}
        <div className="flex flex-col lg:flex-row flex-1 overflow-hidden">
          {/* Left Sidebar - User Info */}
          <div className="w-full lg:w-[350px] bg-white border-r border-slate-200 p-8 flex flex-col overflow-y-auto">
            <h2 className="text-2xl font-bold text-[#0099FF] mb-8">Datos del usuario</h2>
            
            <div className="flex items-start gap-4 mb-6">
              <div className="text-[#8B5CF6]">
                <Baby size={56} strokeWidth={1.5} />
              </div>
              <div className="pt-1">
                <p className="text-sm text-slate-500 mb-0.5">Niño</p>
                <h3 className="text-lg font-bold text-[#8B5CF6] leading-tight uppercase">
                  BRAYAN ALEXIS ARENAS ANTICONA
                </h3>
              </div>
            </div>

            <div className="flex flex-col">
              <InfoRow label="Edad" value={`${user.currentAge} Meses`} />
              <InfoRow label="DNI" value="94069838" />
              <InfoRow label="Ingreso" value={format(user.entryDate, 'dd/MM/yyyy')} />
              <InfoRow label="Unidad Territorial" value="LA LIBERTAD" />
              <InfoRow label="Ciai" value="LOS ANGELITOS" />
              <InfoRow label="Seguro de salud" value="SUBSIDIADO (SIS GRATUITO)" />
              <InfoRow label="Establecimiento" value="SANAGORAN" />
            </div>
          </div>

          {/* Right Content - Chart */}
          <div className="flex-1 bg-white p-8 overflow-y-auto">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center text-[#0099FF]">
                <Activity size={24} />
              </div>
              <h3 className="text-2xl font-bold text-slate-800">Evolución de Asistencia</h3>
            </div>
            
            <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
              <AttendanceChart user={user} />
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

function InfoRow({ label, value }: { label: string, value: string }) {
  return (
    <div className="py-3 border-t border-slate-200">
      <p className="text-sm text-slate-500 mb-0.5">{label}</p>
      <p className="text-base font-bold text-[#8B5CF6]">{value}</p>
    </div>
  );
}
