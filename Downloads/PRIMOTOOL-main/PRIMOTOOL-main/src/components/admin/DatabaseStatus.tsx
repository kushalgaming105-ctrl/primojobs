import { useState, useEffect } from 'react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { supabase } from '@/lib/supabase';
import { CheckCircle, XCircle, Loader2, RefreshCw } from 'lucide-react';

export function DatabaseStatus() {
  const [status, setStatus] = useState<'checking' | 'connected' | 'error' | 'setup-needed'>('checking');
  const [error, setError] = useState<string>('');
  const [isRetrying, setIsRetrying] = useState(false);

  const checkConnection = async () => {
    try {
      setStatus('checking');
      setError('');
      
      // Test basic connection
      const { data, error: connectionError } = await supabase
        .from('job_fields')
        .select('count')
        .limit(1);
      
      if (connectionError) {
        if (connectionError.message.includes('relation "job_fields" does not exist')) {
          setStatus('setup-needed');
          setError('Database schema not set up');
        } else {
          setStatus('error');
          setError(connectionError.message);
        }
        return;
      }
      
      setStatus('connected');
    } catch (err: any) {
      setStatus('error');
      setError(err.message || 'Connection failed');
    }
  };

  const handleRetry = async () => {
    setIsRetrying(true);
    await checkConnection();
    setIsRetrying(false);
  };

  useEffect(() => {
    checkConnection();
  }, []);

  const getStatusBadge = () => {
    switch (status) {
      case 'checking':
        return (
          <Badge variant="secondary" className="bg-blue-500/20 text-blue-100 border-blue-400/30">
            <Loader2 className="h-3 w-3 mr-1 animate-spin" />
            Checking...
          </Badge>
        );
      case 'connected':
        return (
          <Badge variant="secondary" className="bg-green-500/20 text-green-100 border-green-400/30">
            <CheckCircle className="h-3 w-3 mr-1" />
            Connected
          </Badge>
        );
      case 'setup-needed':
        return (
          <Badge variant="secondary" className="bg-yellow-500/20 text-yellow-100 border-yellow-400/30">
            <XCircle className="h-3 w-3 mr-1" />
            Setup Required
          </Badge>
        );
      case 'error':
        return (
          <Badge variant="secondary" className="bg-red-500/20 text-red-100 border-red-400/30">
            <XCircle className="h-3 w-3 mr-1" />
            Error
          </Badge>
        );
    }
  };

  return (
    <div className="flex items-center gap-3 mb-4">
      <span className="text-sm text-blue-100/80">Database:</span>
      {getStatusBadge()}
      
      {status === 'setup-needed' && (
        <Button
          variant="outline"
          size="sm"
          onClick={() => window.open('https://welinczhupspzssxhhow.supabase.co', '_blank')}
          className="bg-white/10 hover:bg-white/20 text-white border-white/30 hover:border-white/50 text-xs"
        >
          Open Supabase
        </Button>
      )}
      
      {(status === 'error' || status === 'setup-needed') && (
        <Button
          variant="outline"
          size="sm"
          onClick={handleRetry}
          disabled={isRetrying}
          className="bg-white/10 hover:bg-white/20 text-white border-white/30 hover:border-white/50 text-xs"
        >
          {isRetrying ? (
            <Loader2 className="h-3 w-3 animate-spin" />
          ) : (
            <RefreshCw className="h-3 w-3" />
          )}
        </Button>
      )}
      
      {error && (
        <span className="text-xs text-red-300">
          {error}
        </span>
      )}
    </div>
  );
}