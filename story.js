// A beat is one page of text. t = opening line, m = the rest of it, v = voice, do = what changes in the picture, tap = the reader acts, purse = gold left.
const A='airy',R='rounded',G='glassy';
const CH={
 c1:{q:'She is in the well. What do you do?',o:[['stay','Run back and promise to stay'],['look','Climb down to her yourself'],['walk','Keep walking']]},
 c2:{q:'Everything you lost, and more, for one small ape.',o:[['trade','Make the trade'],['truth','Tell her how the trick works'],['leave','Refuse, and leave tonight']]},
 c3:{q:'The tide turns at noon. What do you do?',o:[['sail','Sail'],['back','Leave the ship and go back for Ala'],['send','Send your friend back with gold, and sail']]}};
const S={
 open:{art:'open',mood:'dusk',purse:null,next:'temple',beats:()=>[
  {t:'The woman you love has just thrown herself into a well.',m:'You heard the scream. Now her servants are running, her mother is on her knees, and everyone on the road is looking at you.',do:x=>x.sfx('cry')},
  {t:'To understand what you do next, go back two months.',m:'Back to before you knew that there was a road out here, or a well, or that a person could be taken apart so gently.'}]},
 temple:{art:'temple',mood:'dance',purse:5,next:'months',beats:()=>[
  {t:'You are twenty-two, and carrying five crores of your father’s gold. Fifty million coins.',m:'Your father made it in ships and cloth, coin by coin. He has sent you to a strange city to double it, and to find out what you are made of.'},
  {t:'He gave you something else, too: a year of lessons from Yamajihva, a woman famous for never once being fooled.',m:'He had watched other men’s sons go out with a fortune and come home with a story. He paid her a thousand dinars so that it wouldn’t be you.'},
  {t:'She taught you every trick that love can play. You passed.',m:'Tears on demand. Jealousy by appointment. The sigh, the illness, the sudden rich rival. You could name them all, the way a boy can name the parts of a ship he has never sailed.'},
  {t:'Then, in the temple at Kanchanapura, Sundari dances.',m:'The drums stop, and she doesn’t. For a moment there is only the sound of her feet on the stone, and two hundred people forgetting to breathe.',do:x=>{x.pose('s',{f:[60,80],b:[-130,40],lean:7,head:8});x.motif()}},
  {t:'And everything you learned leaves you, quietly, by the back door.',do:x=>x.pose('m',{f:[50,50],lean:5,head:-10})},
  {tap:'Give her gold',t:'You want to give her something.',on:x=>{x.coins(700,560,860,560,9);x.purse(4)}},
  {t:'She pushes it back into your hands. “I have gold,” she says. “I never had you.”',v:A,do:x=>x.pose('s',{f:[40,60],b:[-10,20],lean:0,head:10})},
  {t:'Nobody has ever refused your money before. It makes you want to give her all of it.',m:'There was a lesson about this. You remember that there was a lesson. You can’t, just now, remember what it said.'},
  {tap:'Give her more',t:'Her mother, Makarakati, picks it up for her. “What is hers is yours,” she says. “So what is yours, surely, is hers.”',on:x=>{x.coins(700,560,1050,560,14);x.purse(3)}}]},
 months:{art:'months',mood:'warm',purse:3,next:'road',beats:()=>[
  {t:'She learns how you like the lamps lit. She learns the songs your mother used to sing.',m:'The house fits itself around you. Your cup is always where your hand falls. You think that this is what it feels like to be known.'},
  {t:'One night you tell her that your father has never once said he was proud of you.',m:'You have never said it aloud before. He checks your sums, he nods, he moves on to the next thing. You make a joke of it. She doesn’t laugh.',do:x=>x.pose('m',{head:20})},
  {t:'She takes your hand and says nothing. You think: at last, someone who listens.',do:x=>{x.pose('s',{f:[66,14],head:12});x.motif(4)}},
  {t:'And whenever you mention leaving, Makarakati has a small disaster. A roof. A debt. A festival.',m:'Each one is perfectly reasonable. Each one costs about as much as a good ship.',do:x=>x.pose('mo',{f:[100,40],b:[70,50],lean:6})},
  {t:'You pay, and feel useful. Two months pass like an afternoon.',do:x=>x.coins(790,600,1050,600,8)}]},
 road:{art:'road',mood:'dusk',purse:3,beats:()=>[
  {t:'“Water in the desert is still a mirage,” says your friend Arthadatta. “Come away while you can still pay for the boat.”',m:'He has sat outside her house for two months, keeping your accounts, growing thinner and more polite. He has already paid for two places on a ship.',v:G,do:x=>x.pose('fr',{f:[90,10]})},
  {t:'You know he is right. You pack.',m:'It is easier than you expected, until you find that someone has folded your shirts.'},
  {t:'Sundari walks with you as far as the old well outside the city. She doesn’t ask you to stay.',do:x=>x.pose('s',{head:20})},
  {t:'“Go,” she says. “Perhaps now your father will be proud.”',m:'It is said so kindly that it takes ten steps to start hurting.',v:A},
  {t:'You let go of her hand. Twenty steps. You don’t look back.',m:'Arthadatta is talking about the tide. You are counting, to have something to do that isn’t turning round.',do:x=>{x.pose('m',{x:600,y:794,s:1.05,flip:-1,f:[20,10],head:10});x.pose('fr',{x:480,y:794,s:1.02,f:[10,20]});x.pose('s',{x:830,y:794,flip:1,f:[60,30],head:0})}},
  {t:'A scream. Every servant running. In all that noise one thing is missing, and you don’t notice what.',m:'“She jumped!” Makarakati cries. “For him! For a man who wouldn’t even turn round!”',do:x=>{x.pose('s',{x:905,y:900,s:1,o:0});x.pose('mo',{f:[150,20],b:[140,20]});x.sfx('cry');x.later(()=>x.pose('m',{x:640,y:794,s:1.05,flip:1,f:[80,10],lean:9}),900)}},
  {choice:'c1'}]},
 stay:{art:'up',mood:'dusk',purse:3,next:'door',beats:()=>[
  {t:'They bring her up on ropes. She says your name before she opens her eyes.',m:'Her mother wraps her in three blankets before you can touch her. Everyone is crying. It doesn’t occur to you to wonder why her hair is dry.'},
  {t:'Nobody would die for a lie, you think. So it can’t be a lie.',m:'Arthadatta waits on the road with the bags until it is dark. Then he walks to the harbour alone, and sells the second ticket.'},{t:'You unpack.'}]},
 look:{art:'inwell',mood:'cold',purse:3,next:'door',beats:()=>[
  {t:'You are over the edge before the servants reach you. Ten feet down, you land on a net.',m:'It is a good net. Fishing cord, fresh knots, tied to iron rings by someone who had plenty of time.'},
  {t:'Sundari is lying in it, quite dry. For a moment she looks caught. Then her face settles.'},
  {t:'“My mother tied it,” she says. “But I was the one who jumped. I could have let you go.”',v:A},
  {t:'You turn that sentence over for a month. It is the most expensive sentence you have ever heard.'}]},
 walk:{art:'harbourNight',mood:'sea',purse:3,next:'door',beats:()=>[
  {t:'You keep walking. You are proud of it for nine days.',m:'You tell Arthadatta that you feel nothing. He says good. You tell him again at supper.'},
  {t:'On the tenth, in a harbour town, someone drops a bucket into a well, and you are already on your feet.',do:x=>{x.sfx('splash');x.pose('m',{head:-6,lean:0,f:[50,30]})}},
  {t:'She opens her door as though she had been standing behind it. You pay for every step you took away.',m:'She forgives you. She forgives you daily, in front of guests, and it is never once cheap.'}]},
 door:{art:'door',mood:'cold',purse:3,next:'teacher',beats:()=>[
  {t:'A month. Three crores. Then, one evening, the purse is light.',m:'It went in rings and roofs and music. It went the way water goes, without ever seeming to leave.',purse:0,do:x=>x.sfx('coin')},
  {t:'“He’s finished,” says Makarakati, as you might say it of a meal.',v:R},
  {t:'You look past her for Sundari. She is on the stairs. She is looking at your shoes, to see if they are worth anything.'},
  {t:'They put you out by the back of the neck.',m:'It is raining a little. The street has seen this before, and doesn’t look up.',do:x=>{x.pose('m',{x:610,y:796,s:1.02,lean:30,head:26,f:[50,20]});x.sfx('thud')}},
  {t:'Upstairs, a lamp comes to the window. For a moment you let yourself hope. Then you hear counting.',do:x=>{x.pose('win',{o:1});x.sfx('coin')}}]},
 teacher:{art:'teacher',mood:'warm',purse:0,next:'plot1',beats:p=>[
  {t:'You walk home. You practise what to say to your father, and none of it is good.',m:'It takes a month, sleeping in temples, eating what is left at the gates. You had set out with a chest that took four men to lift.'},
  {t:'He doesn’t shout. You had been counting on shouting. He takes you back to Yamajihva, and asks her what he paid for.',m:'He has aged. He listens with his hands flat on his knees, like a man waiting for a bill.',do:x=>x.pose('fa',{f:[80,10]})},
  {t:'She listens to the whole story. At the well, she stops you.',m:'She nods at the dance. She nods at the gift pushed back, and the roof, and the debt, as if you were reading her own handwriting aloud.'},
  {t:'“Was she wet?”',v:R,do:x=>x.pose('t',{f:[84,6],head:-6})},
  ...(p.c1=='look'?[{t:'“Dry,” you say. “I saw the net.”'},{t:'“And you stayed.” She shakes her head. “Then they had a second net. Sit down. I’ll show you how it was done.”',v:R}]
   :[{t:'You open your mouth. There was no splash. You close it again.'},{t:'“A net,” says Yamajihva. “I forgot to teach you the net. Sit down. I’ll show you how it was done.”',v:R}])]},
 plot1:{art:'counting',mood:'cold',purse:null,next:'plot2',beats:()=>[
  {t:'Go back to the first night. You are asleep. They are not.',m:'The door closes softly on your snoring, and two women sit down to work.'},
  {t:'Makarakati weighs your gold. Then she weighs you.',m:'“Rich father,” she says. “Only son. New sandals. He thanked the doorman. How long do you need?” “Two months,” says Sundari.',do:x=>{x.sfx('coin');x.pose('mo',{f:[86,10]})}},
  {t:'“You refused him once. Good. A man who has been refused pays double.”',m:'She slides a weight across. She has done this so often that she doesn’t need to look at the scale.',v:R},
  {t:'“He talks about his father the way farmers talk about rain,” says Sundari. “I’ll find out why.”',m:'When you told her, weeks later, you thought it was a secret you were giving away. She had been digging for it since the first night.',v:A,do:x=>x.pose('s',{f:[74,20],head:-6})},
  {t:'“Then love him,” says her mother. “But love him like an accountant.”',m:'“Learn his songs. Find his cup. And whenever he is happy, bring me a bill.”',v:R},
  {tap:'Count with them',t:'They count until morning.',on:x=>{x.coins(700,560,760,700,14);x.pose('s',{f:[50,10],lean:8})}},
  {t:'Makarakati was put out of a house herself once, young, with nothing. She decided that night which side of the door she would stand on.',m:'None of it is an excuse. It is only how she got so good.',do:x=>x.pose('mo',{head:14,f:[30,40]})}]},
 plot2:{art:'netting',mood:'dusk',purse:null,next:'teacher2',beats:p=>[
  {t:'Now the evening before you left. The old well, a lamp, and a fishing net.',m:'They have done this before. The iron rings are worn bright where the cord goes.'},
  {t:'“Jump when he is twenty steps away,” says Makarakati. “Nearer, he’ll see. Further, he won’t hear.”',m:'“And not until he lets go of your hand. Let him think that leaving was his own idea.”',v:R,do:x=>x.pose('mo',{f:[84,4]})},
  {t:'Sundari practises three times, until the scream is right.',m:'The first is too frightened. The second is too sad. The third makes a dog bark on the far side of the fields, and her mother nods.',do:x=>{x.pose('s',{x:905,y:900,s:1,o:0});x.sfx('cry');x.later(()=>x.pose('s',{x:760,y:794,s:1.02,o:1,f:[20,30]}),1500)}},
  ...({look:[{t:'“And if he climbs down, and sees the net?”',v:R},{t:'“Then I tell him I could have let him go,” says Sundari. “He’ll pay most of all for that one.”',v:A}],
   walk:[{t:'“And if he keeps walking?” asks Sundari.',v:A},{t:'“Then leave the door unlocked. Guilt is slower than love, but it pays better.”',v:R}]}[p.c1]
   ||[{t:'“And if he only comes back to say goodbye?” asks Sundari.',v:A},{t:'Her mother laughs. “Nobody comes back to a well to say goodbye.”',v:R}]),
  {t:'Every tear had a time and a place. The only thing in that house that wasn’t planned was you.',do:x=>x.motif(3)}]},
 teacher2:{art:'teacher',mood:'warm',purse:0,next:'travel',beats:()=>[
  {t:'You had thought that you were a fool in love. It is worse to have been a job.',m:'Your father looks at the floor. It is the kindest thing he could do.',do:x=>x.pose('m',{head:22})},
  {t:'Yamajihva whistles, and something small climbs down from the rafters. His name is Ala.',m:'Grey hands, amber eyes, an old man’s face on a child’s body. He looks round the room as though he had been told to expect somebody better.',do:x=>{x.pose('a',{x:812,y:712,s:1.05,flip:-1,o:1});x.pose('t',{f:[30,40]});x.motif()}},
  {tap:'Hold out your hand',t:'He looks at your purse, then at you.',on:x=>{x.pose('m',{f:[72,14]});x.pose('a',{f:[86,4]});x.coins(760,640,725,640,6)}},
  {t:'“He swallows gold, and gives it back when he’s asked. He can’t make it. He can only return what you put in.”',m:'She scratches him behind the ear. “People see the gold come out, and never ask how it got in. It’s the only trick there is.”',v:R},
  {t:'“They stole from you with a thing that looked like love. We’ll take it back with a thing that looks like luck.”',v:R},
  {t:'“Let them beg for him. Fill him with two days of gold, take all they own, and be gone by the third.”',v:R},
  {t:'Ala has closed his whole hand around your thumb.',do:x=>x.pose('a',{f:[80,10],head:-10})},
  {t:'“And on the third day,” you ask, “what happens to him?”'},
  {t:'She begins putting out the lamps.',m:'“You paid me to teach him how not to be fooled,” she tells your father in the dark. “I never said that it was clean.”',do:x=>{x.pose('t',{x:1040,y:792,s:.96,flip:1,f:[110,20]});x.dim()}}]},
 travel:{art:'travel',mood:'warm',purse:2,next:'house',beats:()=>[
  {t:'Your father finds two more crores. He hands them over without looking at you.',m:'“Come back with it,” he says, “or come back.” You are nearly at the gate before you hear the second half.'},
  {t:'It is a month’s walk. Ala rides on your shoulder. He is afraid of thunder, and of geese.',m:'At night he sleeps inside your collar, holding on to your ear. By the second week you have stopped noticing. Then you notice that you have stopped.'},
  {t:'You tell him all of it: the dance, the well, the shoes. He is the first one who doesn’t say that he told you so.',do:x=>{x.pose('m',{head:-8});x.pose('a',{head:14,f:[30,50]});x.motif(4)}},
  {t:'You have started saving him the figs.',do:x=>x.gift(872,640,.8)}]},
 house:{art:'room2',mood:'warm',purse:2,next:'whisper',beats:()=>[
  {t:'Sundari weeps when she sees you. She weeps very well. Now that you know, you almost want to clap.',m:'“I knew you’d come back,” she says into your shoulder. Over the top of her head, you can see her mother counting your bags.'},
  {tap:'Ask Ala for gold',t:'That evening, in front of everyone, you ask him.',on:x=>{x.pose('a',{f:[90,0]});x.coins(840,640,930,600,12);x.pose('mo',{f:[80,40],lean:10});x.pose('s',{f:[80,30]})}},
  {t:'A hundred for the cook. A hundred for the temple. The weeping stops at once.',m:'Makarakati picks one up and bites it. She looks at the coin, then at the monkey, and for the first time since you met her she has nothing to say.'},
  {t:'Every night, while they sleep, you feed him the coins again. He thinks it’s a game. He is very good at it.',do:x=>x.pose('a',{flip:-1,x:764,y:712,s:1.05,f:[60,60],head:-8})}]},
 whisper:{art:'whisper',mood:'cold',purse:2,next:'kneel',beats:()=>[
  {t:'On the thirteenth night there are voices behind the curtain. This time, you are awake.',m:'You know these voices. You have never heard them like this: quick, and low, and bored, like two tailors discussing a sleeve.'},
  {t:'“A purse that never empties,” says Makarakati. “And he keeps it with a fool.”',v:R},
  {t:'“I’ll cry first,” says Sundari. “If crying fails, I’ll kneel. If kneeling fails, offer him the house.”',v:A,do:x=>x.pose('s',{f:[70,40]})},
  {t:'“And once we have the monkey,” says her mother, “the fool can sleep in the street. He knows the way.”',v:R,do:x=>x.pose('mo',{f:[100,20],head:-8})},
  {t:'You lie very still. Ala’s heart is going fast against your arm.',m:'They mean him as well as you. You find that this is the part you mind.'}]},
 kneel:{art:'room2',mood:'warm',purse:2,beats:()=>[
  {t:'She cries. She kneels. It is all in the right order.',m:'You watch it the way you would watch a juggler, waiting for the catch.',do:x=>x.pose('s',{x:880,y:792,s:.94,f:[70,10],b:[60,10],lean:14,head:-10})},
  {t:'“Give him to me,” she says. “Take the house. Take everything in it.”',v:A,do:x=>x.pose('mo',{f:[60,40],lean:8})},
  {t:'It is exactly what you came for. Ala looks up at you, waiting to be asked.',m:'You have told him that they are thieves. You haven’t told him what you are going to do.',do:x=>x.pose('a',{head:-18,f:[40,40],flip:-1,x:764,y:712,s:1.05})},
  {choice:'c2'}]},
 trade:{art:'carts',mood:'warm',purse:2,next:'day1',beats:()=>[
  {t:'“Everything, then,” you say. They sign so fast that the ink runs. By dawn, the carts are loaded.',m:'The deeds, the jewels, the roof you paid for, the festival silver. Makarakati throws in the doorman.',purse:7,do:x=>x.sfx('coin')},
  {t:'You fill Ala one last time. Two days of gold. You count the coins twice, to be sure.',m:'He opens his mouth for each one, trusting you, like a child taking medicine. Then he puts up his arms to be carried, and you hand him to her.'}]},
 truth:{art:'room2',mood:'warm',purse:2,next:'truth2',beats:()=>[
  {t:'“It’s a trick,” you say. “He only gives back what I feed him.”',m:'It is out before you have decided to say it. The room goes very quiet.',do:x=>x.pose('m',{f:[80,30]})},
  {t:'They look at each other. In that house nobody has ever said a true thing for free. “He’s bargaining,” says Makarakati, and offers more.',do:x=>x.pose('mo',{x:1010,y:792,s:1.02,f:[90,10]})}]},
 truth2:{art:'carts',mood:'warm',purse:2,next:'day1',beats:()=>[
  {t:'You filled him with two days of gold, and you took the carts.',purse:7,do:x=>x.sfx('coin')},
  {t:'You did tell the truth, once, clearly. It must count for something. You are still working out what.',m:'When you left, he followed you as far as the gate. He thought that it was part of the game.'}]},
 leave:{art:'carts',mood:'cold',purse:2,next:'day1',beats:()=>[
  {t:'You go to wake Ala, and his blanket is empty. They have stolen him, and locked the stairs.',m:'There is still a warm place where he slept.'},
  {t:'In his place are the deeds, the jewels, the keys. Everything they own, stacked like a receipt. Even their stealing has paperwork.',purse:7,do:x=>x.sfx('coin')},
  {t:'You could shout. There are two days of gold in him, and they will find out on the third. You pick up the keys.'}]},
 day1:{art:'day1',mood:'warm',purse:null,next:'day2',beats:()=>[
  {tap:'Ask him',t:'The first day. Now it is Sundari’s hand.',m:'They have bathed him, and hung a gold chain on him, and set him on a silk cushion. He keeps looking at the door.',on:x=>{x.pose('a',{f:[84,0],head:-6});x.coins(900,580,1045,610,14,16);x.motif()}},
  {t:'He gives, and looks up to see if he did it right.',do:x=>x.pose('a',{f:[60,20],head:-14})}]},
 day2:{art:'day2',mood:'warm',purse:null,next:'day3',beats:()=>[
  {tap:'Ask him',t:'The second day.',on:x=>{x.pose('a',{f:[84,0],head:-6});x.coins(900,580,1045,610,5,16);x.motif(4)}},
  {t:'A little slower. Nobody notices. They are deciding which rich man’s son to buy next.',do:x=>x.pose('a',{f:[50,20],head:4})}]},
 day3:{art:'day3',mood:'cold',purse:null,next:'escape',beats:()=>[
  {tap:'Ask him',t:'The third day.',on:x=>{x.pose('a',{f:[84,0],head:-4});x.motif(3)}},
  {t:'He looks into his hand, as though the gold might have been left there by mistake.',m:'He checks the other one. He checks behind the cushion.',do:x=>x.pose('a',{f:[64,40],head:16})},
  {tap:'Ask again',t:'The hand is still waiting.',on:x=>{x.pose('a',{x:520,y:776,s:3,o:0});x.later(()=>{x.pose('a',{x:660,y:776,s:3,o:1,f:[86,-4],head:-12});x.later(()=>x.gift(),700)},1300)}},
  {t:'He goes away, and comes back. He has brought her a fig.',m:'He has been saving it. It is a little squashed on one side.'},
  {t:'He holds it out. He is waiting to be told that he is good.',do:x=>x.gift()},
  {t:'Makarakati reaches for her stick.',do:x=>{x.pose('hand',{x:1340,y:380,s:1});x.sfx('thud')}}]},
 escape:{art:'escape',mood:'dance',purse:null,next:'laugh',beats:()=>[
  {t:'She has never in her life been given less than she asked for.',m:'“Again,” says Makarakati. “Again. Again.” Ala holds the fig out a little further, in case she hasn’t seen it.'},
  {t:'She swings. But Ala is quicker than a stick.',do:x=>{x.pose('mo',{f:[60,6],lean:14});x.pose('a',{x:930,y:560,s:1,f:[110,0],b:[120,0]});x.sfx('thud');x.later(()=>{x.pose('mo',{scr:1,f:[130,70],lean:-8,head:-16});x.sfx('cry')},800)}},
  {t:'One face, then the other. Three lines each, very neat.',do:x=>{x.pose('a',{x:800,y:560,s:1,flip:1,f:[110,0]});x.later(()=>{x.pose('s',{scr:1,f:[130,80],b:[110,80],lean:-8,head:-14});x.sfx('cry')},700)}},
  {t:'He goes back for his fig. Then he is out of the window, and over the roofs, and gone.',do:x=>{x.pose('a',{x:690,y:712,s:1.1});x.later(()=>x.pose('a',{x:800,y:380,s:.7,f:[120,0],b:[130,0]}),900);x.later(()=>x.pose('a',{x:900,y:250,s:.35,o:0}),2000);x.motif()}}]},
 laugh:{art:'laugh',mood:'warm',purse:null,next:'harbour',beats:()=>[
  {t:'By evening, the whole town knows. The house sold, the gold gone, and three neat lines on each face.',m:'They signed it all away for a monkey. The clerk reads the deed aloud in the market, twice, because people ask him to.'},
  {t:'“They caught him with a net,” people say, “and he caught them with a monkey.”',v:G,do:x=>{x.pose('c1',{lean:-12,head:-20});x.pose('c3',{lean:-12,head:-20})}},
  {t:'They had an answer ready for every man in the world. They never thought to watch the small one.'}]},
 harbour:{art:'harbour',mood:'sea',purse:7,beats:()=>[
  {t:'The ship is loaded. Arthadatta is already aboard, waving like a man who was right.',m:'Seven crores. More than you were given, and more than you lost. The captain calls you “sir”.'},
  {t:'You have heard none of this. You don’t know about the stick, or the window. You only know that it is the third day, because you counted the coins in yourself.',m:'There is a fig in your pocket. You don’t remember putting it there.',do:x=>x.pose('m',{head:18})},
  {choice:'c3'}]},

 sail:{art:'atsea',mood:'sea',purse:7,next:'sail2',beats:()=>[
  {t:'The harbour gets small. So does everything else.',m:'Arthadatta sings. The wind is fair. Every single thing has gone right.',do:x=>x.pose('ship',{x:900,y:660,s:.6})},
  {t:'For the first week, you keep saving the figs.'}]},
 sail2:{art:'feast',mood:'dance',purse:7,next:'END',beats:()=>[
  {t:'You come home rich. Your father gives a feast. You tell it well: the net, the monkey, their faces. Everyone laughs.',m:'It gets better each time you tell it. By the third cup, the monkey is wearing a hat.'},
  {t:'“I’m proud of you,” says your father. You have waited your whole life to hear it. It is for this.',v:G,do:x=>{x.pose('fa',{f:[84,6]});x.pose('m',{f:[20,20],b:[-6,6],head:10})}},
  {t:'Then a child asks if the monkey ever came back.',do:x=>{x.pose('kid',{o:1});x.pose('m',{f:[10,20],head:16});x.hush()}},
  {t:'You say that monkeys don’t do that.'},
  {t:'That night, you leave your window open.',do:x=>{x.dim();x.motif(4)}}]},
 back:{art:'bare',mood:'cold',purse:7,next:'roof',beats:()=>[
  {t:'You leave the ship, and run. In the empty house, two women with scratched faces are already working out what you want.',m:'They have already sold the cushions. There are three neat lines on each face, and nobody offers to explain them.'},
  {t:'“The monkey?” says Makarakati. “We know exactly where he went.” She holds out her hand.',v:R,do:x=>x.pose('mo',{f:[84,2],lean:6})},
  {t:'You put down every key, every deed, every coin.',m:'It takes some time. There is a lot of it. It makes less noise than you had expected.',purse:0,do:x=>{x.coins(700,620,980,640,16);x.pose('m',{f:[72,8]})}},
  {t:'“Out of the window,” she says.',v:R,do:x=>x.pose('mo',{f:[130,0],head:-8})},
  {t:'They have fooled you one last time. You find, to your surprise, that you don’t mind the price.',do:x=>x.pose('m',{f:[10,10],lean:0,head:-4})}]},
 roof:{art:'roof',mood:'dusk',purse:0,next:'back2',beats:()=>[
  {t:'You look all day. At sunset you come to the old well, because you have nowhere else to go.',m:'In the market. On the temple steps. Under the harbour wall, where the strays go. You keep calling a name that makes people smile.'},
  {t:'He is sitting on the roof of it, with a fig.',m:'He is watching the road that leads out of the city. It is the one you left by.',do:x=>x.pose('a',{head:-10})},
  {tap:'Hold out your hand',t:'You have nothing left for him to give back.',on:x=>{x.pose('m',{x:565,y:794,s:1.05,lean:22,f:[44,14],head:10});x.pose('a',{x:808,y:794,s:1.1,f:[104,4],head:-16});x.motif()}},
  {t:'He thinks about it. Then he gives you the fig.',do:x=>x.gift(722,694,1.1)}]},
 back2:{art:'walkhome',mood:'warm',purse:0,next:'gate',beats:()=>[
  {t:'You walk home with nothing. It takes a month. He holds your thumb the whole way.',m:'You are hungry most days, and it thunders twice. He holds on, and so do you.',do:x=>x.motif()}]},
 gate:{art:'gate',mood:'warm',purse:0,next:'END',beats:()=>[
  {t:'Your father is at the gate. He looks at the empty purse. He looks at who is holding your hand.',m:'You had practised what to say. It turns out that there isn’t much. “I came back,” you tell him.'},
  {t:'He doesn’t say that he is proud. He never does find the words for it.',do:x=>x.pose('fa',{head:12})},
  {t:'He moves over in the doorway, and makes room for two.',do:x=>{x.pose('fa',{x:1100,y:794,s:1.04,f:[60,10]});x.pose('m',{x:800,y:794,s:1.02,head:0});x.pose('a',{x:884,y:794,s:1});x.motif()}}]},
 send:{art:'atsea',mood:'sea',purse:6,next:'send2',beats:()=>[
  {t:'You give Arthadatta a purse and a message. It is a good message. You are proud of the wording.',m:'It explains everything: the ship, the season, the goods that won’t keep. It is nearly a page long.'},
  {t:'The ship doesn’t wait. You watch the road until it is a line, and then until it is nothing.',do:x=>x.pose('ship',{x:900,y:660,s:.6})}]},
 send2:{art:'letter',mood:'cold',purse:6,next:'END',beats:()=>[
  {t:'He writes in the spring. Prices, weather, a wedding. And at the bottom, about the other matter:'},
  {t:'“He got away from them. I found him on the roof of the old well. He wouldn’t come down for me.”',v:G},
  {t:'“He seemed to be waiting for someone.”',v:G,do:x=>x.pose('m',{head:24})},
  {t:'There is a ship every week. You have mentioned it to no one.',do:x=>x.motif(4)}]}};
const ENDS={sail:['The clever man','You beat them at their own game, and were praised for it. It is the ending in the book, more or less.'],
 back:['The empty hand','You gave back everything you won, and left with the only one in the story who never tried to trick you.'],
 send:['The careful man','You did the right thing at a distance. It turned out that someone was waiting for you, not for your money.']};
const YOU={stay:'You ran back and stayed.',look:'You climbed down, saw the net, and stayed anyway.',walk:'You walked on, then came back by yourself.',trade:'You made the trade.',truth:'You told the truth. They took it for bargaining.',leave:'You refused. They stole him, and you picked up the keys.',sail:'You sailed.',back:'You went back for Ala.',send:'You sent your friend, and sailed.'};
const BOOK={c1:['At the well','He ran back, sure of her love, and stayed until the gold was gone.'],c2:['The price of Ala','He pretended to refuse, let himself be begged, and took all she owned.'],c3:['The third day','He was already away, trading, and came home rich.']};
const NOW=[['Refuse the first gift','“I have gold. I never had you.”','“I don’t want your money”, said early, by someone who will.'],
 ['Find the sore place','She learned that he wanted his father’s praise.','Someone who asks what you lack, and then becomes it.'],
 ['Have small disasters','A roof. A debt. A festival.','The emergency that needs a transfer today.'],
 ['Stage the proof','A leap into a well, with a net tied in it.','A trading app whose profits exist only on its own screen.'],
 ['Leave the door unlocked','She let guilt bring him back.','The message, weeks later, that only says “I miss you”.'],
 ['And the trick he played back','Two days of gold that he had put in himself.','A small withdrawal that works, so that you send a larger sum.']];
// Chapters: a title and the scenes in it. d is the scene that ends in a decision.
const PARTS=[{t:'The dancer',s:['open','temple','months']},{t:'The old well',s:['road','stay','look','walk'],d:'road'},{t:'The empty purse',s:['door','teacher']},{t:'How it was done',s:['plot1','plot2']},{t:'Ala',s:['teacher2','travel']},{t:'The price',s:['house','whisper','kneel','trade','truth','truth2','leave'],d:'kneel'},{t:'Three days',s:['day1','day2','day3','escape','laugh']},{t:'The tide',s:['harbour'],d:'harbour'},{t:'What you kept',s:['sail','sail2','back','roof','back2','gate','send','send2']}];
