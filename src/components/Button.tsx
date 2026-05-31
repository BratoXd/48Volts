import type { AnchorHTMLAttributes, ButtonHTMLAttributes } from 'react'
import { Link } from 'react-router-dom'

type BaseProps = {
  variant?: 'primary' | 'ghost'
  size?: 'md' | 'lg'
  className?: string
  children: React.ReactNode
}

type AsButton = BaseProps & ButtonHTMLAttributes<HTMLButtonElement> & { as?: 'button'; href?: never }
type AsLink   = BaseProps & AnchorHTMLAttributes<HTMLAnchorElement>  & { as: 'link';   href: string }

type ButtonProps = AsButton | AsLink

export function Button({ variant = 'primary', size = 'md', className = '', children, ...props }: ButtonProps) {
  const classes = ['btn', `btn-${variant}`, `btn-${size}`, className].filter(Boolean).join(' ')

  if (props.as === 'link') {
    const { as: _as, ...rest } = props as AsLink
    return (
      <Link to={rest.href as string} className={classes} {...(rest as object)}>
        {children}
      </Link>
    )
  }

  const { as: _as, href: _href, ...rest } = props as AsButton & { as?: string; href?: string }
  return (
    <button className={classes} {...rest}>
      {children}
    </button>
  )
}
