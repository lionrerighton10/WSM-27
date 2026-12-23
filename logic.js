export const meta = { game: "World Football Manager 27", minPlayers: 1, maxPlayers: 1 };
const CLUBS = [
 {id:"ars",name:"Arsenal",league:"Premier League",country:"England",budget:95000000,rating:84,stadium:"Emirates Stadium",style:"Possession"},
 {id:"mci",name:"Manchester City",league:"Premier League",country:"England",budget:120000000,rating:89,stadium:"Etihad Stadium",style:"Possession"},
 {id:"liv",name:"Liverpool",league:"Premier League",country:"England",budget:88000000,rating:86,stadium:"Anfield",style:"High press"},
 {id:"mun",name:"Manchester United",league:"Premier League",country:"England",budget:105000000,rating:83,stadium:"Old Trafford",style:"Balanced"},
 {id:"che",name:"Chelsea",league:"Premier League",country:"England",budget:110000000,rating:82,stadium:"Stamford Bridge",style:"High press"},
 {id:"tot",name:"Tottenham Hotspur",league:"Premier League",country:"England",budget:72000000,rating:81,stadium:"Tottenham Hotspur Stadium",style:"Attacking"},
 {id:"new",name:"Newcastle United",league:"Premier League",country:"England",budget:68000000,rating:80,stadium:"St James' Park",style:"Counter"},
 {id:"avl",name:"Aston Villa",league:"Premier League",country:"England",budget:62000000,rating:81,stadium:"Villa Park",style:"Counter"},
 {id:"bha",name:"Brighton & Hove Albion",league:"Premier League",country:"England",budget:48000000,rating:78,stadium:"Amex Stadium",style:"Possession"},
 {id:"lei",name:"Leicester City",league:"Championship",country:"England",budget:22000000,rating:73,stadium:"King Power Stadium",style:"Balanced"},
 {id:"lee",name:"Leeds United",league:"Championship",country:"England",budget:26000000,rating:75,stadium:"Elland Road",style:"High press"},
 {id:"sot",name:"Southampton",league:"Championship",country:"England",budget:19000000,rating:72,stadium:"St Mary's Stadium",style:"Possession"},
 {id:"ips",name:"Ipswich Town",league:"Championship",country:"England",budget:18000000,rating:71,stadium:"Portman Road",style:"Attacking"},
 {id:"birm",name:"Birmingham City",league:"League One",country:"England",budget:9000000,rating:68,stadium:"St Andrew's",style:"Balanced"},
 {id:"wrex",name:"Wrexham",league:"League One",country:"England",budget:8500000,rating:67,stadium:"Racecourse Ground",style:"Attacking"},
 {id:"hud",name:"Huddersfield Town",league:"League One",country:"England",budget:7000000,rating:66,stadium:"John Smith's Stadium",style:"High press"},
 {id:"bol",name:"Bolton Wanderers",league:"League One",country:"England",budget:6500000,rating:65,stadium:"Toughsheet Community Stadium",style:"Possession"},
 {id:"brad",name:"Bradford City",league:"League Two",country:"England",budget:3500000,rating:61,stadium:"Valley Parade",style:"Balanced"},
 {id:"notts",name:"Notts County",league:"League Two",country:"England",budget:3000000,rating:60,stadium:"Meadow Lane",style:"Attacking"},
 {id:"swindon",name:"Swindon Town",league:"League Two",country:"England",budget:2800000,rating:59,stadium:"County Ground",style:"Counter"},
 {id:"mkd",name:"MK Dons",league:"League Two",country:"England",budget:3200000,rating:60,stadium:"Stadium MK",style:"Possession"},
 {id:"bar",name:"Barcelona",league:"La Liga",country:"Spain",budget:65000000,rating:87,stadium:"Estadi Olímpic",style:"Possession"},
 {id:"rma",name:"Real Madrid",league:"La Liga",country:"Spain",budget:135000000,rating:91,stadium:"Santiago Bernabéu",style:"Counter"},
 {id:"atm",name:"Atlético Madrid",league:"La Liga",country:"Spain",budget:57000000,rating:85,stadium:"Metropolitano",style:"Defensive"},
 {id:"bay",name:"Bayern Munich",league:"Bundesliga",country:"Germany",budget:100000000,rating:89,stadium:"Allianz Arena",style:"Attacking"},
 {id:"bvb",name:"Borussia Dortmund",league:"Bundesliga",country:"Germany",budget:62000000,rating:83,stadium:"Signal Iduna Park",style:"High press"},
 {id:"psg",name:"Paris Saint-Germain",league:"Ligue 1",country:"France",budget:115000000,rating:88,stadium:"Parc des Princes",style:"Possession"},
 {id:"int",name:"Inter",league:"Serie A",country:"Italy",budget:76000000,rating:87,stadium:"San Siro",style:"Balanced"},
 {id:"juv",name:"Juventus",league:"Serie A",country:"Italy",budget:70000000,rating:84,stadium:"Allianz Stadium",style:"Defensive"},
 {id:"por",name:"FC Porto",league:"Liga Portugal",country:"Portugal",budget:35000000,rating:82,stadium:"Estádio do Dragão",style:"High press"},
 {id:"ben",name:"Benfica",league:"Liga Portugal",country:"Portugal",budget:42000000,rating:83,stadium:"Estádio da Luz",style:"Attacking"},
 {id:"alh",name:"Al Hilal",league:"Saudi Pro League",country:"Saudi Arabia",budget:90000000,rating:86,stadium:"Kingdom Arena",style:"Attacking"},
 {id:"mia",name:"Inter Miami",league:"MLS",country:"USA",budget:30000000,rating:77,stadium:"Chase Stadium",style:"Possession"},
 {id:"fla",name:"Flamengo",league:"Brasileirão",country:"Brazil",budget:45000000,rating:82,stadium:"Maracanã",style:"Attacking"}
];
const NAMES = ["Ethan Cole","Mateo Silva","Luca Moretti","Noah Bennett","Dani Costa","Amir Hassan","Theo Martin","Jayden Brooks","Rafael Santos","Milan Petrov","Oscar Reed","Leo Fischer"];
const POS = ["GK","RB","CB","CB","LB","DM","CM","AM","RW","ST","LW"];
function roster(club) {
 return NAMES.map((name,i)=>({id:club.id+"-"+i,name,pos:POS[i%POS.length],age:19+(i*3)%14,ovr:club.rating-5+(i*7)%11,potential:club.rating+4+(i*5)%10,wage:18000+(i*3100),value:900000+(i*730000),fitness:92,form:6.5}));
}
const fixtures = ["Rivalry match","League fixture","Cup tie","European night","Away day","Derby day"];
export function setup(players) {
 return {owner:players[0],screen:"home",season:"2026/27",club:null,careerMode:"normal",settings:{difficulty:"Normal",autosave:true,notifications:true},trophies:[],manager:{name:"New Manager",reputation:55},day:1,month:7,week:1,weekLabel:"Pre-season",budget:0,wageBudget:0,table:[],squad:[],tactic:"4-3-3",mentality:"Balanced",training:"Balanced",inbox:[{id:1,type:"Board",title:"Welcome to the club",body:"The board expects progress this season. Build a competitive squad and keep the finances healthy."}],history:[],offers:[],targets:[],scouted:[],meetings:[],u21:[],u18:[],staff:[],explored:null,matchesPlayed:0,wins:0,draws:0,losses:0,goalsFor:0,goalsAgainst:0,seed:37,news:["The new season is approaching. Managers are preparing their squads.","Scouts are watching emerging talent across the world."],careerStarted:false};
}
export function validateAction(s,p,a) {
 if(p!==s.owner)return {ok:false,error:"This is a private career."};
 if(!a||typeof a.type!=="string")return {ok:false,error:"Invalid action."};
 if(a.type==="start")return !s.careerStarted&&CLUBS.some(c=>c.id===a.club)&&["normal","journey","rebuild"].includes(a.mode||"normal")&&["2016/17","2017/18","2018/19","2019/20","2020/21","2021/22","2022/23","2023/24","2024/25","2025/26","2026/27"].includes(a.season)?{ok:true}:{ok:false,error:"Choose a valid club and season."};
 if(!s.careerStarted)return {ok:false,error:"Start a career first."};
 if(a.type==="navigate")return ["menu","overview","squad","tactics","transfers","scouting","fixtures","table","boardroom","inbox","meetings","academy","staff","world","trophies","settings"].includes(a.screen)?{ok:true}:{ok:false,error:"Unknown screen."};
 if(a.type==="tactic")return ["4-3-3","4-2-3-1","4-4-2","3-5-2","5-3-2"].includes(a.tactic)?{ok:true}:{ok:false,error:"Invalid formation."};
 if(a.type==="mentality")return ["Defensive","Balanced","Attacking"].includes(a.value)?{ok:true}:{ok:false,error:"Invalid mentality."};
 if(a.type==="advance")return {ok:true};
 if(a.type==="settings")return ["difficulty","autosave","notifications"].includes(a.key)?{ok:true}:{ok:false,error:"Unknown setting."};
 if(a.type==="save")return {ok:true};
 if(a.type==="newCareer")return {ok:true};
 if(a.type==="playerMeeting")return s.squad.some(x=>x.id===a.playerId)&&["Tactics","Form","Playing time"].includes(a.topic)?{ok:true}:{ok:false,error:"Player meeting unavailable."};
 if(a.type==="boardMeeting")return ["Transfer budget","Wage budget","Club objectives","Youth development","Staff investment"].includes(a.topic)?{ok:true}:{ok:false,error:"Meeting topic unavailable."};
 if(a.type==="exploreClub")return CLUBS.some(x=>x.id===a.clubId)?{ok:true}:{ok:false,error:"Club not found."};
 if(a.type==="offer")return s.budget>=0&&s.squad.length>0&&s.targets.some(t=>t.id===a.playerId)?{ok:true}:{ok:false,error:"Scout a player first."};
 if(a.type==="resolveOffer")return s.offers.some(o=>o.id===a.id)?{ok:true}:{ok:false,error:"Offer not found."};
 if(a.type==="scout")return s.scouted.length<20?{ok:true}:{ok:false,error:"Scouting list is full."};
 if(a.type==="board")return ["transfer","wages","scouting"].includes(a.kind)?{ok:true}:{ok:false,error:"Invalid request."};
 return {ok:false,error:"Action not recognised."};
}
export function applyAction(s,p,a) {
 if(a.type==="start"){
  const c=CLUBS.find(x=>x.id===a.club);const seed=37+CLUBS.indexOf(c);
  const mode=a.mode||"normal";const budget=mode==="journey"?Math.round(c.budget*.55):mode==="rebuild"?Math.round(c.budget*1.2):c.budget;
  return {...s,careerStarted:true,screen:"overview",careerMode:mode,season:a.season,club:c,manager:{...s.manager,reputation:mode==="journey"?30:mode==="rebuild"?45:55},squad:mode==="rebuild"?roster(c).map((pl,i)=>({...pl,age:Math.max(18,pl.age-3),potential:Math.min(99,pl.potential+2)})):roster(c),budget,wageBudget:mode==="journey"?1600000:mode==="rebuild"?2600000:2200000,table:CLUBS.filter(x=>x.league===c.league).map(x=>({club:x.name,p:0,w:0,d:0,l:0,gf:0,ga:0,pts:0})).sort((x,y)=>x.club===c.name?-1:y.club===c.name?1:0),seed,u21:roster(c).filter((p,i)=>i<5).map((p,i)=>({...p,id:"u21-"+p.id,age:18+i,potential:Math.min(99,p.potential+4)})),u18:roster(c).filter((p,i)=>i>=5&&i<10).map((p,i)=>({...p,id:"u18-"+p.id,age:16+i%2,potential:Math.min(99,p.potential+7)})),staff:[{name:"Head of Recruitment",role:"Transfers & scouting",rating:"A-"},{name:"Assistant Manager",role:"Tactics & training",rating:"B+"},{name:"Head Physio",role:"Fitness & recovery",rating:"B"},{name:"Youth Coach",role:"U18 / U21 development",rating:"A-"}],meetings:[],explored:null,news:[c.name+" appoint a new manager ahead of "+a.season+".","The board have made £"+Math.round(budget/1000000)+"m available for transfers."],inbox:[...s.inbox,{id:2,type:"Board",title:"Your objectives",body:"Finish in the top half, reach the domestic cup quarter-finals and maintain a positive dressing room."}]};
 }
 if(a.type==="navigate")return {...s,screen:a.screen};
 if(a.type==="newCareer")return setup([p]);
 if(a.type==="settings")return {...s,settings:{...(s.settings||{}),[a.key]:a.value}};
 if(a.type==="exploreClub")return {...s,explored:CLUBS.find(c=>c.id===a.clubId)};
 if(a.type==="playerMeeting"){const pl=s.squad.find(x=>x.id===a.playerId);const body=a.topic==="Tactics"?"Discussed how the player fits the current "+s.tactic+" system and defensive responsibilities.":a.topic==="Form"?"Reviewed recent performances and agreed on focused training targets.":"Discussed the player’s squad role, competition for places and a pathway to more minutes.";return {...s,meetings:[...(s.meetings||[]),{title:"Player meeting: "+pl.name+" — "+a.topic,body,week:s.week}],inbox:[...s.inbox,{id:s.seed+800,type:"Player meeting",title:pl.name+" meeting",body}]};}
 if(a.type==="boardMeeting"){const body="Meeting requested with the board about "+a.topic.toLowerCase()+". The board will review the proposal at the next scheduled review.";return {...s,meetings:[...(s.meetings||[]),{title:"Board meeting: "+a.topic,body,week:s.week}],inbox:[...s.inbox,{id:s.seed+900,type:"Board meeting",title:"Board meeting requested",body}]};}
 if(a.type==="tactic")return {...s,tactic:a.tactic};
 if(a.type==="mentality")return {...s,mentality:a.value};
 if(a.type==="scout"){
  const pool=[["Kai Mensah","ST",19,78,90,12000000],["Tomás Vega","AM",20,79,88,16500000],["Ibrahim Diallo","CB",18,72,89,7500000],["Milo Jensen","CM",21,80,85,21000000],["Renato Alves","RW",19,76,91,14500000],["Adam Okafor","GK",20,74,87,9000000]];
  const row=pool[s.seed%pool.length];const player={id:"scout-"+s.seed,name:row[0],pos:row[1],age:row[2],ovr:row[3],potential:row[4],value:row[5],wage:30000,fitness:100,form:7.1};
  return {...s,seed:s.seed+7,scouted:[...s.scouted,player],targets:[...s.targets,player],inbox:[...s.inbox,{id:s.seed,type:"Scout report",title:player.name+" — scouting report",body:player.pos+" · "+player.age+" years · "+player.ovr+" overall · potential "+player.potential+". Estimated value £"+(player.value/1000000).toFixed(1)+"m."}]};
 }
 if(a.type==="offer"){
  const pl=s.targets.find(t=>t.id===a.playerId);const id=s.seed+100;
  return {...s,seed:s.seed+1,offers:[...s.offers,{id,player:pl,fee:Math.round(pl.value*1.15),status:"Awaiting response"}],budget:Math.max(0,s.budget-Math.round(pl.value*1.15)),inbox:[...s.inbox,{id:id+100,type:"Transfer",title:"Bid submitted for "+pl.name,body:"Your £"+(pl.value*1.15/1000000).toFixed(1)+"m offer has been sent. Negotiations are underway."}]};
 }
 if(a.type==="resolveOffer"){
  const o=s.offers.find(x=>x.id===a.id);const accepted=a.accept===true;
  const offers=s.offers.map(x=>x.id===a.id?{...x,status:accepted?"Accepted — player signed":"Rejected"}:x);
  return {...s,offers,squad:accepted?[...s.squad,{...o.player,id:"signed-"+o.player.id,fitness:100,form:6.8}]:s.squad,budget:accepted?s.budget:s.budget+o.fee,news:[(accepted?o.player.name+" completes a move to ":"Bid rejected for ")+s.club.name+".",...s.news].slice(0,8),inbox:[...s.inbox,{id:a.id+300,type:"Transfer",title:accepted?"Deal completed":"Bid rejected",body:accepted?o.player.name+" has signed for your club.":"The selling club rejected your offer. Your funds have been returned."}]};
 }
 if(a.type==="board"){
  const amount=a.kind==="transfer"?25000000:a.kind==="wages"?500000:3000000;
  return {...s,budget:a.kind==="transfer"?s.budget+amount:s.budget,wageBudget:a.kind==="wages"?s.wageBudget+amount:s.wageBudget,news:["The board approved an additional "+(a.kind==="transfer"?"£25m transfer fund":a.kind==="wages"?"£500k wage allowance":"£3m scouting investment")+".",...s.news],inbox:[...s.inbox,{id:s.seed+500,type:"Board",title:"Board request approved",body:"The board has approved your "+a.kind+" request."}]};
 }
 if(a.type==="advance"){
  const n=s.seed+13;const home=(n%2===0);const difficulty=s.settings?.difficulty||"Normal";const base=s.club.rating+(difficulty==="Easy"?5:difficulty==="Hard"?-5:0)+(s.mentality==="Attacking"?3:s.mentality==="Defensive"?-1:0)+(s.tactic==="4-3-3"?2:0);
  const gf=Math.max(0,(base+n%5)%5),ga=Math.max(0,(86-s.club.rating+n%4)%4);const win=gf>ga,draw=gf===ga;
  const rivals=CLUBS.filter(c=>c.league===s.club.league&&c.id!==s.club.id);const opponent=rivals.length?rivals[n%rivals.length].name:"League Select XI";
  const match={id:n,week:s.week,opponent,score:(home?gf:ga)+" - "+(home?ga:gf),result:win?"W":draw?"D":"L",date:"Week "+s.week};
  const table=s.table.map(t=>t.club===s.club.name?{...t,p:t.p+1,w:t.w+(win?1:0),d:t.d+(draw?1:0),l:t.l+(!win&&!draw?1:0),gf:t.gf+gf,ga:t.ga+ga,pts:t.pts+(win?3:draw?1:0)}:t);
  const matchesPlayed=s.matchesPlayed+1,wins=s.wins+(win?1:0),draws=s.draws+(draw?1:0),losses=s.losses+(!win&&!draw?1:0);const trophies=[...(s.trophies||[])];const award=(id,name,detail)=>{if(!trophies.some(t=>t.id===id))trophies.push({id,name,detail,week:s.week})};if(win)award("first-win","First Victory","Won your first competitive match.");if(matchesPlayed>=10)award("ten-matches","10 Matches Managed","Completed ten matches in charge.");if(wins>=25)award("25-wins","25 Wins","Recorded 25 career victories.");if(matchesPlayed>=5&&wins+draws===matchesPlayed)award("unbeaten-five","Unbeaten Run","Went unbeaten across your first five matches.");if(matchesPlayed>=38&&table.slice().sort((x,y)=>y.pts-x.pts||y.gf-y.ga)[0]?.club===s.club.name)award("league-champion-"+s.season,"League Champion","Finished top of the league in "+s.season+".");return {...s,trophies,week:s.week+1,day:s.day+7,matchesPlayed,wins,draws,losses,goalsFor:s.goalsFor+gf,goalsAgainst:s.goalsAgainst+ga,history:[match,...s.history],table:table.sort((x,y)=>y.pts-x.pts||y.gf-y.ga),news:[s.club.name+" "+(win?"win":draw?"draw":"lose")+" "+match.score+" against "+opponent+".",...s.news].slice(0,10),inbox:[...s.inbox,{id:n+700,type:"Match report",title:(win?"Victory":draw?"A point":"Defeat")+" against "+opponent,body:"Final score "+match.score+". Your "+s.tactic+" setup and "+s.mentality.toLowerCase()+" approach shaped the performance."}]};
 }
 return s;
}
export function isGameOver(s){return {over:false};}
export function viewFor(s,p){return {careerStarted:s.careerStarted,screen:s.screen,careerMode:s.careerMode||"normal",settings:s.settings||{difficulty:"Normal",autosave:true,notifications:true},trophies:s.trophies||[],season:s.season,club:s.club,manager:s.manager,day:s.day,week:s.week,budget:s.budget,wageBudget:s.wageBudget,squad:s.squad,tactic:s.tactic,mentality:s.mentality,training:s.training,table:s.table,history:s.history,wins:s.wins,draws:s.draws,losses:s.losses,matchesPlayed:s.matchesPlayed,goalsFor:s.goalsFor,goalsAgainst:s.goalsAgainst,inbox:s.inbox,offers:s.offers,targets:s.targets,scouted:s.scouted,meetings:s.meetings||[],u21:s.u21||[],u18:s.u18||[],staff:s.staff||[],explored:s.explored||null,news:s.news,owner:p,seed:s.seed,availableClubs:CLUBS.map(({id,name,league,country,budget,rating,stadium,style})=>({id,name,league,country,budget,rating,stadium,style})),availableCountries:[...new Set(CLUBS.map(c=>c.country))],availableLeagues:[...new Set(CLUBS.map(c=>c.league))]};}
