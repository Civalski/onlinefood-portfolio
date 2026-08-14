import { execFileSync } from 'node:child_process'

const patterns = [
  /sk_(?:live|test)_[a-zA-Z0-9]+/,
  /whsec_[a-zA-Z0-9]+/,
  /sb_secret_[a-zA-Z0-9]+/,
  /-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----/,
  /postgres(?:ql)?:\/\/[^\s]+:[^\s]+@/,
]
const files = execFileSync('git', ['ls-files', '--cached', '--others', '--exclude-standard'], { encoding: 'utf8' })
  .trim()
  .split('\n')
  .filter(Boolean)
const matches = []
for (const file of files) {
  const content = await import('node:fs/promises').then(({ readFile }) => readFile(file, 'utf8'))
  if (patterns.some((pattern) => pattern.test(content))) matches.push(file)
}
if (matches.length) {
  console.error(`Possível segredo encontrado em: ${matches.join(', ')}`)
  process.exit(1)
}
console.log('Verificação de segredos concluída: nenhum padrão sensível encontrado.')
