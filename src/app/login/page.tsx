'use client';

import { Eye, EyeOff, KeyRound, Loader2, LogIn } from 'lucide-react';
import { LoginHeader } from '@/components/login/LoginHeader';
import { LoginPinPad } from '@/components/login/LoginPinPad';
import { useLoginHook } from '@/hooks';

export default function LoginPage() {
  const {
    register,
    errors,
    pinValue,
    mostrarPin,
    isLoading,
    toggleMostrarPin,
    handleAgregarDigito,
    handleBorrarUltimoDigito,
    handleLimpiarPin,
    onSubmit,
  } = useLoginHook();

  return (
    <div className="flex min-h-screen w-full flex-col items-center justify-center bg-background px-4 py-6 sm:px-6 sm:py-10 md:px-8 lg:py-12 xl:px-12 2xl:py-16 text-foreground">
      <div className="w-full max-w-sm sm:max-w-md md:max-w-lg xl:max-w-xl 2xl:max-w-2xl rounded-xl border border-border bg-card p-5 sm:p-7 md:p-8 lg:p-10 2xl:p-12 shadow-xl space-y-5 sm:space-y-6 lg:space-y-7">
        <LoginHeader />

        <form
          onSubmit={onSubmit}
          className="space-y-4 sm:space-y-5 lg:space-y-6"
          noValidate
        >
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label
                htmlFor="pin"
                className="text-[11px] sm:text-xs lg:text-sm font-semibold uppercase tracking-wider text-warning"
              >
                Código de Acceso (PIN)
              </label>
              <span className="text-[11px] sm:text-xs lg:text-sm text-muted-foreground">
                {pinValue?.length || 0} dígitos
              </span>
            </div>

            <div className="relative">
              <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3 sm:pl-3.5 lg:pl-4 text-muted-foreground">
                <KeyRound className="h-4 w-4 sm:h-4.5 sm:w-4.5 lg:h-5 lg:w-5" />
              </div>

              <input
                id="pin"
                type={mostrarPin ? 'text' : 'password'}
                inputMode="numeric"
                autoComplete="off"
                placeholder="Ingresa tu código PIN"
                disabled={isLoading}
                {...register('pin')}
                className="h-11 sm:h-12 md:h-13 lg:h-14 2xl:h-16 w-full rounded-lg border border-border bg-input pl-9 sm:pl-10 lg:pl-12 pr-10 sm:pr-11 lg:pr-12 text-center text-base sm:text-lg lg:text-xl 2xl:text-2xl font-semibold tracking-[0.25em] text-foreground placeholder:tracking-normal placeholder:text-xs sm:placeholder:text-sm lg:placeholder:text-base placeholder:font-normal placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-ring/40 disabled:opacity-50"
              />

              <button
                type="button"
                onClick={toggleMostrarPin}
                tabIndex={-1}
                className="absolute inset-y-0 right-0 flex items-center pr-3 sm:pr-3.5 lg:pr-4 text-muted-foreground transition-colors hover:text-foreground"
              >
                {mostrarPin ? (
                  <EyeOff className="h-4 w-4 sm:h-4.5 sm:w-4.5 lg:h-5 lg:w-5" />
                ) : (
                  <Eye className="h-4 w-4 sm:h-4.5 sm:w-4.5 lg:h-5 lg:w-5" />
                )}
              </button>
            </div>

            {errors.pin && (
              <div className="rounded-lg border border-destructive-border bg-destructive-surface px-3 py-2 text-xs sm:text-sm text-destructive">
                {errors.pin.message}
              </div>
            )}
          </div>

          <LoginPinPad
            disabled={isLoading}
            onAddDigit={handleAgregarDigito}
            onBackspace={handleBorrarUltimoDigito}
            onClear={handleLimpiarPin}
          />

          <button
            type="submit"
            disabled={isLoading}
            className="flex h-11 sm:h-12 md:h-13 lg:h-14 2xl:h-16 w-full items-center justify-center gap-2 rounded-lg bg-primary px-4 text-sm sm:text-base lg:text-lg font-semibold text-primary-foreground transition-opacity hover:opacity-90 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isLoading ? (
              <>
                <Loader2 className="h-4 w-4 sm:h-5 sm:w-5 animate-spin" />
                <span>Verificando código...</span>
              </>
            ) : (
              <>
                <LogIn className="h-4 w-4 sm:h-5 sm:w-5" />
                <span>Ingresar a Consola</span>
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
}
