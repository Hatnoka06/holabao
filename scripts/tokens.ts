import { readFileSync, writeFileSync } from 'node:fs'

const read = (path: string) => readFileSync(new URL(path, import.meta.url), 'utf8')

type Tree = { [key: string]: string | Tree }

export function tokensCss(): string {
  const { color, radius } = JSON.parse(read('../brand/tokens.json'))
  const light: string[] = []
  const dark: string[] = []
  const names: string[] = []
  const kebab = (s: string) => s.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`)
  const walk = (node: Tree, path: string[]) => {
    for (const [key, value] of Object.entries(node)) {
      const name = [...path, kebab(key)].join('-')
      if (typeof value === 'string') {
        names.push(name)
        light.push(`  --c-${name}: ${value};`)
      } else if ('light' in value) {
        names.push(name)
        light.push(`  --c-${name}: ${value.light};`)
        // Bản cố định, không đổi theo sáng/tối
        light.push(`  --c-${name}-light: ${value.light};`, `  --c-${name}-dark: ${value.dark};`)
        dark.push(`  --c-${name}: ${value.dark};`)
      } else walk(value, [...path, kebab(key)])
    }
  }
  walk(color, [])
  return [
    '/* TỰ SINH từ brand/tokens.json bằng `npm run tokens`. Không sửa tay. */',
    ':root {', ...light, '}',
    ':root.dark {', ...dark, '}',
    '@theme inline {',
    ...names.map((n) => `  --color-${n}: var(--c-${n});`),
    `  --radius-card: ${radius.card}px;`,
    `  --radius-tile: ${radius.tile}px;`,
    `  --radius-button: ${radius.button}px;`,
    '}', '',
  ].join('\n')
}

if (process.argv[1]?.endsWith('tokens.ts')) writeFileSync(new URL('../src/tokens.css', import.meta.url), tokensCss())
