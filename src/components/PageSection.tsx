interface PageSectionProps {
  children: React.ReactNode
  className?: string
  id?: string
}

export function PageSection({ children, className = '', id }: PageSectionProps) {
  return (
    <section id={id} className={['page-section', className].filter(Boolean).join(' ')}>
      {children}
    </section>
  )
}
