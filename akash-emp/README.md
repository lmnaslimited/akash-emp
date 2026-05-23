akash-emp
=================

A new CLI generated with oclif


[![oclif](https://img.shields.io/badge/cli-oclif-brightgreen.svg)](https://oclif.io)
[![Version](https://img.shields.io/npm/v/akash-emp.svg)](https://npmjs.org/package/akash-emp)
[![Downloads/week](https://img.shields.io/npm/dw/akash-emp.svg)](https://npmjs.org/package/akash-emp)


<!-- toc -->
* [Usage](#usage)
* [Commands](#commands)
<!-- tocstop -->
# Usage
<!-- usage -->
```sh-session
$ npm install -g akash-emp
$ akash-emp COMMAND
running command...
$ akash-emp (--version)
akash-emp/0.0.0 win32-x64 node-v20.20.2
$ akash-emp --help [COMMAND]
USAGE
  $ akash-emp COMMAND
...
```
<!-- usagestop -->
# Commands
<!-- commands -->
* [`akash-emp hello PERSON`](#akash-emp-hello-person)
* [`akash-emp hello world`](#akash-emp-hello-world)
* [`akash-emp help [COMMAND]`](#akash-emp-help-command)
* [`akash-emp plugins`](#akash-emp-plugins)
* [`akash-emp plugins add PLUGIN`](#akash-emp-plugins-add-plugin)
* [`akash-emp plugins:inspect PLUGIN...`](#akash-emp-pluginsinspect-plugin)
* [`akash-emp plugins install PLUGIN`](#akash-emp-plugins-install-plugin)
* [`akash-emp plugins link PATH`](#akash-emp-plugins-link-path)
* [`akash-emp plugins remove [PLUGIN]`](#akash-emp-plugins-remove-plugin)
* [`akash-emp plugins reset`](#akash-emp-plugins-reset)
* [`akash-emp plugins uninstall [PLUGIN]`](#akash-emp-plugins-uninstall-plugin)
* [`akash-emp plugins unlink [PLUGIN]`](#akash-emp-plugins-unlink-plugin)
* [`akash-emp plugins update`](#akash-emp-plugins-update)

## `akash-emp hello PERSON`

Say hello

```
USAGE
  $ akash-emp hello PERSON -f <value>

ARGUMENTS
  PERSON  Person to say hello to

FLAGS
  -f, --from=<value>  (required) Who is saying hello

DESCRIPTION
  Say hello

EXAMPLES
  $ akash-emp hello friend --from oclif
  hello friend from oclif! (./src/commands/hello/index.ts)
```

_See code: [src/commands/hello/index.ts](https://github.com/akash-emp/akash-emp/blob/v0.0.0/src/commands/hello/index.ts)_

## `akash-emp hello world`

Say hello world

```
USAGE
  $ akash-emp hello world

DESCRIPTION
  Say hello world

EXAMPLES
  $ akash-emp hello world
  hello world! (./src/commands/hello/world.ts)
```

_See code: [src/commands/hello/world.ts](https://github.com/akash-emp/akash-emp/blob/v0.0.0/src/commands/hello/world.ts)_

## `akash-emp help [COMMAND]`

Display help for akash-emp.

```
USAGE
  $ akash-emp help [COMMAND...] [-n]

ARGUMENTS
  [COMMAND...]  Command to show help for.

FLAGS
  -n, --nested-commands  Include all nested commands in the output.

DESCRIPTION
  Display help for akash-emp.
```

_See code: [@oclif/plugin-help](https://github.com/oclif/plugin-help/blob/6.2.49/src/commands/help.ts)_

## `akash-emp plugins`

List installed plugins.

```
USAGE
  $ akash-emp plugins [--json] [--core]

FLAGS
  --core  Show core plugins.

GLOBAL FLAGS
  --json  Format output as json.

DESCRIPTION
  List installed plugins.

EXAMPLES
  $ akash-emp plugins
```

_See code: [@oclif/plugin-plugins](https://github.com/oclif/plugin-plugins/blob/5.4.69/src/commands/plugins/index.ts)_

## `akash-emp plugins add PLUGIN`

Installs a plugin into akash-emp.

```
USAGE
  $ akash-emp plugins add PLUGIN... [--json] [-f] [-h] [-s | -v]

ARGUMENTS
  PLUGIN...  Plugin to install.

FLAGS
  -f, --force    Force npm to fetch remote resources even if a local copy exists on disk.
  -h, --help     Show CLI help.
  -s, --silent   Silences npm output.
  -v, --verbose  Show verbose npm output.

GLOBAL FLAGS
  --json  Format output as json.

DESCRIPTION
  Installs a plugin into akash-emp.

  Uses npm to install plugins.

  Installation of a user-installed plugin will override a core plugin.

  Use the AKASH_EMP_NPM_LOG_LEVEL environment variable to set the npm loglevel.
  Use the AKASH_EMP_NPM_REGISTRY environment variable to set the npm registry.

ALIASES
  $ akash-emp plugins add

EXAMPLES
  Install a plugin from npm registry.

    $ akash-emp plugins add myplugin

  Install a plugin from a github url.

    $ akash-emp plugins add https://github.com/someuser/someplugin

  Install a plugin from a github slug.

    $ akash-emp plugins add someuser/someplugin
```

## `akash-emp plugins:inspect PLUGIN...`

Displays installation properties of a plugin.

```
USAGE
  $ akash-emp plugins inspect PLUGIN...

ARGUMENTS
  PLUGIN...  [default: .] Plugin to inspect.

FLAGS
  -h, --help     Show CLI help.
  -v, --verbose

GLOBAL FLAGS
  --json  Format output as json.

DESCRIPTION
  Displays installation properties of a plugin.

EXAMPLES
  $ akash-emp plugins inspect myplugin
```

_See code: [@oclif/plugin-plugins](https://github.com/oclif/plugin-plugins/blob/5.4.69/src/commands/plugins/inspect.ts)_

## `akash-emp plugins install PLUGIN`

Installs a plugin into akash-emp.

```
USAGE
  $ akash-emp plugins install PLUGIN... [--json] [-f] [-h] [-s | -v]

ARGUMENTS
  PLUGIN...  Plugin to install.

FLAGS
  -f, --force    Force npm to fetch remote resources even if a local copy exists on disk.
  -h, --help     Show CLI help.
  -s, --silent   Silences npm output.
  -v, --verbose  Show verbose npm output.

GLOBAL FLAGS
  --json  Format output as json.

DESCRIPTION
  Installs a plugin into akash-emp.

  Uses npm to install plugins.

  Installation of a user-installed plugin will override a core plugin.

  Use the AKASH_EMP_NPM_LOG_LEVEL environment variable to set the npm loglevel.
  Use the AKASH_EMP_NPM_REGISTRY environment variable to set the npm registry.

ALIASES
  $ akash-emp plugins add

EXAMPLES
  Install a plugin from npm registry.

    $ akash-emp plugins install myplugin

  Install a plugin from a github url.

    $ akash-emp plugins install https://github.com/someuser/someplugin

  Install a plugin from a github slug.

    $ akash-emp plugins install someuser/someplugin
```

_See code: [@oclif/plugin-plugins](https://github.com/oclif/plugin-plugins/blob/5.4.69/src/commands/plugins/install.ts)_

## `akash-emp plugins link PATH`

Links a plugin into the CLI for development.

```
USAGE
  $ akash-emp plugins link PATH [-h] [--install] [-v]

ARGUMENTS
  PATH  [default: .] path to plugin

FLAGS
  -h, --help          Show CLI help.
  -v, --verbose
      --[no-]install  Install dependencies after linking the plugin.

DESCRIPTION
  Links a plugin into the CLI for development.

  Installation of a linked plugin will override a user-installed or core plugin.

  e.g. If you have a user-installed or core plugin that has a 'hello' command, installing a linked plugin with a 'hello'
  command will override the user-installed or core plugin implementation. This is useful for development work.


EXAMPLES
  $ akash-emp plugins link myplugin
```

_See code: [@oclif/plugin-plugins](https://github.com/oclif/plugin-plugins/blob/5.4.69/src/commands/plugins/link.ts)_

## `akash-emp plugins remove [PLUGIN]`

Removes a plugin from the CLI.

```
USAGE
  $ akash-emp plugins remove [PLUGIN...] [-h] [-v]

ARGUMENTS
  [PLUGIN...]  plugin to uninstall

FLAGS
  -h, --help     Show CLI help.
  -v, --verbose

DESCRIPTION
  Removes a plugin from the CLI.

ALIASES
  $ akash-emp plugins unlink
  $ akash-emp plugins remove

EXAMPLES
  $ akash-emp plugins remove myplugin
```

## `akash-emp plugins reset`

Remove all user-installed and linked plugins.

```
USAGE
  $ akash-emp plugins reset [--hard] [--reinstall]

FLAGS
  --hard       Delete node_modules and package manager related files in addition to uninstalling plugins.
  --reinstall  Reinstall all plugins after uninstalling.
```

_See code: [@oclif/plugin-plugins](https://github.com/oclif/plugin-plugins/blob/5.4.69/src/commands/plugins/reset.ts)_

## `akash-emp plugins uninstall [PLUGIN]`

Removes a plugin from the CLI.

```
USAGE
  $ akash-emp plugins uninstall [PLUGIN...] [-h] [-v]

ARGUMENTS
  [PLUGIN...]  plugin to uninstall

FLAGS
  -h, --help     Show CLI help.
  -v, --verbose

DESCRIPTION
  Removes a plugin from the CLI.

ALIASES
  $ akash-emp plugins unlink
  $ akash-emp plugins remove

EXAMPLES
  $ akash-emp plugins uninstall myplugin
```

_See code: [@oclif/plugin-plugins](https://github.com/oclif/plugin-plugins/blob/5.4.69/src/commands/plugins/uninstall.ts)_

## `akash-emp plugins unlink [PLUGIN]`

Removes a plugin from the CLI.

```
USAGE
  $ akash-emp plugins unlink [PLUGIN...] [-h] [-v]

ARGUMENTS
  [PLUGIN...]  plugin to uninstall

FLAGS
  -h, --help     Show CLI help.
  -v, --verbose

DESCRIPTION
  Removes a plugin from the CLI.

ALIASES
  $ akash-emp plugins unlink
  $ akash-emp plugins remove

EXAMPLES
  $ akash-emp plugins unlink myplugin
```

## `akash-emp plugins update`

Update installed plugins.

```
USAGE
  $ akash-emp plugins update [-h] [-v]

FLAGS
  -h, --help     Show CLI help.
  -v, --verbose

DESCRIPTION
  Update installed plugins.
```

_See code: [@oclif/plugin-plugins](https://github.com/oclif/plugin-plugins/blob/5.4.69/src/commands/plugins/update.ts)_
<!-- commandsstop -->
