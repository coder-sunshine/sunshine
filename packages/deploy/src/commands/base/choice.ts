import path from 'node:path'

import { logger } from '@sunshine-monorepo/utils'
import archiver from 'archiver'
import chalk from 'chalk'
import { execSync } from 'child_process'
import fse from 'fs-extra'
import inquirer from 'inquirer'
import { NodeSSH } from 'node-ssh'

import deployList, { DeployItem } from '../../config'
import type { RegisterCommandFn } from '../registerCommand'

export const choice: RegisterCommandFn = program => {
  return program
    .createCommand('choice')
    .arguments('[projectName]') // 可选参数
    .description('选择要部署的项目')
    .action(async (projectName?: string) => {
      try {
        // 选择项目
        const currentProject = await choiceProject(projectName)

        /**
         * targetDir: 上传的目录
         * targetFile: 压缩文件名
         * deployDir: 部署目录
         */
        const { targetDir, targetFile, deployDir, env, ssh } = currentProject

        // 打包项目
        buildProject(targetDir, env)

        // 压缩项目--压缩到当前执行命令的目录下
        const local = path.resolve(process.cwd(), targetFile)
        compressFile(targetDir, local)

        // 链接 ssh
        const sshClient = await connectSSH(ssh)

        // 删除上一次发布的目录，防止报错
        await runCommand(sshClient, `rm -rf ${deployDir}/*`, deployDir, `删除 ${deployDir} 目录下文件`)

        // 上传文件到服务器
        const remoteFile = `${deployDir}/${targetFile}`
        await uploadFile(sshClient, local, remoteFile)

        //解压dist.zip 到 new-system 目录
        await runCommand(sshClient, `unzip -o ${targetFile} -d ${deployDir}`, deployDir, `解压 ${targetFile} 文件`)

        // 将 dist 文件夹内的文件移到 new-system 目录下
        await runCommand(
          sshClient,
          `mv ${deployDir}/dist/* ${deployDir}/ && rm -rf ${deployDir}/dist`,
          deployDir,
          `移动 ${deployDir}/dist 文件夹内的文件到 ${deployDir}`
        )

        // 删除压缩包
        await runCommand(sshClient, `rm -f ${targetFile}`, deployDir, `删除 ${targetFile} 压缩包`)

        // 删除本地 dist 目录
        fse.removeSync(local)

        logger.success(chalk.greenBright(`删除本地 ${local} 目录成功`))

        sshClient.dispose()

        logger.success(chalk.greenBright(`断开SSH连接成功`))
      } catch (error) {
        const err = error as NodeJS.ErrnoException | Error
        // 判断是否为用户按 Ctrl+C 退出
        if (err instanceof Error && err.message.includes('User force closed the prompt')) {
          logger.warn(chalk.yellow('已取消操作'))
          process.exit(0)
        }

        logger.error(chalk.redBright('打包失败', err))
        process.exit(1)
      }
    })
}

const choiceProject = async (projectName?: string): Promise<DeployItem> => {
  if (projectName) {
    const res = deployList.find(item => item.projectName === projectName)
    if (res) {
      return res
    } else {
      logger.error(chalk.redBright('项目不存在'))

      process.exit(1)
    }
  } else {
    const res = await inquirer.prompt([
      {
        type: 'list',
        message: '请选择需要部署到服务器的项目',
        name: 'project',
        choices: deployList.map(item => item.projectDescription),
      },
    ])

    return deployList.find(item => item.projectDescription === res.project)!
  }
}

const buildProject = (path: string, env: string) => {
  logger.info(chalk.greenBright('开始打包项目'))

  execSync(`pnpm build:${env}`, {
    cwd: path, //指定目录执行
    stdio: 'inherit', //输出日志
  })

  logger.success(chalk.greenBright('打包完成'))
}

const compressFile = (targetFile: string, outputDir: string) => {
  // 创建一个输出流，输出到 需要 输出的目录
  const output = fse.createWriteStream(outputDir)
  // 创建一个zip压缩包
  const arch = archiver('zip', {
    zlib: { level: 9 }, //1-9等级越高压缩越小
  })

  // 监听输出流关闭事件
  output.on('close', () => {
    logger.success(chalk.greenBright('压缩完成，压缩文件大小为：', arch.pointer() / 1024 / 1024 + ' MB'))
  })

  arch.pipe(output) // 压缩完通过管道写入这个目录
  arch.directory(targetFile, 'dist') //压缩的目录
  arch.finalize() //关闭
}

const connectSSH = async (sshConfig: DeployItem['ssh']) => {
  try {
    const sshClient = new NodeSSH()
    await sshClient.connect(sshConfig)

    logger.success(chalk.greenBright('连接SSH成功'))
    return sshClient
  } catch (error) {
    logger.error(chalk.redBright('连接SSH失败', error))
    process.exit(1)
  }
}

const runCommand = async (sshClient: NodeSSH, command: string, path: string, message: string = '执行命令') => {
  try {
    await sshClient.execCommand(command, {
      cwd: path, // 指定目录执行
    })
    logger.success(chalk.greenBright(message + '成功'))
  } catch (error) {
    logger.error(chalk.redBright(message + '失败', error))
    process.exit(1)
  }
}

const uploadFile = async (sshClient: NodeSSH, local: string, remote: string) => {
  try {
    await sshClient.putFile(local, remote)
    logger.success(chalk.greenBright(`上传本地文件 ${local} 到远程服务器 ${remote} 成功`))
  } catch (error) {
    logger.error(chalk.redBright('上传文件失败', error))
    process.exit(1)
  }
}
