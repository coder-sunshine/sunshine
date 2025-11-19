import chalk from 'chalk'
import { Command } from 'commander'
import figlet from 'figlet'

export const info = (program: Command) => {
  return program
    .createCommand('info')
    .description('显示脚手架基本信息')
    .usage('<command> [options]')
    .action(() => {
      console.log(
        '\r\n' +
          chalk.greenBright.bold(
            figlet.textSync('deploy-cli', {
              font: 'Standard',
              horizontalLayout: 'default',
              verticalLayout: 'default',
              width: 80,
              whitespaceBreak: true,
            })
          )
      )

      console.log(`\r\n Run ${chalk.cyan(`deploy <command> --help`)} for detailed usage of given command.`)
    })
}
