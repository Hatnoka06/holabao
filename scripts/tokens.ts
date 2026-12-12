import { readFileSync, writeFileSync } from 'node:fs'

const read = (path: string) => readFileSync(new URL(path, import.meta.url), 'utf8')

type Tree = { [key: string]: string | Tree }

export function tokensCss(): string {
  const { color, radius, shadow = {} } = JSON.parse(read('../brand/tokens.json')) as { color: Tree; radius: Record<string, number>; shadow?: Record<string, { light: string; dark: string }> }
  const light: string[] = []
  const dark: string[] = []
  const names: string[] = []
  const kebab = (s: string) => s.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`)
  const themed = (name: string, lightValue: string, darkValue: string) => {
    names.push(name)
    light.push(`  --c-${name}: ${lightValue};`)
    // Bản cố định, không đổi theo sáng/tối
    light.push(`  --c-${name}-light: ${lightValue};`, `  --c-${name}-dark: ${darkValue};`)
    dark.push(`  --c-${name}: ${darkValue};`)
  }
  const walk = (node: Tree, path: string[]) => {
    for (const [key, value] of Object.entries(node)) {
      const name = [...path, kebab(key)].join('-')
      if (typeof value === 'string') {
        names.push(name)
        light.push(`  --c-${name}: ${value};`)
      } else if (typeof value.light === 'string') {
        themed(name, value.light, value.dark as string)
      } else if (value.light) {
        // {light: {1,2..}, dark: {1,2..}}
        for (const [sub, color] of Object.entries(value.light as Tree))
          themed(`${name}-${sub}`, color as string, (value.dark as Tree)[sub] as string)
      } else walk(value, [...path, kebab(key)])
    }
  }
  walk(color, [])
  // Bóng: bản sáng, tối riêng (nền tối cần bóng đậm hơn và viền sáng mảnh phía trên)
  for (const [name, v] of Object.entries(shadow)) {
    light.push(`  --sh-${name}: ${v.light};`)
    dark.push(`  --sh-${name}: ${v.dark};`)
  }
  return [
    '/* TỰ SINH từ brand/tokens.json bằng `npm run tokens`. Không sửa tay. */',
    ':root {', ...light, '}',
    ':root.dark {', ...dark, '}',
    '@theme inline {',
    ...names.map((n) => `  --color-${n}: var(--c-${n});`),
    `  --radius-card: ${radius.card}px;`,
    `  --radius-tile: ${radius.tile}px;`,
    `  --radius-button: ${radius.button}px;`,
    ...Object.keys(shadow).map((n) => `  --shadow-${n}: var(--sh-${n});`),
    '}', '',
  ].join('\n')
}

if (process.argv[1]?.endsWith('tokens.ts')) writeFileSync(new URL('../src/tokens.css', import.meta.url), tokensCss())
