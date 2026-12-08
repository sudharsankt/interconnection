import { Router } from 'express';
import { createUsersRoutes } from '../../../../users-module/server';
import { db } from '../database/db';
import {
  emitToAll,
  getOnlineUserIds,
  getOnlineUsersList,
  isUserOnline,
} from '../socket/socketManager';
import { listPosts } from '../services/postService';
import { createNotification } from '../services/notificationService';
import { requireAuth } from '../middleware/auth';
import { deleteUploadedFile, uploadImage, verifyImageMagicBytes } from '../middleware/upload';
import { writeRateLimiter } from '../middleware/rateLimit';
import { parsePositiveInt, sanitizeText } from '../utils/validation';

const router = createUsersRoutes({
  createRouter: () => Router(),
  db,
  socket: {
    emitToAll,
    getOnlineUserIds,
    getOnlineUsersList,
    isUserOnline,
  },
  postService: {
    listPosts,
  },
  notificationService: {
    createNotification,
  },
  upload: {
    deleteUploadedFile,
    verifyImageMagicBytes,
  },
  validation: {
    parsePositiveInt,
    sanitizeText,
  },
  middleware: {
    requireAuth,
    writeRateLimiter,
    uploadProfileImage: uploadImage.single('profile_image'),
  },
});

export default router;
