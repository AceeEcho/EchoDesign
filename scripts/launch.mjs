import {execFileSync} from 'node:child_process'
import {serve} from './gallery.mjs'

function git(...args) {
  return execFileSync('git',args,{encoding:'utf8',timeout:20000,env:{...process.env,GIT_TERMINAL_PROMPT:'0',GCM_INTERACTIVE:'never'}}).trim()
}
function refresh(){
  const remote=git('remote','get-url','origin')
  if(!/^(https:\/\/github\.com\/|git@github\.com:)AceeEcho\/EchoDesign(\.git)?$/i.test(remote)||git('branch','--show-current')!=='main')
    return 'Using the current checkout.'
  // A staged, uncommitted export can join the remote only on an exact tree match.
  if (!git('for-each-ref','--format=%(objectname)','refs/heads/main')){
    git('fetch','origin','main:refs/remotes/origin/main')
    const tree=git('write-tree')
    const match=git('log','-100','--first-parent','--format=%H %T','origin/main').split('\n').find(row=>row.endsWith(' '+tree))
    if(!match)return 'Local snapshot differs from GitHub. No files changed.'
    git('update-ref','refs/heads/main',match.split(' ')[0],'0'.repeat(40))
    git('branch','--set-upstream-to=origin/main','main')
  }
  if(git('status','--porcelain'))return 'Working files changed. Automatic update skipped.'
  return git('pull','--ff-only','origin','main')
}
try {console.log(refresh())}
catch {console.log('Update unavailable. Opening the local collection.')}
serve(true)
