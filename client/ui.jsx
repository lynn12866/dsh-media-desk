// 通用小组件：图标、按钮、对话框、下拉、提示。
// 基础控件全部取自宿主 @deepseek-ai/dsh-client-ui-primitives，保证与 DSH 视觉一致。
import React from 'react'
import { setDesk, undo, useDesk } from './desk.js'
import { t } from './i18n.js'
import {
  Button as DshButton,
  Checkbox as DshCheckbox,
  Input as DshInput,
  Menu,
  Modal,
  SegmentedControl,
  Switch as DshSwitch,
  Tag as DshTag,
  Toast as DshToast,
} from './dsh.js'

// 供各页面直接引用宿主基础组件
export { Checkbox, Switch, Tag, Pill, Input } from './dsh.js'

const PATHS = {
  plus: 'M12 5v14M5 12h14',
  close: 'M6 6l12 12M18 6L6 18',
  send: 'M12 19V5M6 11l6-6 6 6',
  check: 'M5 12.5l4.5 4.5L19 7',
  chevL: 'M14.5 5.5L8 12l6.5 6.5',
  chevR: 'M9.5 5.5L16 12l-6.5 6.5',
  chevD: 'M6 9.5l6 6 6-6',
  search: 'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM20 20l-4-4',
  chat: 'M5 6.5A2.5 2.5 0 0 1 7.5 4h9A2.5 2.5 0 0 1 19 6.5v7a2.5 2.5 0 0 1-2.5 2.5H11l-4 4v-4h0A2.5 2.5 0 0 1 5 13.5z',
  scatter: 'M4 5h6v7H4zM13 4h7v5h-7zM6 15h5v5H6zM14 12h6v8h-6z',
  wall: 'M4 4h7v10H4zM13 4h7v6h-7zM4 16h7v4H4zM13 12h7v8h-7z',
  list: 'M4 6h16M4 12h16M4 18h16',
  user: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM5 20c.8-3.4 3.6-5.5 7-5.5s6.2 2.1 7 5.5',
  spark: 'M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8zM19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8z',
  pen: 'M4 20l1-4L16 5l3 3L8 19zM14 7l3 3',
  film: 'M4 5h16v14H4zM8 5v14M16 5v14M4 9.5h4M4 14.5h4M16 9.5h4M16 14.5h4',
  branch: 'M6 4v8a4 4 0 0 0 4 4h6M6 4a2 2 0 1 0 0 .01M18 16a2 2 0 1 0 0 .01M6 12a4 4 0 0 1 4-4h6M18 8a2 2 0 1 0 0 .01',
  trash: 'M5 7h14M10 7V5h4v2M7 7l1 13h8l1-13',
  pin: 'M9 4h6l-1 6 3 3v2H7v-2l3-3zM12 15v5',
  link: 'M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1',
  copy: 'M9 9h10v11H9zM5 15V4h10',
  upload: 'M12 16V5M7 10l5-5 5 5M5 19h14',
  calendar: 'M5 6h14v14H5zM5 10h14M9 3.5v4M15 3.5v4',
  zoomIn: 'M12 6v12M6 12h12',
  zoomOut: 'M6 12h12',
  target: 'M12 4v3M12 17v3M4 12h3M17 12h3M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z',
  play: 'M8 5.5v13l11-6.5z',
  undo: 'M8 6L4 10l4 4M4 10h10a5 5 0 0 1 0 10h-3',
  bolt: 'M13 3L5 14h6l-1 7 8-11h-6z',
  refresh: 'M19 8a8 8 0 0 0-14-1L4 9M5 16a8 8 0 0 0 14 1l1-2M4 4v5h5M20 20v-5h-5',
  edit: 'M4 20l1-4L16 5l3 3L8 19z',
  eye: 'M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12zM12 9.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5z',
  upRight: 'M7 17L17 7M8 7h9v9',
  image: 'M4 5h16v14H4zM4 16l5-4.5 4 3.5 3-2.5 4 3.5M15.5 9.5a1 1 0 1 0 0 .01',
  clock: 'M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16zM12 8v4l3 2',
  expand: 'M14 5h5v5M10 19H5v-5M19 5l-6 6M5 19l6-6',
  save: 'M12 4v11M7 11l5 5 5-5M5 20h14',
  folder: 'M4 7h6l2 2h10v10H4z',
  more: 'M5 12h.01M12 12h.01M19 12h.01',
  gear: 'M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2zM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z',
}

export function Icon({ name, size = 16, fill = false, stroke = 1.6 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={fill ? 'currentColor' : 'none'} stroke={fill ? 'none' : 'currentColor'} strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={PATHS[name]} />
    </svg>
  )
}

/** 宿主 Button 的轻包装：variant 映射到 primary/outline/ghost，支持 danger 与 sm 尺寸。 */
export function Btn({ variant = 'outline', size = 'md', icon, className = '', children, ...rest }) {
  const v = variant === 'primary' ? 'primary' : variant === 'ghost' ? 'ghost' : 'outline'
  const cls = [variant === 'danger' ? 'md-btn-danger' : '', className].filter(Boolean).join(' ')
  return (
    <DshButton variant={v} size={size} icon={icon} className={cls} {...rest}>
      {children}
    </DshButton>
  )
}

export function IconButton({ icon, label, onClick, active, tone, size = 16, btnSize = 'sm', className = '', ...rest }) {
  return (
    <DshButton variant="ghost" size={btnSize} className={`md-icon-btn ${active ? 'is-active' : ''} ${tone ? `is-${tone}` : ''} ${className}`.trim()} aria-label={label} title={label} onClick={onClick} {...rest}>
      <Icon name={icon} size={size} />
    </DshButton>
  )
}

/** 分段控件，基于宿主 SegmentedControl；沿用原有 options 结构（含 icon/title）。 */
export function Segmented({ value, options, onChange, label, disabled = false, className }) {
  const id = (React.useId ?? (() => 'md-seg'))()
  const items = options.map(option => ({
    value: option.value,
    title: option.title,
    disabled: option.disabled,
    label: (option.icon || option.label)
      ? (
        <span className="md-seg-item">
          {option.icon ? <Icon name={option.icon} size={15} /> : null}
          {option.label ? <span>{option.label}</span> : null}
          {!option.label && option.title ? <span className="md-sr">{option.title}</span> : null}
        </span>
        )
      : option.value,
  }))
  return <SegmentedControl id={id} label={label} value={String(value)} onChange={next => {
    const match = options.find(option => String(option.value) === String(next))
    onChange(match ? match.value : next)
  }} options={items.map(item => ({ ...item, value: String(item.value) }))} disabled={disabled} className={['md-seg-control', className].filter(Boolean).join(' ')} />
}

/**
 * 下拉选择，基于宿主 Menu primitives。
 * options: [{ value, label, disabled? }]；value 与原生 select 一样为字符串。
 */
export function Select({ value, onChange, options = [], disabled = false, placeholder, label, id, className = '' }) {
  const [open, setOpen] = React.useState(false)
  const current = options.find(option => option.type !== 'label' && String(option.value) === String(value))
  const items = options.map((option, index) => option.type === 'label'
    ? { type: 'label', id: `md-select-group-${index}`, text: option.label }
    : { id: String(option.value), label: option.label, disabled: option.disabled })
  return (
    <Menu
      className={['md-select', className].filter(Boolean).join(' ')}
      open={open}
      items={items}
      selectedId={String(value)}
      onSelect={(next) => { setOpen(false); if (String(next) !== String(value)) onChange(next) }}
      onClose={() => setOpen(false)}
      portal
      minWidthFromAnchor
      listClassName="md-select-list"
      anchor={(
        <button type="button" id={id} className="md-select-trigger" disabled={disabled} aria-haspopup="listbox" aria-expanded={open} aria-label={label} onClick={() => setOpen(o => !o)}>
          <span className="md-select-value">{current ? current.label : (placeholder ?? '')}</span>
          <span className="md-select-chevron" aria-hidden="true"><Icon name="chevD" size={14} /></span>
        </button>
      )}
    />
  )
}

/** 弹窗，基于宿主 Modal：带遮罩模糊、Esc 关闭、焦点陷阱与返回焦点。footer 走宿主底栏，不随内容滚动。 */
export function Dialog({ title, onClose, children, footer, width = 440 }) {
  return (
    <Modal open onClose={onClose} title={title} closeLabel={t('关闭')} className={`md-dialog-w-${width}`} contentClassName="md-dialog-content" footer={footer != null ? <div className="md-root md-dialog-actions">{footer}</div> : undefined}>
      <div className="md-root md-dialog-scope">{children}</div>
    </Modal>
  )
}

/** 字段驱动的通用编辑框，风格、规则和数据都用它。 */
export function FormDialog() {
  const dialog = useDesk(s => s.dialog)
  const [values, setValues] = React.useState({})
  const [error, setError] = React.useState('')
  React.useEffect(() => {
    if (dialog) { setValues(dialog.initial ?? {}); setError('') }
  }, [dialog])
  if (!dialog) return null
  const close = () => setDesk({ dialog: null })
  const submit = (event) => {
    event.preventDefault()
    const missing = dialog.fields.find(field => field.required && field.type === 'select' && !values[field.name])
    if (missing) { setError(t('请填写{field}', { field: missing.label })); return }
    dialog.onSubmit(values)
    close()
  }
  return (
    <Dialog title={dialog.title} onClose={close} footer={
      <>
        {dialog.onDelete ? <Btn variant="danger" onClick={() => { dialog.onDelete(); close() }}>{t('删除')}</Btn> : null}
        <span style={{ flex: 1 }} />
        <Btn onClick={close}>{t('取消')}</Btn>
        <Btn variant="primary" type="submit" form="md-dialog-form">{dialog.submitLabel ?? t('保存')}</Btn>
      </>
    }>
      <form id="md-dialog-form" onSubmit={submit} className="md-form">
        {dialog.fields.map((field) => {
          if (field.type === 'hidden') return <p key={field.name} className="md-muted">{field.label}</p>
          if (field.type === 'checkbox') {
            return (
              <DshCheckbox key={field.name} checked={Boolean(values[field.name])} onChange={next => setValues(v => ({ ...v, [field.name]: next }))} label={field.label} />
            )
          }
          return (
            <label key={field.name} className="md-field">
              <span>{field.label}</span>
              {field.type === 'textarea' ? (
                <textarea rows={field.rows ?? 3} value={values[field.name] ?? ''} placeholder={field.placeholder} required={field.required} onChange={e => setValues(v => ({ ...v, [field.name]: e.target.value }))} />
              ) : field.type === 'select' ? (
                <Select
                  value={values[field.name] ?? ''}
                  onChange={next => setValues(v => ({ ...v, [field.name]: next }))}
                  options={field.options}
                  placeholder={field.placeholder}
                  label={field.label}
                />
              ) : (
                <DshInput type={field.type ?? 'text'} value={values[field.name] ?? ''} placeholder={field.placeholder} required={field.required} onChange={e => setValues(v => ({ ...v, [field.name]: e.target.value }))} />
              )}
              {field.hint ? <small>{field.hint}</small> : null}
            </label>
          )
        })}
        {error ? <p className="md-form-error">{error}</p> : null}
      </form>
    </Dialog>
  )
}

/** 顶部提示条，基于宿主 Toast（自动淡出，onDone 清空状态）。 */
export function Toast() {
  const toast = useDesk(s => s.toast)
  if (!toast) return null
  return (
    <DshToast
      key={toast.key}
      text={toast.text}
      tone={toast.undo && !toast.error ? 'success' : undefined}
      holdMs={toast.undo ? 6000 : 3000}
      actions={toast.undo ? [{ label: t('撤销'), onClick: () => { undo(); setDesk({ toast: null }) } }] : undefined}
      onDone={() => setDesk({ toast: null })}
    />
  )
}

export function Empty({ title, hint, action }) {
  return (
    <div className="md-empty">
      <p className="md-empty-title">{title}</p>
      {hint ? <p>{hint}</p> : null}
      {action}
    </div>
  )
}
