import { useState, type FormEvent } from 'react'
import { useI18n } from '../i18n'

type AccountMode = 'login' | 'register'

export default function AccountForm({ mode }: { mode: AccountMode }) {
  const { t } = useI18n()
  const isRegister = mode === 'register'
  const [message, setMessage] = useState('')

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)

    if (
      isRegister &&
      formData.get('password') !== formData.get('confirmPassword')
    ) {
      setMessage(t('Those passwords do not match. Please check and try again.'))
      return
    }

    setMessage(
      t(
        isRegister
          ? 'This registration form is a preview only. Account access is not connected, and your details have not been sent or stored.'
          : 'This login form is a preview only. Account access is not connected, and your details have not been sent or stored.',
      ),
    )
  }

  return (
    <main className="flex min-h-[calc(100vh-78px)] items-center justify-center bg-[#f4efe5] px-[18px] py-10 max-[900px]:min-h-[calc(100vh-70px)] max-[640px]:min-h-[calc(100vh-67px)]">
      <section className="my-8 w-full max-w-[460px] rounded-[22px] border border-ink/5 bg-white p-6 shadow-[0_18px_55px_rgba(36,37,34,0.08)] min-[641px]:p-9">
        <p className="mb-3 text-[10px] font-bold tracking-[.16em] text-orange">
          {t('GOODWAY ACCOUNT')}
        </p>
        <h1 className="m-0 font-display text-[36px] font-semibold leading-[1.08] tracking-[-.055em] min-[641px]:text-[42px]">
          {t(isRegister ? 'Create your account.' : 'Welcome back.')}
        </h1>
        <p className="mb-0 mt-3 text-[13px] leading-[1.7] text-muted">
          {isRegister
            ? t('A Goodway account will help keep your journey details together.')
            : t('Log in to continue to your Goodway account.')}
        </p>

        <p className="mt-5 rounded-xl bg-[#f5f2eb] p-3 text-[11px] leading-[1.65] text-[#77766e]">
          {t(
            'Preview only: account access is not connected. Submitting will not send or store your information.',
          )}
        </p>

        <form className="mt-6 grid gap-4" onSubmit={handleSubmit}>
          {isRegister && (
            <label className="grid gap-1.5 text-[12px] font-semibold text-ink">
              {t('Full name')}
              <input
                autoComplete="name"
                className="min-h-12 rounded-lg border border-[#dedacf] bg-[#fbfaf7] px-3 text-[14px] font-normal outline-none transition-colors focus:border-orange"
                name="name"
                placeholder={t('Your name')}
                required
              />
            </label>
          )}
          <label className="grid gap-1.5 text-[12px] font-semibold text-ink">
            {t('Email address')}
            <input
              autoComplete="email"
              className="min-h-12 rounded-lg border border-[#dedacf] bg-[#fbfaf7] px-3 text-[14px] font-normal outline-none transition-colors focus:border-orange"
              name="email"
              placeholder="you@example.com"
              required
              type="email"
            />
          </label>
          <label className="grid gap-1.5 text-[12px] font-semibold text-ink">
            {t('Password')}
            <input
              autoComplete={isRegister ? 'new-password' : 'current-password'}
              className="min-h-12 rounded-lg border border-[#dedacf] bg-[#fbfaf7] px-3 text-[14px] font-normal outline-none transition-colors focus:border-orange"
              name="password"
              placeholder={t('Enter your password')}
              required
              minLength={isRegister ? 8 : undefined}
              type="password"
            />
          </label>
          {isRegister && (
            <label className="grid gap-1.5 text-[12px] font-semibold text-ink">
              {t('Confirm password')}
              <input
                autoComplete="new-password"
                className="min-h-12 rounded-lg border border-[#dedacf] bg-[#fbfaf7] px-3 text-[14px] font-normal outline-none transition-colors focus:border-orange"
                name="confirmPassword"
                placeholder={t('Enter your password again')}
                required
                minLength={8}
                type="password"
              />
            </label>
          )}
          <button
            className="mt-1 inline-flex min-h-12 cursor-pointer items-center justify-center gap-3 rounded-lg border-0 bg-ink px-5 text-sm font-bold text-white transition-colors hover:bg-orange-dark"
            type="submit"
          >
            {t(isRegister ? 'Create account' : 'Log in')}
            <span aria-hidden="true">↗</span>
          </button>
        </form>

        {message && (
          <p
            className="mt-4 rounded-lg border border-[#e7d8ce] bg-[#fff7f2] p-3 text-[12px] leading-[1.65] text-[#6f4739]"
            role="status"
          >
            {message}
          </p>
        )}

        <p className="mb-0 mt-6 text-center text-[12px] text-muted">
          {t(isRegister ? 'Already have an account?' : 'New to Goodway?')}{' '}
          <a
            className="font-bold text-ink underline decoration-orange underline-offset-4 hover:text-orange-dark"
            href={isRegister ? '/login' : '/register'}
          >
            {t(isRegister ? 'Log in' : 'Register')}
          </a>
        </p>
      </section>
    </main>
  )
}
