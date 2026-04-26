export type AuditDetails = Record<string, unknown> | null;

export type Schedule = {
  id?: string;
  userId: string;
  start: string;
  end: string;
  isDeleted?: boolean;
};

export type AuditLog = {
  id?: number;
  action: string;
  entity: string;
  entityId?: string | null;
  actorId?: string | null;
  details?: AuditDetails;
  createdAt?: string;
};
