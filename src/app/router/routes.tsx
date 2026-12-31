import { createBrowserRouter, Navigate } from 'react-router'
import { App } from '@/App'
import { CelebrationPage } from '@/pages/celebration'
import { ChimesPage } from '@/pages/chimes'
import { CountdownPage } from '@/pages/countdown'
import { GalleryPage } from '@/pages/gallery'
import { HomePage } from '@/pages/home'
import { PlaylistPage } from '@/pages/playlist'
import { SettingsPage } from '@/pages/settings'
import { TreePage } from '@/pages/tree'
import { AppLayout } from '@/shared/components/layout/AppLayout'
import { ROUTES } from '@/shared/constants/routes'

export const router = createBrowserRouter([
  {
    Component: App,
    children: [
      {
        Component: AppLayout,
        children: [
          { path: ROUTES.HOME, Component: HomePage },
          { path: ROUTES.COUNTDOWN, Component: CountdownPage },
          { path: ROUTES.CHIMES, Component: ChimesPage },
          { path: ROUTES.PLAYLIST, Component: PlaylistPage },
          { path: ROUTES.GALLERY, Component: GalleryPage },
          { path: ROUTES.TREE, Component: TreePage },
          { path: ROUTES.SETTINGS, Component: SettingsPage },
        ],
      },
      { path: ROUTES.CELEBRATION, Component: CelebrationPage },
      { path: '*', element: <Navigate to={ROUTES.HOME} replace /> },
    ],
  },
])
