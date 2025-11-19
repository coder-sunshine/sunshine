import './commands'

import { program } from 'commander'

export const runCLI = () => {
  program.parse(process.argv)
}
