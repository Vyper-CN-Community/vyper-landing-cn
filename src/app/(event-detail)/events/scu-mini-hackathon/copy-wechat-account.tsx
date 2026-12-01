'use client'

import { toast } from 'sonner'
import styles from './page.module.css'

export function CopyWechatAccount({ account }: { account: string }) {
  async function copyAccount() {
    try {
      await navigator.clipboard.writeText(account)
    } catch {
      toast.error(`请在微信搜索「${account}」`)
      return
    }

    toast.success(`已复制「${account}」，可在微信搜索`)
  }

  return (
    <button type="button" className={styles.eventSocialLink} onClick={copyAccount}>
      复制公众号名
    </button>
  )
}
