
import React, { useState, useCallback } from 'react';
import { CompanyInput } from './components/CompanyInput';
import { ScheduleTable } from './components/ScheduleTable';
import { Tabs } from './components/Tabs';
import { Spinner } from './components/Spinner';
import { generateSchedules } from './services/scheduleGenerator';
import { generateWelcomeMessage } from './services/geminiService';
import type { Schedule } from './types';
import { ScheduleType } from './types';

const App: React.FC = () => {
  const [buyersInput, setBuyersInput] = useState<string>('Stark Industries\nWayne Enterprises\nOllivanders Wand Shop');
  const [sellersInput, setSellersInput] = useState<string>('Cyberdyne Systems\nAcme Corporation\nSoylent Corp\nGekko & Co');
  const [buyerSchedules, setBuyerSchedules] = useState<Schedule[] | null>(null);
  const [sellerSchedules, setSellerSchedules] = useState<Schedule[] | null>(null);
  const [welcomeMessage, setWelcomeMessage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<ScheduleType>(ScheduleType.BUYER);

  const handleGenerate = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    setBuyerSchedules(null);
    setSellerSchedules(null);
    setWelcomeMessage(null);

    const buyers = buyersInput.split(/[\n,]+/).map(s => s.trim()).filter(Boolean);
    const sellers = sellersInput.split(/[\n,]+/).map(s => s.trim()).filter(Boolean);

    if (buyers.length === 0 || sellers.length === 0) {
      setError('Please provide at least one buyer and one seller.');
      setIsLoading(false);
      return;
    }

    try {
      const { buyerSchedules, sellerSchedules } = generateSchedules(buyers, sellers);
      setBuyerSchedules(buyerSchedules);
      setSellerSchedules(sellerSchedules);

      const message = await generateWelcomeMessage(buyers.length, sellers.length);
      setWelcomeMessage(message);

    } catch (e) {
      console.error(e);
      setError('An error occurred while generating schedules or the welcome message.');
    } finally {
      setIsLoading(false);
    }
  }, [buyersInput, sellersInput]);

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800 font-sans">
      <header className="bg-white shadow-md">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <h1 className="text-3xl font-bold text-primary-700 tracking-tight">
            AI Meeting Scheduler
          </h1>
          <p className="text-gray-600 mt-1">Generate optimized B2B meeting schedules instantly.</p>
        </div>
      </header>
      
      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white p-6 rounded-lg shadow-lg">
          <h2 className="text-xl font-semibold mb-4 text-gray-700 border-b pb-3">1. Enter Participants</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
            <CompanyInput
              label="Buyers"
              value={buyersInput}
              onChange={(e) => setBuyersInput(e.target.value)}
              placeholder="Enter buyer company names, one per line or separated by commas."
            />
            <CompanyInput
              label="Sellers"
              value={sellersInput}
              onChange={(e) => setSellersInput(e.target.value)}
              placeholder="Enter seller company names, one per line or separated by commas."
            />
          </div>
          <div className="mt-6 flex justify-end">
            <button
              onClick={handleGenerate}
              disabled={isLoading}
              className="flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 disabled:bg-primary-300 disabled:cursor-not-allowed transition-colors duration-200"
            >
              {isLoading ? <Spinner /> : 'Generate Schedules'}
            </button>
          </div>
        </div>

        {error && (
          <div className="mt-6 bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg relative" role="alert">
            <strong className="font-bold">Error: </strong>
            <span className="block sm:inline">{error}</span>
          </div>
        )}
        
        {(buyerSchedules || sellerSchedules) && !isLoading && (
          <div className="mt-8 bg-white p-6 rounded-lg shadow-lg">
            <h2 className="text-xl font-semibold mb-4 text-gray-700 border-b pb-3">2. View & Export Schedules</h2>
            
            {welcomeMessage && (
               <div className="my-4 p-4 bg-primary-50 border-l-4 border-primary-500 text-primary-800 rounded-r-lg">
                  <p className="font-semibold">Welcome Message from AI Assistant:</p>
                  <p className="mt-1 text-sm">{welcomeMessage}</p>
               </div>
            )}

            <Tabs activeTab={activeTab} setActiveTab={setActiveTab} />
            <div className="mt-4">
              {activeTab === ScheduleType.BUYER && buyerSchedules && (
                <ScheduleTable schedules={buyerSchedules} scheduleType={ScheduleType.BUYER} />
              )}
              {activeTab === ScheduleType.SELLER && sellerSchedules && (
                <ScheduleTable schedules={sellerSchedules} scheduleType={ScheduleType.SELLER} />
              )}
            </div>
          </div>
        )}
      </main>
      <footer className="text-center py-4 text-sm text-gray-500">
        <p>&copy; {new Date().getFullYear()} AI Meeting Scheduler. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default App;
