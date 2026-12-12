import { expect, it } from 'vitest';
import { buildFollowUpWatchlist } from '../src/lib/analytics';
it('counts only views as views and weighs recent engaged interactions once',()=>{
 const now=1_000_000_000;const projects=[{slug:'a',name:'A',destination:'cairo'},{slug:'b',name:'B',destination:'cairo'}];
 const data=buildFollowUpWatchlist([{type:'view',slug:'a',timestamp:now-1},{type:'share',slug:'a',timestamp:now-1},{type:'call',slug:'a',timestamp:now-1},{type:'save',slug:'b',timestamp:now-80*3600000}],projects,now);
 expect(data.projects).toEqual([{project:projects[0],views:1,engagement:13}]);expect(data.areas).toEqual([{area:'cairo',views:1,engagement:13}]);
});
