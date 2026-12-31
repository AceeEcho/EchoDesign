import {execFileSync} from 'node:child_process'
import {readFileSync} from 'node:fs'
import {resolve} from 'node:path'
import {fileURLToPath} from 'node:url'
import assert from 'node:assert/strict'

const repo='AceeEcho/EchoDesign'
const run=(bin,...args)=>execFileSync(bin,args,{encoding:'utf8',stdio:['ignore','pipe','inherit']}).trim()
const git=(...args)=>run('git',...args)
const gh=(...args)=>run('gh',...args)
export function eligible(pr,branch,sha){
  return pr.author.login==='AceeEcho' && pr.headRepositoryOwner.login==='AceeEcho' &&
    pr.headRepository.name==='EchoDesign' && pr.headRefName===branch && pr.headRefOid===sha &&
    pr.baseRefName==='main' && pr.state==='OPEN' && !pr.isDraft &&
    pr.mergeable==='MERGEABLE' && pr.mergeStateStatus==='CLEAN' &&
    !['CHANGES_REQUESTED','REVIEW_REQUIRED'].includes(pr.reviewDecision) &&
    pr.statusCheckRollup.some(c=>c.name==='validate'&&c.conclusion==='SUCCESS') &&
    pr.statusCheckRollup.every(c=>c.conclusion==='SUCCESS'||c.state==='SUCCESS')
}
async function publish(){
 const [title,bodyFile]=process.argv.slice(2)
 assert(title&&bodyFile&&readFileSync(bodyFile,'utf8').trim(),'npm run submit -- "Title" .local/pr.md')
 const branch=git('branch','--show-current')
 assert(/^(entry|fix|chore|feature)\/[a-z0-9-]+$/.test(branch),'Use a topic branch')
 assert(/^((https:\/\/github\.com\/)|(git@github\.com:))AceeEcho\/EchoDesign(\.git)?$/i.test(git('remote','get-url','--push','origin')),'Unexpected repository')
 assert.equal(gh('api','user','--jq','.login'),'AceeEcho')
 assert.equal(git('status','--porcelain'),'','Commit only the intended changes first')
 const sha=git('rev-parse','HEAD')
 git('fetch','origin','main')
 const base=git('rev-parse','FETCH_HEAD')
 git('merge-base','--is-ancestor',base,sha)
 assert.notEqual(sha,base)
 for(const args of [['--check','gallery/app.js'],['--test'],['scripts/index.mjs','--check']])console.log(run(process.execPath,...args))
 assert.equal(git('status','--porcelain'),'')
 git('push','origin',sha+':refs/heads/'+branch)
 const existing=JSON.parse(gh('pr','list','-R',repo,'--base','main','--head',branch,'--author','AceeEcho','--json','url'))
 const url=existing[0]?.url||gh('pr','create','-R',repo,'--base','main','--head',branch,'--title',title,'--body-file',bodyFile)
 console.log(url)
 const pr=JSON.parse(gh('pr','view',url,'--json','author,baseRefName,headRefName,headRepositoryOwner,headRepository,headRefOid,isDraft,state,reviewDecision,autoMergeRequest'))
 assert.equal(pr.author.login,'AceeEcho')
 assert.equal(pr.headRepositoryOwner.login,'AceeEcho')
 assert.equal(pr.headRepository.name,'EchoDesign')
 assert.equal(pr.headRefName,branch)
 assert.equal(pr.headRefOid,sha)
 assert.equal(pr.baseRefName,'main')
 assert.equal(pr.state,'OPEN')
 assert(!pr.isDraft && pr.reviewDecision!=='CHANGES_REQUESTED')
 if(!pr.autoMergeRequest)gh('pr','merge',url,'--auto','--squash','--match-head-commit',sha)
 console.log('GitHub handles the squash merge after required checks pass. Check the PR for completion.')
}
if(process.argv[1]&&resolve(process.argv[1])===fileURLToPath(import.meta.url))await publish()
