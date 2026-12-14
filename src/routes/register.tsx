import { createFileRoute } from '@tanstack/react-router'
import AccountForm from '../components/AccountForm'

export const Route = createFileRoute('/register')({
  head: () => ({
    meta: [
      { title: 'Register | Goodway' },
      {
        name: 'description',
        content: 'Create a Goodway account.',
      },
    ],
  }),
  component: Register,
})

function Register() {
  return <AccountForm mode="register" />
}
