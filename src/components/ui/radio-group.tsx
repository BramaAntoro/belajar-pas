import { createContext, useContext } from 'react'
import type { ChangeEvent, HTMLAttributes, ReactNode } from 'react'
import { cn } from '../../lib/utils'
const RadioContext = createContext<{ value: string; onValueChange: (value: string) => void }>({ value: '', onValueChange: () => undefined })
export function RadioGroup({ value, onValueChange, className, children }: { value: string; onValueChange: (value: string) => void; className?: string; children: ReactNode }) { return <RadioContext.Provider value={{ value, onValueChange }}><div className={cn('radio-group', className)}>{children}</div></RadioContext.Provider> }
export function RadioGroupItem({ value, id, ...props }: { value: string; id: string } & Omit<HTMLAttributes<HTMLInputElement>, 'value' | 'id' | 'onChange'>) { const context = useContext(RadioContext); const onChange = (event: ChangeEvent<HTMLInputElement>) => { if (event.target.checked) context.onValueChange(value) }; return <input type="radio" className="radio-input" value={value} id={id} checked={context.value === value} onChange={onChange} {...props} /> }
