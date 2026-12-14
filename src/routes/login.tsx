import { createFileRoute } from '@tanstack/react-router'
import AccountForm from '../components/AccountForm'

export const Route = createFileRoute('/login')({
  head: () => ({
    meta: [
      { title: 'Log in | Goodway' },
      {
        name: 'description',
        content: 'Log in to your Goodway account.',
      },
    ],
  }),
  component: Login,
})

function Login() {
  return <AccountForm mode="login" />
}
