import { createFileRoute, redirect } from '@tanstack/react-router'

// /settings/ redirects to the first section of the mini-app-only build
export const Route = createFileRoute('/settings/')({
  beforeLoad: () => {
    throw redirect({ to: '/settings/general' })
  }
})
