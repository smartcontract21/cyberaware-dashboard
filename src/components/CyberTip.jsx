// src/components/CyberTip.jsx
import React, { useState, useEffect } from 'react';
import { Shield, RotateCw } from 'lucide-react';
import { toast } from 'react-toastify';
import { fetchCyberTip } from '../api';   // ← هنا

export default function CyberTip() {
  const [tip, setTip]         = useState('');
  const [isLoading, setLoading] = useState(true);
  const [error, setError]       = useState(null);

  const loadTip = async () => {
    setLoading(true);
    setError(null);
    try {
      const newTip = await fetchCyberTip();
      setTip(newTip);
    } catch (err) {
      console.error(err);
      setError('تعذّر جلب النصيحة');
      toast.error('تعذّر جلب النصيحة');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTip();
    const iv = setInterval(loadTip, 5 * 60 * 1000);
    return () => clearInterval(iv);
  }, []);

  return (
    <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-xl shadow-lg overflow-hidden border border-white/10">
      <div className="p-4 flex items-start gap-3">
        <div className="bg-white/20 p-2 rounded-full flex-shrink-0">
          <Shield className="text-white" size={20} />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex justify-between items-start mb-1">
            <h3 className="text-white font-semibold text-sm">نصيحة أمان</h3>
            {error && (
              <span className="text-xs text-yellow-300 bg-white/10 px-2 py-1 rounded">
                {error}
              </span>
            )}
          </div>
          <div className="text-white/90 text-sm">
            {isLoading
              ? <div className="animate-pulse space-y-1.5">
                  <div className="h-3 bg-white/30 rounded w-full"></div>
                  <div className="h-3 bg-white/30 rounded w-3/4"></div>
                </div>
              : <p className="leading-relaxed">{tip}</p>
            }
          </div>
        </div>
        <button
          onClick={loadTip}
          disabled={isLoading}
          className="p-1.5 bg-white/10 hover:bg-white/20 rounded-full transition-colors flex-shrink-0"
          aria-label="تحديث"
        >
          <RotateCw className={`h-4 w-4 text-white ${isLoading ? 'animate-spin' : ''}`} />
        </button>
      </div>
    </div>
  );
}

