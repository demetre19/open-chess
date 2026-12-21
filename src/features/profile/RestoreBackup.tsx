import { useEffect, useState, type ReactNode } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { CircleNotch, WarningCircle } from '@phosphor-icons/react'
import { PageHeader, Panel, toast } from '../../ui/kit'
import { decodeTransfer, fetchTransfer } from '../../sync/transfer'
import { importBackup } from '../../sync/sync'

function Shell({ children }: { children: ReactNode }) {
  const { t } = useTranslation()
  return (
    <div className="mx-auto max-w-md px-4 pb-8 lg:px-6">
      <PageHeader title={t('profile.backup')} />
      <Panel className="mt-4 p-4">{children}</Panel>
    </div>
  )
}

function Failed({ text }: { text: string }) {
  const { t } = useTranslation()
  return (
    <div data-testid="restore-failed">
      <p role="alert" className="flex items-start gap-2 text-sm font-semibold text-danger">
        <WarningCircle size={18} weight="bold" className="mt-px shrink-0" aria-hidden />
        {text}
      </p>
      <Link to="/profile" className="btn mt-3 inline-block">
        {t('nav.profile')}
      </Link>
    </div>
  )
}

function Progress() {
  const { t } = useTranslation()
  return (
    <p className="flex items-center gap-2 text-sm font-semibold" role="status" data-testid="restore-progress">
      <CircleNotch size={18} weight="bold" className="animate-spin motion-reduce:animate-none" aria-hidden />
      {t('profile.restoring')}
    </p>
  )
}

/** Runs the restore job once; success ends on the profile, failure stays here saying why. */
function useRestore(job: () => Promise<string>, key: string | undefined) {
  const nav = useNavigate()
  const { t } = useTranslation()
  const [failed, setFailed] = useState<string | null>(null)
  useEffect(() => {
    let live = true
    void (async () => {
      try {
        await importBackup(await job())
        if (!live) return
        toast(t('profile.restored'), 'success')
        nav('/profile', { replace: true })
      } catch (e) {
        // importBackup validates before writing: a broken or expired link changes nothing
        if (live) setFailed(e instanceof Error && e.message === 'link expired' ? t('profile.linkExpired') : t('profile.backupReadError'))
      }
    })()
    return () => {
      live = false
    }
    // job is stable per param: it closes over key, which is the effect's dependency
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key, nav, t])
  return failed
}

/** A copied long link lands here: the payload itself is the param and never left the devices. */
export default function RestoreBackup() {
  const { blob } = useParams()
  const failed = useRestore(() => decodeTransfer(blob ?? ''), blob)
  return <Shell>{failed ? <Failed text={failed} /> : <Progress />}</Shell>
}

/**
 * A short relay link lands here: the payload sits on the box under the id for five minutes,
 * deleted by this one read. The id is the only thing the link carries.
 */
export function RestoreRemote() {
  const { id } = useParams()
  const failed = useRestore(async () => decodeTransfer(await fetchTransfer(id ?? '')), id)
  return <Shell>{failed ? <Failed text={failed} /> : <Progress />}</Shell>
}
