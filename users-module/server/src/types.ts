import type { Request, RequestHandler, Router } from 'express';
import type Database from 'better-sqlite3';

export interface ModulePublicUser {
  id: number;
  full_name: string;
  username: string;
  email: string;
  profile_image: string | null;
  bio: string;
  created_at: string;
}

export interface AuthenticatedRequest extends Request {
  user?: ModulePublicUser;
  sessionId?: string;
}

export interface OnlineUserSummary {
  id: number;
  full_name: string;
  username: string;
  profile_image: string | null;
  bio: string;
  created_at: string;
  is_online: true;
}

export interface UsersControllerDeps {
  db: Database.Database;
  socket: {
    emitToAll: (event: string, payload: unknown) => void;
    getOnlineUserIds: () => number[];
    getOnlineUsersList: () => OnlineUserSummary[];
    isUserOnline: (userId: number) => boolean;
  };
  postService: {
    listPosts: (options: {
      viewerId: number;
      userId?: number;
      limit?: number;
      offset?: number;
    }) => unknown[];
  };
  notificationService: {
    createNotification: (params: {
      recipientId: number;
      senderId: number;
      type: 'like' | 'comment' | 'follow';
      postId?: number | null;
    }) => unknown;
  };
  upload: {
    deleteUploadedFile: (imagePath: string | null | undefined) => void;
    verifyImageMagicBytes: (filePath: string) => boolean;
  };
  validation: {
    parsePositiveInt: (value: unknown) => number | null;
    sanitizeText: (value: unknown) => string;
  };
}

export interface UsersRoutesDeps extends UsersControllerDeps {
  createRouter: () => Router;
  middleware: {
    requireAuth: RequestHandler;
    writeRateLimiter: RequestHandler;
    uploadProfileImage: RequestHandler;
  };
}
