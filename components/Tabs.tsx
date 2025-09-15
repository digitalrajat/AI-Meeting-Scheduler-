
import React from 'react';
import { ScheduleType } from '../types';

interface TabsProps {
  activeTab: ScheduleType;
  setActiveTab: (tab: ScheduleType) => void;
}

export const Tabs: React.FC<TabsProps> = ({ activeTab, setActiveTab }) => {
  const tabs = [
    { name: 'Buyer Schedules', type: ScheduleType.BUYER },
    { name: 'Seller Schedules', type: ScheduleType.SELLER },
  ];

  return (
    <div>
      <div className="sm:hidden">
        <label htmlFor="tabs" className="sr-only">Select a tab</label>
        <select
          id="tabs"
          name="tabs"
          className="block w-full focus:ring-primary-500 focus:border-primary-500 border-gray-300 rounded-md"
          value={activeTab}
          onChange={(e) => setActiveTab(e.target.value as ScheduleType)}
        >
          {tabs.map((tab) => (
            <option key={tab.name} value={tab.type}>{tab.name}</option>
          ))}
        </select>
      </div>
      <div className="hidden sm:block">
        <div className="border-b border-gray-200">
          <nav className="-mb-px flex space-x-8" aria-label="Tabs">
            {tabs.map((tab) => (
              <button
                key={tab.name}
                onClick={() => setActiveTab(tab.type)}
                className={`${
                  activeTab === tab.type
                    ? 'border-primary-500 text-primary-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                } whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm`}
              >
                {tab.name}
              </button>
            ))}
          </nav>
        </div>
      </div>
    </div>
  );
};
