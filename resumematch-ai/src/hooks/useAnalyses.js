import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { useAuth } from './useAuth';

export function useAnalyses() {
  const { user } = useAuth();
  const [analyses, setAnalyses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!user) return;

    const fetchAnalyses = async () => {
      try {
        setLoading(true);
        const { data, error } = await supabase
          .from('analyses')
          .select('id, job_title, company_name, score, created_at')
          .eq('user_id', user.id)
          .order('created_at', { ascending: false });

        if (error) throw error;
        setAnalyses(data || []);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchAnalyses();
  }, [user]);

  const deleteAnalysis = async (analysisId) => {
    try {
      const { error } = await supabase
        .from('analyses')
        .delete()
        .eq('id', analysisId);

      if (error) throw error;

      // Update local state
      setAnalyses(prev => prev.filter(a => a.id !== analysisId));
      return { success: true };
    } catch (err) {
      console.error('Delete failed:', err.message);
      return { success: false, error: err.message };
    }
  };

  const clearAllAnalyses = async () => {
    try {
      if (!user) return { success: false, error: 'Not authenticated' };

      const { error: dbError } = await supabase
        .from('analyses')
        .delete()
        .eq('user_id', user.id);

      if (dbError) throw dbError;

      setAnalyses([]);
      return { success: true };
    } catch (err) {
      console.error('Clear all failed:', err.message);
      return { success: false, error: err.message };
    }
  };

  return { analyses, loading, error, deleteAnalysis, clearAllAnalyses };
}
