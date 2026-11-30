'use client';

import { useEffect, useState } from 'react';
import { Loader2 } from 'lucide-react';
import CustomModal from '@/components/ui/custom-modal';
import {
  CreateUsuarioPayload,
  RoleItem,
  UpdateUsuarioPayload,
  UsuarioItem,
  ZonaCatalogoItem,
} from '@/types';

interface UsuarioFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  rolesCatalogo: RoleItem[];
  zonasCatalogo: ZonaCatalogoItem[];
  usuarioAEditar?: UsuarioItem | null;
  isSubmitting: boolean;
  onGuardar: (
    payload: CreateUsuarioPayload | UpdateUsuarioPayload,
    id?: string,
  ) => void;
}

export function UsuarioFormModal({
  isOpen,
  onClose,
  rolesCatalogo,
  zonasCatalogo,
  usuarioAEditar = null,
  isSubmitting,
  onGuardar,
}: UsuarioFormModalProps) {
  const [nombre, setNombre] = useState('');
  const [ssn, setSsn] = useState('');
  const [telefono, setTelefono] = useState('');
  const [pin, setPin] = useState('');
  const [rolId, setRolId] = useState('');
  const [zonaPorDefectoId, setZonaPorDefectoId] = useState('');
  const [activo, setActivo] = useState(true);

  useEffect(() => {
    if (!isOpen) return;

    if (usuarioAEditar) {
      setNombre(usuarioAEditar.nombre || '');
      setSsn(usuarioAEditar.ssn || '');
      setTelefono(usuarioAEditar.telefono || '');
      setPin('');
      setRolId(usuarioAEditar.rolId || rolesCatalogo[0]?.id || '');
      setZonaPorDefectoId(usuarioAEditar.zonaPorDefectoId || '');
      setActivo(usuarioAEditar.activo ?? true);
    } else {
      setNombre('');
      setSsn('');
      setTelefono('');
      setPin('');
      setRolId(rolesCatalogo[0]?.id || '');
      setZonaPorDefectoId('');
      setActivo(true);
    }
  }, [isOpen, usuarioAEditar, rolesCatalogo]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!nombre.trim() || !ssn.trim() || !rolId) return;
    if (!usuarioAEditar && pin.trim().length < 4) return;

    const payload: UpdateUsuarioPayload = {
      nombre: nombre.trim(),
      ssn: ssn.trim(),
      ...(telefono.trim() ? { telefono: telefono.trim() } : {}),
      ...(pin.trim() ? { pin: pin.trim() } : {}),
      rolId,
      zonaPorDefectoId: zonaPorDefectoId || null,
      activo,
    };

    onGuardar(payload, usuarioAEditar?.id);
  };

  return (
    <CustomModal
      isOpen={isOpen}
      closeModal={onClose}
      classW="sm:max-w-2xl"
      title={usuarioAEditar ? 'Editar usuario' : 'Crear nuevo usuario'}
      description="Configura los datos del usuario, su PIN de acceso, rol y zona por defecto."
    >
      <form onSubmit={handleSubmit} className="mt-2 flex flex-col gap-4">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="usuario-nombre"
              className="text-xs font-medium text-muted-foreground"
            >
              Nombre completo *
            </label>
            <input
              id="usuario-nombre"
              type="text"
              required
              maxLength={150}
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
              placeholder="Ej. Carlos Mendoza"
              className="h-10 w-full rounded-lg border border-border bg-input px-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-ring/40"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="usuario-ssn"
              className="text-xs font-medium text-muted-foreground"
            >
              SSN / Documento *
            </label>
            <input
              id="usuario-ssn"
              type="text"
              required
              maxLength={50}
              value={ssn}
              onChange={(e) => setSsn(e.target.value)}
              placeholder="Ej. 123-45-6789"
              className="h-10 w-full rounded-lg border border-border bg-input px-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-ring/40"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="usuario-telefono"
              className="text-xs font-medium text-muted-foreground"
            >
              Teléfono (opcional)
            </label>
            <input
              id="usuario-telefono"
              type="text"
              maxLength={30}
              value={telefono}
              onChange={(e) => setTelefono(e.target.value)}
              placeholder="Ej. +57 300 123 4567"
              className="h-10 w-full rounded-lg border border-border bg-input px-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-ring/40"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="usuario-pin"
              className="text-xs font-medium text-muted-foreground"
            >
              PIN de acceso {usuarioAEditar ? '(opcional)' : '*'}
            </label>
            <input
              id="usuario-pin"
              type="password"
              required={!usuarioAEditar}
              minLength={4}
              maxLength={20}
              value={pin}
              onChange={(e) => setPin(e.target.value)}
              placeholder={
                usuarioAEditar ? 'Dejar vacío para mantener' : 'Mínimo 4 dígitos'
              }
              className="h-10 w-full rounded-lg border border-border bg-input px-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-ring/40"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="usuario-rol"
              className="text-xs font-medium text-muted-foreground"
            >
              Rol *
            </label>
            <select
              id="usuario-rol"
              required
              value={rolId}
              onChange={(e) => setRolId(e.target.value)}
              className="h-10 w-full rounded-lg border border-border bg-input px-3 text-sm text-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-ring/40"
            >
              {rolesCatalogo.map((r) => (
                <option key={r.id} value={r.id}>
                  {r.nombre}
                </option>
              ))}
            </select>
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="usuario-zona"
              className="text-xs font-medium text-muted-foreground"
            >
              Zona por defecto (opcional)
            </label>
            <select
              id="usuario-zona"
              value={zonaPorDefectoId}
              onChange={(e) => setZonaPorDefectoId(e.target.value)}
              className="h-10 w-full rounded-lg border border-border bg-input px-3 text-sm text-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-ring/40"
            >
              <option value="">Sin zona por defecto</option>
              {zonasCatalogo.map((z) => (
                <option key={z.id} value={z.id}>
                  {z.nombre}
                </option>
              ))}
            </select>
          </div>
        </div>

        {usuarioAEditar && (
          <label className="flex cursor-pointer items-center gap-2 text-sm text-foreground">
            <input
              type="checkbox"
              checked={activo}
              onChange={(e) => setActivo(e.target.checked)}
              className="h-4 w-4 accent-primary"
            />
            <span>Usuario activo</span>
          </label>
        )}

        <div className="flex flex-col-reverse gap-2 pt-2 sm:flex-row sm:justify-end">
          <button
            type="button"
            disabled={isSubmitting}
            onClick={onClose}
            className="h-9 rounded-lg border border-border bg-secondary px-4 text-sm font-medium text-secondary-foreground transition-colors hover:bg-muted disabled:opacity-50"
          >
            Cancelar
          </button>
          <button
            type="submit"
            disabled={
              isSubmitting ||
              !nombre.trim() ||
              !ssn.trim() ||
              !rolId ||
              (!usuarioAEditar && pin.trim().length < 4)
            }
            className="inline-flex h-9 items-center justify-center gap-2 rounded-lg bg-primary px-4 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 disabled:opacity-50"
          >
            {isSubmitting && <Loader2 className="h-4 w-4 animate-spin" />}
            <span>{usuarioAEditar ? 'Guardar cambios' : 'Crear usuario'}</span>
          </button>
        </div>
      </form>
    </CustomModal>
  );
}
