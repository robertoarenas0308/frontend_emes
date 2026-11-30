'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation } from '@tanstack/react-query';
import { toast } from 'sonner';
import { loginService } from '@/services';
import { useAppStore } from '@/store';
import { LoginFormValues, loginSchema } from '@/types';

export function useLoginHook() {
  const router = useRouter();
  const guardarUsuario = useAppStore((state) => state.guardarUsuario);
  const [mostrarPin, setMostrarPin] = useState(false);

  const form = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      pin: '',
    },
    mode: 'onSubmit',
  });

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    reset,
    formState: { errors },
  } = form;

  const pinValue = watch('pin');

  const loginMutation = useMutation({
    mutationFn: (payload: LoginFormValues) => loginService.login(payload),
    onSuccess: (response) => {
      guardarUsuario(response.data);
      toast.success(`Bienvenido, ${response.data.user.nombre}`);
      reset({ pin: '' });
      const can = useAppStore.getState().can;

      if (can('TAREAS_ZONA_VER_CONSOLA_MANAGER')) {
        router.push('/admin');
      } else if (can('TAREAS_ZONA_VER_FRENTE')) {
        router.push('/admin/frente');
      } else if (can('TAREAS_ZONA_VER_COCINA')) {
        router.push('/admin/cocina');
      } else if (can('PLAN_DEL_DIA_VER')) {
        router.push('/admin/plan-del-dia');
      } else if (can('PLANTILLA_RUTINA_DIARIA_VER')) {
        router.push('/admin/rutina-diaria');
      } else {
        router.push('/admin');
      }
    },
    onError: (error: any) => {
      const backendMessage =
        error?.response?.data?.message ||
        'Código PIN inválido o usuario inactivo';
      toast.error(
        Array.isArray(backendMessage) ? backendMessage[0] : backendMessage,
      );
    },
  });

  const toggleMostrarPin = () => {
    setMostrarPin((prev) => !prev);
  };

  const handleAgregarDigito = (digito: string) => {
    const actual = pinValue || '';
    if (actual.length >= 20) return;
    setValue('pin', `${actual}${digito}`, {
      shouldValidate: true,
      shouldDirty: true,
    });
  };

  const handleBorrarUltimoDigito = () => {
    const actual = pinValue || '';
    if (actual.length === 0) return;
    setValue('pin', actual.slice(0, -1), {
      shouldValidate: true,
      shouldDirty: true,
    });
  };

  const handleLimpiarPin = () => {
    setValue('pin', '', {
      shouldValidate: false,
      shouldDirty: true,
    });
  };

  const onSubmit = handleSubmit((values) => {
    loginMutation.mutate(values);
  });

  return {
    register,
    errors,
    pinValue,
    mostrarPin,
    isLoading: loginMutation.isPending,
    toggleMostrarPin,
    handleAgregarDigito,
    handleBorrarUltimoDigito,
    handleLimpiarPin,
    onSubmit,
  };
}
