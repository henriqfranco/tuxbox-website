import { version } from './tools'

export const repository = 'https://github.com/henriqfranco/tuxbox'

const file = (name: string) => `${repository}/releases/download/v${version}/TuxBox-${version}-${name}`

export const downloads = {
  linux: file('linux-x86_64.tar.gz'),
  windows: file('windows-x86_64-setup.exe'),
  windowsPortable: file('windows-x86_64.zip'),
}
