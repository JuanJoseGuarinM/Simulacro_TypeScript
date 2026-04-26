import type { Prisma } from '@prisma/client';
import prisma from './db';

interface AuditParams {
  action: string;
  entity: string;
  entityId?: string;
  actorEmail?: string;
  details?: Prisma.InputJsonValue;
}

export async function createAudit(params: AuditParams) {
  try {
    await prisma.auditLog.create({
      data: {
        action: params.action,
        entity: params.entity,
        entityId: params.entityId,
        actorId: params.actorEmail,
        details: params.details,
      },
    });
  } catch (error) {
    console.error('Error creating audit log:', error);
  }
}
