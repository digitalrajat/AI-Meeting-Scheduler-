
export interface Meeting {
  meetingNumber: number;
  companyToMeet: string;
}

export interface Schedule {
  companyName: string;
  meetings: Meeting[];
}

export enum ScheduleType {
  BUYER = 'buyer',
  SELLER = 'seller'
}
