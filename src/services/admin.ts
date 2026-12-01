/**
 * Report and admin service.
 * Used by: Report modal (any user), Admin reports, Admin users, Admin dashboard.
 */
import type { ID, Report, ReportReason, ReportStatus, ReportTargetType, User } from '../types';
import { db, delay, newId, now } from './db';

export function createReport(input: {
  reporterId: ID; targetType: ReportTargetType; targetId: ID; reason: ReportReason; details?: string;
}): Promise<Report> {
  const report: Report = { ...input, id: newId('r'), status: 'open', createdAt: now() };
  db.reports.push(report);
  return delay(report);
}

export function getReports(status?: ReportStatus): Promise<Report[]> {
  return delay(db.reports.filter((r) => !status || r.status === status));
}

export function resolveReport(id: ID, status: 'dismissed' | 'actioned', adminId: ID): Promise<Report> {
  const r = db.reports.find((x) => x.id === id);
  if (!r) return Promise.reject(new Error('Report not found'));
  r.status = status;
  r.resolvedBy = adminId;
  return delay(r);
}

export function setUserStatus(userId: ID, status: User['status']): Promise<User> {
  const u = db.users.find((x) => x.id === userId);
  if (!u) return Promise.reject(new Error('User not found'));
  u.status = status;
  return delay(u);
}

/** FR-28: numbers for the admin dashboard. */
export function getStats() {
  const posted = db.items.length;
  const returned = db.items.filter((i) => i.status === 'returned').length;
  return delay({
    itemsPosted: posted,
    itemsReturned: returned,
    returnRate: posted ? Math.round((returned / posted) * 100) : 0,
    openReports: db.reports.filter((r) => r.status === 'open').length,
  });
}
