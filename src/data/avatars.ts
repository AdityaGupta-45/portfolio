
import avatar from '../assets/avatar.png'

// avatar-dark.png ho to wo, warna wahi purani photo
const found = import.meta.glob('../assets/avatar-dark.png', {
  eager: true,
  import: 'default',
}) as Record<string, string>

const darkSrc = Object.values(found)[0]

export const lightAvatar = avatar
export const darkAvatar = darkSrc ?? avatar
export const hasDarkAvatar = Boolean(darkSrc)
