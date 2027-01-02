<!-- title -->

# es-check-min

<!-- /title -->

<!-- badges -->

[![NPM Package es-check-min](https://img.shields.io/npm/v/es-check-min.svg)](https://www.npmjs.com/package/es-check-min)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/license/mit)
[![CI](https://github.com/kitschpatrol/es-check-min/actions/workflows/ci.yml/badge.svg)](https://github.com/kitschpatrol/es-check-min/actions/workflows/ci.yml)
[![Homebrew](https://img.shields.io/badge/Homebrew-kitschpatrol%2Ftap%2Fes--check--min-FBB040?logo=homebrew&logoColor=white)](https://github.com/kitschpatrol/homebrew-tap/blob/HEAD/Formula/es-check-min.rb)

<!-- /badges -->

<!-- short-description -->

**CLI tool and library to find the minimum compatible ECMAScript version of a JavaScript file.**

<!-- /short-description -->

## Overview

A simple tool built on [`es-check`](https://github.com/yowainwright/es-check) to find the lowest supported [ECMAScript version](https://en.wikipedia.org/wiki/ECMAScript_version_history) of a JavaScript file.

The `es-check-min` tool does not require any arguments, and simply runs a loop to determine the file's lowest compatible ECMAScript version. This is in slight contrast to `es-check` which checks a file against a _specified_ ECMAScript version.

Detection of the following ECMAScript versions is supported:

- ES5
- ES6 / ES2015
- ES7 / ES2016
- ES8 / ES2017
- ES9 / ES2018
- ES10 / ES2019
- ES11 / ES2020
- ES12 / ES2021
- ES13 / ES2022

_Note: The underlying `es-check` implementation technically supports ES3 and versions newer than ES13 / ES2022, but certain tests aren't passing against ES3 and ES14 / ES2023, so ES3 and versions newer than ES13 / ES2022 are not currently returned._

## Getting started

<!-- dependencies -->

### Dependencies

- [Node.js](https://nodejs.org/) 24.16.0 or newer (specifically `^24.16.0 || >=26.3.0`)

<!-- /dependencies -->

The exported library APIs are ESM-only.

### Installation

Pick the option that matches how you plan to use it.

#### As a library

Add it to your project to import the TypeScript API. This also puts the `es-check-min` CLI on your project's path:

```sh
npm install es-check-min
```

#### As a CLI tool

Run it once without installing:

```sh
npx es-check-min <file>
```

Or install it globally with Homebrew:

```sh
brew install kitschpatrol/tap/es-check-min
```

Or install it globally with npm:

```sh
npm install --global es-check-min
```

## Usage

### CLI

#### Example

```sh
es-check-min ./mystery-file.js
```

prints...

```sh
es6/es2015
```

<!-- cli-help -->

#### Commands

##### Command: `es-check-min`

Get the minimum supported ECMAScript version of a JavaScript file.

Usage:

```txt
es-check-min <file>
```

| Positional Argument | Description                           | Type     |
| ------------------- | ------------------------------------- | -------- |
| `file`              | Path to the JavaScript file to check. | `string` |

| Option              | Description         | Type      |
| ------------------- | ------------------- | --------- |
| `--help`<br>`-h`    | Show help           | `boolean` |
| `--version`<br>`-v` | Show version number | `boolean` |

<!-- /cli-help -->

### Library

A single function is exported:

```ts
function esCheckMin(path: string): Promise<EsVersion | undefined>
```

## Background

Requests for something like this have come up once or twice:

- [Make babel tell me the minimum version of target that supports my code](https://github.com/babel/babel/issues/8008)
- [Feature Request: Wrapper command for "minimum ES version" for a file](https://github.com/dollarshaveclub/es-check/issues/101)

## Maintainers

[kitschpatrol](https://github.com/kitschpatrol)

## Acknowledgments

`es-check-min` is just a trivial wrapper over `es-check`. All credit goes to [Jeff Wainwright](https://github.com/yowainwright) and [contributors](https://github.com/yowainwright/es-check?tab=readme-ov-file#contributors) for creating and maintaining [`es-check`](https://github.com/yowainwright/es-check).

<!-- contributing -->

## Contributing

[Issues](https://github.com/kitschpatrol/es-check-min/issues) are welcome and appreciated.

Please open an issue to discuss changes before submitting a pull request. Unsolicited PRs are unlikely to be merged.

This repository uses [ksc](https://github.com/kitschpatrol/shared-config) to handle linting and formatting with the usual tools, plus [mdat](https://github.com/kitschpatrol/mdat) for readme placeholder expansion, [chagent](https://github.com/kitschpatrol/chagent) to maintain the [changelog](changelog.md), and [brewpub](https://github.com/kitschpatrol/brewpub) to publish the Homebrew formula.

<!-- /contributing -->

<!-- license -->

## License

[MIT](license.txt) © [Eric Mika](https://ericmika.com)

<!-- /license -->
