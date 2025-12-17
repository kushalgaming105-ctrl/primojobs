import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import { jobsApi } from '@/lib/database';

interface HeroProps {
  onBrowseClick: () => void;
  onCompanyClick?: (company: string) => void;
  refreshTrigger?: number;
}

export function Hero({ onBrowseClick, onCompanyClick, refreshTrigger }: HeroProps) {
  const [companies, setCompanies] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadCompanies();
  }, []);

  // Refresh companies when refreshTrigger changes
  useEffect(() => {
    if (refreshTrigger) {
      loadCompanies();
    }
  }, [refreshTrigger]);

  const loadCompanies = async () => {
    try {
      setLoading(true);
      const jobs = await jobsApi.getAll(); // Get published jobs
      // Extract unique company names
      const uniqueCompanies = [...new Set(jobs.map(job => job.company))];
      setCompanies(uniqueCompanies);
    } catch (error) {
      console.error('Error loading companies:', error);
      // Fallback to empty array if database fails
      setCompanies([]);
    } finally {
      setLoading(false);
    }
  };

  const handleCompanyClick = (company: string) => {
    if (onCompanyClick) {
      onCompanyClick(company);
    }
  };

  const handleJoinLinkClick = () => {
    window.open('https://whatsapp.com/channel/0029VayCVbU7j6g4jtGu3F1Y', '_blank');
  };

  return (
    <section className="relative py-16 sm:py-24 md:py-32 lg:py-40 min-h-screen flex items-center">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="font-poppins text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold tracking-tight text-white mb-6 sm:mb-8 leading-tight animate-fade-in-up">
            FOR JOB HELP FOLLOW THE LINK GIVEN BELOW
          </h1>
          
          {/* Company Names Display - Scrolling */}
          <div className="mb-8 sm:mb-10 animate-fade-in-up" style={{animationDelay: '0.2s'}}>
            {loading ? (
              <div className="flex items-center justify-center">
                <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-white mr-2"></div>
                <span className="text-blue-100/80 text-sm">Loading companies...</span>
              </div>
            ) : companies.length > 0 ? (
              <div className="w-full">
                <p className="text-blue-100/90 text-sm sm:text-base mb-4">Choose from our selection of premium companies</p>
                
                {/* Scrolling Container */}
                <div className="relative overflow-hidden w-full h-12 sm:h-16">
                  <div className="absolute inset-0 flex items-center">
                    <div className="animate-scroll-companies-slow whitespace-nowrap flex items-center gap-8 sm:gap-12 lg:gap-16">
                      {/* Duplicate companies for seamless loop */}
                      {[...companies, ...companies, ...companies].map((company, index) => (
                        <span
                          key={`${company}-${index}`}
                          onClick={() => handleCompanyClick(company)}
                          className="text-white/90 text-base sm:text-lg lg:text-xl font-medium cursor-pointer hover:text-white hover:scale-105 transition-all duration-300 flex-shrink-0"
                        >
                          {company}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <p className="text-blue-100/80 text-sm sm:text-base">
                No companies available. Add jobs through the admin panel to see company names here.
              </p>
            )}
          </div>

          <div className="animate-fade-in-up px-4" style={{animationDelay: '0.4s'}}>
            <Button 
              onClick={handleJoinLinkClick}
              size="lg" 
              className="group font-medium bg-white/20 backdrop-blur-sm hover:bg-white/30 text-white border border-white/30 hover:border-white/50 shadow-lg hover:shadow-xl transition-all duration-500 transform hover:scale-110 hover:rotate-1 animate-bounce-subtle text-sm sm:text-base px-6 sm:px-8 py-2 sm:py-3"
            >
              Join Link
              <ArrowRight className="ml-2 h-3 w-3 sm:h-4 sm:w-4 transition-all duration-300 group-hover:translate-x-2 group-hover:scale-110" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
