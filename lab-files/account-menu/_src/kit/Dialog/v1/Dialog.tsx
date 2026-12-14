/** ЧЕРНОВИК для ui/ — `ui/src/atoms/Dialog/v1` (лаба account-menu v11): окно по центру поверх затемнения. В ДС окна не было.
 *  На Radix Dialog (@radix-ui/react-dialog, как Popover и Tooltip на Radix; поставлен 14.12): фокус внутрь и по кругу внутри окна, обратно на кнопку при закрытии,
 *  Esc и клик мимо закрывают, страница под окном не прокручивается, заголовок — подпись окна для скринридера.
 *  Шапка — заголовок и крестик (Button ghost xs, как в шторке фильтров ScheduleBar), снизу — кнопки справа (actions, атом Button). */
import * as R from '@radix-ui/react-dialog'
import { useRef, type ReactNode } from 'react'
import { Button } from '@/atoms/Button'
import './Dialog.css'

export type DialogProps = {
  title: string
  onClose: () => void
  children: ReactNode
  /** Кнопки снизу справа («Готово») */
  actions?: ReactNode
}
export function Dialog({ title, onClose, children, actions }: DialogProps) {
  // окно открывают не своей кнопкой (Trigger), а из меню — фокус при закрытии вернуть туда, откуда открыли
  const back = useRef<HTMLElement | null>(typeof document !== 'undefined' ? document.activeElement as HTMLElement : null)
  return (
    <R.Root open onOpenChange={(o) => { if (!o) onClose() }}>
      <R.Portal>
        <R.Overlay className="dialog" />
        <R.Content className="dialog__box" aria-describedby={undefined} onCloseAutoFocus={(e) => { if (back.current?.isConnected) { e.preventDefault(); back.current.focus() } }}>
          <div className="dialog__hd"><R.Title asChild><b>{title}</b></R.Title>
            <R.Close asChild><Button variant="ghost" size="xs" icon="close" aria-label="Закрыть" /></R.Close></div>
          {children}
          {actions && <div className="dialog__ft">{actions}</div>}
        </R.Content>
      </R.Portal>
    </R.Root>
  )
}
