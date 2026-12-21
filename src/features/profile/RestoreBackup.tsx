import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { CircleNotch, WarningCircle } from '@phosphor-icons/react'
import { PageHeader, Panel, toast } from '../../ui/kit'
import { decodeTransfer } from '../../sync/transfer'
import { importBackup } from '../../sync/sync'

/**
 * A copied backup link lands here: the payload is the route param (it never left the devices,
 * hash fragments are not sent to servers). Restores once and ends on the profile either way.
 */
export default function RestoreBackup() {
  const { blob } = useParams()
  const nav = useNavigate()
  const { t } = useTranslation()
  const [failed, setFailed] = useState(false)
  useEffect(() => {
    let live = true
    void (async () => {
      try {
        await importBackup(await decodeTransfer(blob ?? ''))
        if (!live) return
        toast(t('profile.restored'), 'success')
        nav('/profile', { replace: true })
      } catch {
        // importBackup validates before writing: a broken link changes nothing
        if (live) setFailed(true)
      }
    })()
    return () => {
      live = false
    }
  }, [blob, nav, t])
  return (
    <div className="mx-auto max-w-md px-4 pb-8 lg:px-6">
      <PageHeader title={t('profile.backup')} />
      <Panel className="mt-4 p-4">
        {failed ? (
          <div data-testid="restore-failed">
            <p role="alert" className="flex items-start gap-2 text-sm font-semibold text-danger">
              <WarningCircle size={18} weight="bold" className="mt-px shrink-0" aria-hidden />
              {t('profile.backupReadError')}
            </p>
            <Link to="/profile" className="btn mt-3 inline-block">
              {t('nav.profile')}
            </Link>
          </div>
        ) : (
          <p className="flex items-center gap-2 text-sm font-semibold" role="status" data-testid="restore-progress">
            <CircleNotch size={18} weight="bold" className="animate-spin motion-reduce:animate-none" aria-hidden />
            {t('profile.restoring')}
          </p>
        )}
      </Panel>
    </div>
  )
}
