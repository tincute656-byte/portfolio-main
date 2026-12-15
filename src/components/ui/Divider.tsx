type DividerProps = {
    orientation?: 'horizontal' | 'vertical'
    className?: string
}

export function Divider({orientation = 'horizontal', className = ''}: DividerProps) {
    return <div className={'divider divider--' + orientation + (className ? ' ' + className : '')} aria-hidden="true" />
}
