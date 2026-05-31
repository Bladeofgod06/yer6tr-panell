export type AppStatus = 'pending' | 'approved' | 'rejected';
export type Application = {
  id: string;
  discordId: string;
  discordName: string;
  age: string;
  steamHex?: string;
  experience: string;
  reason: string;
  contribution: string;
  status: AppStatus;
  createdAt: string;
  decidedAt?: string;
  decidedBy?: string;
  decisionNote?: string;
};
export type SessionUser = {
  id: string;
  username: string;
  avatar?: string;
  isStaff: boolean;
  roles: string[];
};
