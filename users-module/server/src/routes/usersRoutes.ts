import type { Router } from 'express';
import { createUsersController } from '../controllers/usersController';
import type { UsersRoutesDeps } from '../types';

/**
 * Mounts the Users, Profiles & Follows REST routes using shared app middleware and services.
 */
export function createUsersRoutes(deps: UsersRoutesDeps): Router {
  const router = deps.createRouter();
  const controller = createUsersController(deps);

  router.use(deps.middleware.requireAuth);

  router.get('/', controller.listUsers);
  router.get('/online', controller.getOnlineUsers);
  router.put(
    '/profile',
    deps.middleware.writeRateLimiter,
    deps.middleware.uploadProfileImage,
    controller.updateProfile
  );
  router.get('/:id', controller.getUserProfile);
  router.post('/:id/follow', deps.middleware.writeRateLimiter, controller.followUser);
  router.delete('/:id/follow', deps.middleware.writeRateLimiter, controller.unfollowUser);

  return router;
}
