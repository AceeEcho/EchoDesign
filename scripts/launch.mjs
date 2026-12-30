import {execFileSync} from 'node:child_process'
import {serve} from './gallery.mjs'

function git(...args) {
  return execFileSync('git',args,{encoding:'utf8',timeout:18000,env:{...process.env,GIT_TERMINAL_PROMPT:'0',GCM_INTERACTIVE:'never'}}).trim()
}
try {
  if (git('branch','--show-current')==='main' && !git('status','--porcelain') &&
      /^(https:\/\/github\.com\/|git@github\.com:)AceeEcho\/EchoDesign(\.git)?$/i.test(git('remote','get-url','origin'))) {
    console.log(git('pull','--ff-only','origin','main'))
  } else console.log('Using this checkout without pulling. Automatic updates require a clean main branch.')
} catch { console.log('Update unavailable. Opening the local collection.') }
serve(true)
