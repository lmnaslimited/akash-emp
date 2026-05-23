import shell from 'shelljs'

export async function prepareEnvironment(): Promise<void> {

  console.log('Creating docker containers...')

  shell.exec('docker-compose up -d')

  console.log('Installing dependencies...')

  shell.exec('npm install')

  console.log('Running health checks...')

  shell.exec('docker ps')
}