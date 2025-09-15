import React, { useState, useMemo } from 'react';
import type { Schedule } from '../types';
import { ScheduleType } from '../types';
import { DownloadIcon } from './icons/DownloadIcon';

// This is an external dependency from a CDN script in index.html
declare var XLSX: any;

interface ScheduleTableProps {
  schedules: Schedule[];
  scheduleType: ScheduleType;
}

export const ScheduleTable: React.FC<ScheduleTableProps> = ({ schedules, scheduleType }) => {
  const [selectedCompany, setSelectedCompany] = useState<string>(schedules?.[0]?.companyName || '');

  const selectedSchedule = useMemo(() => {
    return schedules.find(s => s.companyName === selectedCompany);
  }, [schedules, selectedCompany]);

  const handleExport = () => {
    if (!schedules || schedules.length === 0 || typeof XLSX === 'undefined') {
      console.error("Schedules are not available or XLSX library is not loaded.");
      return;
    }

    const wb = XLSX.utils.book_new();

    schedules.forEach(schedule => {
      const companyName = schedule.companyName;
      const ws_data = [];
      
      const title = `Meeting Schedule for: ${companyName}`;
      ws_data.push([title, null, null]); 

      ws_data.push([]);

      const headers = ["S.no", "Company Name", "Signature"];
      ws_data.push(headers);

      schedule.meetings.forEach(meeting => {
        ws_data.push([
          meeting.meetingNumber,
          meeting.companyToMeet,
          '' 
        ]);
      });
      
      const ws = XLSX.utils.aoa_to_sheet(ws_data);
      
      ws['!merges'] = [{ s: { r: 0, c: 0 }, e: { r: 0, c: 2 } }];
      
      const colWidths = [
          { wch: 10 }, 
          { wch: 30 }, 
          { wch: 30 }, 
      ];
      ws['!cols'] = colWidths;

      const sheetName = companyName.replace(/[\*:\/\\?\[\]]/g, '_').substring(0, 31);
      XLSX.utils.book_append_sheet(wb, ws, sheetName);
    });

    const fileName = scheduleType === ScheduleType.BUYER ? 'Buyer_Schedules.xlsx' : 'Seller_Schedules.xlsx';
    XLSX.writeFile(wb, fileName);
  };

  if (!schedules || schedules.length === 0) {
    return <p className="text-gray-500">No schedules to display.</p>;
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-4 flex-wrap gap-4">
        <div>
          <label htmlFor="company-select" className="block text-sm font-medium text-gray-700 mr-2">
            Select Company to View:
          </label>
          <select
            id="company-select"
            value={selectedCompany}
            onChange={(e) => setSelectedCompany(e.target.value)}
            className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm rounded-md"
          >
            {schedules.map(schedule => (
              <option key={schedule.companyName} value={schedule.companyName}>
                {schedule.companyName}
              </option>
            ))}
          </select>
        </div>

        <button
          onClick={handleExport}
          className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
        >
          <DownloadIcon />
          <span className="ml-2">Export All to Excel</span>
        </button>
      </div>

      {selectedSchedule && (
         <div className="mt-6">
            <div className="text-center mb-4">
                <h3 className="text-lg font-bold text-gray-800 p-3 border rounded-md inline-block">
                    Meeting Schedule for: {selectedSchedule.companyName}
                </h3>
            </div>
            <div className="shadow overflow-hidden border-b border-gray-200 sm:rounded-lg">
                <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                    <tr>
                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        S.no
                        </th>
                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Company Name
                        </th>
                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Signature
                        </th>
                    </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                    {selectedSchedule.meetings.map(meeting => (
                        <tr key={meeting.meetingNumber}>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{meeting.meetingNumber}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{meeting.companyToMeet}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 border-b-2"></td>
                        </tr>
                    ))}
                    </tbody>
                </table>
            </div>
         </div>
      )}
    </div>
  );
};
