import { Command, CommandOptions } from 'commander'
import { program } from 'commander'

export type RegisterCommandFn = (program: Command, opts?: CommandOptions) => Command

export const registerCommand = (fn: RegisterCommandFn) => {
  program.addCommand(fn(program))
}
