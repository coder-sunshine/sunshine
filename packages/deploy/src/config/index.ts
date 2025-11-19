import 'dotenv/config'

export interface DeployItem {
  projectDescription: string
  projectName: string
  env: string
  ssh: {
    host: string
    port: number
    username: string
    password: string
    passphrase: string
    privateKeyPath: string
  }
  /**
   * 上传目录
   */
  targetDir: string
  /**
   * 压缩文件名
   */
  targetFile: string
  /**
   * 部署目录
   */
  deployDir: string
}

//配置文件 分布式 集群部署
//SSH 连接服务器 ssh默认端口22 SSH配置固定key
const privateKeyPath = process.env.PRIVATE_KEY_PATH!
const targetDirPrefix = process.env.TARGET_DIR_PREFIX!

const deployList: DeployItem[] = [
  {
    projectDescription: '安澍上海--PC--测试环境',
    projectName: 'anshu_admin_uat',
    env: 'test',
    ssh: {
      host: '139.224.202.65', //服务器ip
      port: 22,
      username: 'root', //账号
      password: '', //密码
      passphrase: '', //秘钥 空的就行
      privateKeyPath,
    },
    targetDir: `${targetDirPrefix}/anshu_admin/dist`, //上传的目录
    targetFile: 'dist.zip', //压缩之后的名称
    deployDir: '/var/www/html/anshu_uat/public/new-system', //远端的目录
  },
  {
    projectDescription: '安澍上海--PC--生产环境',
    projectName: 'anshu_admin_pro',
    env: 'pro',
    ssh: {
      host: '139.224.202.65', //服务器ip
      port: 22,
      username: 'root', //账号
      password: '', //密码
      passphrase: '', //秘钥 空的就行
      privateKeyPath,
    },
    targetDir: `${targetDirPrefix}/anshu_admin/dist`, //上传的目录
    targetFile: 'dist.zip', //压缩之后的名称
    deployDir: '/var/www/html/anshu/public/new-system', //远端的目录
  },
  {
    projectDescription: '安澍上海--移动端--测试环境',
    projectName: 'anshu_mobile_test',
    env: 'pro',
    ssh: {
      host: '139.224.202.65', //服务器ip
      port: 22,
      username: 'root', //账号
      password: '', //密码
      passphrase: '', //秘钥 空的就行
      privateKeyPath,
    },
    targetDir: `${targetDirPrefix}/anshu_mobile_web_backend/unpackage/dist/build/web`, //上传的目录
    targetFile: 'dist.zip', //压缩之后的名称
    deployDir: '/var/www/html/anshu_uat/public/new-system', //远端的目录
  },
]

export default deployList
