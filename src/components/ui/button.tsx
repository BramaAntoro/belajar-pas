import type { ButtonHTMLAttributes } from 'react'
import { cn } from '../../lib/utils'
export function Button({ className, variant = 'default', size = 'default', ...props }: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: 'default' | 'ghost'; size?: 'default' | 'lg' }) { return <button className={cn('button', variant === 'ghost' && 'button-ghost', size === 'lg' && 'button-lg', className)} {...props} /> }
