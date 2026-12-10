import { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useToast } from '@/hooks/use-toast';
import { supabase } from '@/integrations/supabase/client';
import { initialAuthCallback } from '@/lib/authRecovery';

// Handles errors returned by Supabase email links (e.g. expired confirmation links)
const AuthHashHandler = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const callbackHandled = useRef(false);

  useEffect(() => {
    const { data: { subscription } } = supabase.auth.onAuthStateChange((event) => {
      if (event === 'PASSWORD_RECOVERY') navigate('/reset-password', { replace: true });
    });
    if (callbackHandled.current) return () => subscription.unsubscribe();
    callbackHandled.current = true;

    if (initialAuthCallback.recovery || (initialAuthCallback.resetPage && initialAuthCallback.error)) {
      // Do not strip the hash: Supabase may still be reading its credentials.
      if (window.location.pathname !== '/reset-password') {
        navigate(`/reset-password${window.location.search}${window.location.hash}`, { replace: true });
      }
      return () => subscription.unsubscribe();
    }
    const errorCode = initialAuthCallback.errorCode;
    if (!initialAuthCallback.error) return () => subscription.unsubscribe();

    window.history.replaceState(null, '', window.location.pathname + window.location.search);

    toast({
      title: errorCode === 'otp_expired' ? 'Enlace vencido o ya usado' : 'No se pudo confirmar',
      description:
        errorCode === 'otp_expired'
          ? 'Este enlace ya fue utilizado o venció. Inicia sesión si ya confirmaste tu correo; para recuperar tu clave, solicita un enlace nuevo en «¿Olvidaste tu contraseña?». '
          : initialAuthCallback.error,
      variant: 'destructive',
    });
    navigate('/auth');
    return () => subscription.unsubscribe();
  }, [navigate, toast]);

  return null;
};

export default AuthHashHandler;
