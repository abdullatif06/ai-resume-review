import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { useAuth } from './useAuth';

export function useResumes() {
  const { user } = useAuth();
  const [resumes, setResumes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!user) return;

    const fetchResumes = async () => {
      try {
        setLoading(true);
        const { data, error } = await supabase
          .from('resumes')
          .select('*')
          .eq('user_id', user.id)
          .order('created_at', { ascending: false });

        if (error) throw error;
        setResumes(data || []);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchResumes();
  }, [user]);

  const deleteResume = async (resumeId, filePath) => {
    try {
      // 1. Delete from Storage
      const { error: storageError } = await supabase.storage
        .from('resumes')
        .remove([filePath]);
      
      if (storageError) throw storageError;

      // 2. Delete from Database
      const { error: dbError } = await supabase
        .from('resumes')
        .delete()
        .eq('id', resumeId);

      if (dbError) throw dbError;

      // 3. Update local state
      setResumes(prev => prev.filter(r => r.id !== resumeId));
      return { success: true };
    } catch (err) {
      console.error('Delete failed:', err.message);
      return { success: false, error: err.message };
    }
  };

  const getDownloadUrl = async (filePath) => {
    try {
      const { data, error } = await supabase.storage
        .from('resumes')
        .createSignedUrl(filePath, 60); // 60 seconds expiry

      if (error) throw error;
      return data.signedUrl;
    } catch (err) {
      console.error('Download failed:', err.message);
      return null;
    }
  };

  const clearAllResumes = async () => {
    try {
      if (!user) return { success: false, error: 'Not authenticated' };

      // 1. Delete all files from Storage (optional but good practice)
      const filePaths = resumes.map(r => r.file_path);
      if (filePaths.length > 0) {
        const { error: storageError } = await supabase.storage
          .from('resumes')
          .remove(filePaths);
        if (storageError) throw storageError;
      }

      // 2. Delete all records from Database
      const { error: dbError } = await supabase
        .from('resumes')
        .delete()
        .eq('user_id', user.id);

      if (dbError) throw dbError;

      // 3. Update local state
      setResumes([]);
      return { success: true };
    } catch (err) {
      console.error('Clear all failed:', err.message);
      return { success: false, error: err.message };
    }
  };

  return { resumes, loading, error, deleteResume, clearAllResumes, getDownloadUrl };
}
