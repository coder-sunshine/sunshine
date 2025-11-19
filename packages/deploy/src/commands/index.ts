import { program } from 'commander'

import pkg from '../../package.json'
import { choice, info, list } from './base/index'
import { registerCommand } from './registerCommand'

program.version(pkg.version).description(pkg.description)

registerCommand(info)
registerCommand(list)
registerCommand(choice)

// 如果没有传入命令，默认执行 choice
if (process.argv.length === 2) {
  process.argv.push('choice')
}
