import { logSymbols } from '@sunshine-monorepo/utils'
import chalk from 'chalk'
import { Command } from 'commander'
import { table, TableUserConfig } from 'table'

import deployList from '../../config'

export const list = (program: Command) => {
  return program
    .createCommand('list')
    .description('查看所有可部署的项目列表')
    .action(() => {
      const data = deployList.map(item => [
        chalk.greenBright(item.projectName),
        chalk.blueBright(item.projectDescription),
        chalk.blueBright(item.env),
      ])

      data.unshift([chalk.yellowBright('项目名称'), chalk.yellowBright('项目描述'), chalk.yellowBright('环境')])

      const config: TableUserConfig = {
        header: {
          alignment: 'center',
          content: chalk.yellowBright(logSymbols.star, '所有可部署的项目列表'),
        },
      }

      console.log(table(data, config))
    })
}
