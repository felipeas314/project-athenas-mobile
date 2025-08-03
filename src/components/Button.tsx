import { Text, TouchableOpacity, TouchableOpacityProps } from 'react-native'
import { cn } from '../utils/cn'

type Props = TouchableOpacityProps & {
  title: string
  variant?: 'primary' | 'secondary'
}

export function Button({ title, variant = 'primary', ...rest }: Props) {
  const base = 'rounded-xl p-4';
  const variants = {
    primary: 'bg-blue-600 text-white',
    secondary: 'bg-yellow-500 text-black',
  }

  return (
    <TouchableOpacity className={cn(base, variants[variant])} {...rest}>
      <Text className="text-center">{title}</Text>
    </TouchableOpacity>
  )
}
