import {Command, Args} from '@oclif/core'

import {executeValidation} from '../../services/validation.service'

export default class ValidateExecute extends Command {

  static description = 'Execute validation suite'

  static args = {
    flow: Args.string({
      required: true,
      description: 'Business flow name',
    }),
  }

  async run(): Promise<void> {

    const {args} = await this.parse(ValidateExecute)

    const result = await executeValidation(args.flow)

    console.log(result)
  }
}