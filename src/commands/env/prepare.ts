import {Command} from '@oclif/core'

import {prepareEnvironment} from '../../services/environment.service'

export default class EnvPrepare extends Command {

  static description = 'Prepare upgrade environment'

  async run(): Promise<void> {

    this.log('Starting environment preparation...')

    await prepareEnvironment()

    this.log('Environment ready successfully')
  }
}