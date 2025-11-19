import chalk from 'chalk'

import { isUnicodeSupported } from './isUnicodeSupported'

const main = {
  info: chalk.blue('ℹ'),
  success: chalk.green('✔'),
  warning: chalk.yellow('⚠'),
  error: chalk.red('✖'),
  arrow: chalk.yellow('➦'),
  star: chalk.cyan('✵'),
}

const fallback = {
  info: chalk.blue('i'),
  success: chalk.green('√'),
  warning: chalk.yellow('‼'),
  error: chalk.red('×'),
  arrow: chalk.yellow('->'),
  star: chalk.cyan('*'),
}

export const logSymbols = isUnicodeSupported() ? main : fallback
