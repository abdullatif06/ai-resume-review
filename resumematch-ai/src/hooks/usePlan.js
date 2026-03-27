import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { useAuth } from './useAuth';

export function usePlan() {
  const { user } = useAuth();
  const [isPro, setIsPro] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (user) {
      const plan = user.user_metadata?.plan;
      setIsPro(plan === 'pro');
      setIsLoading(false);
    } else {
      setIsPro(false);
      setIsLoading(false);
    }
  }, [user]);

  // Subscribe to auth changes to reflect plan updates immediately
  useEffect(() => {
    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
      if (session?.user) {
        setIsPro(session.user.user_metadata?.plan === 'pro');
      }
    });

    return () => subscription.unsubscribe();
  }, []);

  return { isPro, isLoading };
}
