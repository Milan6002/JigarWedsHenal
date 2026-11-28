import { execSync } from 'child_process'
import path from 'path'
import fs from 'fs'

const distPath = path.resolve('dist')

if (!fs.existsSync(distPath) || !fs.existsSync(path.join(distPath, 'index.html'))) {
  console.error('Error: dist folder not found or empty. Please run "npm run build" first.')
  process.exit(1)
}

const distGit = path.join(distPath, '.git')
if (fs.existsSync(distGit)) {
  fs.rmSync(distGit, { recursive: true, force: true })
}

console.log('Deploying Groom-side wedding invitation to GitHub Pages (gh-pages branch)...')

try {
  const remoteUrl = execSync('git config --get remote.origin.url', { encoding: 'utf8' }).trim()

  execSync('git init', { cwd: distPath, stdio: 'pipe' })
  execSync('git checkout -b gh-pages', { cwd: distPath, stdio: 'pipe' })
  execSync('git add -A', { cwd: distPath, stdio: 'pipe' })
  execSync('git commit -m "Deploy Jigar & Henal wedding invitation"', { cwd: distPath, stdio: 'pipe' })

  console.log(`Pushing to ${remoteUrl.replace(/:[^@]+@/, ':***@')}...`)
  execSync(`git push -f "${remoteUrl}" gh-pages`, { cwd: distPath, stdio: 'inherit' })

  fs.rmSync(distGit, { recursive: true, force: true })
  console.log('Successfully deployed to gh-pages branch!')
} catch (error) {
  console.error('Deployment error:', error.message)
  process.exit(1)
}
