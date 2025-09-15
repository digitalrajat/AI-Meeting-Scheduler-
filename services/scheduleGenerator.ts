
import type { Schedule } from '../types';

export const generateSchedules = (buyers: string[], sellers: string[]): { buyerSchedules: Schedule[], sellerSchedules: Schedule[] } => {
  const buyerSchedules: Schedule[] = [];
  const sellerSchedules: Schedule[] = [];

  // Generate Buyer Schedules (simple, sequential)
  for (const buyer of buyers) {
    const meetings = sellers.map((seller, index) => ({
      meetingNumber: index + 1,
      companyToMeet: seller,
    }));
    buyerSchedules.push({ companyName: buyer, meetings });
  }

  // Generate Seller Schedules (rotated to be conflict-free)
  const numBuyers = buyers.length;
  for (let i = 0; i < sellers.length; i++) {
    const seller = sellers[i];
    const rotatedBuyers = [...buyers];
    
    // Rotate the buyers array for each seller to ensure no two sellers meet the same buyer at the same time
    const rotation = i % numBuyers;
    if (rotation > 0) {
      const toRotate = rotatedBuyers.splice(0, rotation);
      rotatedBuyers.push(...toRotate);
    }
    
    const meetings = rotatedBuyers.map((buyer, index) => ({
      meetingNumber: index + 1,
      companyToMeet: buyer,
    }));
    sellerSchedules.push({ companyName: seller, meetings });
  }

  return { buyerSchedules, sellerSchedules };
};
